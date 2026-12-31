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
  | 'einsum-attention'
  | 'cp-degeneracy'
  | 'hosvd-tucker'
  | 'tt-bond-cliff';

type PredictionChoice =
  | 'assoc-drops-n2-to-nd2'
  | 'cp-diverges-tucker-closed'
  | 'hosvd-sqrt3-bound'
  | 'tt-bond-cliff-at-r2';

interface MetricBar {
  label: string;
  valueText: string;
  pct: number;
  tone: 'ok' | 'warn' | 'danger' | 'accent' | 'purple';
}

interface TensorLabPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  tensorShapeLabel: string;
  costSummary: string;
  errorSummary: string;
  isWarning: boolean;
  mode: 'einsum-tree' | 'cp-vs-tucker' | 'hosvd-modes' | 'tt-mps-chain';
  bars: MetricBar[];
  witnessFormula: string;
  verdictSummary: string;
  questionStem: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, TensorLabPreset> = {
  'einsum-attention': {
    id: 'einsum-attention',
    title: 'Contraction Path Cliff: Kernelized Attention φ(Q) φ(K)ᵀ V (N = 8,192, d = 64)',
    shortLabel: '1. Einsum Path Cliff',
    tensorShapeLabel: 'Q, K, V ∈ ℝ^{8192×64} · einsum("nd,md,mv->nv")',
    costSummary: 'Left-to-right: 4.29B FLOPs · 268 MB | Right-to-left: 67.1M FLOPs · 16 KB',
    errorSummary: 'Algebraically identical (0.00% approximation error) — 64× speedup!',
    isWarning: true,
    mode: 'einsum-tree',
    bars: [
      { label: 'Naive (QKᵀ)V FLOPs', valueText: '8.59 GFLOPs (2N²d)', pct: 96, tone: 'danger' },
      { label: 'Optimal Q(KᵀV) FLOPs', valueText: '67.1 MFLOPs (2Nd²)', pct: 12, tone: 'ok' },
      { label: 'Naive Peak Buffer', valueText: '268 MB (8192×8192)', pct: 94, tone: 'danger' },
      { label: 'Optimal Peak Buffer', valueText: '16.4 KB (64×64)', pct: 6, tone: 'ok' },
    ],
    witnessFormula:
      'FLOPs[(QKᵀ)V] = 2N²d = 2(8192)²(64) = 8.59×10⁹ vs. FLOPs[Q(KᵀV)] = 2Nd² = 2(8192)(64)² = 6.71×10⁷ (N/d = 128×!) ',
    verdictSummary:
      'By matrix/einsum associativity, contracting the long sequence index m first to form KᵀV ∈ ℝ^{64×64} avoids materializing the N×N matrix, cutting FLOPs by N/d = 128× and intermediate RAM by 16,384×.',
    questionStem:
      'For N = 8,192 tokens and head dimension d = 64, predict how changing the einsum contraction tree of "nd,md,mv->nv" from (QKᵀ)V to Q(KᵀV) changes FLOPs and intermediate buffer memory:',
    truth: 'assoc-drops-n2-to-nd2',
    stepSummaries: [
      'Inspect the hypergraph for einsum("nd,md,mv->nv") with N = 8,192 and d = 64. Predict the FLOP & memory ratio between the two binary contraction trees.',
      'Tree A (Naive left-to-right): contracts index d first, materializing an 8,192 × 8,192 attention matrix (268 MB in FP32, 8.59 GFLOPs total).',
      'Tree B (Optimal right-to-left): contracts sequence index m first, forming KᵀV ∈ ℝ^{64×64} (only 16.4 KB in SRAM!), then multiplying by Q in 67.1 MFLOPs.',
      'Verdict confirmed: associativity leaves the exact output unchanged while dropping complexity from O(N²d) to O(Nd²) and eliminating the O(N²) HBM memory bottleneck.',
    ],
  },
  'cp-degeneracy': {
    id: 'cp-degeneracy',
    title: 'De Silva–Lim Ill-Posedness: Rank-2 CP Approximating a Rank-3 Boundary Tensor',
    shortLabel: '2. CP Degeneracy',
    tensorShapeLabel: '𝒳 = e₁∘e₂∘e₁ + e₂∘e₁∘e₁ + e₁∘e₁∘e₂ ∈ ℝ^{2×2×2}',
    costSummary: 'Best rank-2 CP does NOT exist! | Tucker (2,2,2) exact & closed',
    errorSummary: 'ALS factor norms explode ‖a_r‖ → ∞ while error → 0⁺ infinitely slowly',
    isWarning: true,
    mode: 'cp-vs-tucker',
    bars: [
      { label: 'CP ALS Step 10 ‖A‖_F', valueText: '14.2 (growing)', pct: 42, tone: 'warn' },
      { label: 'CP ALS Step 500 ‖A‖_F', valueText: '1,840 (diverging!)', pct: 95, tone: 'danger' },
      { label: 'CP Reconstruction Err', valueText: '0.008 → 0⁺ (never hits 0)', pct: 26, tone: 'accent' },
      { label: 'Tucker (2,2,2) ‖U‖₂', valueText: '1.000 (orthonormal!)', pct: 15, tone: 'ok' },
    ],
    witnessFormula:
      '𝒳_n = n(e₁+e₂/n)∘(e₁+e₂/n)∘(e₁+e₂/n) − n(e₁∘e₁∘e₁) → 𝒳 as n→∞, yet rank(𝒳_n)=2 and rank(𝒳)=3!',
    verdictSummary:
      'Unlike matrices (where Eckart–Young guarantees best rank-r approximations exist), tensors of CP rank ≤ 2 do NOT form a closed set: ALS chases opposing diverging rank-1 terms ("swamp" degeneracy), whereas Tucker constrains U⁽ⁿ⁾ to the compact Stiefel manifold.',
    questionStem:
      'You run Alternating Least Squares (ALS) to fit a rank-2 CP decomposition to the 2×2×2 boundary tensor 𝒳 = e₁∘e₂∘e₁ + e₂∘e₁∘e₁ + e₁∘e₁∘e₂ (which has true CP rank 3). What happens?',
    truth: 'cp-diverges-tucker-closed',
    stepSummaries: [
      'Inspect the symmetric boundary tensor 𝒳 ∈ ℝ^{2×2×2} (true CP rank 3) and predict what happens when fitting a rank-2 CP model via ALS vs. Tucker.',
      'Step 10 of CP-ALS: two rank-1 components align nearly antiparallel along e₁∘e₁∘e₁ with opposite signs and growing magnitude ±n.',
      'Step 500 of CP-ALS: factor norms explode toward ∞ while cancellation loses float64 digits—because 𝒳 lies on the closure boundary of rank-2 tensors without attaining rank 2!',
      'Verdict confirmed: De Silva–Lim (2008) proves best low-rank CP approximations can fail to exist; constraining factors to orthonormal bases (Tucker/HOSVD) or TT cores restores compactness.',
    ],
  },
  'hosvd-tucker': {
    id: 'hosvd-tucker',
    title: 'HOSVD / Tucker-3 Compression: 64 × 64 × 64 Tensor → Core (8 × 8 × 8)',
    shortLabel: '3. HOSVD / Tucker',
    tensorShapeLabel: '𝒳 ∈ ℝ^{64×64×64} (262,144 entries) → 𝒢 ∈ ℝ^{8×8×8} + 3×U ∈ ℝ^{64×8}',
    costSummary: '262,144 → 2,048 floats (128× smaller) · ST-HOSVD 1.9× faster',
    errorSummary: 'Actual Err 0.041 ≤ √3 · Best Tucker Err (0.036 × 1.732 = 0.062)',
    isWarning: false,
    mode: 'hosvd-modes',
    bars: [
      { label: 'Dense Tensor 𝒳', valueText: '262,144 floats (1.05 MB)', pct: 98, tone: 'danger' },
      { label: 'Tucker (8,8,8) Params', valueText: '2,048 floats (8.2 KB)', pct: 8, tone: 'ok' },
      { label: 'HOSVD Relative Err', valueText: '4.1% (≤ √3 bound)', pct: 24, tone: 'accent' },
      { label: 'Best Tucker (HOOI)', valueText: '3.6% (iterative opt)', pct: 20, tone: 'purple' },
    ],
    witnessFormula:
      '‖𝒳 − 𝒳̂_HOSVD‖_F² ≤ Σ_{n=1}³ Σ_{i>R_n} (σ_i^{(n)})² ⇒ ‖𝒳 − 𝒳̂_HOSVD‖_F ≤ √3 ‖𝒳 − 𝒳*‖_F',
    verdictSummary:
      'HOSVD takes top-Rₙ left singular vectors of each mode unfolding X_(n) in one pass (zero iteration), guaranteeing error within √N = √3 ≈ 1.732× of the globally optimal Tucker approximation.',
    questionStem:
      'For a 3rd-order tensor 𝒳 ∈ ℝ^{64×64×64} compressed to multilinear rank (8, 8, 8) by one-pass HOSVD (discarding singular values with tail energy εₙ per mode), what guarantee holds?',
    truth: 'hosvd-sqrt3-bound',
    stepSummaries: [
      'Inspect the 64×64×64 tensor (262,144 floats) and predict the compression size and approximation error guarantee of one-pass HOSVD to (8, 8, 8).',
      'Mode unfoldings X_(1), X_(2), X_(3) ∈ ℝ^{64×4096} are truncated to orthonormal U⁽ⁿ⁾ ∈ ℝ^{64×8} (total factor size 3 × 512 = 1,536 floats).',
      'Projecting onto the bases gives core 𝒢 = 𝒳 ×₁ U⁽¹⁾ᵀ ×₂ U⁽²⁾ᵀ ×₃ U⁽³⁾ᵀ ∈ ℝ^{8×8×8} (512 floats). Total: 2,048 floats (128× compression!).',
      'Verdict confirmed: HOSVD satisfies the quasi-optimal √3 bound in one deterministic SVD pass; optional HOOI iterations polish 4.1% error down to 3.6%.',
    ],
  },
  'tt-bond-cliff': {
    id: 'tt-bond-cliff',
    title: 'Tensor Train (TT / MPS) Bond-Dimension Entanglement Cliff (d = 8, n = 4)',
    shortLabel: '4. TT / MPS Cliff',
    tensorShapeLabel: '𝒳 ∈ ℝ^{4⁸} (65,536 entries) · Tucker R=4 takes 65,664 vs. TT r=4 takes 352!',
    costSummary: 'TT O(d n r²) = 352 floats (186× compression) | Cliff when r < Schmidt rank!',
    errorSummary: 'r = 4: 0.2% error | r = 2 (below Schmidt rank 4): 38.5% cliff!',
    isWarning: true,
    mode: 'tt-mps-chain',
    bars: [
      { label: 'Dense / Tucker (R=4, d=8)', valueText: '65,536 floats (4⁸ blowup)', pct: 98, tone: 'danger' },
      { label: 'TT (r=4) Storage', valueText: '352 floats (186× smaller)', pct: 9, tone: 'ok' },
      { label: 'TT-SVD Error (r=4)', valueText: '0.2% (captures Schmidt)', pct: 6, tone: 'ok' },
      { label: 'TT-SVD Error (r=2 Cliff)', valueText: '38.5% (entanglement cut!)', pct: 76, tone: 'danger' },
    ],
    witnessFormula:
      'Params(TT) = 2nr + (d−2)nr² = 2(4)(4) + 6(4)(16) = 416 → (352 w/ boundary rank 2) vs. Tucker R⁸ = 4⁸ = 65,536',
    verdictSummary:
      'Tensor Train replaces the d-dimensional Tucker core with a 1D chain of 3D cores (r_{k-1} × n × r_k), reducing exponential O(Rᵈ) storage to O(d n r²)—but cutting bond dimension r below the bipartition Schmidt rank causes an abrupt accuracy cliff.',
    questionStem:
      'On an 8-mode tensor 𝒳 ∈ ℝ^{4⁸} with bipartition Schmidt rank 4 across the middle cut, compare Tucker (R=4) vs. Tensor Train (TT) at bond dimension r=4 and r=2:',
    truth: 'tt-bond-cliff-at-r2',
    stepSummaries: [
      'Inspect the 8-mode tensor (4⁸ = 65,536 entries) and predict how Tensor Train (MPS) storage and accuracy behave at bond dimension r = 4 vs. r = 2.',
      'TT-SVD sweeps left-to-right: reshaping X into (n₁…n_k) × (n_{k+1}…n_d) and keeping top-r singular vectors keeps every core ≤ 4 × 4 × 4.',
      'At r = 4 (matching Schmidt rank), TT uses ~352–416 parameters with 0.2% error, whereas Tucker (R=4) still stores a 4⁸ = 65,536 core! Dropping to r = 2 severs active Schmidt modes across the middle bond, jumping error to 38.5%.',
      'Verdict confirmed: TT cures Tucker’s exponential O(Rᵈ) curse of dimensionality to O(d n r²), provided bond dimension r ≥ entanglement Schmidt rank across every cut.',
    ],
  },
};

const PREDICTION_OPTIONS: Record<PresetId, { id: PredictionChoice; label: string }[]> = {
  'einsum-attention': [
    {
      id: 'assoc-drops-n2-to-nd2',
      label: 'FLOPs drop 128× (O(N²d) → O(Nd²)) and intermediate RAM drops from 268 MB to 16.4 KB with exact output',
    },
    {
      id: 'cp-diverges-tucker-closed',
      label: 'Both contraction trees perform identical O(N²d) FLOPs; einsum only saves Python loop overhead',
    },
    {
      id: 'hosvd-sqrt3-bound',
      label: 'Right-to-left Q(KᵀV) introduces √N approximation error because indices are reordered',
    },
  ],
  'cp-degeneracy': [
    {
      id: 'cp-diverges-tucker-closed',
      label: 'CP-ALS factor norms diverge toward ∞ as rank-1 terms try to cancel, whereas Tucker Stiefel bases stay bounded (‖U‖₂ = 1)',
    },
    {
      id: 'assoc-drops-n2-to-nd2',
      label: 'CP-ALS converges monotonically to the unique global best rank-2 approximation by Eckart–Young',
    },
    {
      id: 'tt-bond-cliff-at-r2',
      label: 'CP rank and multilinear rank are always equal for 2×2×2 tensors, so error drops to zero in 2 steps',
    },
  ],
  'hosvd-tucker': [
    {
      id: 'hosvd-sqrt3-bound',
      label: 'Compresses 262,144 → 2,048 floats (128×) with guaranteed error ≤ √3 · ‖𝒳 − 𝒳*‖_F in one SVD pass per mode',
    },
    {
      id: 'cp-diverges-tucker-closed',
      label: 'HOSVD guarantees the exact global minimum error equal to HOOI without any √N factor',
    },
    {
      id: 'tt-bond-cliff-at-r2',
      label: 'Tucker stores only 3 × 64 × 8 = 1,536 floats with zero core tensor needed',
    },
  ],
  'tt-bond-cliff': [
    {
      id: 'tt-bond-cliff-at-r2',
      label: 'Tucker R=4 still explodes to 4⁸ = 65,536 core params; TT(r=4) needs ~352–416 params at 0.2% err, while r=2 hits a 38.5% entanglement cliff',
    },
    {
      id: 'hosvd-sqrt3-bound',
      label: 'TT error decays smoothly linearly as 1/r regardless of bipartition Schmidt rank',
    },
    {
      id: 'assoc-drops-n2-to-nd2',
      label: 'Tucker always uses fewer parameters than Tensor Train when d ≥ 6 because core factors are orthonormal',
    },
  ],
};

export function TensorEinsumDecompLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('einsum-attention');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current) return;
      const targets = svgRef.current.querySelectorAll('.tensor-anim-node');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0.35, y: 4 },
        { opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { scope: svgRef, dependencies: [presetId, step, reducedMotion] }
  );

  const handleSelectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const handleReset = () => {
    setStep(0);
    setPrediction(null);
  };

  const stepLabels = [
    '0. Inspect & Predict',
    preset.mode === 'einsum-tree'
      ? '1. Naive (QKᵀ)V'
      : preset.mode === 'cp-vs-tucker'
      ? '1. Early ALS'
      : preset.mode === 'hosvd-modes'
      ? '1. Mode-n SVDs'
      : '1. Left-to-Right Sweeps',
    preset.mode === 'einsum-tree'
      ? '2. Optimal Q(KᵀV)'
      : preset.mode === 'cp-vs-tucker'
      ? '2. Norm Explosion'
      : preset.mode === 'hosvd-modes'
      ? '2. Core Projection'
      : '2. r=4 vs r=2 Cliff',
    '3. Verdict & Witness',
  ];

  const isPredictionCorrect = prediction === preset.truth;

  return (
    <CustomLab
      title="TensorEinsumDecompLab — Contraction Paths, De Silva–Lim, HOSVD & Tensor Train"
      badge="Interactive Lab"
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
          <span className="slide-counter">Step {step} / 3</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Preset Selector */}
      <div className="step-pills">
        {(Object.keys(PRESETS) as PresetId[]).map((id) => {
          const item = PRESETS[id];
          return (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => handleSelectPreset(id)}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Step Selector */}
      <div className="step-pills">
        {stepLabels.map((lbl, idx) => (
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

      {/* Step 0 Prediction Banner (POE Gate) */}
      <div className={`lab-banner ${preset.isWarning && step >= 2 ? 'lab-banner--warn' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong style={{ fontSize: '0.85rem' }}>{preset.title}</strong>
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              {preset.tensorShapeLabel}
            </span>
          </div>

          {step === 0 ? (
            <>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {preset.questionStem}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.15rem' }}>
                {PREDICTION_OPTIONS[presetId].map((opt) => {
                  const chosen = prediction === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`step-btn ${chosen ? 'active' : ''}`}
                      style={{ textAlign: 'left', height: 'auto', padding: '0.4rem 0.65rem', whiteSpace: 'normal' }}
                      onClick={() => setPrediction(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {prediction !== null && (
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: isPredictionCorrect ? 'var(--ok)' : 'var(--warn)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    marginTop: '0.15rem',
                  }}
                >
                  {isPredictionCorrect ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                  <span>
                    {isPredictionCorrect
                      ? 'Prediction locked and verified — advance through Steps 1–3 to inspect the math.'
                      : 'Prediction recorded — advance to Step 1–3 to observe why the actual scaling diverges.'}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
              <strong>Step {step}:</strong> {preset.stepSummaries[step]}
            </div>
          )}
        </div>
      </div>

      {/* Main 2-column Diagnostic Grid */}
      <div className="lab-grid-2">
        {/* Left: SVG Geometry / Contraction Graph */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            {preset.mode === 'einsum-tree'
              ? 'Contraction Tree Comparison: (QKᵀ)V vs. Q(KᵀV)'
              : preset.mode === 'cp-vs-tucker'
              ? 'Rank-2 CP Norm Divergence vs. Stiefel Tucker Closure'
              : preset.mode === 'hosvd-modes'
              ? 'HOSVD Mode-n Singular Value Truncation & Core 𝒢'
              : 'Tensor Train (MPS) Chain & Schmidt Bond-Dimension Cut'}
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 420 248"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            <defs>
              <marker id="te-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="te-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="te-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {preset.mode === 'einsum-tree' && (
              <>
                {/* Left tree: Naive (QK^T)V */}
                <rect
                  x="10"
                  y="10"
                  width="192"
                  height="226"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke={step >= 1 ? 'var(--danger)' : 'var(--border)'}
                  strokeWidth={step === 1 ? '2' : '1.2'}
                />
                <text x="106" y="30" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                  Tree A: (Q Kᵀ) V [Naive]
                </text>

                <g className="tensor-anim-node">
                  <rect x="22" y="44" width="52" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="48" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    Q[n,d]
                  </text>
                  <rect x="86" y="44" width="52" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="112" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    K[m,d]
                  </text>
                  <rect x="144" y="44" width="48" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="168" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    V[m,v]
                  </text>
                </g>

                {step >= 1 && (
                  <g className="tensor-anim-node">
                    <line x1="48" y1="72" x2="78" y2="104" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#te-arr-danger)" />
                    <line x1="112" y1="72" x2="86" y2="104" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#te-arr-danger)" />
                    <rect x="26" y="106" width="112" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x="82" y="122" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      S[n,m] = 8192×8192
                    </text>
                    <text x="82" y="135" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
                      268 MB HBM blowup!
                    </text>

                    <line x1="92" y1="142" x2="120" y2="168" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#te-arr-danger)" />
                    <line x1="168" y1="72" x2="134" y2="168" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#te-arr-danger)" />
                    <rect x="64" y="170" width="124" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
                    <text x="126" y="190" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
                      Out[n,v] · 8.59 GFLOPs
                    </text>
                  </g>
                )}

                {/* Right tree: Optimal Q(K^T V) */}
                <rect
                  x="218"
                  y="10"
                  width="192"
                  height="226"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke={step >= 2 ? 'var(--ok)' : 'var(--border)'}
                  strokeWidth={step >= 2 ? '2' : '1.2'}
                />
                <text x="314" y="30" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                  Tree B: Q (Kᵀ V) [Optimal]
                </text>

                <g className="tensor-anim-node">
                  <rect x="228" y="44" width="48" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="252" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    Q[n,d]
                  </text>
                  <rect x="284" y="44" width="52" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="310" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    K[m,d]
                  </text>
                  <rect x="344" y="44" width="52" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                  <text x="370" y="61" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                    V[m,v]
                  </text>
                </g>

                {step >= 2 && (
                  <g className="tensor-anim-node">
                    <line x1="310" y1="72" x2="334" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#te-arr-ok)" />
                    <line x1="370" y1="72" x2="346" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#te-arr-ok)" />
                    <rect x="284" y="106" width="114" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                    <text x="341" y="122" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      C[d,v] = 64×64
                    </text>
                    <text x="341" y="135" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                      16.4 KB fits in SRAM!
                    </text>

                    <line x1="252" y1="72" x2="294" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#te-arr-ok)" />
                    <line x1="334" y1="142" x2="310" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#te-arr-ok)" />
                    <rect x="242" y="170" width="134" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
                    <text x="309" y="190" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Out[n,v] · 67.1 MFLOPs
                    </text>
                  </g>
                )}

                {step === 0 && (
                  <text x="210" y="150" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Lock prediction above, then step to reveal contraction trees
                  </text>
                )}
              </>
            )}

            {preset.mode === 'cp-vs-tucker' && (
              <>
                <rect x="12" y="12" width="396" height="224" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Axes */}
                <line x1="56" y1="192" x2="388" y2="192" stroke="var(--border-strong)" strokeWidth="1.4" />
                <line x1="56" y1="36" x2="56" y2="192" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="224" y="212" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  ALS / Iteration Step (0 → 500)
                </text>
                <text x="34" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 34 114)">
                  Factor Norm ‖A‖
                </text>

                {/* Tucker stable flat line */}
                <line x1="60" y1="176" x2="376" y2="176" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" />
                <text x="282" y="168" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Tucker Stiefel ‖U⁽ⁿ⁾‖₂ = 1.0 (closed)
                </text>

                {/* CP ALS curve depending on step */}
                {step >= 1 && (
                  <path
                    className="tensor-anim-node"
                    d={
                      step === 1
                        ? 'M 60 174 Q 115 168 165 138'
                        : 'M 60 174 Q 160 165 235 120 T 376 42'
                    }
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="2.5"
                  />
                )}
                {step >= 2 && (
                  <g className="tensor-anim-node">
                    <circle cx="376" cy="42" r="4.5" fill="var(--danger)" />
                    <rect x="190" y="42" width="182" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
                    <text x="281" y="60" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      CP Swamp: ‖a_r‖ → ∞
                    </text>
                    <text x="281" y="75" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      Rank-2 set is NOT closed!
                    </text>
                  </g>
                )}
                {step === 0 && (
                  <text x="224" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Step forward to watch rank-2 CP norms diverge vs. Tucker
                  </text>
                )}
              </>
            )}

            {preset.mode === 'hosvd-modes' && (
              <>
                {/* 3 Mode Unfolding SVD boxes */}
                <rect x="12" y="12" width="396" height="224" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="210" y="30" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  Mode-n Singular Spectrum & Core Projection (64³ → 8³)
                </text>

                {[
                  { label: 'Mode 1: X_(1)', x: 24, tail: 'ε₁ = 0.023', color: 'var(--accent)' },
                  { label: 'Mode 2: X_(2)', x: 152, tail: 'ε₂ = 0.024', color: 'var(--purple)' },
                  { label: 'Mode 3: X_(3)', x: 280, tail: 'ε₃ = 0.024', color: 'var(--ok)' },
                ].map((m) => (
                  <g key={m.label} className="tensor-anim-node">
                    <rect x={m.x} y="44" width="116" height="84" rx="6" fill="var(--bg-elevated)" stroke={m.color} />
                    <text x={m.x + 58} y="61" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={m.color}>
                      {m.label}
                    </text>
                    {/* Mini singular value bars */}
                    {[38, 28, 19, 13, 6, 3].map((h, i) => (
                      <rect
                        key={i}
                        x={m.x + 14 + i * 15}
                        y={108 - h}
                        width="10"
                        height={h}
                        rx="2"
                        fill={i < 4 ? m.color : 'var(--danger)'}
                        opacity={step >= 1 && i >= 4 ? 0.35 : 0.9}
                      />
                    ))}
                    <text x={m.x + 58} y="121" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {step >= 1 ? `Keep 8 · ${m.tail}` : '64 singular values'}
                    </text>
                  </g>
                ))}

                {step >= 2 && (
                  <g className="tensor-anim-node">
                    <line x1="82" y1="128" x2="176" y2="156" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#te-arr-acc)" />
                    <line x1="210" y1="128" x2="210" y2="156" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#te-arr-acc)" />
                    <line x1="338" y1="128" x2="244" y2="156" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#te-arr-acc)" />
                    <rect x="64" y="158" width="292" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                    <text x="210" y="177" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Core 𝒢 ∈ ℝ⁸ˣ⁸ˣ⁸ (512) + Bases (1,536) = 2,048 floats
                    </text>
                    <text x="210" y="195" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      Err ≤ √(ε₁² + ε₂² + ε₃²) = 0.041 ≤ √3 · Err_best
                    </text>
                    <text x="210" y="210" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                      128× compression in one deterministic SVD pass!
                    </text>
                  </g>
                )}
              </>
            )}

            {preset.mode === 'tt-mps-chain' && (
              <>
                <rect x="12" y="12" width="396" height="224" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="210" y="30" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
                  Tensor Train (MPS) 1D Core Chain: 𝒳 ∈ ℝ⁴⁸ (d=8, n=4)
                </text>

                {/* 6 visible TT cores connected by bond links */}
                {[0, 1, 2, 3, 4, 5].map((k) => {
                  const cx = 42 + k * 66;
                  const isMiddleCut = k === 2;
                  return (
                    <g key={k} className="tensor-anim-node">
                      <circle
                        cx={cx}
                        cy={84}
                        r={16}
                        fill="var(--bg-elevated)"
                        stroke={step >= 2 && isMiddleCut ? 'var(--danger)' : 'var(--accent)'}
                        strokeWidth="1.6"
                      />
                      <text x={cx} y={87} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        G_{k + 1}
                      </text>
                      {/* Physical leg i_k */}
                      <line x1={cx} y1={100} x2={cx} y2={122} stroke="var(--text-muted)" strokeWidth="1.5" />
                      <text x={cx} y={133} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        n=4
                      </text>
                      {/* Bond link to next */}
                      {k < 5 && (
                        <>
                          <line
                            x1={cx + 16}
                            y1={84}
                            x2={cx + 50}
                            y2={84}
                            stroke={step >= 2 && isMiddleCut ? 'var(--danger)' : 'var(--ok)'}
                            strokeWidth={step >= 2 && isMiddleCut ? '2.6' : '2'}
                            strokeDasharray={step >= 2 && isMiddleCut ? '3 2' : undefined}
                          />
                          <text
                            x={cx + 33}
                            y={76}
                            textAnchor="middle"
                            fontSize="7.5"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={step >= 2 && isMiddleCut ? 'var(--danger)' : 'var(--ok)'}
                          >
                            {step >= 2 && isMiddleCut ? 'r=2!' : 'r=4'}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}

                <rect x="26" y="150" width="368" height="72" rx="7" fill="var(--bg-elevated)" stroke={step >= 2 ? 'var(--danger)' : 'var(--border)'} />
                <text x="210" y="170" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--ok)'}>
                  {step === 0
                    ? 'Tucker (R=4, d=8): 4⁸ = 65,536 core params vs. TT(r=4): 352 params'
                    : step === 1
                    ? 'Sequential TT-SVD preserves all 4 Schmidt values per cut (0.2% err)'
                    : 'Cutting middle bond r=4 → r=2 drops 2 active Schmidt modes → 38.5% CLIFF!'}
                </text>
                <text x="210" y="190" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Global Error Bound: ‖𝒳 − 𝒳̂_TT‖_F ≤ √(Σ ε_k²) across cuts k=1…d−1
                </text>
                <text x="210" y="208" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Storage: O(d n r²) avoids O(nᵈ) and O(Rᵈ) curse of dimensionality
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Right: Metrics, Witness Formula & Verdict */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Complexity, Memory &amp; Error Diagnostics
          </div>

          <div className="kv-list" style={{ marginBottom: '0.75rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Cost / Memory:</span>
              <span className="mono" style={{ fontWeight: 600, fontSize: '0.78rem', textAlign: 'right' }}>
                {preset.costSummary}
              </span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Error / Stability:</span>
              <span className="mono" style={{ fontWeight: 600, fontSize: '0.78rem', textAlign: 'right' }}>
                {preset.errorSummary}
              </span>
            </div>
          </div>

          <div className="metric-bars" style={{ marginBottom: '0.75rem' }}>
            {preset.bars.map((bar) => (
              <div key={bar.label} className="metric-row">
                <div>
                  <div className="metric-label">{bar.label}</div>
                </div>
                <div className="metric-track">
                  <div
                    className="metric-fill"
                    style={{
                      width: `${step === 0 ? 12 : bar.pct}%`,
                      background: `var(--${bar.tone})`,
                      transition: reducedMotion ? 'none' : 'width 0.3s ease',
                    }}
                  />
                </div>
                <div className="metric-value" style={{ fontSize: '0.74rem' }}>
                  {step === 0 ? '—' : bar.valueText}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              background: 'var(--bg-subtle)',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: '0.25rem', color: 'var(--accent)' }}>
              {step < 3 ? 'Algebraic Witness (Reveal at Step 3)' : 'Verified Algebraic Witness & Verdict'}
            </div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text)', wordBreak: 'break-word' }}>
              {step < 3 ? 'Step through Stages 1 → 3 to inspect the exact witness identity.' : preset.witnessFormula}
            </div>
            {step === 3 && (
              <div style={{ marginTop: '0.35rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {preset.verdictSummary}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
