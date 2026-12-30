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
  | 'scaling-entropy'
  | 'rope-extrapolation'
  | 'kv-cache-mla'
  | 'moe-balancing';

type KvArch = 'mha' | 'gqa8' | 'mqa' | 'mla';
type MoeBalanceMode = 'none' | 'aux-loss' | 'aux-free';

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
  'scaling-entropy': {
    id: 'scaling-entropy',
    shortLabel: '1. 1/√d_k & Entropy Collapse',
    title: 'Dot-Product Variance Growth, Softmax Saturation & QK-Norm',
    subtitle: '6 causal keys with i.i.d. unit-variance q, k (dim d_k)',
    predictionPrompt:
      'At d_k = 128 without 1/√d_k scaling, what happens to pre-softmax logit variance, attention entropy H(a), and softmax gradient magnitude ∂a/∂z?',
    options: [
      { id: 'uniform', label: 'Softmax becomes flatter (higher entropy) because larger d_k averages out noise' },
      { id: 'collapse', label: 'Logit variance grows to d_k = 128; softmax collapses to ~1.0 on one token and ∂a/∂z → 0' },
      { id: 'invariant', label: 'Softmax is shift- and scale-invariant, so d_k has zero effect on entropy' },
    ],
    truth: 'collapse',
    stepSummaries: [
      'Inspect the 6 raw cosine-like token alignments. Predict what happens when d_k increases from 4 to 256 with and without 1/√d_k scaling.',
      'By independence, Var(q·k) = Σ Var(q_i k_i) = d_k. Unscaled logits spread by σ = √d_k ≈ 11.3 at d_k = 128, turning the largest dot product into an extreme spike.',
      'Softmax is shift-invariant (z + c), NOT scale-invariant! Extreme logits drive max(a_j) → 1.0, collapse entropy H(a) → 0, and crush the Jacobian a_j(1 − a_j) → 0.',
      'Dividing by √d_k restores unit logit variance (σ = 1.0), while QK-Norm bounds ||q|| and ||k|| norms directly to prevent late-training logit explosions.',
    ],
    verdictSummary:
      'Unscaled q·k scales std as √d_k, collapsing softmax entropy and vanishing gradients; 1/√d_k + QK-Norm stabilizes logit variance across width.',
    isOkVerdict: true,
  },
  'rope-extrapolation': {
    id: 'rope-extrapolation',
    shortLabel: '2. RoPE Geometry & Extrapolation',
    title: 'Rotary Position Embeddings (RoPE) Complex Phase & Context Extension',
    subtitle: 'd_h = 64 (32 complex planes), θ_i = θ_base^(−2i/d_h)',
    predictionPrompt:
      'When two tokens are separated by Δ = m − n, why does RoPE inner product ⟨R_m q, R_n k⟩ encode relative position without adding a learned bias table?',
    options: [
      { id: 'abs-norm', label: 'Rotation changes vector norms ||q|| and ||k|| proportionally to m and n' },
      { id: 'rel-angle', label: 'R_mᵀ R_n = R_{n−m} is orthogonal: norms stay fixed and dot products depend strictly on Δ = m − n' },
      { id: 'causal-zero', label: 'Complex multiplication zeros out positions beyond training context' },
    ],
    truth: 'rel-angle',
    stepSummaries: [
      'Select a complex plane i (fast high-frequency vs. slow low-frequency) and vary separation Δ = m − n and base θ_base.',
      'Each 2D pair rotates by m·θ_i in the complex plane. Because rotation is unitary (R_mᵀ R_m = I), vector norms are preserved identically.',
      'By angle subtraction, (R_m q)ᵀ (R_n k) = qᵀ R_{n−m} k depends strictly on relative offset Δ = m − n. Low-frequency pairs (large i) rotate slowly to track long spans.',
      'Extending context beyond L_train causes low-frequency angles to wrap into unseen quadrants unless θ_base is increased (NTK scaling) or frequencies are interpolated (YaRN).',
    ],
    verdictSummary:
      'RoPE enforces exact relative geometry via R_mᵀ R_n = R_{n−m}; increasing θ_base (e.g., 10k → 500k) prevents long-context phase aliasing.',
    isOkVerdict: true,
  },
  'kv-cache-mla': {
    id: 'kv-cache-mla',
    shortLabel: '3. MHA vs. GQA vs. DeepSeek MLA',
    title: 'KV Cache Footprint & MLA Low-Rank Matrix Absorption',
    subtitle: 'L = 64 layers, H_q = 64 heads, d_h = 128, BF16 (2 B/elem)',
    predictionPrompt:
      'How does DeepSeek Multi-Head Latent Attention (MLA, d_c = 512, d_R = 64) achieve a 3.5× smaller KV cache than GQA-8 while keeping full H_q = 64 expressive head capacity?',
    options: [
      { id: 'drop-heads', label: 'It drops 90% of query heads at inference time and averages their outputs' },
      { id: 'absorb', label: 'It caches only c_t^{KV} ∈ ℝ^{512} + k_t^R ∈ ℝ^{64} and absorbs W^{UK} into W^{UQ} at inference' },
      { id: 'recompute', label: 'It discards K and V after every layer and recomputes them from raw token IDs' },
    ],
    truth: 'absorb',
    stepSummaries: [
      'Compare KV cache memory across MHA, GQA-8, MQA, and DeepSeek MLA as context T scales toward 128K tokens.',
      'Standard MHA stores 2·H_q·d_h = 16,384 elements/token/layer. GQA-8 shares 8 query heads per KV group (2,048 elems/tok/layer), trading off head diversity.',
      'MLA projects h_t into a joint low-rank latent c_t^{KV} (512 dims) plus a decoupled 64-dim RoPE key k_t^R — storing only 576 elements/token/layer.',
      'Because W^{UQ T} W^{UK} is linear on the non-RoPE subspace, MLA absorbs W^{UK} directly into the query projection at inference, matching full-rank MHA expressivity at 28.4× lower KV memory.',
    ],
    verdictSummary:
      'MLA caches 576 elements/token/layer (96.5% smaller than MHA and 71.9% smaller than GQA-8) via c_t^{KV} absorption + decoupled 64D RoPE.',
    isOkVerdict: true,
  },
  'moe-balancing': {
    id: 'moe-balancing',
    shortLabel: '4. MoE Collapse vs. Aux-Free Bias',
    title: 'Sparse Top-2 Routing Collapse vs. Switch Aux Loss vs. DeepSeek-V3 Aux-Free',
    subtitle: 'N = 8 experts, Top-2 gating over T = 100 tokens (uniform target f_i = 12.5%)',
    predictionPrompt:
      'Why did DeepSeek-V3 replace the classic Switch auxiliary load-balancing loss L_aux = α·N·Σ f_i P_i with an auxiliary-loss-free dynamic bias b_i?',
    options: [
      { id: 'no-grad-conflict', label: 'L_aux adds conflicting gradients to router/expert weights that degrade perplexity; b_i balances routing outside backprop' },
      { id: 'faster-softmax', label: 'Adding b_i eliminates the softmax operation entirely so gating runs in O(1)' },
      { id: 'zero-bias', label: 'b_i forces every expert to receive the exact same token weights g_i = 1/N' },
    ],
    truth: 'no-grad-conflict',
    stepSummaries: [
      'Increase Expert 0 affinity skew to observe how positive feedback causes Top-2 routing collapse without load balancing.',
      'Unbalanced Top-2 routing starves under-selected experts of gradients while overloading Expert 0 (causing token dropping / stragglers).',
      'Switch Aux Loss penalizes Σ f_i P_i via gradient descent, balancing loads but fighting semantic specialization and raising validation loss.',
      'DeepSeek-V3 adds dynamic bias b_i ONLY to Top-k selection scores (s_i + b_i), updated via sign(load_error) outside SGD, while gating weights g_i still use raw affinities s_i!',
    ],
    verdictSummary:
      'Aux-free bias b_i restores near-uniform 12.5% expert utilization without polluting language-modeling gradients with an auxiliary penalty.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'scaling-entropy',
  'rope-extrapolation',
  'kv-cache-mla',
  'moe-balancing',
];

const STEP_LABELS = ['1. Predict', '2. Compute', '3. Inspect', '4. Verdict'];

// Deterministic unit-variance dot-product direction seeds across 6 tokens
const TOKEN_DOT_SEEDS = [1.42, -0.35, 0.88, -1.10, 0.25, -0.62];
const TOKEN_LABELS = ['BOS', 'The', 'model', 'learns', 'syntax', 'fast'];

// Deterministic per-token affinity vectors for 8 experts across 100 tokens
function computeMoeSimulation(skew: number, mode: MoeBalanceMode) {
  const N = 8;
  const K = 2;
  const T = 100;

  // Generate deterministic base affinities s_{t, i}
  const baseScores: number[][] = [];
  for (let t = 0; t < T; t++) {
    const row: number[] = [];
    for (let i = 0; i < N; i++) {
      // Pseudo-random smooth deterministic pattern in [-1, 1]
      const raw =
        Math.sin((t + 1) * 1.7 + i * 2.3) * 0.65 +
        Math.cos((t + 3) * 0.9 - i * 1.4) * 0.45;
      const biasAffinity = i === 0 ? skew : i === 1 ? skew * 0.45 : 0;
      row.push(raw + biasAffinity);
    }
    baseScores.push(row);
  }

  // Bias vector b_i (only active in aux-free mode, computed iteratively over mini-batches)
  const b = new Array<number>(N).fill(0);
  if (mode === 'aux-free') {
    const gamma = 0.08;
    for (let pass = 0; pass < 18; pass++) {
      const cnt = new Array<number>(N).fill(0);
      for (let t = 0; t < T; t++) {
        const ranked = baseScores[t]
          .map((s, idx) => ({ idx, val: s + b[idx] }))
          .sort((a, c) => c.val - a.val);
        for (let k = 0; k < K; k++) cnt[ranked[k].idx] += 1;
      }
      const target = (T * K) / N;
      for (let i = 0; i < N; i++) {
        if (cnt[i] > target) b[i] -= gamma;
        else if (cnt[i] < target) b[i] += gamma;
      }
    }
  } else if (mode === 'aux-loss') {
    // Simulate gradient push from L_aux flattening router logits toward uniform
    const alphaFlatten = Math.min(0.85, 0.38 * skew + 0.25);
    for (let t = 0; t < T; t++) {
      const mean = baseScores[t].reduce((acc, v) => acc + v, 0) / N;
      for (let i = 0; i < N; i++) {
        baseScores[t][i] = baseScores[t][i] * (1 - alphaFlatten) + mean * alphaFlatten;
      }
    }
  }

  const counts = new Array<number>(N).fill(0);
  const probSums = new Array<number>(N).fill(0);

  for (let t = 0; t < T; t++) {
    const row = baseScores[t];
    const maxS = Math.max(...row);
    const exps = row.map((v) => Math.exp(v - maxS));
    const sumExp = exps.reduce((a, c) => a + c, 0);
    for (let i = 0; i < N; i++) {
      probSums[i] += exps[i] / sumExp;
    }

    const selectionScores = row.map((s, idx) => ({ idx, val: s + b[idx] }));
    selectionScores.sort((a, c) => c.val - a.val);
    for (let k = 0; k < K; k++) {
      counts[selectionScores[k].idx] += 1;
    }
  }

  const totalSlots = T * K; // 200 assignments
  const f = counts.map((c) => c / totalSlots); // sums to 1.0, uniform = 0.125
  const P = probSums.map((p) => p / T);
  const auxLoss = 0.01 * N * f.reduce((acc, fi, idx) => acc + fi * P[idx], 0);
  const maxShare = Math.max(...f);
  const minShare = Math.min(...f);
  const imbalance = maxShare / 0.125;

  return { f, P, counts, b, auxLoss, maxShare, minShare, imbalance };
}

export function AttentionPositionalLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('scaling-entropy');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1: Scaling & Entropy
  const [dk, setDk] = useState<number>(128);
  const [useInvSqrt, setUseInvSqrt] = useState<boolean>(false);
  const [useQkNorm, setUseQkNorm] = useState<boolean>(false);

  // Preset 2: RoPE
  const [ropeBase, setRopeBase] = useState<number>(10000);
  const [ropeDelta, setRopeDelta] = useState<number>(18);
  const [ropePairIdx, setRopePairIdx] = useState<number>(6);

  // Preset 3: KV Cache
  const [kvArch, setKvArch] = useState<KvArch>('mla');
  const [seqLen, setSeqLen] = useState<number>(32768);
  const [batchSize, setBatchSize] = useState<number>(8);

  // Preset 4: MoE
  const [moeSkew, setMoeSkew] = useState<number>(1.8);
  const [moeMode, setMoeMode] = useState<MoeBalanceMode>('none');

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'scaling-entropy') {
      setDk(128);
      setUseInvSqrt(false);
      setUseQkNorm(false);
    } else if (id === 'rope-extrapolation') {
      setRopeBase(10000);
      setRopeDelta(18);
      setRopePairIdx(6);
    } else if (id === 'kv-cache-mla') {
      setKvArch('mla');
      setSeqLen(32768);
      setBatchSize(8);
    } else if (id === 'moe-balancing') {
      setMoeSkew(1.8);
      setMoeMode('none');
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.attn-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, useInvSqrt, useQkNorm, ropeBase, kvArch, moeMode] }
  );

  // Preset 1 calculations
  const scalingStats = useMemo(() => {
    const rawScale = Math.sqrt(dk);
    // Simulate late-training logit drift multiplier (1.9x) mitigated by QK-Norm
    const normFactor = useQkNorm ? 0.85 : 1.0;
    const effScale = (useInvSqrt ? 1.0 : rawScale) * normFactor;
    const logits = TOKEN_DOT_SEEDS.map((s) => s * effScale);
    const maxL = Math.max(...logits);
    const exps = logits.map((z) => Math.exp(Math.max(-40, z - maxL)));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    const probs = exps.map((e) => e / sumExp);
    const entropy = probs.reduce((acc, p) => (p > 1e-12 ? acc - p * Math.log(p) : acc), 0);
    const maxEntropy = Math.log(probs.length);
    const maxProb = Math.max(...probs);
    const maxGrad = Math.max(...probs.map((p) => p * (1 - p)));
    const logitStd = effScale;
    return { logits, probs, entropy, maxEntropy, maxProb, maxGrad, logitStd };
  }, [dk, useInvSqrt, useQkNorm]);

  // Preset 2 calculations (d_h = 64 => 32 pairs)
  const ropeStats = useMemo(() => {
    const dh = 64;
    const numPairs = dh / 2;
    const thetas = Array.from({ length: numPairs }, (_, i) => Math.pow(ropeBase, (-2 * i) / dh));
    const theta = thetas[ropePairIdx];
    const wavelength = (2 * Math.PI) / theta;
    const posN = 4;
    const posM = posN + ropeDelta;
    const angleK = posN * theta;
    const angleQ = posM * theta;
    const relAngle = ropeDelta * theta;

    // Relative envelope across Δ = 0..64
    const envelope: { delta: number; score: number }[] = [];
    for (let d = 0; d <= 64; d += 2) {
      let sumCos = 0;
      for (let i = 0; i < numPairs; i++) {
        sumCos += Math.cos(d * thetas[i]);
      }
      envelope.push({ delta: d, score: sumCos / numPairs });
    }
    return { theta, wavelength, angleK, angleQ, relAngle, posN, posM, envelope };
  }, [ropeBase, ropeDelta, ropePairIdx]);

  // Preset 3 calculations
  const kvStats = useMemo(() => {
    const L = 64;
    const bytesPerElem = 2; // BF16
    const archRows: { id: KvArch; label: string; elemsPerTokLayer: number; color: string }[] = [
      { id: 'mha', label: 'MHA (H_kv=64)', elemsPerTokLayer: 2 * 64 * 128, color: 'var(--danger)' },
      { id: 'gqa8', label: 'GQA-8 (H_kv=8)', elemsPerTokLayer: 2 * 8 * 128, color: 'var(--warn)' },
      { id: 'mla', label: 'DeepSeek MLA (512+64)', elemsPerTokLayer: 512 + 64, color: 'var(--ok)' },
      { id: 'mqa', label: 'MQA (H_kv=1)', elemsPerTokLayer: 2 * 1 * 128, color: 'var(--teal)' },
    ];
    const enriched = archRows.map((r) => {
      const gb = (r.elemsPerTokLayer * L * seqLen * batchSize * bytesPerElem) / 1e9;
      return { ...r, gb };
    });
    const selected = enriched.find((r) => r.id === kvArch) ?? enriched[2];
    const mhaGb = enriched[0].gb;
    const savingsRatio = mhaGb / selected.gb;
    return { enriched, selected, savingsRatio };
  }, [kvArch, seqLen, batchSize]);

  // Preset 4 calculations
  const moeStats = useMemo(() => computeMoeSimulation(moeSkew, moeMode), [moeSkew, moeMode]);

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
      title="Interactive Lab: Attention Scaling, RoPE Geometry, MLA KV-Compression & MoE Routing"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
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

        {/* Step 0 Prediction Box */}
        {step === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.81rem', fontWeight: 700, color: 'var(--accent)' }}>
                Predict Before Stepping ({preset.title})
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
              {preset.predictionPrompt}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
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

        {/* Interactive Parameter Strip */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.8rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'var(--bg-subtle)',
          }}
        >
          {presetId === 'scaling-entropy' && (
            <>
              <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>d_k:</span>
                {[4, 16, 64, 128, 256].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`step-btn ${dk === val ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.45rem', fontSize: '0.73rem' }}
                    onClick={() => setDk(val)}
                  >
                    {val}
                  </button>
                ))}
              </label>
              <button
                type="button"
                className={`step-btn ${useInvSqrt ? 'active' : ''}`}
                onClick={() => setUseInvSqrt((v) => !v)}
              >
                1/√d_k Scaling: {useInvSqrt ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${useQkNorm ? 'active' : ''}`}
                onClick={() => setUseQkNorm((v) => !v)}
              >
                QK-Norm: {useQkNorm ? 'ON' : 'OFF'}
              </button>
            </>
          )}

          {presetId === 'rope-extrapolation' && (
            <>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>θ_base:</span>
                {[10000, 100000, 500000].map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`step-btn ${ropeBase === b ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.42rem', fontSize: '0.72rem' }}
                    onClick={() => setRopeBase(b)}
                  >
                    {b >= 1000 ? `${b / 1000}k` : b}
                  </button>
                ))}
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Pair i={ropePairIdx}:</span>
                <input
                  type="range"
                  min={0}
                  max={31}
                  step={1}
                  value={ropePairIdx}
                  onChange={(e) => setRopePairIdx(Number(e.target.value))}
                  style={{ width: 85 }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Δ=m−n={ropeDelta}:</span>
                <input
                  type="range"
                  min={0}
                  max={48}
                  step={1}
                  value={ropeDelta}
                  onChange={(e) => setRopeDelta(Number(e.target.value))}
                  style={{ width: 95 }}
                />
              </label>
            </>
          )}

          {presetId === 'kv-cache-mla' && (
            <>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>Arch:</span>
                {(['mha', 'gqa8', 'mla', 'mqa'] as KvArch[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={`step-btn ${kvArch === a ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.45rem', fontSize: '0.73rem' }}
                    onClick={() => setKvArch(a)}
                  >
                    {a.toUpperCase()}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>Context T:</span>
                {[2048, 8192, 32768, 131072].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`step-btn ${seqLen === t ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.4rem', fontSize: '0.72rem' }}
                    onClick={() => setSeqLen(t)}
                  >
                    {t >= 1024 ? `${t / 1024}K` : t}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>Batch B:</span>
                {[1, 8, 32].map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`step-btn ${batchSize === b ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.4rem', fontSize: '0.72rem' }}
                    onClick={() => setBatchSize(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'moe-balancing' && (
            <>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>Balancing:</span>
                {(
                  [
                    { id: 'none', label: 'Unbalanced Top-2' },
                    { id: 'aux-loss', label: 'Switch Aux Loss' },
                    { id: 'aux-free', label: 'DeepSeek-V3 Aux-Free' },
                  ] as { id: MoeBalanceMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${moeMode === m.id ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.48rem', fontSize: '0.72rem' }}
                    onClick={() => setMoeMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Expert 0 Skew={moeSkew.toFixed(1)}:</span>
                <input
                  type="range"
                  min={0}
                  max={2.4}
                  step={0.2}
                  value={moeSkew}
                  onChange={(e) => setMoeSkew(Number(e.target.value))}
                  style={{ width: 95 }}
                />
              </label>
            </>
          )}
        </div>

        {/* Main SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem', background: 'var(--bg-elevated)' }}>
          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: SCALING & ENTROPY COLLAPSE */}
            {presetId === 'scaling-entropy' && (
              <>
                <rect x="14" y="10" width="460" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Softmax Weights a_j across 6 Tokens (d_k={dk}, {useInvSqrt ? '1/√d_k ON' : 'UNSCALED'})
                </text>

                {scalingStats.probs.map((p, idx) => {
                  const barX = 96;
                  const maxW = 290;
                  const y = 52 + idx * 32;
                  const w = Math.max(2, p * maxW);
                  const isCollapsedSpike = !useInvSqrt && p > 0.85;
                  return (
                    <g key={TOKEN_LABELS[idx]} className="attn-lab-anim">
                      <text x="28" y={y + 13} fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {TOKEN_LABELS[idx]}
                      </text>
                      <rect x={barX} y={y} width={maxW} height={18} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect
                        x={barX}
                        y={y}
                        width={w}
                        height={18}
                        rx="4"
                        fill={isCollapsedSpike ? 'var(--danger)' : useInvSqrt ? 'var(--ok)' : 'var(--accent)'}
                      />
                      <text x={barX + maxW + 10} y={y + 13} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(p * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}

                <text x="28" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Raw z_j = [{scalingStats.logits.map((v) => v.toFixed(1)).join(', ')}]
                </text>

                {/* Right Diagnostics Panel */}
                <rect x="490" y="10" width="316" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="506" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Variance &amp; Jacobian Diagnostics
                </text>

                <rect x="506" y="46" width="284" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="520" y="65" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Logit Std σ_z = {scalingStats.logitStd.toFixed(2)} (Var = {(scalingStats.logitStd ** 2).toFixed(1)})
                </text>
                <text x="520" y="82" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Target unit std = 1.00 | Max weight = {(scalingStats.maxProb * 100).toFixed(1)}%
                </text>
                <text x="520" y="96" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {useInvSqrt ? 'Scaled by 1/√d_k preserves O(1) variance' : 'Unscaled Var(q·k) grows linearly with d_k!'}
                </text>

                <rect
                  x="506"
                  y="116"
                  width="284"
                  height="60"
                  rx="7"
                  fill={scalingStats.entropy < 0.35 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={scalingStats.entropy < 0.35 ? 'var(--danger-border)' : 'var(--ok-border)'}
                />
                <text
                  x="520"
                  y="136"
                  fontSize="8.1"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={scalingStats.entropy < 0.35 ? 'var(--danger)' : 'var(--ok)'}
                >
                  Entropy H(a) = {scalingStats.entropy.toFixed(3)} / {scalingStats.maxEntropy.toFixed(2)} nats
                </text>
                <text x="520" y="154" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Max Jacobian ∂a/∂z = {scalingStats.maxGrad.toFixed(4)}
                </text>
                <text x="520" y="168" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {scalingStats.entropy < 0.35
                    ? 'COLLAPSED: Softmax saturated -> vanishing gradient'
                    : 'HEALTHY: Smooth routing & non-vanishing gradient'}
                </text>

                <rect x="506" y="188" width="284" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                <text x="520" y="207" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  QK-Norm Status: {useQkNorm ? 'BOUNDED (L2-normalized Q, K)' : 'UNBOUNDED norms'}
                </text>
                <text x="520" y="224" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Prevents attention logit growth spikes at &gt;10B scale
                </text>
              </>
            )}

            {/* PRESET 2: ROPE GEOMETRY & EXTRAPOLATION */}
            {presetId === 'rope-extrapolation' && (() => {
              const cx = 148;
              const cy = 136;
              const r = 74;
              const qx = cx + r * Math.cos(-ropeStats.angleQ);
              const qy = cy + r * Math.sin(-ropeStats.angleQ);
              const kx = cx + r * Math.cos(-ropeStats.angleK);
              const ky = cy + r * Math.sin(-ropeStats.angleK);

              // Envelope plot coords: x in [335, 785], y in [48, 224]
              const mapEx = (d: number) => 335 + (d / 64) * 445;
              const mapEy = (v: number) => 138 - v * 72;
              const pts = ropeStats.envelope
                .map((p) => `${mapEx(p.delta).toFixed(1)},${mapEy(p.score).toFixed(1)}`)
                .join(' ');

              return (
                <>
                  <rect x="14" y="10" width="276" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                    Complex Plane i={ropePairIdx} (θ_i={ropeStats.theta.toFixed(3)})
                  </text>

                  <circle cx={cx} cy={cy} r={r} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={cx - r - 10} y1={cy} x2={cx + r + 10} y2={cy} stroke="var(--border)" />
                  <line x1={cx} y1={cy - r - 10} x2={cx} y2={cy + r + 10} stroke="var(--border)" />

                  {/* Key vector at pos n */}
                  <line x1={cx} y1={cy} x2={kx} y2={ky} stroke="var(--ok)" strokeWidth="2.4" />
                  <circle cx={kx} cy={ky} r="4.5" fill="var(--ok)" />
                  <text x={kx + 6} y={ky - 4} fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    k@{ropeStats.posN}
                  </text>

                  {/* Query vector at pos m = n + Δ */}
                  <line x1={cx} y1={cy} x2={qx} y2={qy} stroke="var(--accent)" strokeWidth="2.4" />
                  <circle cx={qx} cy={qy} r="4.5" fill="var(--accent)" />
                  <text x={qx + 6} y={qy + 10} fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    q@{ropeStats.posM}
                  </text>

                  <text x="28" y="232" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Rel phase Δ·θ_i = {ropeStats.relAngle.toFixed(2)} rad · λ_i = {ropeStats.wavelength.toFixed(1)} tok
                  </text>
                  <text x="28" y="245" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    cos(Δ·θ_i) = {Math.cos(ropeStats.relAngle).toFixed(3)} (norm preserved)
                  </text>

                  {/* Right Envelope Plot */}
                  <rect x="304" y="10" width="502" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="320" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                    Multi-Frequency RoPE Inner-Product Envelope R(Δ) vs. Distance Δ
                  </text>

                  <line x1="335" y1="138" x2="785" y2="138" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <line x1="335" y1="54" x2="335" y2="220" stroke="var(--border-strong)" />
                  <text x="326" y="64" textAnchor="end" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+1</text>
                  <text x="326" y="141" textAnchor="end" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                  <text x="326" y="216" textAnchor="end" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">-1</text>

                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.2" points={pts} className="attn-lab-anim" />

                  {/* Current Delta marker */}
                  <line
                    x1={mapEx(ropeDelta)}
                    y1={54}
                    x2={mapEx(ropeDelta)}
                    y2={220}
                    stroke="var(--warn)"
                    strokeWidth="1.4"
                    strokeDasharray="4 2"
                  />
                  <text x="335" y="236" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Δ=0</text>
                  <text x="556" y="236" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Δ=32</text>
                  <text x="776" y="236" textAnchor="end" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Δ=64</text>
                  <text x="560" y="248" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Base θ={ropeBase.toLocaleString()} · High base reduces long-range phase aliasing
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: KV CACHE MHA vs GQA vs MLA */}
            {presetId === 'kv-cache-mla' && (
              <>
                <rect x="14" y="10" width="468" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  KV Cache Memory (GB, B={batchSize}, T={seqLen.toLocaleString()}, L=64, BF16)
                </text>

                {kvStats.enriched.map((row, idx) => {
                  const maxGb = kvStats.enriched[0].gb;
                  const y = 52 + idx * 46;
                  const barX = 166;
                  const maxW = 225;
                  const w = Math.max(4, (row.gb / maxGb) * maxW);
                  const isActive = row.id === kvArch;
                  return (
                    <g key={row.id} className="attn-lab-anim">
                      <rect
                        x="24"
                        y={y - 6}
                        width="448"
                        height="38"
                        rx="6"
                        fill={isActive ? 'var(--bg-elevated)' : 'transparent'}
                        stroke={isActive ? 'var(--accent)' : 'transparent'}
                      />
                      <text x="32" y={y + 10} fontSize="8" fontWeight={isActive ? '700' : '500'} fontFamily="var(--font-mono)" fill="var(--text)">
                        {row.label}
                      </text>
                      <text x="32" y={y + 23} fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {row.elemsPerTokLayer.toLocaleString()} elems/tok/layer
                      </text>
                      <rect x={barX} y={y + 2} width={maxW} height={18} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect x={barX} y={y + 2} width={w} height={18} rx="4" fill={row.color} />
                      <text x={barX + maxW + 8} y={y + 15} fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {row.gb.toFixed(2)} GB
                      </text>
                    </g>
                  );
                })}

                {/* Right Panel: MLA Absorption Diagram */}
                <rect x="496" y="10" width="310" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Selected: {kvStats.selected.label}
                </text>

                <rect x="512" y="44" width="278" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="526" y="64" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Cache Reduction vs. MHA: {kvStats.savingsRatio.toFixed(1)}× smaller
                </text>
                <text x="526" y="81" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Total footprint: {kvStats.selected.gb.toFixed(2)} GB (vs {kvStats.enriched[0].gb.toFixed(2)} GB)
                </text>
                <text x="526" y="95" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {kvArch === 'mla' ? (
                    <>
                      Stores compressed c<tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-4.5" fontSize="5.5">KV</tspan><tspan dy="2.5"> (512) + k</tspan><tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-4.5" fontSize="5.5">R</tspan><tspan dy="2.5"> (64) only!</tspan>
                    </>
                  ) : kvArch === 'gqa8' ? (
                    '8 query heads share each KV head (8× savings)'
                  ) : kvArch === 'mqa' ? (
                    'All 64 Q heads share 1 KV head (capacity bottleneck)'
                  ) : (
                    'Full 64 K/V heads cached (HBM bandwidth bound)'
                  )}
                </text>

                <rect x="512" y="116" width="278" height="124" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="526" y="136" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  MLA Inference Matrix Absorption Trick
                </text>
                <text x="526" y="156" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  1. Cache c<tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-4.5" fontSize="5.5">KV</tspan><tspan dy="2.5"> = W</tspan><tspan dy="-2.5" fontSize="5.5">DKV</tspan><tspan dy="2.5"> h</tspan><tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-2"> (no K, V stored!)</tspan>
                </text>
                <text x="526" y="174" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  2. Fold W<tspan dy="-2.5" fontSize="5.5">UK</tspan><tspan dy="2.5"> into Q: q_abs = (W</tspan><tspan dy="-2.5" fontSize="5.5">UQ</tspan><tspan dy="2.5"> c</tspan><tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-4.5" fontSize="5.5">Q</tspan><tspan dy="2.5">)ᵀ W</tspan><tspan dy="-2.5" fontSize="5.5">UK</tspan>
                </text>
                <text x="526" y="192" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  3. Score = q_abs · c<tspan dy="2" fontSize="5.5">j</tspan><tspan dy="-4.5" fontSize="5.5">KV</tspan><tspan dy="2.5"> + (q</tspan><tspan dy="2" fontSize="5.5">t</tspan><tspan dy="-4.5" fontSize="5.5">R</tspan><tspan dy="2.5">)ᵀ k</tspan><tspan dy="2" fontSize="5.5">j</tspan><tspan dy="-4.5" fontSize="5.5">R</tspan>
                </text>
                <text x="526" y="214" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                  4. Fold W<tspan dy="-2.5" fontSize="5.5">UV</tspan><tspan dy="2.5"> into W</tspan><tspan dy="-2.5" fontSize="5.5">O</tspan><tspan dy="2.5"> after softmax!</tspan>
                </text>
              </>
            )}

            {/* PRESET 4: MOE LOAD BALANCING */}
            {presetId === 'moe-balancing' && (
              <>
                <rect x="14" y="10" width="468" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Expert Token Load Fraction f_i (8 Experts, Top-2 · Uniform = 12.5%)
                </text>

                {/* Uniform reference line at 12.5% */}
                {(() => {
                  const baseY = 216;
                  const scaleH = 380; // 0.35 -> 133px
                  const uniY = baseY - 0.125 * scaleH;
                  return (
                    <>
                      <line x1="36" y1={uniY} x2="462" y2={uniY} stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />
                      <text x="462" y={uniY - 4} textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                        12.5% uniform target
                      </text>
                      {moeStats.f.map((fi, i) => {
                        const x = 44 + i * 52;
                        const h = Math.min(165, Math.max(3, fi * scaleH));
                        const overloaded = fi > 0.19;
                        const starved = fi < 0.06;
                        return (
                          <g key={i} className="attn-lab-anim">
                            <rect
                              x={x}
                              y={baseY - h}
                              width="34"
                              height={h}
                              rx="4"
                              fill={overloaded ? 'var(--danger)' : starved ? 'var(--warn)' : 'var(--accent)'}
                            />
                            <text x={x + 17} y={baseY - h - 5} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                              {(fi * 100).toFixed(0)}%
                            </text>
                            <text x={x + 17} y={232} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                              E{i}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}

                {/* Right Diagnostics */}
                <rect x="496" y="10" width="310" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Routing Balance &amp; Gradient Diagnostics
                </text>

                <rect
                  x="512"
                  y="46"
                  width="278"
                  height="64"
                  rx="7"
                  fill={moeStats.imbalance > 1.55 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={moeStats.imbalance > 1.55 ? 'var(--danger-border)' : 'var(--ok-border)'}
                />
                <text
                  x="526"
                  y="66"
                  fontSize="8.1"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={moeStats.imbalance > 1.55 ? 'var(--danger)' : 'var(--ok)'}
                >
                  Load Imbalance (max/avg): {moeStats.imbalance.toFixed(2)}×
                </text>
                <text x="526" y="84" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Peak E_max = {(moeStats.maxShare * 100).toFixed(1)}% · Min = {(moeStats.minShare * 100).toFixed(1)}%
                </text>
                <text x="526" y="99" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {moeStats.imbalance > 1.55 ? 'SKEWED: Expert 0 hot-spot / straggler' : 'BALANCED: Near-uniform dispatch'}
                </text>

                <rect x="512" y="122" width="278" height="118" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="526" y="142" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Mode: {moeMode === 'none' ? 'Unbalanced' : moeMode === 'aux-loss' ? 'Switch Aux Loss' : 'DeepSeek-V3 Aux-Free'}
                </text>
                <text x="526" y="160" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {moeMode === 'aux-loss'
                    ? `L_aux = ${(moeStats.auxLoss).toFixed(4)} (injects router grad)`
                    : moeMode === 'aux-free'
                    ? `b[0..3] = [${moeStats.b.slice(0, 4).map((v) => v.toFixed(2)).join(', ')}]`
                    : 'No balance term; rich-get-richer collapse'}
                </text>
                <text x="526" y="180" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {moeMode === 'aux-free'
                    ? 'Top-k picks argmax(s_i + b_i); gate uses pure s_i!'
                    : moeMode === 'aux-loss'
                    ? 'Grad conflict with LM cross-entropy slightly hurts PPL'
                    : 'Try switching to Aux-Free to watch b_0 penalize E0'}
                </text>
                <text x="526" y="202" fontSize="7.5" fontFamily="var(--font-mono)" fill={moeMode === 'aux-free' ? 'var(--ok)' : 'var(--text-muted)'}>
                  LM Gradient Pollution: {moeMode === 'aux-loss' ? 'YES (α·∇L_aux)' : 'ZERO'}
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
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
                  fontSize: '0.77rem',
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
                      : `Your prediction (${preset.options.find((o) => o.id === prediction)?.label ?? prediction}) differed`}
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
