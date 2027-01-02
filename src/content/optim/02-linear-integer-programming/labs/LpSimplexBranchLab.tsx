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
  | 'simplex-pivot'
  | 'klee-minty'
  | 'tum-vs-fractional'
  | 'branch-and-cut';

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
  'simplex-pivot': {
    id: 'simplex-pivot',
    shortLabel: '1. Simplex vs. IPM Path',
    title: 'Simplex Edge Pivots vs. Interior-Point Central Path',
    subtitle: 'max z = 3x₁ + 2x₂  s.t.  x₁ + x₂ ≤ 4,  2x₁ + x₂ ≤ 6,  x₁, x₂ ≥ 0',
    predictionPrompt:
      'Starting Simplex at (0, 0), Pivot 1 enters x₁ (reduced cost +3) and hits 2x₁ + x₂ = 6 at (3, 0) (z = 9). What happens on Pivot 2 from (3, 0)?',
    options: [
      { id: 'optimal-stop', label: 'Stop at (3, 0) — x₁ hit its upper limit' },
      { id: 'edge-move', label: 'Pivot x₂ in along edge 2x₁ + x₂ = 6 to (2, 2) (z = 10)' },
      { id: 'interior-cut', label: 'Cut straight through the interior from (3, 0) to (2, 2)' },
    ],
    truth: 'edge-move',
    stepSummaries: [
      'Inspect the feasible polytope and iso-profit line 3x₁ + 2x₂ = z. Notice two solver paradigms: Simplex walks extreme-point edges, whereas an Interior-Point Method (IPM) follows the smooth central path inside x > 0.',
      'Pivot 1: At (0, 0), entering x₁ has reduced cost +3 > 0. The min-ratio test min(4/1, 6/2) = 3 forces slack s₂ = 0, moving along the bottom edge to Basic Feasible Solution (BFS) (3, 0) with z = 9. Meanwhile IPM takes damped Newton steps inside the polytope.',
      'Pivot 2: Rewriting x₁ = 3 − 0.5x₂ − 0.5s₂ gives reduced cost c̄₂ = 2 − 3(0.5) = +0.5 > 0. Entering x₂ walks along the boundary edge 2x₁ + x₂ = 6 to (2, 2) (z = 10), while IPM curves toward the same corner as barrier weight t → ∞.',
      'Optimal Vertex (2, 2) with z* = 10! At (2, 2), both non-basic slacks (s₁, s₂) have negative reduced costs (−1, −1), certifying global LP optimality.',
    ],
    verdictSummary:
      'Edge Move to (2, 2): Simplex pivots exclusively along polytope edges (0,0) → (3,0) → (2,2), reaching z* = 10.',
    isOkVerdict: true,
  },
  'klee-minty': {
    id: 'klee-minty',
    shortLabel: '2. Klee–Minty Worst Case',
    title: 'Klee–Minty Squashed Box: 2ⁿ Pivots vs. Polynomial IPM',
    subtitle: 'max z = 10x₁ + x₂  s.t.  x₁ ≤ 1,  20x₁ + x₂ ≤ 100,  x₁, x₂ ≥ 0',
    predictionPrompt:
      'At (0, 0) on this 2D Klee–Minty box, Dantzig’s largest-reduced-cost rule picks x₁ (+10 > +1) first. How many extreme points does Simplex visit before reaching (0, 100)?',
    options: [
      { id: 'two', label: '2 vertices — leaps directly to (0, 100)' },
      { id: 'all-four', label: 'All 4 vertices (2ⁿ worst-case zigzag)' },
      { id: 'cycling', label: 'Cycles indefinitely at (1, 0)' },
    ],
    truth: 'all-four',
    stepSummaries: [
      'Examine the sheared 2D Klee–Minty polytope (x₂ axis scaled for visibility). Objective 10x₁ + x₂ rises steeply upward in x₂ yet tilts slightly right in x₁. Predict the vertex count visited by Dantzig’s greedy rule.',
      'Step 1: At (0, 0), reduced cost +10 for x₁ beats +1 for x₂, so Simplex moves right to (1, 0) (z = 10) instead of climbing straight up to (0, 100)!',
      'Step 2 & 3: From (1, 0), entering x₂ climbs to (1, 80) (z = 90). There, s₁ = 1 − x₁ gains reduced cost +10, so Simplex pivots x₁ back out to reach (0, 100) (z = 100)—visiting EVERY vertex!',
      'All 4 Vertices (2ⁿ Generalization)! In n dimensions, Klee–Minty forces Dantzig’s Simplex through all 2ⁿ corners, whereas IPM’s log-barrier Newton path cuts across the interior in O(√m log(1/ε)) iterations.',
    ],
    verdictSummary:
      'All 4 vertices visited: (0,0) → (1,0) → (1,80) → (0,100). Klee–Minty proves worst-case exponential Simplex vs. polynomial IPM.',
    isOkVerdict: false,
  },
  'tum-vs-fractional': {
    id: 'tum-vs-fractional',
    shortLabel: '3. TUM vs. Fractional LP',
    title: 'Totally Unimodular Matrices (TUM) vs. Fractional Vertices',
    subtitle: 'max z = 2x₁ + x₂  s.t.  x₁ + x₂ ≤ 3,  x₁ − x₂ ≤ 0,  x₁, x₂ ≥ 0',
    predictionPrompt:
      'Even though every constraint coefficient is in {−1, 0, +1} and RHS b = (3, 0)ᵀ ∈ ℤ², the active basis A_B has det(A_B) = −2. What happens to the LP optimum?',
    options: [
      { id: 'fractional', label: 'Fractional vertex (1.5, 1.5) — |det(A_B)| = 2 divides b' },
      { id: 'integral', label: 'Guaranteed integer — entries in {−1, 0, +1} suffice' },
      { id: 'infeasible', label: 'Infeasible — constraints contradict x ≥ 0' },
    ],
    truth: 'fractional',
    stepSummaries: [
      'Inspect the constraint matrix entries: every coefficient is −1, 0, or +1, and the right-hand side b = (3, 0)ᵀ is integer. Predict whether the LP relaxation optimum is automatically integer.',
      'Solve the active intersection x₁ + x₂ = 3 and x₁ − x₂ = 0. By Cramer’s Rule, x_B = adj(A_B)b / det(A_B), and here det([[1, 1], [1, −1]]) = −2 ∉ {−1, 0, +1}!',
      'Because |det(A_B)| = 2, dividing the integer adjugate vector (3, 3)ᵀ by 2 creates the fractional vertex (1.5, 1.5) with z = 4.5—showing entries in {−1, 0, +1} alone do NOT guarantee Total Unimodularity!',
      'Fractional Vertex (1.5, 1.5)! Only a Totally Unimodular Matrix (TUM)—like directed network flow node-arc incidence matrices where EVERY square submatrix has det ∈ {−1, 0, +1}—guarantees integer LP corners for all b ∈ ℤᵐ.',
    ],
    verdictSummary:
      'Fractional (1.5, 1.5): entries in {−1, 0, +1} are necessary but NOT sufficient for TUM; |det(A_B)| = 2 breaks integrality.',
    isOkVerdict: false,
  },
  'branch-and-cut': {
    id: 'branch-and-cut',
    shortLabel: '4. Branch-and-Bound & Cut',
    title: 'Branch-and-Bound Tree & Chvátal–Gomory Cutting Plane',
    subtitle: 'max z = 2x₁ + x₂  s.t.  x₁ + x₂ ≤ 3,  x₁ − x₂ ≤ 0,  x₁, x₂ ∈ ℤ≥₀',
    predictionPrompt:
      'LP relaxation peaks at (1.5, 1.5) (z = 4.5). Rounding up to (2, 2) is infeasible and rounding down to (1, 1) gives z = 3. What is the true Integer Linear Programming (ILP) optimum?',
    options: [
      { id: 'opt-1-2', label: '(1, 2) with z* = 4 (branch x₁ ≤ 1 or add cut x₁ ≤ 1)' },
      { id: 'opt-0-3', label: '(0, 3) with z* = 3' },
      { id: 'opt-2-1', label: '(2, 1) with z* = 5' },
    ],
    truth: 'opt-1-2',
    stepSummaries: [
      'Observe the integer lattice points (teal dots) inside the triangle and the fractional LP relaxation peak (1.5, 1.5) (UB = 4.5). Predict the true optimal integer point.',
      'Naïve rounding fails: (2, 2) violates x₁ + x₂ ≤ 3, (2, 1) violates x₁ − x₂ ≤ 0, and (1, 1) gives only z = 3. Instead, either branch on x₁ = 1.5 (x₁ ≤ 1 vs. x₁ ≥ 2) or derive a cutting plane.',
      'Branch right (x₁ ≥ 2): together with x₁ − x₂ ≤ 0 ⇒ x₂ ≥ 2 ⇒ x₁ + x₂ ≥ 4 > 3 (INFEASIBLE, pruned!). Branch left (x₁ ≤ 1) or add valid cut ⌊½(x₁+x₂) + ½(x₁−x₂)⌋ ⇒ x₁ ≤ 1: LP immediately hits integer corner (1, 2)!',
      'True ILP Optimum (1, 2), z* = 4! Lower bound LB = 4 equals upper bound UB = 4, closing the Branch-and-Bound tree with zero gap.',
    ],
    verdictSummary:
      'Optimal ILP solution is (1, 2) with z* = 4: rounding fails, while branching on x₁ or adding cut x₁ ≤ 1 closes the gap.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Relaxation / Pivot 1',
  '3. Cut / Pivot 2',
  '4. Verdict & Certificate',
] as const;

export function LpSimplexBranchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('simplex-pivot');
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
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lp-anim-target',
        { opacity: 0.4, scale: 0.98 },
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

  return (
    <CustomLab
      title="Interactive Solver Lab: Simplex, Klee–Minty, Total Unimodularity & Branch-and-Bound"
      badge="Step-0 POE · LP / ILP"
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

        {/* Geometric & Algebraic SVG Canvas */}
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
            viewBox="0 0 820 278"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            <defs>
              <marker id="lp-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lp-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Left plot background (x: 12..498) & Right inspector card (x: 514..808) */}
            <rect x="12" y="10" width="486" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="514" y="10" width="294" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

            {/* PRESET 1: SIMPLEX VS IPM */}
            {presetId === 'simplex-pivot' && (() => {
              // Map x1 in [0, 4.5], x2 in [0, 4.8] -> px in [60..462], py in [238..36]
              const mapX = (x1: number) => 60 + (x1 / 4.5) * 402;
              const mapY = (x2: number) => 238 - (x2 / 4.8) * 202;
              return (
                <>
                  {/* Axes */}
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(4.4)} y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(4.7)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x={mapX(4.35)} y={mapY(0) + 15} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    x₁
                  </text>
                  <text x={mapX(0) - 10} y={mapY(4.55)} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    x₂
                  </text>

                  {/* Feasible Polytope: (0,0), (3,0), (2,2), (0,4) */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(3)},${mapY(0)} ${mapX(2)},${mapY(2)} ${mapX(0)},${mapY(4)}`}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />

                  {/* Constraint boundary labels outside polygon */}
                  <text x={mapX(1.0)} y={mapY(3.35)} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₁ + x₂ ≤ 4
                  </text>
                  <text x={mapX(2.75)} y={mapY(1.2)} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
                    2x₁ + x₂ ≤ 6
                  </text>

                  {/* Subtle reference iso-profit line z = 3: 3x1 + 2x2 = 3 -> (0, 1.5) to (1, 0) */}
                  <line
                    x1={mapX(0)}
                    y1={mapY(1.5)}
                    x2={mapX(1)}
                    y2={mapY(0)}
                    stroke="var(--text-faint)"
                    strokeWidth="1.1"
                    strokeDasharray="3 3"
                  />

                  {/* Vertex dots */}
                  <circle cx={mapX(0)} cy={mapY(0)} r="4.5" fill="var(--text-muted)" />
                  <text x={mapX(0) - 6} y={mapY(0) + 16} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (0,0) z=0
                  </text>
                  <circle cx={mapX(0)} cy={mapY(4)} r="4.5" fill="var(--text-muted)" />
                  <text x={mapX(0) + 38} y={mapY(4) + 3} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (0,4) z=8
                  </text>

                  {/* Step 1: Simplex Pivot 1 + IPM start */}
                  {showStep1 && (
                    <g className="lp-anim-target">
                      <line
                        x1={mapX(0)}
                        y1={mapY(0)}
                        x2={mapX(3)}
                        y2={mapY(0)}
                        stroke="var(--warn)"
                        strokeWidth="3"
                        markerEnd="url(#lp-arr-warn)"
                      />
                      <circle cx={mapX(3)} cy={mapY(0)} r="5.5" fill="var(--warn)" />
                      <text x={mapX(3) + 12} y={mapY(0) + 15} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        (3,0) z=9
                      </text>
                      {/* IPM interior curve partial */}
                      <path
                        d={`M ${mapX(0.95)},${mapY(1.1)} Q ${mapX(1.35)},${mapY(1.45)} ${mapX(1.65)},${mapY(1.7)}`}
                        fill="none"
                        stroke="var(--teal)"
                        strokeWidth="2.4"
                        strokeDasharray="4 3"
                      />
                      <circle cx={mapX(0.95)} cy={mapY(1.1)} r="4" fill="var(--teal)" />
                    </g>
                  )}

                  {/* Step 2+: Simplex Pivot 2 to (2,2) + IPM central path completion */}
                  {showStep2 && (
                    <g className="lp-anim-target">
                      <line
                        x1={mapX(3)}
                        y1={mapY(0)}
                        x2={mapX(2)}
                        y2={mapY(2)}
                        stroke="var(--ok)"
                        strokeWidth="3"
                        markerEnd="url(#lp-arr-ok)"
                      />
                      {/* Iso-profit line at z = 10: 3x1 + 2x2 = 10 -> (1.2, 3.2) to (2.8, 0.8) */}
                      <line
                        x1={mapX(1.0)}
                        y1={mapY(3.5)}
                        x2={mapX(2.95)}
                        y2={mapY(0.575)}
                        stroke="var(--ok)"
                        strokeWidth="1.6"
                        strokeDasharray="5 3"
                      />
                      <path
                        d={`M ${mapX(1.65)},${mapY(1.7)} Q ${mapX(1.86)},${mapY(1.88)} ${mapX(2)},${mapY(2)}`}
                        fill="none"
                        stroke="var(--teal)"
                        strokeWidth="2.4"
                        markerEnd="url(#lp-arr-ok)"
                      />
                      <circle cx={mapX(2)} cy={mapY(2)} r="6.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      <text x={mapX(2) + 14} y={mapY(2) - 8} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        x* = (2, 2), z* = 10
                      </text>
                    </g>
                  )}

                  {/* Right panel: Tableau / Path Telemetry */}
                  <text x="530" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
                    Basis &amp; Central Path Telemetry
                  </text>

                  <rect x="530" y="46" width="262" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="542" y="65" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    Init Basis B = {'{'}s₁, s₂{'}'} at (0, 0)
                  </text>
                  <text x="542" y="82" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    c̄₁ = +3, c̄₂ = +2  |  z = 0
                  </text>
                  <text x="542" y="98" fontSize="9.1" fill="var(--text-muted)">
                    Enter x₁ (+3); min(4/1, 6/2) = 3 ⇒ s₂ leaves
                  </text>

                  <rect x="530" y="118" width="262" height="66" rx="7" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--warn-border)' : 'var(--border)'} />
                  <text x="542" y="137" fontSize="9.8" fontWeight="700" fill={showStep1 ? 'var(--warn)' : 'var(--text-muted)'}>
                    Pivot 1 Basis B = {'{'}x₁, s₁{'}'} at (3, 0)
                  </text>
                  <text x="542" y="154" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    c̄₂ = 2 − 3(0.5) = +0.5  |  z = 9
                  </text>
                  <text x="542" y="172" fontSize="9.1" fill="var(--text-muted)">
                    Enter x₂ (+0.5); s₁ = 1 − 0.5x₂ ⇒ x₂ = 2
                  </text>

                  <rect x="530" y="194" width="262" height="62" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="542" y="213" fontSize="9.8" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                    {showStep2 ? 'Optimal Basis B = {x₁, x₂} at (2, 2)' : 'Pivot 2 Pending...'}
                  </text>
                  <text x="542" y="230" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
                    c̄_s₁ = −1, c̄_s₂ = −1 ≤ 0 | z* = 10 ✓
                  </text>
                  <text x="542" y="246" fontSize="9.1" fill="var(--text-muted)">
                    IPM central path hits same vertex (t → ∞)
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: KLEE-MINTY WORST CASE */}
            {presetId === 'klee-minty' && (() => {
              // Scaled coordinates: x1 in [0, 1.3], x2 in [0, 115]
              const mapX = (x1: number) => 68 + (x1 / 1.35) * 390;
              const mapY = (x2: number) => 236 - (x2 / 118) * 196;
              return (
                <>
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(1.3)} y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(115)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x={mapX(1.28)} y={mapY(0) + 16} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    x₁
                  </text>
                  <text x={mapX(0) - 10} y={mapY(112)} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    x₂
                  </text>

                  {/* Polytope: (0,0), (1,0), (1,80), (0,100) */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(1)},${mapY(0)} ${mapX(1)},${mapY(80)} ${mapX(0)},${mapY(100)}`}
                    fill="var(--warn-soft)"
                    stroke="var(--warn)"
                    strokeWidth="2"
                  />

                  <text x={mapX(0.55)} y={mapY(96)} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
                    20x₁ + x₂ ≤ 100
                  </text>

                  {/* Vertices */}
                  <circle cx={mapX(0)} cy={mapY(0)} r="4.5" fill="var(--text-muted)" />
                  <text x={mapX(0) + 16} y={mapY(0) + 15} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (0,0) z=0
                  </text>
                  <circle cx={mapX(0)} cy={mapY(100)} r="5.5" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'} />
                  <text x={mapX(0) + 8} y={mapY(100) - 8} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                    (0, 100) z*=100
                  </text>

                  {/* Step 1: Greedy Dantzig picks x1 -> (1,0) */}
                  {showStep1 && (
                    <g className="lp-anim-target">
                      <line
                        x1={mapX(0)}
                        y1={mapY(0)}
                        x2={mapX(1)}
                        y2={mapY(0)}
                        stroke="var(--danger)"
                        strokeWidth="2.8"
                        markerEnd="url(#lp-arr-warn)"
                      />
                      <circle cx={mapX(1)} cy={mapY(0)} r="5" fill="var(--danger)" />
                      <text x={mapX(1) + 8} y={mapY(0) + 15} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        (1, 0) z=10
                      </text>
                      {/* IPM interior shortcut */}
                      <path
                        d={`M ${mapX(0.45)},${mapY(32)} Q ${mapX(0.28)},${mapY(68)} ${mapX(0.05)},${mapY(95)}`}
                        fill="none"
                        stroke="var(--teal)"
                        strokeWidth="2.2"
                        strokeDasharray="4 3"
                      />
                      <text x={mapX(0.32)} y={mapY(52)} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                        IPM shortcut
                      </text>
                    </g>
                  )}

                  {/* Step 2: (1,0) -> (1,80) -> (0,100) */}
                  {showStep2 && (
                    <g className="lp-anim-target">
                      <line
                        x1={mapX(1)}
                        y1={mapY(0)}
                        x2={mapX(1)}
                        y2={mapY(80)}
                        stroke="var(--danger)"
                        strokeWidth="2.8"
                        markerEnd="url(#lp-arr-warn)"
                      />
                      <circle cx={mapX(1)} cy={mapY(80)} r="5" fill="var(--danger)" />
                      <text x={mapX(1) + 10} y={mapY(80) + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        (1, 80) z=90
                      </text>
                      <line
                        x1={mapX(1)}
                        y1={mapY(80)}
                        x2={mapX(0)}
                        y2={mapY(100)}
                        stroke="var(--ok)"
                        strokeWidth="2.8"
                        markerEnd="url(#lp-arr-ok)"
                      />
                    </g>
                  )}

                  {/* Right Panel */}
                  <text x="530" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
                    Worst-Case Pivot Trace (n = 2)
                  </text>

                  <rect x="530" y="48" width="262" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x="542" y="67" fontSize="9.6" fontWeight="700" fill="var(--text)">
                    Greedy Trap at (0, 0):
                  </text>
                  <text x="542" y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    c̄₁ = +10 &gt; c̄₂ = +1 ⇒ enters x₁
                  </text>
                  <text x="542" y="99" fontSize="9" fill="var(--text-muted)">
                    Short-term gain masks x₂ = 100 peak!
                  </text>

                  <rect x="530" y="116" width="262" height="68" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--danger-border)' : 'var(--border)'} />
                  <text x="542" y="135" fontSize="9.6" fontWeight="700" fill={showStep2 ? 'var(--danger)' : 'var(--text-muted)'}>
                    Path: 4 / 4 Vertices Visited
                  </text>
                  <text x="542" y="153" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    (0,0) → (1,0) → (1,80) → (0,100)
                  </text>
                  <text x="542" y="171" fontSize="9.1" fill="var(--text-muted)">
                    In ℝⁿ, Dantzig’s rule takes 2ⁿ − 1 pivots
                  </text>

                  <rect x="530" y="194" width="262" height="62" rx="7" fill={showStep1 ? 'var(--teal-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--teal-border)' : 'var(--border)'} />
                  <text x="542" y="213" fontSize="9.6" fontWeight="700" fill="var(--teal)">
                    Polynomial IPM Alternative:
                  </text>
                  <text x="542" y="230" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    O(√m log(1/ε)) barrier Newton steps
                  </text>
                  <text x="542" y="246" fontSize="9" fill="var(--text-muted)">
                    Immune to Klee–Minty boundary zigzags
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: TUM VS FRACTIONAL */}
            {presetId === 'tum-vs-fractional' && (() => {
              const mapX = (x1: number) => 68 + (x1 / 3.6) * 390;
              const mapY = (x2: number) => 236 - (x2 / 3.6) * 196;
              const lattice: Array<[number, number, boolean]> = [
                [0, 0, true], [0, 1, true], [0, 2, true], [0, 3, true],
                [1, 1, true], [1, 2, true],
                [1, 0, false], [2, 0, false], [2, 1, false], [2, 2, false], [3, 0, false],
              ];
              return (
                <>
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(3.5)} y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(3.5)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x={mapX(3.45)} y={mapY(0) + 16} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX(0) - 10} y={mapY(3.4)} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Feasible triangle: (0,0), (0,3), (1.5,1.5) */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(0)},${mapY(3)} ${mapX(1.5)},${mapY(1.5)}`}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />

                  {lattice.map(([lx, ly, inside]) => (
                    <circle
                      key={`${lx}-${ly}`}
                      cx={mapX(lx)}
                      cy={mapY(ly)}
                      r={inside ? 4 : 2.5}
                      fill={inside ? 'var(--teal)' : 'var(--border-strong)'}
                      opacity={inside ? 0.95 : 0.45}
                    />
                  ))}

                  <text x={mapX(1.15)} y={mapY(2.35)} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₁ + x₂ ≤ 3
                  </text>
                  <text x={mapX(1.1)} y={mapY(0.75)} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--purple)">
                    x₁ − x₂ ≤ 0
                  </text>

                  {/* Step 1+: Highlight fractional vertex (1.5, 1.5) */}
                  {showStep1 && (
                    <g className="lp-anim-target">
                      <circle cx={mapX(1.5)} cy={mapY(1.5)} r="6.5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      <text x={mapX(1.5) + 12} y={mapY(1.5) + 4} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        (1.5, 1.5) ∉ ℤ²!
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Show optimal iso-profit line 2x1 + x2 = 4.5 inside plot bounds */}
                  {showStep2 && (
                    <g className="lp-anim-target">
                      <line
                        x1={mapX(0.45)}
                        y1={mapY(3.6)}
                        x2={mapX(2.1)}
                        y2={mapY(0.3)}
                        stroke="var(--warn)"
                        strokeWidth="1.6"
                        strokeDasharray="5 3"
                      />
                      <text x={mapX(2.15)} y={mapY(0.55)} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
                        2x₁ + x₂ = 4.5
                      </text>
                    </g>
                  )}

                  {/* Right Panel: Cramer's Rule & TUM Check */}
                  <text x="530" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
                    Cramer’s Rule &amp; Unimodularity
                  </text>

                  <rect x="530" y="46" width="262" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--warn-border)' : 'var(--border)'} />
                  <text x="542" y="65" fontSize="9.8" fontWeight="700" fill={showStep1 ? 'var(--warn)' : 'var(--text)'}>
                    Non-TUM Active Basis A_B:
                  </text>
                  <text x="542" y="83" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    A_B = [[1, 1], [1, −1]],  b = [3, 0]ᵀ
                  </text>
                  <text x="542" y="102" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--warn)' : 'var(--text-muted)'}>
                    det(A_B) = −2  ⇒  x = (3/2, 3/2)
                  </text>

                  <rect x="530" y="128" width="262" height="128" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="542" y="148" fontSize="9.8" fontWeight="700" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    Hoffman–Kruskal Theorem (TUM):
                  </text>
                  <text x="542" y="167" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    x_B = adj(A_B)·b / det(A_B)
                  </text>
                  <text x="542" y="186" fontSize="9.1" fill="var(--text-muted)">
                    If every square submatrix of A has
                  </text>
                  <text x="542" y="202" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                    det ∈ {'{'}−1, 0, +1{'}'} (e.g. Network Flow),
                  </text>
                  <text x="542" y="220" fontSize="9.1" fill="var(--text-muted)">
                    then A_B⁻¹ ∈ ℤᵐˣᵐ and EVERY LP vertex
                  </text>
                  <text x="542" y="236" fontSize="9.1" fill="var(--text-muted)">
                    is automatically integral for b ∈ ℤᵐ!
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: BRANCH-AND-BOUND & GOMORY CUT */}
            {presetId === 'branch-and-cut' && (() => {
              const mapX = (x1: number) => 68 + (x1 / 3.6) * 390;
              const mapY = (x2: number) => 236 - (x2 / 3.6) * 196;
              const intFeas: Array<[number, number, string]> = [
                [0, 0, 'z=0'], [0, 1, 'z=1'], [0, 2, 'z=2'], [0, 3, 'z=3'],
                [1, 1, 'z=3'], [1, 2, 'z=4'],
              ];
              return (
                <>
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(3.5)} y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(3.5)} stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x={mapX(3.45)} y={mapY(0) + 16} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX(0) - 10} y={mapY(3.4)} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Full LP Relaxation Polygon */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(0)},${mapY(3)} ${mapX(1.5)},${mapY(1.5)}`}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.8"
                  />

                  {/* Integer feasible points */}
                  {intFeas.map(([ix, iy]) => (
                    <circle
                      key={`${ix}-${iy}`}
                      cx={mapX(ix)}
                      cy={mapY(iy)}
                      r={ix === 1 && iy === 2 && showStep2 ? 6.5 : 4.5}
                      fill={ix === 1 && iy === 2 && showStep2 ? 'var(--ok)' : 'var(--teal)'}
                      stroke={ix === 1 && iy === 2 && showStep2 ? 'var(--bg-elevated)' : 'none'}
                      strokeWidth="1.5"
                    />
                  ))}

                  {/* LP Relaxation peak */}
                  <circle cx={mapX(1.5)} cy={mapY(1.5)} r="5.5" fill="var(--warn)" />
                  <text x={mapX(1.5) + 10} y={mapY(1.5) + 4} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    LP (1.5, 1.5) UB=4.5
                  </text>

                  {/* Step 1: Naive rounding trap markers */}
                  {showStep1 && (
                    <g className="lp-anim-target">
                      <circle cx={mapX(2)} cy={mapY(2)} r="4.5" fill="var(--danger)" />
                      <text x={mapX(2) + 8} y={mapY(2) + 4} fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
                        (2,2) infeasible!
                      </text>
                      <text x={mapX(1) + 8} y={mapY(1) - 6} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        (1,1) z=3 (subopt)
                      </text>
                    </g>
                  )}

                  {/* Step 2+: Cut x1 <= 1 & shaded integer hull */}
                  {showStep2 && (
                    <g className="lp-anim-target">
                      <polygon
                        points={`${mapX(0)},${mapY(0)} ${mapX(0)},${mapY(3)} ${mapX(1)},${mapY(2)} ${mapX(1)},${mapY(1)}`}
                        fill="var(--ok-soft)"
                        stroke="var(--ok)"
                        strokeWidth="2"
                      />
                      <line
                        x1={mapX(1)}
                        y1={mapY(0)}
                        x2={mapX(1)}
                        y2={mapY(3.3)}
                        stroke="var(--ok)"
                        strokeWidth="2.4"
                        strokeDasharray="6 3"
                      />
                      <text x={mapX(1) + 6} y={mapY(3.15)} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Cut / Branch: x₁ ≤ 1
                      </text>
                      <text x={mapX(1) + 10} y={mapY(2) - 8} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        ILP* = (1, 2), z*=4
                      </text>
                    </g>
                  )}

                  {/* Right Panel: B&B Tree */}
                  <text x="530" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
                    Branch-and-Bound Tree &amp; CG Cut
                  </text>

                  {/* Root node */}
                  <rect x="594" y="46" width="134" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="661" y="64" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Root LP: (1.5, 1.5)
                  </text>
                  <text x="661" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    UB = 4.5 | Branch x₁
                  </text>

                  {/* Branch lines */}
                  {showStep1 && (
                    <g className="lp-anim-target">
                      <line x1="628" y1="90" x2="578" y2="122" stroke="var(--border-strong)" strokeWidth="1.5" />
                      <line x1="694" y1="90" x2="742" y2="122" stroke="var(--border-strong)" strokeWidth="1.5" />
                      <text x="588" y="108" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">x₁ ≤ 1</text>
                      <text x="716" y="108" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">x₁ ≥ 2</text>
                    </g>
                  )}

                  {/* Children */}
                  {showStep2 && (
                    <g className="lp-anim-target">
                      <rect x="524" y="124" width="128" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="588" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Optimal (1, 2) ✓
                      </text>
                      <text x="588" y="158" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
                        z = 4 ⇒ LB = 4
                      </text>
                      <text x="588" y="171" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                        Integral!
                      </text>

                      <rect x="668" y="124" width="128" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                      <text x="732" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Pruned (Infeas.)
                      </text>
                      <text x="732" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        x₁ ≥ 2, x₂ ≥ 2
                      </text>
                      <text x="732" y="171" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                        x₁ + x₂ ≥ 4 &gt; 3
                      </text>

                      <rect x="524" y="192" width="272" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <text x="536" y="210" fontSize="9.3" fontWeight="700" fill="var(--text)">
                        Equivalent Chvátal–Gomory Cut:
                      </text>
                      <text x="536" y="227" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        ½(x₁+x₂) + ½(x₁−x₂) = x₁ ≤ 1.5
                      </text>
                      <text x="536" y="244" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Floor RHS ⇒ x₁ ≤ ⌊1.5⌋ = 1 ✓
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
