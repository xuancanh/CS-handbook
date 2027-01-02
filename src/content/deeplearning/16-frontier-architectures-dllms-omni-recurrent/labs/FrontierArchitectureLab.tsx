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

type PresetId = 'dllm-bd3' | 'titans-mhc' | 'omni-transfusion' | 'recurrent-huginn';
type ResidualMode = 'standard-res' | 'unconstrained-hc' | 'mhc-birkhoff';
type OmniMode = 'chameleon' | 'var' | 'transfusion';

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
  'dllm-bd3': {
    id: 'dllm-bd3',
    shortLabel: '1. dLLM & BD3-LM',
    title: 'Block Diffusion (BD3-LM) vs. Pure AR vs. Full-Sequence dLLM',
    subtitle: 'L = 32 tokens · block size B′ · intra-block steps T_block · pair correlation ρ',
    predictionPrompt:
      'You decode 32 tokens with strongly correlated pairs ("New York" vs. "Los Angeles"). What breaks if you use full-sequence 1-step diffusion (B′ = 32, T_block = 1) instead of BD3-LM (B′ = 8, T_block = 4)?',
    options: [
      {
        id: 'kv-only',
        label: 'Only KV caching is lost; parallel sampling always matches joint distribution accuracy',
      },
      {
        id: 'marginal-error',
        label: 'Both KV reuse and joint correlation break: simultaneous 1-step unmasking samples product-of-marginals ("New Angeles")',
      },
      {
        id: 'slower',
        label: 'Full-sequence 1-step diffusion becomes slower than autoregressive decoding',
      },
    ],
    truth: 'marginal-error',
    stepSummaries: [
      'Adjust block size B′ (B′ = 1 is pure AR; B′ = 32 is full-sequence dLLM), steps per block T_block, and correlation ρ.',
      'Pure AR (B′ = 1) reuses KV cache for past tokens but requires 32 sequential passes. Full-seq dLLM (B′ = 32) cuts serial passes but cannot cache KV across denoising steps.',
      'When multiple correlated tokens are unmasked in a single pass, sampling independently from marginals p(x_i|x_t)·p(x_j|x_t) incurs correlation error proportional to ρ / T_block.',
      'BD3-LM (B′ = 4..8, T_block = 4) hits the sweet spot: causal KV caching over completed blocks + parallel confidence-remasked denoising inside the active block.',
    ],
    verdictSummary:
      'Block Diffusion interpolates AR and dLLM: past blocks stay KV-cached while intra-block iterative steps suppress product-of-marginals correlation errors.',
    isOkVerdict: true,
  },
  'titans-mhc': {
    id: 'titans-mhc',
    shortLabel: '2. Titans & mHC',
    title: 'Titans Surprise-Driven Test-Time Memory & mHC Birkhoff Stability',
    subtitle: '16-step stream (needle at t = 4) · 32-layer residual stream width n = 4',
    predictionPrompt:
      'A 32-layer model widens its residual stream from n = 1 to n = 4 using unconstrained Hyper-Connections (HC). What happens to the cross-layer residual product ∏ H_l^res?',
    options: [
      {
        id: 'bounded',
        label: 'It stays bounded near 1.0 automatically because LayerNorm normalizes the sublayer output',
      },
      {
        id: 'drifts',
        label: 'Unconstrained mixing matrices lose identity preservation, causing spectral norm explosion/collapse; mHC fixes this via Birkhoff projection',
      },
      {
        id: 'zero',
        label: 'Widening n to 4 reduces memory bandwidth and turns all layers into linear SSMs',
      },
    ],
    truth: 'drifts',
    stepSummaries: [
      'Tune the Titans surprise gradient spike, forgetting decay α_t, and compare Standard ResNet, Unconstrained HC, and mHC (Birkhoff doubly stochastic).',
      'At t = 4 a surprising needle produces a large ||∇_M ℓ|| spike. Momentum S_t carries the surprise forward while (1 − α_t) controls long-horizon decay.',
      'Across 32 layers, unconstrained n×n mixing matrices H_l^res multiply together without norm control: a per-layer spectral norm of 1.08 compounds to 1.08³² ≈ 11.7×!',
      'mHC applies Sinkhorn–Knopp to project H_l^res onto the Birkhoff polytope (doubly stochastic matrices): spectral norm ≤ 1 at every layer and closed under composition.',
    ],
    verdictSummary:
      'Titans updates deep MLP memory parameters via surprise gradients with forgetting decay, while mHC restores ResNet-grade identity stability across wide multi-stream residuals.',
    isOkVerdict: true,
  },
  'omni-transfusion': {
    id: 'omni-transfusion',
    shortLabel: '3. VAR & Transfusion',
    title: 'Unified Omni-Modal: Chameleon VQ vs. VAR Next-Scale vs. Transfusion',
    subtitle: 'G × G image grid · mixed text + image sequence · attention mask & step count',
    predictionPrompt:
      'How does VAR cut sequential steps on a 16×16 latent grid from 256 (raster AR) down to 5–10 steps while keeping exact autoregressive conditioning?',
    options: [
      {
        id: 'drop-tokens',
        label: 'It drops 90% of spatial tokens and upsamples with bicubic interpolation',
      },
      {
        id: 'next-scale',
        label: 'It predicts all h_k × w_k tokens at scale k in parallel, causally conditioned on coarser scales r_1..r_{k−1}',
      },
      {
        id: 'no-causal',
        label: 'It removes causal masking everywhere and trains with pure L2 reconstruction loss',
      },
    ],
    truth: 'next-scale',
    stepSummaries: [
      'Switch between Chameleon (discrete VQ raster AR), VAR (coarse-to-fine Next-Scale), and Transfusion (AR text + bidirectional continuous flow images).',
      'Chameleon serializes every spatial patch (G² steps) and suffers logit divergence between text and image tokens without QK-Norm and z-loss.',
      'VAR groups tokens into multi-scale residual maps (1×1 → 2×2 → … → G×G): block-causal attention lets every token at scale k decode in one parallel pass.',
      'Transfusion keeps causal masking across text/image turns and switches to bidirectional attention inside each image block, pairing cross-entropy with flow/diffusion loss.',
    ],
    verdictSummary:
      'VAR replaces next-token raster order with next-scale parallelism (O(log G) steps), while Transfusion unifies discrete text AR and continuous image flow in one Transformer.',
    isOkVerdict: true,
  },
  'recurrent-huginn': {
    id: 'recurrent-huginn',
    shortLabel: '4. Huginn & Coconut',
    title: 'Recurrent-Depth Latent Reasoning (Huginn) vs. Explicit CoT Tokens',
    subtitle: '3.5B looped weights vs. 32B static · recurrence depth r · CoT tokens T_cot',
    predictionPrompt:
      'In Huginn, you increase test-time recurrence depth r from 4 to 32 loops on a fixed 128-token prompt. What happens to the prompt KV-cache sequence length and effective depth?',
    options: [
      {
        id: 'kv-const',
        label: 'Sequence length stays 128 (constant token footprint) while effective serial depth scales linearly as L_prelude + r·L_core + L_coda',
      },
      {
        id: 'kv-grows',
        label: 'KV sequence length grows 32× because every loop appends new discrete tokens to the vocabulary stream',
      },
      {
        id: 'depth-fixed',
        label: 'Effective depth stays fixed because weight-tying cancels out repeated core evaluations',
      },
    ],
    truth: 'kv-const',
    stepSummaries: [
      'Sweep recurrence loops r (for Huginn) and explicit CoT length T_cot (for standard reasoning LLMs), and toggle input re-injection.',
      'Explicit CoT scales depth via L·T_cot, paying a O(T_cot) KV-cache growth penalty and forcing continuous thoughts through a 1-hot vocabulary bottleneck.',
      'Huginn executes r iterations of the shared Core block R(s_{i−1}, e) in continuous latent space, scaling serial depth without generating extra vocabulary tokens.',
      'Without input re-injection e, repeated weight-tied loops suffer state drift at high r; anchoring each iteration with e + RMSNorm preserves clean reasoning gains.',
    ],
    verdictSummary:
      'Recurrent-depth Transformers decouple model parameters from test-time serial depth in latent space, avoiding the discrete vocabulary bottleneck of token-space CoT.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = ['dllm-bd3', 'titans-mhc', 'omni-transfusion', 'recurrent-huginn'];
const STEP_LABELS = ['1. Predict', '2. Inspect Geometry', '3. Observe Scaling', '4. Explain'];

function computeBirkhoffNorms(mode: ResidualMode, width: number) {
  const layers = 32;
  const gains: number[] = [];
  let acc = 1;
  for (let l = 0; l <= layers; l += 1) {
    gains.push(acc);
    if (mode === 'standard-res') {
      acc *= 1.0;
    } else if (mode === 'unconstrained-hc') {
      const perLayer = width === 1 ? 1.02 : 1.078;
      acc *= perLayer;
    } else {
      // Doubly stochastic matrix has largest singular value <= 1.0 (Birkhoff polytope)
      const perLayer = width === 1 ? 1.0 : 0.996;
      acc *= perLayer;
    }
  }
  return gains;
}

function computeTitansMemory(surpriseSpike: number, alpha: number) {
  const steps = 16;
  const normTrace: number[] = [];
  const recallTrace: number[] = [];
  let mNorm = 0.25;
  let momentum = 0;
  let needleSignal = 0;
  for (let t = 0; t < steps; t += 1) {
    const isNeedle = t === 4;
    const gradMag = isNeedle ? surpriseSpike : 0.14;
    const eta = 0.65;
    const theta = 0.42;
    momentum = eta * momentum + theta * gradMag;
    mNorm = Math.min(2.4, (1 - alpha) * mNorm + 0.32 * momentum);
    if (isNeedle) {
      needleSignal = Math.min(1.0, 0.35 + 0.38 * surpriseSpike);
    } else if (t > 4) {
      // Distractor interference decays signal faster when alpha is large
      needleSignal = Math.max(0.08, needleSignal * (1 - alpha * 0.72));
    }
    normTrace.push(mNorm);
    recallTrace.push(needleSignal);
  }
  return { normTrace, recallTrace };
}

export function FrontierArchitectureLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('dllm-bd3');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1: BD3-LM
  const [blockSize, setBlockSize] = useState<number>(8);
  const [stepsPerBlock, setStepsPerBlock] = useState<number>(4);
  const [pairCorr, setPairCorr] = useState<number>(0.75);

  // Preset 2: Titans & mHC
  const [surpriseSpike, setSurpriseSpike] = useState<number>(1.6);
  const [decayAlpha, setDecayAlpha] = useState<number>(0.08);
  const [resMode, setResMode] = useState<ResidualMode>('unconstrained-hc');
  const [streamWidth, setStreamWidth] = useState<number>(4);

  // Preset 3: Omni-Modal
  const [omniMode, setOmniMode] = useState<OmniMode>('var');
  const [gridDim, setGridDim] = useState<number>(16);
  const [lambdaDiff, setLambdaDiff] = useState<number>(5.0);

  // Preset 4: Huginn vs CoT
  const [loopDepth, setLoopDepth] = useState<number>(16);
  const [cotTokens, setCotTokens] = useState<number>(128);
  const [injectInput, setInjectInput] = useState<boolean>(true);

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
        '.fa-anim',
        { opacity: 0, y: 5 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.015, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, blockSize, resMode, omniMode, injectInput] }
  );

  // Derived metrics
  const bd3Metrics = useMemo(() => {
    const seqLen = 32;
    const effectiveSteps = blockSize === 1 ? 1 : stepsPerBlock;
    const numBlocks = seqLen / blockSize;
    const totalNfe = numBlocks * effectiveSteps;
    const speedup = seqLen / totalNfe;
    const kvReusePct = ((seqLen - blockSize) / seqLen) * 100;
    const parallelBatch = Math.max(1, blockSize / effectiveSteps);
    // Product-of-marginals correlation penalty grows with tokens-per-step and pair correlation
    const marginalErr =
      blockSize === 1 ? 0 : Math.min(0.95, pairCorr * (1 - 1 / parallelBatch) * 0.85);
    return { seqLen, numBlocks, effectiveSteps, totalNfe, speedup, kvReusePct, marginalErr };
  }, [blockSize, stepsPerBlock, pairCorr]);

  const titansMhcMetrics = useMemo(() => {
    const titans = computeTitansMemory(surpriseSpike, decayAlpha);
    const gains = computeBirkhoffNorms(resMode, streamWidth);
    return { titans, gains, finalGain: gains[gains.length - 1] };
  }, [surpriseSpike, decayAlpha, resMode, streamWidth]);

  const omniMetrics = useMemo(() => {
    const totalPatches = gridDim * gridDim;
    const varScales = Math.round(Math.log2(gridDim)) + 1;
    const flowSteps = 20;
    const stepsNeeded =
      omniMode === 'chameleon' ? totalPatches : omniMode === 'var' ? varScales : flowSteps;
    const attnPattern =
      omniMode === 'transfusion'
        ? 'Causal Text + Bidir Image Block'
        : omniMode === 'var'
        ? 'Block-Causal Multi-Scale'
        : '1D Causal Raster (QK-Norm + z-loss)';
    const stabilityRisk =
      omniMode === 'chameleon'
        ? 'High without QK-Norm (shared softmax)'
        : omniMode === 'transfusion'
        ? `Balanced (λ_diff = ${lambdaDiff.toFixed(1)})`
        : 'Low (scale-wise residual VQ)';
    return { totalPatches, varScales, stepsNeeded, attnPattern, stabilityRisk };
  }, [omniMode, gridDim, lambdaDiff]);

  const huginnMetrics = useMemo(() => {
    const lPrelude = 2;
    const lCore = 4;
    const lCoda = 2;
    const huginnDepth = lPrelude + loopDepth * lCore + lCoda;
    const staticLayers = 32;
    const cotDepth = staticLayers * Math.max(1, Math.round(cotTokens / 32));
    // KV cache footprint for 128 prompt tokens + CoT tokens (rough 0.25 MB / token for 32L GQA vs 0.06 MB for 3.5B)
    const huginnKvMb = 128 * 0.06;
    const cotKvMb = (128 + cotTokens) * 0.25;
    const accCurve = [1, 4, 8, 16, 32].map((r) => {
      const base = 34 + 34 * (1 - Math.exp(-r / 9.5));
      const drift = !injectInput && r > 8 ? (r - 8) * 1.15 : 0;
      return Math.max(22, Math.min(82, base - drift));
    });
    return { huginnDepth, cotDepth, huginnKvMb, cotKvMb, accCurve };
  }, [loopDepth, cotTokens, injectInput]);

  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;
  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : step > 0
    ? 'lab-banner--warn'
    : '';

  const labelSm = { fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' } as const;
  const btnSm = { padding: '0.15rem 0.45rem', fontSize: '0.73rem' } as const;

  return (
    <CustomLab
      title="Frontier Architecture Simulator: BD3-LM, Titans/mHC, VAR/Transfusion & Huginn"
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
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {preset.subtitle}
          </span>
        </div>

        {/* Prediction Card on Step 0 */}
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

        {/* Interactive Controls */}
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
          {presetId === 'dllm-bd3' && (
            <>
              <div style={labelSm}>
                <span className="mono">Block B′:</span>
                {[1, 4, 8, 16, 32].map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`step-btn ${blockSize === b ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setBlockSize(b)}
                  >
                    {b === 1 ? '1 (AR)' : b === 32 ? '32 (Full)' : `${b}`}
                  </button>
                ))}
              </div>
              <label className="mono" style={labelSm}>
                <span>T_block = {bd3Metrics.effectiveSteps}</span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  disabled={blockSize === 1}
                  value={stepsPerBlock}
                  onChange={(e) => setStepsPerBlock(Number(e.target.value))}
                />
              </label>
              <label className="mono" style={labelSm}>
                <span>Pair ρ = {pairCorr.toFixed(2)}</span>
                <input
                  type="range"
                  min={0}
                  max={0.95}
                  step={0.05}
                  value={pairCorr}
                  onChange={(e) => setPairCorr(Number(e.target.value))}
                />
              </label>
            </>
          )}

          {presetId === 'titans-mhc' && (
            <>
              <label className="mono" style={labelSm}>
                <span>Surprise ||∇ℓ|| = {surpriseSpike.toFixed(1)}</span>
                <input
                  type="range"
                  min={0.4}
                  max={2.4}
                  step={0.2}
                  value={surpriseSpike}
                  onChange={(e) => setSurpriseSpike(Number(e.target.value))}
                />
              </label>
              <label className="mono" style={labelSm}>
                <span>Forget α = {decayAlpha.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.02}
                  max={0.3}
                  step={0.02}
                  value={decayAlpha}
                  onChange={(e) => setDecayAlpha(Number(e.target.value))}
                />
              </label>
              <div style={labelSm}>
                <span className="mono">Residual:</span>
                {(
                  [
                    ['standard-res', 'ResNet (n=1)'],
                    ['unconstrained-hc', 'Unconstrained HC (n=4)'],
                    ['mhc-birkhoff', 'mHC Birkhoff (n=4)'],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${resMode === m ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => {
                      setResMode(m);
                      setStreamWidth(m === 'standard-res' ? 1 : 4);
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'omni-transfusion' && (
            <>
              <div style={labelSm}>
                <span className="mono">Architecture:</span>
                {(
                  [
                    ['chameleon', 'Chameleon (VQ AR)'],
                    ['var', 'VAR (Next-Scale)'],
                    ['transfusion', 'Transfusion (AR + Flow)'],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${omniMode === m ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setOmniMode(m)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <div style={labelSm}>
                <span className="mono">Grid:</span>
                {[8, 16, 32].map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`step-btn ${gridDim === g ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setGridDim(g)}
                  >
                    {g}×{g}
                  </button>
                ))}
              </div>
              {omniMode === 'transfusion' && (
                <label className="mono" style={labelSm}>
                  <span>λ_diff = {lambdaDiff.toFixed(1)}</span>
                  <input
                    type="range"
                    min={0.5}
                    max={5.0}
                    step={0.5}
                    value={lambdaDiff}
                    onChange={(e) => setLambdaDiff(Number(e.target.value))}
                  />
                </label>
              )}
            </>
          )}

          {presetId === 'recurrent-huginn' && (
            <>
              <label className="mono" style={labelSm}>
                <span>Huginn loops r = {loopDepth}</span>
                <input
                  type="range"
                  min={1}
                  max={32}
                  step={1}
                  value={loopDepth}
                  onChange={(e) => setLoopDepth(Number(e.target.value))}
                />
              </label>
              <label className="mono" style={labelSm}>
                <span>CoT tokens T = {cotTokens}</span>
                <input
                  type="range"
                  min={32}
                  max={512}
                  step={32}
                  value={cotTokens}
                  onChange={(e) => setCotTokens(Number(e.target.value))}
                />
              </label>
              <button
                type="button"
                className={`step-btn ${injectInput ? 'active' : 'danger-active'}`}
                style={btnSm}
                onClick={() => setInjectInput((v) => !v)}
              >
                Input Re-Injection: {injectInput ? 'ON (Stable)' : 'OFF (Drift)'}
              </button>
            </>
          )}
        </div>

        {/* Visualization Canvas */}
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <svg
            viewBox="0 0 820 258"
            style={{ width: '100%', height: 'auto', display: 'block', minWidth: 680, maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'dllm-bd3' && (
              <>
                <rect x="12" y="10" width="516" height="238" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="31" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  32-Token Sequence Schedule (B′ = {blockSize}, Active Block = Block 2)
                </text>
                {Array.from({ length: 32 }).map((_, i) => {
                  const col = i % 16;
                  const row = Math.floor(i / 16);
                  const bx = 28 + col * 30;
                  const by = 48 + row * 48;
                  const bIdx = Math.floor(i / blockSize);
                  const activeBlockIdx = Math.min(bd3Metrics.numBlocks - 1, 1);
                  const isPast = bIdx < activeBlockIdx;
                  const isActive = bIdx === activeBlockIdx;
                  const fill = isPast
                    ? 'var(--ok-soft)'
                    : isActive
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                  const stroke = isPast
                    ? 'var(--ok-border)'
                    : isActive
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                  return (
                    <g key={i} className="fa-anim">
                      <rect x={bx} y={by} width="26" height="34" rx="4" fill={fill} stroke={stroke} />
                      <text
                        x={bx + 13}
                        y={by + 14}
                        textAnchor="middle"
                        fontSize="7.4"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        t{i + 1}
                      </text>
                      <text
                        x={bx + 13}
                        y={by + 27}
                        textAnchor="middle"
                        fontSize="7.2"
                        fontFamily="var(--font-mono)"
                        fill={isPast ? 'var(--ok)' : isActive ? 'var(--accent)' : 'var(--text-muted)'}
                      >
                        {isPast ? 'KV' : isActive ? 'DEN' : 'MSK'}
                      </text>
                    </g>
                  );
                })}
                <rect x="28" y="152" width="484" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="42" y="172" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Legend: [KV] Past Clean Block (Cached) · [DEN] Active Bidirectional Block · [MSK] Future
                </text>
                <text x="42" y="192" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                  KV Cache Reuse Fraction: {bd3Metrics.kvReusePct.toFixed(1)}% (0% when B′ = 32)
                </text>
                <text x="42" y="210" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Total Forward Passes (NFE): {bd3Metrics.totalNfe} ({bd3Metrics.speedup.toFixed(2)}× parallelism vs AR)
                </text>

                <rect x="542" y="10" width="266" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="558" y="31" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Speedup vs. Marginal Error
                </text>
                <text x="558" y="60" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Mode: {blockSize === 1 ? 'Pure AR' : blockSize === 32 ? 'Full-Seq dLLM' : 'BD3-LM Hybrid'}
                </text>
                <text x="558" y="84" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Blocks K = {bd3Metrics.numBlocks} · Steps/blk = {bd3Metrics.effectiveSteps}
                </text>
                <text x="558" y="110" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
                  Joint Correlation Error Risk:
                </text>
                <rect x="558" y="120" width="234" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <rect
                  x="558"
                  y="120"
                  width={Math.max(4, bd3Metrics.marginalErr * 234)}
                  height="16"
                  rx="4"
                  fill={bd3Metrics.marginalErr > 0.45 ? 'var(--danger)' : bd3Metrics.marginalErr > 0.2 ? 'var(--warn)' : 'var(--ok)'}
                />
                <text x="558" y="154" fontSize="7.9" fontFamily="var(--font-mono)" fill={bd3Metrics.marginalErr > 0.45 ? 'var(--danger)' : 'var(--ok)'}>
                  {(bd3Metrics.marginalErr * 100).toFixed(1)}% marginal mismatch risk
                </text>
                <text x="558" y="184" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Confidence remasking unmasks
                </text>
                <text x="558" y="198" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  top-margin tokens first so coupled
                </text>
                <text x="558" y="212" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  partners condition on them next.
                </text>
              </>
            )}

            {presetId === 'titans-mhc' && (
              <>
                <rect x="12" y="10" width="392" height="238" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  Titans Test-Time MLP Memory (Needle at t = 4)
                </text>
                <line x1="48" y1="205" x2="386" y2="205" stroke="var(--border-strong)" />
                <line x1="48" y1="48" x2="48" y2="205" stroke="var(--border-strong)" />
                <line x1={48 + 4 * 21} y1="48" x2={48 + 4 * 21} y2="205" stroke="var(--accent)" strokeDasharray="3 3" />
                <text x={52 + 4 * 21} y="58" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
                  t=4 needle
                </text>
                <polyline
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth="2.4"
                  points={titansMhcMetrics.titans.normTrace
                    .map((v, i) => `${48 + i * 21},${205 - (v / 2.5) * 145}`)
                    .join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2.4"
                  points={titansMhcMetrics.titans.recallTrace
                    .map((v, i) => `${48 + i * 21},${205 - v * 145}`)
                    .join(' ')}
                />
                <text x="48" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
                  — Memory ||M_t|| (surprise + momentum)
                </text>
                <text x="234" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                  — Needle recall
                </text>

                <rect x="416" y="10" width="392" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="432" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  32-Layer Residual Norm: ∏ ||H_l^res||₂
                </text>
                <line x1="454" y1="196" x2="788" y2="196" stroke="var(--border-strong)" />
                <line x1="454" y1="50" x2="454" y2="196" stroke="var(--border-strong)" />
                <line x1="454" y1="175" x2="788" y2="175" stroke="var(--ok)" strokeDasharray="3 3" />
                <text x="460" y="170" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                  1.0× identity invariant
                </text>
                <polyline
                  fill="none"
                  stroke={resMode === 'unconstrained-hc' ? 'var(--danger)' : 'var(--ok)'}
                  strokeWidth="2.6"
                  points={titansMhcMetrics.gains
                    .map((g, l) => `${454 + l * 10.2},${196 - Math.min(12.5, g) * 11}`)
                    .join(' ')}
                />
                <text
                  x="432"
                  y="218"
                  fontSize="7.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={resMode === 'unconstrained-hc' ? 'var(--danger)' : 'var(--ok)'}
                >
                  Depth-32 Signal Gain: {titansMhcMetrics.finalGain.toFixed(2)}× ({resMode})
                </text>
                <text x="432" y="234" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Sinkhorn–Knopp keeps H_l^res ∈ Birkhoff polytope (||H||₂ ≤ 1)
                </text>
              </>
            )}

            {presetId === 'omni-transfusion' && (
              <>
                <rect x="12" y="10" width="380" height="238" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  Mixed-Modal Attention Mask (Text + Image Block)
                </text>
                {Array.from({ length: 8 }).map((_, r) =>
                  Array.from({ length: 8 }).map((__, c) => {
                    const isTextRow = r < 4;
                    const isTextCol = c < 4;
                    let allowed = false;
                    if (omniMode === 'chameleon') {
                      allowed = c <= r;
                    } else if (omniMode === 'var') {
                      // Scale blocks: [0..3 text], [4..4 scale1], [5..7 scale2]
                      const rowGroup = r < 4 ? r : r === 4 ? 4 : 5;
                      const colGroup = c < 4 ? c : c === 4 ? 4 : 5;
                      allowed = colGroup <= rowGroup;
                    } else {
                      // Transfusion: causal text, bidirectional inside image block [4..7]
                      if (isTextRow) allowed = isTextCol && c <= r;
                      else allowed = isTextCol || c >= 4;
                    }
                    const fill = !allowed
                      ? 'var(--bg-subtle)'
                      : !isTextRow && !isTextCol && omniMode !== 'chameleon'
                      ? 'var(--accent)'
                      : 'var(--ok)';
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={44 + c * 22}
                        y={48 + r * 22}
                        width="19"
                        height="19"
                        rx="3"
                        fill={fill}
                        opacity={allowed ? 0.85 : 0.35}
                        stroke="var(--border-strong)"
                      />
                    );
                  })
                )}
                <text x="234" y="72" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Green: Causal prefix
                </text>
                <text x="234" y="92" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Blue: Parallel block
                </text>
                <text x="234" y="112" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Gray: Masked future
                </text>
                <text x="234" y="150" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  Pattern:
                </text>
                <text x="234" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {omniMetrics.attnPattern}
                </text>

                <rect x="406" y="10" width="402" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="422" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  Step Cost & Training Stability ({gridDim}×{gridDim} = {omniMetrics.totalPatches} patches)
                </text>
                <text x="422" y="64" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
                  Sequential Passes Required: {omniMetrics.stepsNeeded}
                </text>
                <rect x="422" y="74" width="366" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <rect
                  x="422"
                  y="74"
                  width={Math.max(8, Math.min(366, (omniMetrics.stepsNeeded / omniMetrics.totalPatches) * 366))}
                  height="16"
                  rx="4"
                  fill={omniMode === 'chameleon' ? 'var(--warn)' : 'var(--ok)'}
                />
                <text x="422" y="118" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Chameleon raster AR: {omniMetrics.totalPatches} sequential steps (1 patch/step)
                </text>
                <text x="422" y="138" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
                  VAR next-scale: {omniMetrics.varScales} dyadic scales (1, 2, 4, …, {gridDim})
                </text>
                <text x="422" y="152" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  (Paper ImageNet-256 uses 10 finer scales: 1,2,3,4,5,6,8,10,13,16)
                </text>
                <text x="422" y="172" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Transfusion: 20 flow steps on continuous VAE latents
                </text>
                <text x="422" y="204" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={omniMode === 'chameleon' ? 'var(--warn)' : 'var(--ok)'}>
                  Stability: {omniMetrics.stabilityRisk}
                </text>
              </>
            )}

            {presetId === 'recurrent-huginn' && (
              <>
                <rect x="12" y="10" width="440" height="238" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  Huginn Latent Accuracy vs. Recurrence Depth r
                </text>
                <line x1="56" y1="204" x2="424" y2="204" stroke="var(--border-strong)" />
                <line x1="56" y1="48" x2="56" y2="204" stroke="var(--border-strong)" />
                {[1, 4, 8, 16, 32].map((r, idx) => (
                  <text key={r} x={56 + idx * 88} y="220" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    r={r}
                  </text>
                ))}
                <polyline
                  fill="none"
                  stroke={injectInput ? 'var(--ok)' : 'var(--danger)'}
                  strokeWidth="2.8"
                  points={huginnMetrics.accCurve
                    .map((acc, idx) => `${60 + idx * 88},${204 - ((acc - 20) / 70) * 145}`)
                    .join(' ')}
                />
                <text x="28" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill={injectInput ? 'var(--ok)' : 'var(--danger)'}>
                  {injectInput
                    ? 'With input re-injection sᵢ = R(sᵢ₋₁, e): smooth latent compute scaling'
                    : 'Without re-injection: state drift degrades accuracy for r > 8'}
                </text>

                <rect x="466" y="10" width="342" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="482" y="31" fontSize="9.4" fontWeight="700" fill="var(--text)">
                  Serial Depth vs. KV Footprint
                </text>
                <text x="482" y="64" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Huginn (3.5B, r = {loopDepth}):
                </text>
                <text x="482" y="82" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
                  • Effective Depth = {huginnMetrics.huginnDepth} layers
                </text>
                <text x="482" y="100" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  • KV Memory = {huginnMetrics.huginnKvMb.toFixed(1)} MB (constant in r!)
                </text>
                <text x="482" y="138" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
                  Static 32L + CoT (T = {cotTokens}):
                </text>
                <text x="482" y="156" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
                  • Effective Depth = {huginnMetrics.cotDepth} layers
                </text>
                <text x="482" y="174" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
                  • KV Memory = {huginnMetrics.cotKvMb.toFixed(1)} MB (grows O(T))
                </text>
                <text x="482" y="214" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Randomized r during training enables
                </text>
                <text x="482" y="228" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  adaptive test-time depth allocation.
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Narrative Banner */}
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
