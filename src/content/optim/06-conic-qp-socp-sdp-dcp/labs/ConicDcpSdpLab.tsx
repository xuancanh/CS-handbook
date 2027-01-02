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
  | 'robust-socp'
  | 'gw-maxcut'
  | 'dcp-rules'
  | 'chordal-sdp';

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

const STEP_LABELS = [
  '0. Predict',
  '1. Formulate Cone / AST',
  '2. Solve / Decompose',
  '3. Certificate & Verdict',
] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'robust-socp': {
    id: 'robust-socp',
    shortLabel: '1. Robust LP → SOCP',
    title: 'Ellipsoidal Robust LP Reformulation via Second-Order Cone (SOCP)',
    subtitle: 'max 1.5x₁ + 1.2x₂  s.t.  (a + Pu)ᵀx ≤ 4 ∀‖u‖₂ ≤ 1,  a = (1, 1),  P = diag(0.5, 0.5)',
    predictionPrompt:
      'Nominal LP ignores uncertainty (P = 0) and picks x_nom = (3.0, 1.0) on x₁ + x₂ ≤ 4 (x₁ ≤ 3). When a varies inside {a + Pu : ‖u‖₂ ≤ 1}, how does the Robust Second-Order Cone Program (SOCP) fix infeasibility?',
    options: [
      {
        id: 'socp-buffer',
        label: 'Adds a Euclidean safety margin 0.5‖x‖₂ ≤ 4 − (x₁ + x₂), pulling x* inside a curved Lorentz cone boundary',
      },
      {
        id: 'drop-uncertainty',
        label: 'Keeps (3.0, 1.0) unchanged because linear objectives always push solutions to polytope corners',
      },
      {
        id: 'linear-double',
        label: 'Replaces the constraint with 0.5(x₁ + x₂) ≤ 4, keeping the feasible region strictly polyhedral',
      },
    ],
    truth: 'socp-buffer',
    stepSummaries: [
      'Inspect the nominal polytope x₁ + x₂ ≤ 4, 0 ≤ x₁ ≤ 3, x₂ ≥ 0: nominal optimum x_nom = (3.0, 1.0) achieves obj = 5.70. Predict what happens when a = (1, 1) suffers ellipsoidal noise Pu (‖u‖₂ ≤ 1).',
      'Compute the worst-case adversarial perturbation: max_{‖u‖₂≤1} uᵀ(Pᵀx) = ‖Pᵀx‖₂ = 0.5√(x₁² + x₂²). At x_nom = (3.0, 1.0), worst-case LHS = 4.0 + 1.58 = 5.58 > 4.0 (39.5% violation!).',
      'Reformulate the robust constraint into a Second-Order Cone (SOC): x₁ + x₂ + 0.5‖x‖₂ ≤ 4. Its boundary bends inward like a smooth cone slice, cutting off the exposed corner (3.0, 1.0).',
      'Robust SOCP Optimum x*_rob ≈ (2.11, 0.78) with obj = 4.10: worst-case LHS = 2.89 + 1.11 = 4.00 ≤ 4.00 for ALL ‖u‖₂ ≤ 1, certified by conic strong duality!',
    ],
    verdictSummary:
      'Nominal x_nom = (3.0, 1.0) violates worst-case budget by +1.58; Robust SOCP adds +0.5‖x‖₂ safety buffer to certify x* ≈ (2.11, 0.78).',
    isOkVerdict: true,
  },
  'gw-maxcut': {
    id: 'gw-maxcut',
    shortLabel: '2. GW MAX-CUT SDP',
    title: 'Goemans–Williamson (GW) 0.878 MAX-CUT Semidefinite Relaxation',
    subtitle: '5-Cycle Graph C₅ (5 unit edges): Discrete Optimum = 4 vs. SDP Relaxation X ≻= 0',
    predictionPrompt:
      'On the 5-cycle C₅ (maximum integer cut = 4 edges), Goemans–Williamson relaxes xᵢ ∈ {±1} to unit vectors vᵢ ∈ Sⁿ⁻¹ (Xᵢⱼ = vᵢᵀvⱼ, X ≽ 0). What SDP upper bound and rounded cut does the symmetric pentagram embedding produce?',
    options: [
      {
        id: 'gw-452',
        label: 'SDP bound = 4.5225 (vectors at 144°), and random hyperplane rounding cuts 4 edges (88.4% ≥ 0.8786)',
      },
      {
        id: 'gw-500',
        label: 'SDP bound = 5.0000 because rank-1 dropping makes every odd cycle bipartite',
      },
      {
        id: 'gw-300',
        label: 'SDP bound = 3.0000 because PSD constraints underestimate the true discrete MAX-CUT',
      },
    ],
    truth: 'gw-452',
    stepSummaries: [
      'Inspect C₅ (vertices 0..4 in a cycle): since 5 is odd, no 2-coloring cuts all 5 edges—the best discrete cut achieves 4/5 edges. Predict the SDP relaxation bound when lifting xᵢxⱼ → Xᵢⱼ (X ≽ 0, Xᵢᵢ = 1).',
      'Solve the SDP: maximizing ½∑(1 − vᵢᵀvⱼ) spaces consecutive vectors at θ = 144° (4π/5) around the unit circle! Each edge gives ½(1 − cos 144°) = 0.9045, so SDP = 5 × 0.9045 = 4.5225 ≥ 4.',
      'Apply Goemans–Williamson hyperplane rounding: draw r ~ N(0, I) and set xᵢ = sgn(vᵢᵀr). Two vectors at 144° are separated with probability θ/π = 144°/180° = 0.80!',
      'Certified 0.87856 Guarantee: rounding separates 4 edges on C₅ (4 / 4.5225 = 0.8845 ≥ α_GW ≈ 0.87856). SDP lifting turns an NP-hard combinatorial cut into a polynomial-time geometric problem!',
    ],
    verdictSummary:
      'C₅ SDP bound = 4.5225 (144° separation), hyperplane rounding recovers cut = 4 (ratio 0.8845 ≥ 0.87856).',
    isOkVerdict: true,
  },
  'dcp-rules': {
    id: 'dcp-rules',
    shortLabel: '3. DCP Verification',
    title: 'Disciplined Convex Programming (DCP) Rulebook & Conic Canonicalization',
    subtitle: 'Why CVXPY rejects sqrt(sum_squares(x) + 1) yet accepts norm2([x; 1]) → SOCP',
    predictionPrompt:
      'Both expressions represent f(x) = √(‖x‖₂² + 1), which is mathematically convex. Why does CVXPY’s Disciplined Convex Programming (DCP) parser reject sqrt(sum_squares(x) + 1) while accepting norm2(hstack([x, 1]))?',
    options: [
      {
        id: 'dcp-monotone',
        label: 'sqrt(·) is concave & nondecreasing, so sqrt(convex) fails DCP composition; norm2(affine) is convex by rule and lowers to SOCP',
      },
      {
        id: 'dcp-hessian',
        label: 'CVXPY numerically samples Hessians at 100 random points and rejects sqrt due to finite-difference noise',
      },
      {
        id: 'dcp-linear-only',
        label: 'DCP forbids all square roots and norms unless the user supplies a manual SDP Schur complement',
      },
    ],
    truth: 'dcp-monotone',
    stepSummaries: [
      'Inspect the two Abstract Syntax Trees (ASTs) for √(‖x‖₂² + 1): Left writes sqrt(sum_squares(x) + 1); Right writes norm2([x, 1]). Predict how the DCP curvature engine classifies both trees.',
      'Evaluate leaf-to-root curvature: on the Left, sum_squares(x) + 1 is CONVEX, but outer atom sqrt(·) is CONCAVE and nondecreasing—violating the DCP rule (concave outer requires concave argument)!',
      'Trace the Right AST: [x, 1] is AFFINE, and norm2(·) is a CONVEX atom—so convex(affine) = CONVEX passes DCP unconditionally! CVXPY then emits epigraph t ≥ ‖[x, 1]‖₂ into cone Q^{n+2}.',
      'Zero-Guesswork Correctness: DCP proves convexity algebraically via curvature + monotonicity at compile time and lowers every valid AST directly to Clarabel / COSMO conic matrices (A, b, c, K).',
    ],
    verdictSummary:
      'sqrt(sum_squares(x)+1) fails DCP (concave(convex) = UNKNOWN); norm2([x, 1]) is convex(affine) and compiles cleanly to SOCP.',
    isOkVerdict: false,
  },
  'chordal-sdp': {
    id: 'chordal-sdp',
    shortLabel: '4. Chordal SDP Cliff',
    title: 'Dense O(n⁶) SDP Scaling Cliff vs. Chordal Clique Decomposition (COSMO)',
    subtitle: '6×6 Banded Sparsity (bandwidth 2) extrapolated to n = 1,000 Matrix Dimension',
    predictionPrompt:
      'A dense interior-point SDP over an n × n PSD matrix X ≽ 0 forms an m × m Schur complement where m = n(n+1)/2, costing O(n⁶) FLOPs per iteration. How does chordal sparsity (COSMO) break this wall on a banded/tree graph of width w = 3?',
    options: [
      {
        id: 'chordal-cliques',
        label: 'Splits X ≽ 0 into (n − 2) small 3×3 clique PSD blocks linked by overlap consensus, cutting cost near O(n w⁶)',
      },
      {
        id: 'chordal-drop-psd',
        label: 'Replaces X ≽ 0 with simple elementwise non-negativity Xᵢⱼ ≥ 0 without linking overlapping entries',
      },
      {
        id: 'chordal-svd-gpu',
        label: 'Forces X to be rank-1 via eigenvalue truncation inside every Newton Schur complement factorization',
      },
    ],
    truth: 'chordal-cliques',
    stepSummaries: [
      'Inspect the sparsity graph of a 6×6 banded SDP (edges only for |i − j| ≤ 2): the dense formulation treats all 21 upper-triangular entries as one monolithic 6×6 PSD cone.',
      'Measure the dense IPM scaling wall: at n = 1,000, X has m ≈ 5×10⁵ variables—a dense Schur matrix H ∈ ℝ^{m×m} needs 1 TB RAM and ~10¹⁷ FLOPs per Newton step (O(n⁶) cliff!).',
      'Apply Grone–Johnson–Sá–Wolkowicz chordal decomposition: factor the 6×6 cone into 4 overlapping 3×3 maximal cliques C₁={1,2,3}, C₂={2,3,4}, C₃={3,4,5}, C₄={4,5,6} with overlap equalities.',
      'COSMO / Chordal Victory: at n = 1,000 with clique size w = 3, ADMM decomposes one 1,000×1,000 eigendecomposition into 998 tiny 3×3 eigensolves—over 10¹¹× fewer FLOPs!',
    ],
    verdictSummary:
      'Dense IPM hits O(n⁶) / O(n⁴) memory cliff (~1 TB at n=1,000); chordal decomposition splits into 3×3 clique cones for O(n) scaling.',
    isOkVerdict: true,
  },
};

function computeRobustSocpCurve() {
  // Boundary x2(x1) where x1 + x2 + 0.5*sqrt(x1^2 + x2^2) = 4
  // Solve quadratic for x2 at sampled x1 in [0, 2.666]
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 26; i++) {
    const x1 = (i / 26) * 2.666;
    // (4 - x1 - x2)^2 = 0.25*(x1^2 + x2^2), with x1+x2 <= 4
    // 0.75 x2^2 - 2(4-x1) x2 + (4-x1)^2 - 0.25 x1^2 = 0
    const b = 4 - x1;
    const A = 0.75;
    const B = -2 * b;
    const C = b * b - 0.25 * x1 * x1;
    const disc = B * B - 4 * A * C;
    if (disc >= 0) {
      const x2 = (-B - Math.sqrt(disc)) / (2 * A);
      if (x2 >= 0) pts.push([x1, x2]);
    }
  }
  return pts;
}

const SOCP_BOUNDARY_PTS = computeRobustSocpCurve();

export function ConicDcpSdpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('robust-socp');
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
        '.conic-anim-target',
        { opacity: 0.45, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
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
      title="Interactive Conic & SDP Lab: SOCP, GW MAX-CUT, DCP Rules & Chordal Sparsity"
      badge="Step-0 POE · Conic & SDP"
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

        <div
          className="panel-box"
          style={{
            padding: '0.45rem 0.72rem',
            background: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
            fontSize: '0.76rem',
            color: 'var(--text-muted)',
            lineHeight: 1.45,
          }}
        >
          <strong style={{ color: 'var(--text-secondary)' }}>How to use this lab:</strong> Pick one of the four presets
          above, lock in your best guess under <strong>Predict</strong> at Step 0, then click <strong>Next</strong>{' '}
          through Steps 1–3 to watch the geometry, solver certificate, and verdict unfold.
        </div>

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
            aria-label={`Interactive visualization for ${preset.title}`}
          >
            <rect x="12" y="10" width="496" height="272" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="520" y="10" width="288" height="272" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* PRESET 1: ROBUST SOCP */}
            {presetId === 'robust-socp' && (() => {
              const mapX = (x1: number) => 66 + x1 * 116;
              const mapY = (x2: number) => 246 - x2 * 48;
              const socpPoly = [
                `${mapX(0)},${mapY(0)}`,
                ...SOCP_BOUNDARY_PTS.map(([x1, x2]) => `${mapX(x1).toFixed(1)},${mapY(x2).toFixed(1)}`),
                `${mapX(2.666)},${mapY(0)}`,
              ].join(' ');
              const socpLine = SOCP_BOUNDARY_PTS.map(
                ([x1, x2]) => `${mapX(x1).toFixed(1)},${mapY(x2).toFixed(1)}`
              ).join(' ');

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Nominal Polytope vs. Curved Second-Order Cone (SOC) Set
                  </text>
                  <line x1="50" y1={mapY(0)} x2="478" y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="42" x2={mapX(0)} y2="262" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="482" y={mapY(0) + 4} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
                  <text x={mapX(0) - 14} y="48" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

                  {/* Nominal polytope: 0<=x1<=3, x2>=0, x1+x2<=4 */}
                  <polygon
                    points={`${mapX(0)},${mapY(0)} ${mapX(3)},${mapY(0)} ${mapX(3)},${mapY(1)} ${mapX(0)},${mapY(4)}`}
                    fill="var(--warn-soft)"
                    stroke="var(--warn)"
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                  />
                  <circle cx={mapX(3)} cy={mapY(1)} r="5.5" fill="var(--danger)" />
                  <text x={mapX(3) + 8} y={mapY(1) - 6} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    x_nom=(3,1)
                  </text>

                  {showStep2 && (
                    <g className="conic-anim-target">
                      <polygon points={socpPoly} fill="var(--teal-soft)" stroke="none" />
                      <polyline fill="none" stroke="var(--teal)" strokeWidth="2.4" points={socpLine} />
                      <text x={mapX(1.0)} y={mapY(1.25)} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                        Robust SOCP Set
                      </text>
                    </g>
                  )}

                  {showVerdict && (
                    <g className="conic-anim-target">
                      <circle cx={mapX(2.11)} cy={mapY(0.78)} r="6" fill="var(--ok)" />
                      <text x={mapX(2.11) - 6} y={mapY(0.78) - 10} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        x*_rob=(2.11, 0.78)
                      </text>
                    </g>
                  )}

                  {/* Right Telemetry Panel */}
                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    Conic Reformulation Metrics
                  </text>
                  <rect x="536" y="46" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="64" fontSize="9.3" fontWeight="700" fill="var(--danger)">
                    Nominal LP x_nom = (3.0, 1.0):
                  </text>
                  <text x="548" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Nominal aᵀx = 4.00 (obj = 5.70)
                  </text>
                  <text x="548" y="98" fontSize="8.6" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                    {showStep1 ? 'Worst u: 4.00 + 1.58 = 5.58 > 4!' : 'Step 1 probes worst u ∈ B₂'}
                  </text>

                  <rect x="536" y="124" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--teal)' : 'var(--border)'} />
                  <text x="548" y="142" fontSize="9.3" fontWeight="700" fill="var(--teal)">
                    SOCP Lift (Q³ Lorentz Cone):
                  </text>
                  <text x="548" y="160" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    t = 4 − (x₁ + x₂),  ‖0.5 x‖₂ ≤ t
                  </text>
                  <text x="548" y="178" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    (t, 0.5x₁, 0.5x₂) ∈ Q³ (self-dual)
                  </text>

                  <rect x="536" y="206" width="256" height="62" rx="7" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="224" fontSize="9.3" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                    {showVerdict ? 'Certified Robust Solution:' : 'Awaiting Step 3 Verdict:'}
                  </text>
                  <text x="548" y="242" fontSize="8.5" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                    {showVerdict ? 'x*=(2.11, 0.78), worst LHS = 4.00' : 'Obj trades 5.70 → 4.10 for safety'}
                  </text>
                  <text x="548" y="258" fontSize="8.3" fill="var(--text-muted)">
                    Zero violation across entire ball ‖u‖₂ ≤ 1
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: GW MAX-CUT SDP */}
            {presetId === 'gw-maxcut' && (() => {
              const cx = 256;
              const cy = 158;
              const r = 84;
              // Pentagram SDP embedding: theta_k = 4*pi*k/5 - pi/2
              const verts = Array.from({ length: 5 }, (_, k) => {
                const ang = (4 * Math.PI * k) / 5 - Math.PI / 2;
                return { k, x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang), side: Math.cos(ang - 0.35) >= 0 };
              });
              // Hyperplane angle 0.35 rad (normal vector)
              const hx = Math.cos(0.35 + Math.PI / 2) * 104;
              const hy = Math.sin(0.35 + Math.PI / 2) * 104;

              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Unit-Sphere SDP Vectors (C₅ Pentagram, 144° Edge Angle)
                  </text>
                  <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />

                  {/* C5 Edges */}
                  {verts.map((v, i) => {
                    const nxt = verts[(i + 1) % 5];
                    const cut = showStep2 && v.side !== nxt.side;
                    return (
                      <line
                        key={i}
                        x1={v.x}
                        y1={v.y}
                        x2={nxt.x}
                        y2={nxt.y}
                        stroke={cut ? 'var(--ok)' : showStep2 ? 'var(--danger)' : 'var(--accent)'}
                        strokeWidth={cut ? 2.4 : 1.5}
                        strokeDasharray={showStep2 && !cut ? '3 3' : undefined}
                      />
                    );
                  })}

                  {/* Vectors from origin */}
                  {showStep1 && verts.map((v) => (
                    <line key={`vec-${v.k}`} x1={cx} y1={cy} x2={v.x} y2={v.y} stroke="var(--text-muted)" strokeWidth="1.1" opacity="0.6" />
                  ))}

                  {/* Random hyperplane */}
                  {showStep2 && (
                    <g className="conic-anim-target">
                      <line x1={cx - hx} y1={cy - hy} x2={cx + hx} y2={cy + hy} stroke="var(--purple)" strokeWidth="2.5" strokeDasharray="6 3" />
                      <text x={cx + hx + 8} y={cy + hy} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                        r⊥ hyperplane
                      </text>
                    </g>
                  )}

                  {verts.map((v) => (
                    <g key={`node-${v.k}`}>
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r="11"
                        fill={showStep2 ? (v.side ? 'var(--teal-soft)' : 'var(--warn-soft)') : 'var(--bg-subtle)'}
                        stroke={showStep2 ? (v.side ? 'var(--teal)' : 'var(--warn)') : 'var(--accent)'}
                        strokeWidth="1.8"
                      />
                      <text x={v.x} y={v.y + 3.5} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        v{v.k}
                      </text>
                    </g>
                  ))}

                  {/* Right Telemetry */}
                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    GW Relaxation &amp; Rounding Proof
                  </text>
                  <rect x="536" y="46" width="256" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                  <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                    1. Lift xᵢxⱼ → Xᵢⱼ = vᵢᵀvⱼ (X ≽ 0):
                  </text>
                  <text x="548" y="81" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Drop rank(X)=1 constraint; Xᵢᵢ = 1
                  </text>
                  <text x="548" y="98" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    C₅ True Discrete MAX-CUT = 4 edges
                  </text>

                  <rect x="536" y="122" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--teal)' : 'var(--border)'} />
                  <text x="548" y="140" fontSize="9.2" fontWeight="700" fill="var(--teal)">
                    2. SDP Optimum (Pentagram 144°):
                  </text>
                  <text x="548" y="158" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    vᵢᵀvⱼ = cos(144°) = −0.8090
                  </text>
                  <text x="548" y="175" fontSize="8.4" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--teal)' : 'var(--text-muted)'}>
                    {showStep1 ? 'SDP Value = 5×0.9045 = 4.5225' : 'Awaiting Step 1 SDP solve'}
                  </text>

                  <rect x="536" y="204" width="256" height="64" rx="7" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="222" fontSize="9.2" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                    3. Hyperplane Rounding Ratio:
                  </text>
                  <text x="548" y="240" fontSize="8.4" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                    {showStep2 ? '4 edges cut / 4.5225 = 0.8845' : 'P(cut edge) = θ/π = 0.80'}
                  </text>
                  <text x="548" y="256" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Worst-case floor α_GW = 0.87856
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: DCP RULES */}
            {presetId === 'dcp-rules' && (
              <>
                <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  DCP AST Verification: Invalid Nested vs. Canonical SOCP
                </text>

                {/* Left Bad AST */}
                <rect x="28" y="48" width="222" height="218" rx="8" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="139" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
                  A. sqrt(sum_squares(x) + 1)
                </text>
                <rect x="52" y="84" width="174" height="36" rx="6" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--danger)' : 'var(--border)'} />
                <text x="139" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">sqrt(·)</text>
                <text x="139" y="113" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showStep1 ? 'CONCAVE, nondecreasing' : 'Outer atom'}
                </text>
                <line x1="139" y1="120" x2="139" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
                <rect x="44" y="142" width="190" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
                <text x="139" y="159" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">sum_squares(x) + 1</text>
                <text x="139" y="172" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">CONVEX inner arg</text>
                <line x1="139" y1="180" x2="139" y2="202" stroke="var(--border-strong)" strokeWidth="1.5" />
                <rect x="78" y="202" width="122" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="139" y="220" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">x (AFFINE)</text>
                {showStep1 && (
                  <text x="139" y="254" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    DCPError: concave(convex)!
                  </text>
                )}

                {/* Right Good AST */}
                <rect x="270" y="48" width="222" height="218" rx="8" fill="var(--bg-subtle)" stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="381" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
                  B. norm2(hstack([x, 1]))
                </text>
                <rect x="294" y="84" width="174" height="36" rx="6" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok)' : 'var(--border)'} />
                <text x="381" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">norm2(·)</text>
                <text x="381" y="113" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showStep2 ? 'CONVEX atom (SOCP)' : 'Outer atom'}
                </text>
                <line x1="381" y1="120" x2="381" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
                <rect x="294" y="142" width="174" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
                <text x="381" y="159" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">hstack([x, 1])</text>
                <text x="381" y="172" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">AFFINE inner arg</text>
                <line x1="381" y1="180" x2="381" y2="202" stroke="var(--border-strong)" strokeWidth="1.5" />
                <rect x="320" y="202" width="122" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="381" y="220" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">x, 1 (AFFINE)</text>
                {showStep2 && (
                  <text x="381" y="254" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    VALID: convex(affine) → Qⁿ⁺²
                  </text>
                )}

                {/* Right Panel */}
                <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  CVXPY Lowering Pipeline
                </text>
                <rect x="536" y="46" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  DCP Composition Law:
                </text>
                <text x="548" y="81" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  h(g) convex if: h convex AND
                </text>
                <text x="548" y="98" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  (h↑ &amp; g convex) OR (h↓ &amp; g concave)
                </text>

                <rect x="536" y="124" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="548" y="142" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                  Epigraph Conic Lowering:
                </text>
                <text x="548" y="160" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  min t  s.t.  (t, x, 1) ∈ Qⁿ⁺²
                </text>
                <text x="548" y="178" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Emits sparse (A, b, c, K) → Clarabel
                </text>

                <rect x="536" y="206" width="256" height="62" rx="7" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--warn-border)' : 'var(--border)'} />
                <text x="548" y="224" fontSize="9.2" fontWeight="700" fill={showVerdict ? 'var(--warn)' : 'var(--text-muted)'}>
                  Why Not Check Hessians?
                </text>
                <text x="548" y="242" fontSize="8.2" fill="var(--text-secondary)">
                  Numerical Hessian tests fail on nonsmooth
                </text>
                <text x="548" y="257" fontSize="8.2" fill="var(--text-secondary)">
                  kinks; DCP proves global convexity!
                </text>
              </>
            )}

            {/* PRESET 4: CHORDAL SDP CLIFF */}
            {presetId === 'chordal-sdp' && (() => {
              const cell = 28;
              const startX = 48;
              const startY = 72;
              return (
                <>
                  <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    6×6 Banded Sparsity (w=3) → 4 Overlapping 3×3 Cliques
                  </text>

                  {/* 6x6 Sparsity Pattern */}
                  <text x="132" y="58" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Matrix X (|i−j| ≤ 2)
                  </text>
                  {Array.from({ length: 6 }, (_, r) =>
                    Array.from({ length: 6 }, (_, c) => {
                      const nz = Math.abs(r - c) <= 2;
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={startX + c * cell}
                          y={startY + r * cell}
                          width={cell - 2}
                          height={cell - 2}
                          rx="3"
                          fill={nz ? (showStep2 ? 'var(--teal-soft)' : 'var(--accent-soft)') : 'var(--bg-subtle)'}
                          stroke={nz ? (showStep2 ? 'var(--teal)' : 'var(--accent)') : 'var(--border)'}
                          strokeWidth="1"
                        />
                      );
                    })
                  )}
                  <text x="132" y="258" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Dense IPM ignores zeros: O(n⁶)
                  </text>

                  {/* Chordal Clique Chain */}
                  {showStep2 && (
                    <g className="conic-anim-target">
                      <text x="368" y="58" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Chordal Clique Tree (COSMO)
                      </text>
                      {[
                        { label: 'C₁={1,2,3} ≽ 0', y: 76 },
                        { label: 'C₂={2,3,4} ≽ 0', y: 124 },
                        { label: 'C₃={3,4,5} ≽ 0', y: 172 },
                        { label: 'C₄={4,5,6} ≽ 0', y: 220 },
                      ].map((blk, i) => (
                        <g key={blk.label}>
                          <rect x="280" y={blk.y} width="176" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
                          <text x="368" y={blk.y + 20} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                            {blk.label}
                          </text>
                          {i < 3 && (
                            <line x1="368" y1={blk.y + 32} x2="368" y2={blk.y + 48} stroke="var(--purple)" strokeWidth="2" strokeDasharray="3 2" />
                          )}
                        </g>
                      ))}
                    </g>
                  )}

                  {/* Right Scaling Panel */}
                  <text x="536" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    Scaling at n = 1,000 (w = 3)
                  </text>
                  <rect x="536" y="46" width="256" height="68" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="548" y="64" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                    Dense Interior-Point SDP:
                  </text>
                  <text x="548" y="81" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    m ≈ 500,500 Schur vars → O(n⁴) RAM
                  </text>
                  <text x="548" y="98" fontSize="8.4" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                    {showStep1 ? '~1–2 TB Schur RAM; O(n⁶) ~10¹⁷ ops!' : 'Step 1 measures dense Schur size'}
                  </text>

                  <rect x="536" y="124" width="256" height="72" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="142" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                    Chordal ADMM (COSMO):
                  </text>
                  <text x="548" y="160" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    998 × (3×3) PSD projections + QDLDL
                  </text>
                  <text x="548" y="178" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Overlap entries synced via ADMM z
                  </text>

                  <rect x="536" y="206" width="256" height="62" rx="7" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="548" y="224" fontSize="9.2" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                    Exact Equivalence Theorem:
                  </text>
                  <text x="548" y="242" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Partial symmetric X completes to
                  </text>
                  <text x="548" y="257" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    X ≽ 0 iff every clique C_k ≽ 0!
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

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
                      : `Your guess differed: "${chosenOptionLabel.slice(0, 64)}${chosenOptionLabel.length > 64 ? '…' : ''}"`}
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
