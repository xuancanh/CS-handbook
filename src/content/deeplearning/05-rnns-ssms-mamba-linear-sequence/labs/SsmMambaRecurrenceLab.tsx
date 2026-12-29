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

type PresetId =
  | 'bptt-stability'
  | 'hippo-zoh'
  | 'mamba-selection'
  | 'ssd-deltanet';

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
  'bptt-stability': {
    id: 'bptt-stability',
    shortLabel: '1. BPTT Eigenvalues vs. LSTM CEC',
    title: 'Vanilla RNN Jacobian Product vs. LSTM Constant-Error Carousel',
    subtitle: '∂h_T / ∂h_t across sequence length T = 24 steps',
    predictionPrompt:
      'In a 24-step Vanilla RNN with spectral radius ρ(W_hh) = 0.75 (and γ = sup|tanh′| = 1), what happens to the gradient norm ‖∂h₂₄ / ∂h₀‖₂ compared to an LSTM cell with forget gate f_t = 0.96?',
    options: [
      { id: 'rnn-stable', label: 'Both preserve ~0.5 of the gradient back to t = 0' },
      { id: 'rnn-vanish', label: 'Vanilla RNN collapses exponentially (~0.75²⁴ ≈ 10⁻³), while LSTM CEC retains 0.96²⁴ ≈ 0.38' },
      { id: 'rnn-explode', label: 'Vanilla RNN gradients explode whenever ρ(W_hh) < 1' },
    ],
    truth: 'rnn-vanish',
    stepSummaries: [
      'Inspect the gradient magnitude curve ‖∂h_T / ∂h_t‖₂ from t = T back to t = 0. Adjust ρ(W_hh) and LSTM forget gate f_t below to test vanishing vs. exploding thresholds.',
      'Step 1 (Eigenvalue Product): Each Vanilla RNN step multiplies by diag(1 − h_k²) W_hh. When ρ(W_hh) < 1, norms decay exponentially as ρ^(T−t); when ρ(W_hh) > 1 (unsaturated), norms blow up exponentially.',
      'Step 2 (LSTM Additive Highway): The cell state c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t yields diagonal Jacobian ∂c_t/∂c_{t−1} = f_t. Setting forget bias b_f > 0 keeps f_t ≈ 0.95–0.99, preserving credit over long horizons.',
      'Verdict: Multiplicative hidden states suffer an exponential razor’s edge around ρ = 1; additive gated highways (LSTM/GRU/SSM decay) provide controllable, stable gradient propagation.',
    ],
    verdictSummary:
      'At ρ = 0.75 over 24 steps, 0.75²⁴ ≈ 0.0010 (vanishing), whereas LSTM CEC with f_t = 0.96 retains 0.96²⁴ ≈ 0.375 — a >370× gradient advantage.',
    isOkVerdict: true,
  },
  'hippo-zoh': {
    id: 'hippo-zoh',
    shortLabel: '2. S4 ZOH Discretization & Stability',
    title: 'Continuous Eigenvalues λ → Discrete ZOH Decay ā = exp(Δ·λ) & Impulse Kernel',
    subtitle: 'Continuous ODE ẋ = λx + bu ↦ Discrete recurrence x_k = ā·x_{k−1} + b̄·u_k',
    predictionPrompt:
      'For a diagonal S4 mode with continuous eigenvalue λ = −0.5 + i·3.0 and step size Δ = 0.4, what is the discrete pole magnitude |ā| = |exp(Δ·λ)|, and what happens if Re(λ) becomes +0.2?',
    options: [
      { id: 'stable-blowup', label: '|ā| = exp(−0.2) ≈ 0.819 (stable decay); if Re(λ) = +0.2, |ā| > 1 and the state diverges exponentially' },
      { id: 'osc-only', label: 'The imaginary part i·3.0 determines whether |ā| < 1 or |ā| > 1' },
      { id: 'delta-invariant', label: 'Discretizing with ZOH always forces |ā| = 1 regardless of Re(λ)' },
    ],
    truth: 'stable-blowup',
    stepSummaries: [
      'Explore the mapping from continuous pole λ = σ + iω and step Δ to discrete ZOH parameters ā = exp(Δλ) and b̄ = ((ā − 1)/λ)b. Adjust Re(λ) and Δ below.',
      'Step 1 (Continuous Stability Boundary): Because |exp(Δ(σ + iω))| = exp(Δσ), stability requires σ = Re(λ) < 0 (left half-plane → unit disk |ā| < 1). The imaginary part ω only sets oscillation frequency!',
      'Step 2 (Dual Kernel View): Unrolling x_k = ā x_{k−1} + b̄ u_k creates the LTI convolution kernel K̄_k = Re(c · ā^k · b̄), computable in O(L log L) via FFT during training and O(1)/token during inference.',
      'Verdict: Parameterizing A via −exp(A_log) guarantees Re(λ) < 0 so |ā| < 1 across arbitrarily long rollouts, while Δ acts as a learnable timescale filter.',
    ],
    verdictSummary:
      '|ā| = exp(Δ·Re(λ)) maps the open left half-plane Re(λ) < 0 strictly inside the unit circle |ā| < 1; positive Re(λ) causes exponential state explosion.',
    isOkVerdict: true,
  },
  'mamba-selection': {
    id: 'mamba-selection',
    shortLabel: '3. Mamba Selection vs. LTI S4',
    title: 'Selective Copying: Input-Dependent (Δ_t, B_t, C_t) vs. Time-Invariant S4',
    subtitle: 'Stream: [A=3.0, _, _, B=2.0, _, _, C=4.0, _] (slots 0, 3, 6 carry targets; _ is noise)',
    predictionPrompt:
      'In a 3-slot state tracking [A, _, _, B, _, _, C, _], why does an LTI SSM (fixed Δ) fail Selective Copying while Mamba succeeds?',
    options: [
      { id: 'lti-fft', label: 'LTI cannot use FFTs, whereas Mamba uses FFTs to jump over noise tokens' },
      { id: 'lti-blind', label: 'LTI applies the same decay ā and input gain b̄ to both targets and filler noise, smearing/forgetting targets across variable gaps' },
      { id: 'mamba-quad', label: 'Mamba computes quadratic attention scores between every pair of tokens' },
    ],
    truth: 'lti-blind',
    stepSummaries: [
      'Watch an 8-token sequence containing 3 signal tokens (A, B, C) separated by variable filler tokens (_). Toggle LTI (fixed Δ) vs. Mamba Selective (Δ_t = f(x_t)) below.',
      'Step 1 (LTI Blindness): Fixed Δ = 0.45 forces the state to update on every filler token _, decaying stored signals by exp(−0.45) ≈ 0.64 per filler while injecting noise bias.',
      'Step 2 (Mamba Selective Gating): When noise arrives, Δ_t → 0.02 ⇒ ā_t ≈ 0.98 and b̄_t ≈ 0.02 (state freezes and ignores noise!). When signal arrives, Δ_t → 1.4 ⇒ ā_t ≈ 0.25 resets old slot and writes the new value.',
      'Verdict: Input-dependent discretization (Δ_t, B_t, C_t) breaks time-invariance, acting as a continuous generalized gate that filters irrelevant tokens in O(T) scan time.',
    ],
    verdictSummary:
      'LTI S4 applies fixed decay across all filler tokens, eroding signal amplitude; Mamba sets Δ_t ≈ 0 on filler tokens to freeze memory and Δ_t ≫ 0 on targets to write.',
    isOkVerdict: true,
  },
  'ssd-deltanet': {
    id: 'ssd-deltanet',
    shortLabel: '4. Mamba-2 SSD & Gated DeltaNet',
    title: 'Mamba-2 Semiseparable Matrix M = L ⊙ (CBᵀ) vs. Gated DeltaNet Erasure',
    subtitle: 'KV stream with key collision: t=0 (k₁→1.0), t=1 (k₂→2.0), t=2 (k₁→4.0), t=3 query k₁',
    predictionPrompt:
      'When key k₁ reappears at t = 2 with a new value v = 4.0 (replacing v = 1.0 from t = 0), how does Gated DeltaNet S_t = αS_{t−1}(I − β k_t k_tᵀ) + β v_t k_tᵀ outperform pure additive linear attention (β=0 write / αS + vkᵀ)?',
    options: [
      { id: 'delta-erases', label: 'DeltaNet projects out the stale component (α S_{t−1} k₁) along k₁ before writing 4.0, preventing additive interference' },
      { id: 'delta-kv', label: 'DeltaNet stores every past key-value pair in an unbounded KV cache' },
      { id: 'ssd-slower', label: 'Mamba-2 SSD matrix M = L ⊙ (CBᵀ) disagrees with the recurrent form h_t = a_t h_{t−1} + B_t x_t' },
    ],
    truth: 'delta-erases',
    stepSummaries: [
      'Inspect the 4×4 Mamba-2 semiseparable mask L_{ji} = ∏_{k=i+1}^j a_k alongside a 2D associative memory S ∈ ℝ^{2×2} encountering a key overwrite (k₁→1.0, then k₁→4.0).',
      'Step 1 (Mamba-2 SSD Equivalence): With scalar decay a_t, recurrent output y_t = C_tᵀ h_t equals the lower-triangular masked matmul (L ⊙ CBᵀ)x — unifying SSMs with structured linear attention!',
      'Step 2 (Key-Collision Pathology vs. Delta Rule): Pure additive memory S_t = α S_{t−1} + v_t k_tᵀ sums both writes for k₁ (returning α²·1.0 + 4.0 instead of 4.0). DeltaNet subtracts α S_{t−1} k₁ first via Householder-like erasure (I − β k kᵀ)!',
      'Verdict: Gated DeltaNet combines Mamba-2’s decay α_t with online gradient-descent erasure β_t ∈ (0, 2) (equivalent to 1-step TTT-Linear), cleanly overwriting stale associations in fixed O(d²) state.',
    ],
    verdictSummary:
      'Pure additive linear attention accumulates stale values on repeated keys; Gated DeltaNet’s (I − β k kᵀ) term erases the old projection along k₁ before writing v = 4.0.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'bptt-stability',
  'hippo-zoh',
  'mamba-selection',
  'ssd-deltanet',
];

const STEP_LABELS = [
  'Step 0 · Predict',
  'Step 1 · Mechanism',
  'Step 2 · Compare',
  'Step 3 · Verdict',
];

export function SsmMambaRecurrenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bptt-stability');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1 controls
  const [rhoRnn, setRhoRnn] = useState(0.75);
  const [lstmForget, setLstmForget] = useState(0.96);

  // Preset 2 controls
  const [sigmaLam, setSigmaLam] = useState(-0.5);
  const [omegaLam, setOmegaLam] = useState(3.0);
  const [deltaZ, setDeltaZ] = useState(0.4);

  // Preset 3 controls
  const [useSelective, setUseSelective] = useState(true);
  const [ltiDelta, setLtiDelta] = useState(0.45);

  // Preset 4 controls
  const [alphaDecay, setAlphaDecay] = useState(0.85);
  const [betaLr, setBetaLr] = useState(1.0);

  const svgRef = useRef<SVGSVGElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (!svgRef.current || reducedMotion) return;
      const targets = svgRef.current.querySelectorAll('.ssm-anim');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 5 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    },
    {
      scope: svgRef,
      dependencies: [
        presetId,
        step,
        rhoRnn,
        lstmForget,
        sigmaLam,
        omegaLam,
        deltaZ,
        useSelective,
        ltiDelta,
        alphaDecay,
        betaLr,
        reducedMotion,
      ],
    }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  // Preset 1 data: Gradient norm across T = 24 steps
  const bpttSeries = useMemo(() => {
    const T = 24;
    const rnn: number[] = [];
    const lstm: number[] = [];
    for (let k = 0; k <= T; k++) {
      // k = T - t distance back from loss
      rnn.push(Math.min(12, Math.pow(rhoRnn, k)));
      lstm.push(Math.pow(lstmForget, k));
    }
    return { T, rnn, lstm };
  }, [rhoRnn, lstmForget]);

  // Preset 2 data: Continuous -> Discrete ZOH + impulse kernel
  const zohData = useMemo(() => {
    const aBarMag = Math.exp(deltaZ * sigmaLam);
    const aBarRe = aBarMag * Math.cos(deltaZ * omegaLam);
    const aBarIm = aBarMag * Math.sin(deltaZ * omegaLam);
    // bBar = (exp(delta*lam) - 1) / lam * 1.0 (complex)
    const lamNormSq = sigmaLam * sigmaLam + omegaLam * omegaLam;
    let bBarRe = deltaZ;
    let bBarIm = 0;
    if (lamNormSq > 1e-6) {
      const numRe = aBarRe - 1;
      const numIm = aBarIm;
      bBarRe = (numRe * sigmaLam + numIm * omegaLam) / lamNormSq;
      bBarIm = (numIm * sigmaLam - numRe * omegaLam) / lamNormSq;
    }
    // Impulse kernel K_k = Re(aBar^k * bBar) for k = 0..19
    const kernel: number[] = [];
    let curRe = bBarRe;
    let curIm = bBarIm;
    for (let k = 0; k < 20; k++) {
      kernel.push(Math.max(-3.5, Math.min(3.5, curRe)));
      const nextRe = curRe * aBarRe - curIm * aBarIm;
      const nextIm = curRe * aBarIm + curIm * aBarRe;
      curRe = nextRe;
      curIm = nextIm;
    }
    return { aBarMag, aBarRe, aBarIm, kernel };
  }, [sigmaLam, omegaLam, deltaZ]);

  // Preset 3 data: Selective copying stream
  const selectionTrace = useMemo(() => {
    const tokens = [
      { idx: 0, label: 'A=3', isSignal: true, val: 3.0 },
      { idx: 1, label: '_', isSignal: false, val: 0.4 },
      { idx: 2, label: '_', isSignal: false, val: 0.4 },
      { idx: 3, label: 'B=2', isSignal: true, val: 2.0 },
      { idx: 4, label: '_', isSignal: false, val: 0.4 },
      { idx: 5, label: '_', isSignal: false, val: 0.4 },
      { idx: 6, label: 'C=4', isSignal: true, val: 4.0 },
      { idx: 7, label: '_', isSignal: false, val: 0.4 },
    ];
    const selectiveOn = step === 1 ? false : step >= 2 ? true : useSelective;
    // 3-channel state tracks memory of A, B, C (or 1 scalar summary per slot)
    // For pedagogical clarity, track a 1D running state h_t and target-slot retention
    let h = 0;
    let retainedA = 0;
    const states: {
      idx: number;
      label: string;
      isSignal: boolean;
      delta: number;
      aBar: number;
      bBar: number;
      h: number;
      retainedA: number;
    }[] = [];

    for (const tok of tokens) {
      const delta = selectiveOn ? (tok.isSignal ? 1.4 : 0.02) : ltiDelta;
      const aBar = Math.exp(-delta);
      const bBar = 1 - aBar;
      h = aBar * h + bBar * tok.val;
      if (tok.idx === 0) {
        retainedA = bBar * tok.val;
      } else {
        retainedA = aBar * retainedA;
      }
      states.push({
        idx: tok.idx,
        label: tok.label,
        isSignal: tok.isSignal,
        delta,
        aBar,
        bBar,
        h,
        retainedA,
      });
    }
    return { selectiveOn, states };
  }, [step, useSelective, ltiDelta]);

  // Preset 4 data: Mamba-2 SSD matrix L & Additive vs DeltaNet on key collision
  const ssdDeltaData = useMemo(() => {
    // 4-step SSD mask L_{ji} for a = [1.0, alpha, alpha, alpha]
    const L: number[][] = [];
    for (let j = 0; j < 4; j++) {
      const row: number[] = [];
      for (let i = 0; i < 4; i++) {
        if (i > j) row.push(0);
        else if (i === j) row.push(1);
        else row.push(Math.pow(alphaDecay, j - i));
      }
      L.push(row);
    }

    // 2D orthonormal keys: k1 = [1, 0], k2 = [0, 1]
    // Sequence: t=0: (k1, v=1.0), t=1: (k2, v=2.0), t=2: (k1, v=4.0)
    // Pure additive linear attention with decay alpha: S = alpha*S + v * k^T
    // Entry S[0] corresponds to key k1, S[1] corresponds to key k2 (1D value per key)
    let addK1 = 0;
    let addK2 = 0;
    // Step 0: k1->1
    addK1 = alphaDecay * addK1 + 1.0;
    addK2 = alphaDecay * addK2;
    // Step 1: k2->2
    addK1 = alphaDecay * addK1;
    addK2 = alphaDecay * addK2 + 2.0;
    // Step 2: k1->4
    addK1 = alphaDecay * addK1 + 4.0;
    addK2 = alphaDecay * addK2;

    // Gated DeltaNet: S_t = alpha * S_{t-1} * (I - beta k k^T) + beta * v * k^T
    // Because k1=[1,0], k2=[0,1] are orthogonal:
    let deltaK1 = 0;
    let deltaK2 = 0;
    // Step 0: k1->1
    deltaK1 = alphaDecay * deltaK1 * (1 - betaLr) + betaLr * 1.0;
    deltaK2 = alphaDecay * deltaK2;
    // Step 1: k2->2
    deltaK1 = alphaDecay * deltaK1;
    deltaK2 = alphaDecay * deltaK2 * (1 - betaLr) + betaLr * 2.0;
    // Step 2: k1->4
    deltaK1 = alphaDecay * deltaK1 * (1 - betaLr) + betaLr * 4.0;
    deltaK2 = alphaDecay * deltaK2;

    return {
      L,
      addK1,
      addK2,
      deltaK1,
      deltaK2,
      addErr: Math.abs(addK1 - 4.0),
      deltaErr: Math.abs(deltaK1 - 4.0),
    };
  }, [alphaDecay, betaLr]);

  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;
  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : step > 0
      ? 'lab-banner--warn'
      : '';

  return (
    <CustomLab
      title="Interactive Lab: BPTT Eigenvalues, HiPPO/ZOH Poles, Mamba Selection & SSD/DeltaNet"
      badge="Predict · Observe · Explain"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {PRESET_ORDER.map((id) => (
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-btn ${step === idx ? 'active' : ''}`}
              style={{ fontSize: '0.73rem', padding: '0.2rem 0.5rem' }}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {preset.subtitle}
          </span>
        </div>

        {/* Step 0 Prediction Prompt */}
        {step === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
                Predict Before Stepping ({preset.title})
              </span>
            </div>
            <div style={{ fontSize: '0.83rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
              {preset.predictionPrompt}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                  onClick={() => {
                    setPrediction(opt.id);
                    setStep(1);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Parameter Strip */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.85rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.9rem',
            background: 'var(--bg-subtle)',
          }}
        >
          {presetId === 'bptt-stability' && (
            <>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>Vanilla ρ(W_hh) = {rhoRnn.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.5}
                  max={1.2}
                  step={0.05}
                  value={rhoRnn}
                  onChange={(e) => setRhoRnn(parseFloat(e.target.value))}
                  style={{ width: 120, accentColor: 'var(--danger)' }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>LSTM Forget f_t = {lstmForget.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.6}
                  max={0.99}
                  step={0.01}
                  value={lstmForget}
                  onChange={(e) => setLstmForget(parseFloat(e.target.value))}
                  style={{ width: 120, accentColor: 'var(--ok)' }}
                />
              </label>
            </>
          )}

          {presetId === 'hippo-zoh' && (
            <>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>Re(λ) = {sigmaLam.toFixed(2)}:</span>
                <input
                  type="range"
                  min={-1.5}
                  max={0.3}
                  step={0.1}
                  value={sigmaLam}
                  onChange={(e) => setSigmaLam(parseFloat(e.target.value))}
                  style={{ width: 105, accentColor: 'var(--accent)' }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>Im(λ) = {omegaLam.toFixed(1)}:</span>
                <input
                  type="range"
                  min={0.0}
                  max={6.0}
                  step={0.5}
                  value={omegaLam}
                  onChange={(e) => setOmegaLam(parseFloat(e.target.value))}
                  style={{ width: 100, accentColor: 'var(--purple)' }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>Step Δ = {deltaZ.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.1}
                  max={0.9}
                  step={0.05}
                  value={deltaZ}
                  onChange={(e) => setDeltaZ(parseFloat(e.target.value))}
                  style={{ width: 100, accentColor: 'var(--teal)' }}
                />
              </label>
            </>
          )}

          {presetId === 'mamba-selection' && (
            <>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                Mode:
              </span>
              <button
                type="button"
                className={`step-btn ${!useSelective ? 'danger-active' : ''}`}
                onClick={() => setUseSelective(false)}
              >
                LTI Fixed Δ (S4-like)
              </button>
              <button
                type="button"
                className={`step-btn ${useSelective ? 'active' : ''}`}
                onClick={() => setUseSelective(true)}
              >
                Mamba Selective Δ_t = f(x_t)
              </button>
              {!useSelective && (
                <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span>Fixed Δ = {ltiDelta.toFixed(2)}:</span>
                  <input
                    type="range"
                    min={0.05}
                    max={1.2}
                    step={0.05}
                    value={ltiDelta}
                    onChange={(e) => setLtiDelta(parseFloat(e.target.value))}
                    style={{ width: 105, accentColor: 'var(--accent)' }}
                  />
                </label>
              )}
            </>
          )}

          {presetId === 'ssd-deltanet' && (
            <>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>Decay α_t = {alphaDecay.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.3}
                  max={1.0}
                  step={0.05}
                  value={alphaDecay}
                  onChange={(e) => setAlphaDecay(parseFloat(e.target.value))}
                  style={{ width: 110, accentColor: 'var(--accent)' }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>DeltaNet LR β_t = {betaLr.toFixed(2)}:</span>
                <input
                  type="range"
                  min={0.2}
                  max={1.8}
                  step={0.1}
                  value={betaLr}
                  onChange={(e) => setBetaLr(parseFloat(e.target.value))}
                  style={{ width: 110, accentColor: 'var(--ok)' }}
                />
              </label>
            </>
          )}
        </div>

        {/* SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 820 266"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: BPTT STABILITY */}
            {presetId === 'bptt-stability' && (() => {
              // Chart area x: [64, 460], y: [212, 46] -> norm in [0, 3.0] (clipped)
              const mapX = (backDist: number) => 64 + (backDist / 24) * 396;
              const mapY = (val: number) => 212 - (Math.min(3.0, val) / 3.0) * 164;

              const rnnPts = bpttSeries.rnn.map((v, k) => `${mapX(k).toFixed(1)},${mapY(v).toFixed(1)}`).join(' ');
              const lstmPts = bpttSeries.lstm.map((v, k) => `${mapX(k).toFixed(1)},${mapY(v).toFixed(1)}`).join(' ');

              const rnnEnd = bpttSeries.rnn[24];
              const lstmEnd = bpttSeries.lstm[24];
              const rnnRegime =
                rhoRnn < 0.99 ? 'Vanishing' : rhoRnn > 1.01 ? 'Exploding' : 'Unit Margin';

              return (
                <>
                  <text x="24" y="25" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    Gradient Norm ‖∂h₂₄ / ∂h_(24−k)‖₂ Across Backprop Horizon k = 0…24
                  </text>

                  {/* Unit reference line y = 1.0 */}
                  <line x1="64" y1={mapY(1.0)} x2="460" y2={mapY(1.0)} stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.2" />
                  <text x="58" y={mapY(1.0) + 3} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    1.0
                  </text>
                  <text x="58" y={mapY(3.0) + 3} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    ≥3.0
                  </text>
                  <text x="58" y={mapY(0) + 3} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    0.0
                  </text>

                  <rect x="64" y="46" width="396" height="166" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="262" y="232" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Steps Back in Time k = T − t (0 → 24)
                  </text>

                  <polyline fill="none" stroke="var(--danger)" strokeWidth="2.4" points={rnnPts} />
                  {step >= 2 || step === 0 ? (
                    <polyline fill="none" stroke="var(--ok)" strokeWidth="2.5" points={lstmPts} className="ssm-anim" />
                  ) : null}

                  {/* Legend */}
                  <text x="448" y="64" textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    — Vanilla RNN (ρ={rhoRnn.toFixed(2)})
                  </text>
                  <text x="448" y="79" textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    — LSTM CEC (f={lstmForget.toFixed(2)})
                  </text>

                  {/* Right Telemetry Box */}
                  <rect x="484" y="34" width="320" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="500" y="55" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    24-Step Credit Assignment Telemetry
                  </text>

                  <rect x="500" y="68" width="288" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="514" y="88" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Vanilla RNN Regime: {rnnRegime}
                  </text>
                  <text x="514" y="106" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ρ(W_hh)²⁴ = {Math.pow(rhoRnn, 24).toFixed(4)}
                  </text>
                  <text x="514" y="124" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {rhoRnn < 0.99
                      ? 'Exponential collapse kills long-range signal'
                      : rhoRnn > 1.01
                        ? 'Gradient blow-up requires clipping τ'
                        : 'Isometric only if tanh′ stays unsaturated'}
                  </text>

                  <rect x="500" y="152" width="288" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="514" y="172" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    LSTM CEC Highway: f_t²⁴ = {lstmEnd.toFixed(3)}
                  </text>
                  <text x="514" y="190" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Advantage vs. RNN: {(lstmEnd / Math.max(rnnEnd, 1e-6)).toFixed(1)}× signal
                  </text>
                  <text x="514" y="208" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Additive c_t = f_t⊙c_prev + i_t⊙g_t avoids W_hh^T
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: HIPPO & ZOH POLES */}
            {presetId === 'hippo-zoh' && (() => {
              const isStable = zohData.aBarMag < 1.0;
              // Left: Unit circle in complex plane centered at (165, 138), radius 82
              const cx = 165;
              const cy = 138;
              const R = 76;
              const px = cx + zohData.aBarRe * R;
              const py = cy - zohData.aBarIm * R;

              // Right: Impulse kernel bar chart x in [335, 790], baseline y = 136
              const baseK = 136;

              return (
                <>
                  <text x="24" y="25" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    A. Discrete Pole ā = exp(Δ·λ) vs. Unit Circle (|ā| = 1)
                  </text>

                  {/* Unit disk */}
                  <circle cx={cx} cy={cy} r={R} fill={isStable ? 'var(--ok-soft)' : 'var(--danger-soft)'} stroke={isStable ? 'var(--ok)' : 'var(--danger)'} strokeWidth="1.6" strokeDasharray="4 3" />
                  <line x1={cx - R - 18} y1={cy} x2={cx + R + 18} y2={cy} stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1={cx} y1={cy - R - 16} x2={cx} y2={cy + R + 16} stroke="var(--border-strong)" strokeWidth="1" />

                  {/* Pole vector */}
                  <line x1={cx} y1={cy} x2={Math.max(40, Math.min(285, px))} y2={Math.max(44, Math.min(234, py))} stroke="var(--accent)" strokeWidth="2.2" />
                  <circle cx={Math.max(40, Math.min(285, px))} cy={Math.max(44, Math.min(234, py))} r="6" fill={isStable ? 'var(--accent)' : 'var(--danger)'} stroke="var(--bg-elevated)" strokeWidth="1.6" />

                  <text x={cx} y="246" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill={isStable ? 'var(--ok)' : 'var(--danger)'} fontWeight="700">
                    |ā| = {zohData.aBarMag.toFixed(3)} ({isStable ? 'STABLE |ā|<1' : 'UNSTABLE |ā|≥1'})
                  </text>

                  {/* Right: Impulse Kernel K_k */}
                  <rect x="318" y="28" width="486" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="334" y="48" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    B. LTI Impulse Response Kernel K̄_k = Re(ā^k · b̄) (k = 0…19)
                  </text>

                  <line x1="342" y1={baseK} x2="784" y2={baseK} stroke="var(--border-strong)" strokeWidth="1.2" />
                  {zohData.kernel.map((val, k) => {
                    const bx = 348 + k * 21.5;
                    const barH = Math.max(-68, Math.min(68, val * 58));
                    const isPos = barH >= 0;
                    return (
                      <rect
                        key={k}
                        x={bx}
                        y={isPos ? baseK - barH : baseK}
                        width="13"
                        height={Math.max(2, Math.abs(barH))}
                        rx="2"
                        fill={isStable ? (isPos ? 'var(--accent)' : 'var(--purple)') : 'var(--danger)'}
                        className="ssm-anim"
                      />
                    );
                  })}

                  <text x="342" y="232" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    ā = {zohData.aBarRe.toFixed(2)} {zohData.aBarIm >= 0 ? '+' : '−'} {Math.abs(zohData.aBarIm).toFixed(2)}i  |  Conv dual: y = K̄ * u via O(L log L) FFT
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: MAMBA SELECTION VS LTI */}
            {presetId === 'mamba-selection' && (() => {
              const { selectiveOn, states } = selectionTrace;
              const startX = 48;
              const colW = 90;
              return (
                <>
                  <text x="24" y="25" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    {selectiveOn
                      ? 'Mamba Selective Scan: Δ_t Expands on Signals & Shrinks to 0.02 on Filler (_)'
                      : 'LTI State Space: Fixed Δ Applies Uniform Decay Across All Filler Tokens (_)'}
                  </text>

                  {states.map((st, idx) => {
                    const x = startX + idx * colW;
                    const barH = Math.min(64, st.retainedA * 22);
                    return (
                      <g key={st.idx} className="ssm-anim">
                        {/* Token Box */}
                        <rect
                          x={x}
                          y="42"
                          width="78"
                          height="34"
                          rx="6"
                          fill={st.isSignal ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                          stroke={st.isSignal ? 'var(--ok)' : 'var(--border-strong)'}
                          strokeWidth="1.4"
                        />
                        <text x={x + 39} y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={st.isSignal ? 'var(--ok)' : 'var(--text-muted)'}>
                          t={st.idx}: {st.label}
                        </text>

                        {/* Gate values */}
                        <text x={x + 39} y="94" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
                          Δ={st.delta.toFixed(2)}
                        </text>
                        <text x={x + 39} y="108" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          ā={st.aBar.toFixed(2)}
                        </text>

                        {/* Retained A bar */}
                        <rect x={x + 14} y={190 - 66} width="50" height="66" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                        <rect
                          x={x + 14}
                          y={190 - barH}
                          width="50"
                          height={Math.max(2, barH)}
                          rx="4"
                          fill={selectiveOn ? 'var(--ok)' : 'var(--danger)'}
                        />
                        <text x={x + 39} y="206" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          A:{st.retainedA.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}

                  <rect x="48" y="218" width="708" height="36" rx="7" fill="var(--bg-elevated)" stroke={selectiveOn ? 'var(--ok-border)' : 'var(--danger-border)'} />
                  <text x="64" y="240" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={selectiveOn ? 'var(--ok)' : 'var(--danger)'}>
                    {selectiveOn
                      ? `Signal A retained at t=7: ${states[7].retainedA.toFixed(2)} (filler tokens gated via ā≈0.98, b̄≈0.02)`
                      : `LTI Signal A decayed at t=7: ${states[7].retainedA.toFixed(3)} (fixed ā=${states[0].aBar.toFixed(2)} erases memory across gaps)`}
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: SSD & DELTANET */}
            {presetId === 'ssd-deltanet' && (() => {
              const { L, addK1, deltaK1, addErr, deltaErr } = ssdDeltaData;
              return (
                <>
                  {/* Left: Mamba-2 SSD Mask L */}
                  <rect x="16" y="16" width="380" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.3" />
                  <text x="32" y="37" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                    A. Mamba-2 SSD 1-Semiseparable Mask L (α = {alphaDecay.toFixed(2)})
                  </text>
                  <text x="32" y="53" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    y = (L ⊙ C Bᵀ) x  ≡  h_t = α h_(t−1) + B_t x_t
                  </text>

                  {L.map((row, j) =>
                    row.map((val, i) => {
                      const cx = 48 + i * 78;
                      const cy = 70 + j * 38;
                      const isZero = i > j;
                      return (
                        <g key={`${j}-${i}`}>
                          <rect
                            x={cx}
                            y={cy}
                            width="68"
                            height="30"
                            rx="5"
                            fill={isZero ? 'var(--bg-elevated)' : 'var(--accent-soft)'}
                            opacity={isZero ? 0.45 : 0.35 + 0.65 * val}
                            stroke={isZero ? 'var(--border)' : 'var(--accent)'}
                          />
                          <text
                            x={cx + 34}
                            y={cy + 19}
                            textAnchor="middle"
                            fontSize="8"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={isZero ? 'var(--text-muted)' : 'var(--text)'}
                          >
                            {val.toFixed(2)}
                          </text>
                        </g>
                      );
                    })
                  )}
                  <text x="32" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Causal mask: upper triangle = 0; subdiagonals decay as α^(j−i).
                  </text>

                  {/* Right: Additive vs Gated DeltaNet Recall on Collision */}
                  <rect x="414" y="16" width="390" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.3" />
                  <text x="430" y="37" fontSize="9.8" fontWeight="700" fill="var(--ok)">
                    B. Key Overwrite Recall: k₁→1.0, k₂→2.0, k₁→4.0
                  </text>
                  <text x="430" y="53" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Target at t=3 query k₁: 4.000
                  </text>

                  {/* Pure Additive Card */}
                  <rect x="430" y="70" width="358" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                  <text x="444" y="90" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Gated Linear Attn (S = αS + v kᵀ): Recall = {addK1.toFixed(3)}
                  </text>
                  <text x="444" y="109" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Collision error |S·k₁ − 4.0| = {addErr.toFixed(3)}
                  </text>
                  <text x="444" y="127" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Old value (α²·1.0) stays trapped inside S and adds to 4.0!
                  </text>

                  {/* Gated DeltaNet Card */}
                  <rect x="430" y="156" width="358" height="80" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="444" y="176" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Gated DeltaNet (β={betaLr.toFixed(1)}): Recall = {deltaK1.toFixed(3)}
                  </text>
                  <text x="444" y="195" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Overwrite error |S·k₁ − 4.0| = {deltaErr.toFixed(3)}
                  </text>
                  <text x="444" y="213" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {Math.abs(betaLr - 1.0) < 0.05
                      ? 'Exact rank-1 erasure (I − k₁k₁ᵀ) wipes 1.0 → writes 4.0!'
                      : betaLr > 1.0
                        ? 'β ∈ (1, 2) over-corrects negative residual (stable if β < 2)'
                        : 'β < 1 blends old and new associations smoothly'}
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: '1 1 320px' }}>
            {showVerdict ? (
              preset.isOkVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
            </div>
          </div>

          {showVerdict && (
            <div
              className="mono"
              style={{
                fontSize: '0.76rem',
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
              }}
            >
              {prediction === null
                ? 'No prediction selected'
                : predictionMatched
                  ? 'Prediction matched ✓'
                  : 'Prediction revised ✓'}{' '}
              · {preset.verdictSummary}
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
