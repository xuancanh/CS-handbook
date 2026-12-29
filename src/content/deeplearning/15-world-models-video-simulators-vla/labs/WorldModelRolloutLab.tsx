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

type PresetId = 'rssm-symlog' | 'jepa-vs-pixel' | 'diffusion-forcing' | 'vla-flow-chunk';
type JvPMode = 'pixel-mse' | 'jepa-latent' | 'causal-vae-dit';
type RolloutMode = 'ar-naive' | 'hist-noise' | 'diffusion-forcing';
type VlaMode = 'discrete-ar' | 'flow-chunk';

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
  'rssm-symlog': {
    id: 'rssm-symlog',
    shortLabel: '1. DreamerV3 RSSM & Symlog',
    title: 'RSSM Latent Imagination: KL Balancing, Free Bits & Symlog Two-Hot Critic',
    subtitle: 'Reward magnitude 10^k across Atari/Crafter/DMC domains · Categorical z_t ∈ {1..32}^32',
    predictionPrompt:
      'If reward scale jumps from 1 (CartPole) to 10,000 (Atari Boxing/Bank Heist) without symlog or KL balancing, what breaks first in a naive Gaussian/MSE RSSM world model?',
    options: [
      {
        id: 'stable',
        label: 'Gradient norms remain invariant because AdamW divides out reward magnitude automatically',
      },
      {
        id: 'explode-collapse',
        label:
          'Critic MSE gradients scale by 10^8 and either the prior collapses to ignore observations or the posterior memorizes noise without world dynamics',
      },
      {
        id: 'faster-plan',
        label: 'Imagination horizon H doubles automatically to compensate for larger returns',
      },
    ],
    truth: 'explode-collapse',
    stepSummaries: [
      'Vary reward scale 10^k and toggle DreamerV3 KL balancing (0.8 dyn / 0.2 rep) + 1-nat free bits + symlog two-hot targets.',
      'Under raw MSE, critic loss scales quadratically with return scale (10^4 reward → 10^8 squared error), saturating gradients and destabilizing shared trunk representations.',
      'Symlog(x) = sign(x)·ln(|x|+1) compresses 10^4 down to 9.21, while two-hot categorical regression bounds cross-entropy gradients near O(1) across 10 orders of magnitude.',
      'Asymmetric KL balancing (0.8·KL[sg(q)‖p] + 0.2·KL[q‖sg(p)]) pulls the transition prior toward informative posteriors faster than the encoder collapses toward a trivial prior.',
    ],
    verdictSummary:
      'DreamerV3 achieves cross-domain stability via symlog two-hot targets (scale invariance) + 0.8/0.2 KL balancing + 1-nat free bits + 1% unimix categoricals.',
    isOkVerdict: true,
  },
  'jepa-vs-pixel': {
    id: 'jepa-vs-pixel',
    shortLabel: '2. V-JEPA 2 vs. Pixel DiT',
    title: 'Stochastic Nuisance Entropy: Invariant JEPA Energy vs. Pixel MSE vs. 3D Causal VAE + DiT',
    subtitle: 'Predicting future object trajectory at horizon H under background clutter (rain, leaves, texture)',
    predictionPrompt:
      'A camera observes a robot arm pushing a mug while trees sway stochastically in the background. Why does deterministic pixel-space L2 prediction blur the mug as horizon H grows?',
    options: [
      {
        id: 'cond-mean',
        label:
          'Pixel L2 predicts the conditional expectation E[x_{t+H}|x_{\\le t}], averaging incompatible stochastic futures and spending capacity on unpredictable leaves',
      },
      {
        id: 'too-many-latents',
        label: 'Pixel space has fewer dimensions than latent ViT patch embeddings',
      },
      {
        id: 'no-conv',
        label: 'Blurring only occurs if 3D convolutions lack batch normalization',
      },
    ],
    truth: 'cond-mean',
    stepSummaries: [
      'Adjust background stochastic nuisance entropy and prediction horizon H across Pixel MSE, V-JEPA 2 Latent Predictor, and 3D Causal VAE + Spacetime DiT.',
      'As nuisance entropy rises, Pixel MSE burns bits reconstructing random leaf motion and blurs multimodal futures into gray averages.',
      'V-JEPA 2 discards unpredictable pixel texture in the EMA target encoder, preserving crisp object/action embeddings for CEM/MPC planning at ~10× lower rollout FLOPs.',
      'When photorealistic visual output IS required (closed-loop video sim or synthetic data), a 3D Causal VAE + Spacetime DiT models the full stochastic distribution without averaging modes.',
    ],
    verdictSummary:
      'Predict in invariant JEPA space for fast planning/control; pay the compute cost of a 3D Causal VAE + Spacetime DiT only when pixel-level multimodal simulation is required.',
    isOkVerdict: true,
  },
  'diffusion-forcing': {
    id: 'diffusion-forcing',
    shortLabel: '3. Diffusion Forcing & Drift',
    title: 'Autoregressive Exposure Bias vs. Diffusion Forcing Independent Token Noise Schedules',
    subtitle: '24-frame interactive rollout · Per-frame noise level k_t ∈ [0, K] & 3D scene memory retention',
    predictionPrompt:
      'Why does standard teacher-forced autoregressive video generation diverge or smear into gray noise after 10–20 frames, and how does Diffusion Forcing fix it?',
    options: [
      {
        id: 'freeze-weights',
        label: 'Diffusion Forcing freezes all attention weights after frame 4 so error cannot accumulate',
      },
      {
        id: 'independent-noise',
        label:
          'Teacher forcing never exposes the model to imperfect predictions; Diffusion Forcing trains with independent per-token noise k_t and denoises via causal pyramid schedules',
      },
      {
        id: 'drop-causal',
        label: 'It removes causal masking and always generates infinitely long videos in one step',
      },
    ],
    truth: 'independent-noise',
    stepSummaries: [
      'Switch between Naive AR, History-Noise Augmentation, and Diffusion Forcing Pyramid; scrub rollout frame t from 1 to 24.',
      'In Naive AR, small frame-t prediction errors sit outside the clean teacher-forced training manifold, compounding quadratically into exposure bias and drift.',
      'Diffusion Forcing assigns each frame its own noise level k_t ~ U{0..K}, teaching the causal model to predict future frames even when past context carries nonzero noise.',
      'At inference, a rolling pyramid schedule [k_1=0, k_2=0.2, k_3=0.5, k_4=0.8] stabilizes history while generating streaming frames — and camera-pose/3DGS memory prevents 3D forgetting.',
    ],
    verdictSummary:
      'Independent per-token noise training + pyramid causal denoising unifies full-sequence diffusion stability with streaming autoregressive interactivity.',
    isOkVerdict: true,
  },
  'vla-flow-chunk': {
    id: 'vla-flow-chunk',
    shortLabel: '4. VLA: Discrete AR vs. π0 Flow',
    title: 'Vision-Language-Action Control: Quantized 256-Bin Tokens (OpenVLA) vs. π0 Flow-Matching Chunks',
    subtitle: '7-DoF dexterous folding trajectory · Chunk horizon H = 50 steps @ 50 Hz · Multi-modal path forks',
    predictionPrompt:
      'Why does π0 pair a PaliGemma VLM backbone with a Flow-Matching Action Expert predicting 50-step continuous chunks instead of emitting 1 discretized token per DoF like OpenVLA?',
    options: [
      {
        id: 'no-vision',
        label: 'Discrete token VLAs cannot accept RGB camera images as input',
      },
      {
        id: 'continuous-hz',
        label:
          'Autoregressive 7-token decoding per step bottlenecks control loop frequency (< 5 Hz) and discretizes smooth trajectories; Flow Matching samples continuous 50 Hz chunks in ~10 ODE steps',
      },
      {
        id: 'mse-better',
        label: 'Single-step L2 regression models multimodal left-vs-right obstacle grasps better than flow matching',
      },
    ],
    truth: 'continuous-hz',
    stepSummaries: [
      'Compare Discrete Token AR (RT-2 / OpenVLA) against π0 Flow-Matching Action Chunking across ODE steps N_Euler and chunk horizon H.',
      'Discrete VLM decoding emits 7 sequential tokens per timestep (~3–5 Hz), inducing quantization jitter and latency spikes during fast contact-rich manipulation.',
      'Meanwhile, naive deterministic L2 regression averages two valid paths around an obstacle (left vs. right) into a collision down the middle!',
      'π0 reuses the VLM KV cache once per chunk and runs 10 Euler flow-matching steps in the Action Expert, capturing multimodal continuous distributions at 50 Hz smooth execution.',
    ],
    verdictSummary:
      'Flow-matching action chunking (π0) combines VLM semantic grounding with high-frequency (50 Hz), multimodal, jerk-free continuous robot trajectories.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'rssm-symlog',
  'jepa-vs-pixel',
  'diffusion-forcing',
  'vla-flow-chunk',
];

const STEP_LABELS = [
  '1. Predict',
  '2. Inspect Mechanism',
  '3. Trace Trade-Off',
  '4. Verify & Explain',
];

/* ------------------------------------------------------------------ */
/* Preset 1 helper: DreamerV3 RSSM & Symlog Math                      */
/* ------------------------------------------------------------------ */
function symlog(x: number): number {
  return Math.sign(x) * Math.log1p(Math.abs(x));
}

function computeRssmDiagnostics(rewardExp: number, balancedKl: boolean, useSymlog: boolean) {
  const rawReturn = Math.pow(10, rewardExp);
  const symlogReturn = symlog(rawReturn);

  // Simulated critic gradient norm (log-scaled visually, real value computed)
  const naiveGradNorm = Math.min(1e9, 0.45 * rawReturn * rawReturn * 0.01);
  const stableGradNorm = 0.82 + 0.14 * Math.log1p(rawReturn);
  const gradNorm = useSymlog ? stableGradNorm : naiveGradNorm;

  // KL dynamics vs representation terms over 5 epochs of toy training
  // Without KL balancing, prior chases posterior slowly while posterior collapses toward prior
  const klTrajectory = Array.from({ length: 6 }, (_, idx) => {
    const t = idx / 5;
    if (balancedKl) {
      const priorLoss = 4.2 * Math.exp(-2.1 * t) + 1.05;
      const postEntropy = 2.8 - 0.55 * t; // stays informative above 1-nat free bits
      return { epoch: idx * 20, priorKl: priorLoss, postEntropy };
    }
    const priorLoss = 4.2 - 0.9 * t; // slow prior adaptation
    const postEntropy = 2.8 * Math.exp(-3.0 * t) + 0.18; // representation collapse!
    return { epoch: idx * 20, priorKl: priorLoss, postEntropy };
  });

  const imaginationHorizonSafe = balancedKl && useSymlog ? 15 : useSymlog ? 6 : 2;
  const statusOk = balancedKl && useSymlog;

  return {
    rawReturn,
    symlogReturn,
    gradNorm,
    klTrajectory,
    imaginationHorizonSafe,
    statusOk,
  };
}

/* ------------------------------------------------------------------ */
/* Preset 2 helper: JEPA vs Pixel MSE vs Causal VAE + DiT             */
/* ------------------------------------------------------------------ */
function computeJepaTradeoff(mode: JvPMode, nuisanceEntropy: number, horizon: number) {
  // nuisanceEntropy in [0.1 .. 1.0], horizon in [4 .. 32]
  const hNorm = horizon / 32;
  let planningSuccess = 0;
  let visualFidelity = 0;
  let rolloutMs = 0;
  let capacityWastedPct = 0;

  if (mode === 'pixel-mse') {
    capacityWastedPct = Math.round(18 + 68 * nuisanceEntropy);
    planningSuccess = Math.max(8, Math.round(92 - 48 * nuisanceEntropy - 38 * hNorm));
    visualFidelity = Math.max(12, Math.round(86 - 52 * nuisanceEntropy - 34 * hNorm));
    rolloutMs = Math.round(28 * (horizon / 8));
  } else if (mode === 'jepa-latent') {
    capacityWastedPct = Math.round(4 + 8 * nuisanceEntropy);
    planningSuccess = Math.max(55, Math.round(96 - 10 * nuisanceEntropy - 14 * hNorm));
    visualFidelity = 0; // non-generative invariant latent
    rolloutMs = Math.round(4 * (horizon / 8));
  } else {
    // 3D Causal VAE + Spacetime DiT
    capacityWastedPct = Math.round(12 + 24 * nuisanceEntropy);
    planningSuccess = Math.max(45, Math.round(93 - 16 * nuisanceEntropy - 20 * hNorm));
    visualFidelity = Math.max(58, Math.round(95 - 12 * nuisanceEntropy - 16 * hNorm));
    rolloutMs = Math.round(420 * (horizon / 8));
  }

  return {
    planningSuccess,
    visualFidelity,
    rolloutMs,
    capacityWastedPct,
  };
}

/* ------------------------------------------------------------------ */
/* Preset 3 helper: Diffusion Forcing Rollout Drift                   */
/* ------------------------------------------------------------------ */
function computeDiffusionForcingCurve(
  mode: RolloutMode,
  frameIdx: number,
  pose3dMemory: boolean
) {
  const frames = Array.from({ length: 24 }, (_, t) => {
    const step = t + 1;
    let drift = 0;
    if (mode === 'ar-naive') {
      // Quadratic / exponential exposure bias divergence
      drift = 0.025 * Math.pow(step, 1.48);
    } else if (mode === 'hist-noise') {
      drift = 0.02 * Math.pow(step, 1.05);
    } else {
      // Diffusion Forcing pyramid stabilizes drift sublinearly
      drift = 0.018 * Math.sqrt(step) + 0.004 * step;
    }
    if (!pose3dMemory && step > 10) {
      drift += 0.04 * (step - 10);
    }
    drift = Math.min(1.0, drift);
    const permanence = Math.max(
      0.08,
      Math.min(0.99, (pose3dMemory ? 0.96 : 0.92 * Math.exp(-0.065 * Math.max(0, step - 6))) * (1 - 0.55 * drift))
    );
    return { step, drift, permanence };
  });

  // Noise schedule vector k_t for a 6-frame active sliding window at current frameIdx
  const windowNoise = Array.from({ length: 6 }, (_, i) => {
    if (mode === 'ar-naive') {
      return i < 5 ? 0 : 0; // deterministic AR assumes clean context
    }
    if (mode === 'hist-noise') {
      return i < 5 ? 0.15 : 0.65;
    }
    // Pyramid Diffusion Forcing schedule: oldest frames cleanest, newest frames noisier
    const pyramid = [0.0, 0.0, 0.18, 0.42, 0.68, 0.92];
    return pyramid[i] ?? 0;
  });

  const current = frames[Math.max(0, Math.min(23, frameIdx - 1))];
  return { frames, windowNoise, current };
}

/* ------------------------------------------------------------------ */
/* Preset 4 helper: Discrete AR VLA vs pi0 Flow-Matching Chunking     */
/* ------------------------------------------------------------------ */
function computeVlaTrajectory(mode: VlaMode, eulerSteps: number, chunkHorizon: number) {
  // Ground-truth target curve: smooth S-curve grasping trajectory bypassing obstacle
  const numPts = 20;
  const pts = Array.from({ length: numPts }, (_, i) => {
    const s = i / (numPts - 1);
    const targetY = 0.5 + 0.36 * Math.sin(s * Math.PI * 1.35) * (0.4 + 0.6 * s);

    let predY = targetY;
    if (mode === 'discrete-ar') {
      // 256-bin quantization stair-stepping + low-Hz lag jitter
      const quant = Math.round(targetY * 14) / 14;
      const lag = 0.055 * Math.sin(s * 9.0);
      predY = Math.max(0.08, Math.min(0.92, quant + lag));
    } else {
      // Flow matching: converges smoothly as eulerSteps increases from 1 -> 10+
      const flowErr = Math.exp(-0.48 * eulerSteps) * 0.24 * Math.cos(s * 5.2);
      // Chunk boundary tiny seam at horizon transitions
      const seam = chunkHorizon < 12 ? 0.03 * Math.sin(s * 14) : 0.006 * Math.sin(s * 6);
      predY = Math.max(0.08, Math.min(0.92, targetY + flowErr + seam));
    }
    return { s, targetY, predY };
  });

  const controlHz = mode === 'discrete-ar' ? 4.2 : Math.round(68 / (1 + 0.036 * eulerSteps));
  const rmse = Math.sqrt(
    pts.reduce((acc, p) => acc + (p.predY - p.targetY) * (p.predY - p.targetY), 0) / pts.length
  );
  // Jerk metric (second difference)
  let jerkSum = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d2 = pts[i + 1].predY - 2 * pts[i].predY + pts[i - 1].predY;
    jerkSum += Math.abs(d2);
  }
  const smoothness = Math.max(10, Math.min(99, Math.round(100 - jerkSum * 115)));

  return { pts, controlHz, rmse, smoothness };
}

export function WorldModelRolloutLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('rssm-symlog');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [predictionByPreset, setPredictionByPreset] = useState<Record<PresetId, string | null>>({
    'rssm-symlog': null,
    'jepa-vs-pixel': null,
    'diffusion-forcing': null,
    'vla-flow-chunk': null,
  });

  // Preset 1 state
  const [rewardExp, setRewardExp] = useState<number>(3.0);
  const [balancedKl, setBalancedKl] = useState<boolean>(true);
  const [useSymlog, setUseSymlog] = useState<boolean>(true);

  // Preset 2 state
  const [jvpMode, setJvpMode] = useState<JvPMode>('jepa-latent');
  const [nuisanceEntropy, setNuisanceEntropy] = useState<number>(0.75);
  const [horizon, setHorizon] = useState<number>(16);

  // Preset 3 state
  const [rolloutMode, setRolloutMode] = useState<RolloutMode>('diffusion-forcing');
  const [frameIdx, setFrameIdx] = useState<number>(18);
  const [pose3dMemory, setPose3dMemory] = useState<boolean>(true);

  // Preset 4 state
  const [vlaMode, setVlaMode] = useState<VlaMode>('flow-chunk');
  const [eulerSteps, setEulerSteps] = useState<number>(10);
  const [chunkHorizon, setChunkHorizon] = useState<number>(50);

  const stageRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];
  const selectedPred = predictionByPreset[presetId];

  useGSAP(
    () => {
      if (!stageRef.current || reducedMotion) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.72, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, stepIdx] }
  );

  const rssmData = useMemo(
    () => computeRssmDiagnostics(rewardExp, balancedKl, useSymlog),
    [rewardExp, balancedKl, useSymlog]
  );

  const jepaData = useMemo(
    () => computeJepaTradeoff(jvpMode, nuisanceEntropy, horizon),
    [jvpMode, nuisanceEntropy, horizon]
  );

  const dfData = useMemo(
    () => computeDiffusionForcingCurve(rolloutMode, frameIdx, pose3dMemory),
    [rolloutMode, frameIdx, pose3dMemory]
  );

  const vlaData = useMemo(
    () => computeVlaTrajectory(vlaMode, eulerSteps, chunkHorizon),
    [vlaMode, eulerSteps, chunkHorizon]
  );

  const handleSelectPreset = (id: PresetId) => {
    setPresetId(id);
    setStepIdx(0);
  };

  const handleReset = () => {
    setStepIdx(0);
    setPredictionByPreset((prev) => ({ ...prev, [presetId]: null }));
    setRewardExp(3.0);
    setBalancedKl(true);
    setUseSymlog(true);
    setJvpMode('jepa-latent');
    setNuisanceEntropy(0.75);
    setHorizon(16);
    setRolloutMode('diffusion-forcing');
    setFrameIdx(18);
    setPose3dMemory(true);
    setVlaMode('flow-chunk');
    setEulerSteps(10);
    setChunkHorizon(50);
  };

  return (
    <CustomLab
      title="WorldModelRolloutLab — RSSM, V-JEPA 2, Diffusion Forcing & π0 VLA"
      badge="4-Stage Interactive Simulator"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            Step {stepIdx + 1} / 4
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === 3}
            onClick={() => setStepIdx((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={handleReset} title="Reset simulator">
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      {/* Preset tabs */}
      <div className="step-pills">
        {PRESET_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${presetId === id ? 'active' : ''}`}
            onClick={() => handleSelectPreset(id)}
          >
            {PRESETS[id].shortLabel}
          </button>
        ))}
      </div>

      {/* Sub-step pills */}
      <div className="step-pills">
        {STEP_LABELS.map((label, idx) => (
          <button
            key={label}
            type="button"
            className={`step-pill ${stepIdx === idx ? 'active' : ''}`}
            onClick={() => setStepIdx(idx)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Header & step guidance */}
      <div className="lab-banner">
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>
            {preset.title}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {preset.subtitle}
          </div>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>
          {STEP_LABELS[stepIdx]}
        </span>
      </div>

      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Step 1: Predict */}
        {stepIdx === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
            <div className="panel-box-title" style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HelpCircle size={14} /> Predict Before Running
            </div>
            <p style={{ margin: '0 0 0.65rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--text)' }}>
              {preset.predictionPrompt}
            </p>
            <div className="check-options">
              {preset.options.map((opt, idx) => {
                const chosen = selectedPred === opt.id;
                const isRight = opt.id === preset.truth;
                let cls = '';
                if (selectedPred !== null) {
                  if (isRight) cls = 'correct';
                  else if (chosen) cls = 'wrong';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${cls}`}
                    onClick={() => setPredictionByPreset((p) => ({ ...p, [presetId]: opt.id }))}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span className="check-opt-badge mono">{String.fromCharCode(65 + idx)}</span>
                      <span>{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            {selectedPred !== null && (
              <div
                className={`lab-banner ${selectedPred === preset.truth ? 'lab-banner--ok' : 'lab-banner--warn'}`}
                style={{ marginTop: '0.65rem' }}
              >
                <span style={{ fontSize: '0.83rem' }}>
                  <strong>{selectedPred === preset.truth ? 'Locked in correctly.' : 'Interesting hypothesis!'}</strong>{' '}
                  Advance to Step 2 and Step 3 to inspect the live mechanism and trace the numerical behavior.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Active guidance banner for steps 2-4 */}
        <div
          className={`lab-banner ${
            stepIdx === 3
              ? preset.isOkVerdict
                ? 'lab-banner--ok'
                : 'lab-banner--danger'
              : ''
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {stepIdx === 3 ? (
              preset.isOkVerdict ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[stepIdx]}:</strong> {preset.stepSummaries[stepIdx]}
              {stepIdx === 3 && (
                <div style={{ marginTop: '0.35rem', color: 'var(--text-secondary)' }}>
                  <strong>Synthesis:</strong> {preset.verdictSummary}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* PRESET 1 VISUALS: DreamerV3 RSSM & Symlog                    */}
        {/* ============================================================ */}
        {presetId === 'rssm-symlog' && (
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">DreamerV3 Controls</div>
              <div className="slider-control" style={{ marginBottom: '0.65rem' }}>
                <div className="kv-row">
                  <span>Environment Return Scale (10^k)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    10^{rewardExp.toFixed(1)} = {rssmData.rawReturn.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min={-1}
                  max={4}
                  step={0.5}
                  value={rewardExp}
                  onChange={(e) => setRewardExp(parseFloat(e.target.value))}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
                <button
                  type="button"
                  className={`step-btn ${useSymlog ? 'active' : 'danger-active'}`}
                  onClick={() => setUseSymlog((v) => !v)}
                >
                  Symlog Two-Hot: {useSymlog ? 'ON' : 'OFF (Raw MSE)'}
                </button>
                <button
                  type="button"
                  className={`step-btn ${balancedKl ? 'active' : 'danger-active'}`}
                  onClick={() => setBalancedKl((v) => !v)}
                >
                  KL Balancing (0.8/0.2) + Free Bits: {balancedKl ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="kv-list">
                <div className="kv-row">
                  <span>symlog(Return)</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {rssmData.symlogReturn.toFixed(3)}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Critic Gradient Norm</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: rssmData.gradNorm > 20 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {rssmData.gradNorm > 1000
                      ? rssmData.gradNorm.toExponential(2)
                      : rssmData.gradNorm.toFixed(2)}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Stable Imagination Horizon</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    H = {rssmData.imaginationHorizonSafe} steps
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">KL Dynamics vs. Posterior Information (100k Steps)</div>
              <svg
                viewBox="0 0 380 180"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="RSSM prior KL loss and posterior entropy across training"
              >
                <rect x="34" y="14" width="330" height="132" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* 1-nat free bits threshold */}
                <line x1="34" y1="114" x2="364" y2="114" stroke="var(--warn)" strokeDasharray="4 3" strokeWidth="1.2" />
                <text x="44" y="109" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
                  1.0 nat free-bits floor
                </text>

                {/* Prior KL curve */}
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  points={rssmData.klTrajectory
                    .map((p, i) => {
                      const x = 44 + i * 62;
                      const y = 140 - Math.min(5.0, p.priorKl) * 23;
                      return `${x},${y.toFixed(1)}`;
                    })
                    .join(' ')}
                />
                {/* Posterior entropy curve */}
                <polyline
                  fill="none"
                  stroke={balancedKl ? 'var(--ok)' : 'var(--danger)'}
                  strokeWidth="2.2"
                  points={rssmData.klTrajectory
                    .map((p, i) => {
                      const x = 44 + i * 62;
                      const y = 140 - Math.min(5.0, p.postEntropy) * 23;
                      return `${x},${y.toFixed(1)}`;
                    })
                    .join(' ')}
                />

                {rssmData.klTrajectory.map((p, i) => {
                  const x = 44 + i * 62;
                  const yPrior = 140 - Math.min(5.0, p.priorKl) * 23;
                  const yPost = 140 - Math.min(5.0, p.postEntropy) * 23;
                  return (
                    <g key={p.epoch}>
                      <circle cx={x} cy={yPrior} r="3.4" fill="var(--accent)" />
                      <circle cx={x} cy={yPost} r="3.4" fill={balancedKl ? 'var(--ok)' : 'var(--danger)'} />
                      <text x={x - 8} y="162" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {p.epoch}k
                      </text>
                    </g>
                  );
                })}
                <text x="42" y="28" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  — Prior KL[sg(q) ‖ p] (dynamics)
                </text>
                <text
                  x="208"
                  y="28"
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={balancedKl ? 'var(--ok)' : 'var(--danger)'}
                >
                  — H(q(z|o,h)) {balancedKl ? '(preserved)' : '(collapsed!)'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* PRESET 2 VISUALS: V-JEPA 2 vs Pixel MSE vs 3D Causal VAE     */}
        {/* ============================================================ */}
        {presetId === 'jepa-vs-pixel' && (
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Representation &amp; World Predictor Architecture</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                {(
                  [
                    ['pixel-mse', 'Pixel MSE'],
                    ['jepa-latent', 'V-JEPA 2 (Latent)'],
                    ['causal-vae-dit', '3D Causal VAE + DiT'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${jvpMode === id ? 'active' : ''}`}
                    onClick={() => setJvpMode(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="slider-control" style={{ marginBottom: '0.6rem' }}>
                <div className="kv-row">
                  <span>Background Stochastic Clutter (Leaves/Water)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {(nuisanceEntropy * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1.0}
                  step={0.05}
                  value={nuisanceEntropy}
                  onChange={(e) => setNuisanceEntropy(parseFloat(e.target.value))}
                />
              </div>

              <div className="slider-control">
                <div className="kv-row">
                  <span>Imagination Horizon H</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {horizon} steps
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={32}
                  step={4}
                  value={horizon}
                  onChange={(e) => setHorizon(parseInt(e.target.value, 10))}
                />
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Compute vs. Planning &amp; Pixel Fidelity</div>
              <div className="kv-list" style={{ marginBottom: '0.7rem' }}>
                <div className="kv-row">
                  <span>Capacity Spent on Unpredictable Nuisance</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: jepaData.capacityWastedPct > 45 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {jepaData.capacityWastedPct}%
                  </span>
                </div>
                <div className="kv-row">
                  <span>MPC / Planning Goal Success Rate</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: jepaData.planningSuccess >= 70 ? 'var(--ok)' : 'var(--warn)',
                    }}
                  >
                    {jepaData.planningSuccess}%
                  </span>
                </div>
                <div className="kv-row">
                  <span>Rendered Visual Fidelity</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {jvpMode === 'jepa-latent' ? 'N/A (invariant embedding)' : `${jepaData.visualFidelity}%`}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Rollout Latency (H={horizon})</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: jepaData.rolloutMs > 200 ? 'var(--warn)' : 'var(--accent)',
                    }}
                  >
                    {jepaData.rolloutMs} ms
                  </span>
                </div>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.79rem' }}>
                {jvpMode === 'jepa-latent'
                  ? 'V-JEPA 2-AC filters stochastic pixel clutter in the EMA target encoder, yielding real-time planning with minimal nuisance waste.'
                  : jvpMode === 'pixel-mse'
                  ? 'Deterministic Pixel MSE averages stochastic leaf/water modes into blurry object boundaries as H grows.'
                  : '3D Causal VAE + Spacetime DiT preserves sharp multimodal video generation, at ~100× higher rollout latency than latent JEPA.'}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* PRESET 3 VISUALS: Diffusion Forcing & Rollout Drift          */}
        {/* ============================================================ */}
        {presetId === 'diffusion-forcing' && (
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Denoising Schedule &amp; Spatial Memory Controls</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.7rem' }}>
                {(
                  [
                    ['ar-naive', 'Naive AR (k=0 ctx)'],
                    ['hist-noise', 'History Noise Aug'],
                    ['diffusion-forcing', 'Diffusion Forcing Pyramid'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${rolloutMode === id ? 'active' : ''}`}
                    onClick={() => setRolloutMode(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="slider-control" style={{ marginBottom: '0.55rem' }}>
                <div className="kv-row">
                  <span>Inspect Rollout Frame t</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    t = {frameIdx} / 24
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={24}
                  step={1}
                  value={frameIdx}
                  onChange={(e) => setFrameIdx(parseInt(e.target.value, 10))}
                />
              </div>

              <button
                type="button"
                className={`step-btn ${pose3dMemory ? 'active' : 'danger-active'}`}
                style={{ marginBottom: '0.65rem' }}
                onClick={() => setPose3dMemory((v) => !v)}
              >
                3D Pose / 3DGS Spatial Memory: {pose3dMemory ? 'ON' : 'OFF (2D Context Only)'}
              </button>

              <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Active 6-token sliding window noise profile k_t:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.3rem' }}>
                {dfData.windowNoise.map((kVal, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.35rem 0.25rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      background:
                        kVal === 0
                          ? 'var(--ok-soft)'
                          : kVal < 0.5
                          ? 'var(--accent-soft)'
                          : 'var(--warn-soft)',
                      textAlign: 'center',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      f{idx + 1}
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                      k={kVal.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Compounding Drift &amp; 3D Object Permanence (t = 1..24)</div>
              <svg
                viewBox="0 0 380 170"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Rollout drift and 3D object permanence across 24 frames"
              >
                <rect x="34" y="14" width="330" height="122" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Current frame marker */}
                <line
                  x1={42 + ((frameIdx - 1) / 23) * 312}
                  y1="14"
                  x2={42 + ((frameIdx - 1) / 23) * 312}
                  y2="136"
                  stroke="var(--text-muted)"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                {/* Drift curve */}
                <polyline
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2.2"
                  points={dfData.frames
                    .map((f, i) => `${(42 + (i / 23) * 312).toFixed(1)},${(130 - f.drift * 106).toFixed(1)}`)
                    .join(' ')}
                />
                {/* Permanence curve */}
                <polyline
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2.2"
                  points={dfData.frames
                    .map(
                      (f, i) =>
                        `${(42 + (i / 23) * 312).toFixed(1)},${(130 - f.permanence * 106).toFixed(1)}`
                    )
                    .join(' ')}
                />
                <text x="42" y="28" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  — 3D Permanence: {(dfData.current.permanence * 100).toFixed(0)}%
                </text>
                <text x="206" y="28" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  — Drift Error: {(dfData.current.drift * 100).toFixed(0)}%
                </text>
                <text x="40" y="152" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  t=1
                </text>
                <text x="184" y="152" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  t=12
                </text>
                <text x="336" y="152" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  t=24
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* PRESET 4 VISUALS: VLA Discrete AR vs pi0 Flow Matching       */}
        {/* ============================================================ */}
        {presetId === 'vla-flow-chunk' && (
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">VLA Action Head &amp; Chunking Controls</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.7rem' }}>
                <button
                  type="button"
                  className={`step-btn ${vlaMode === 'discrete-ar' ? 'active' : ''}`}
                  onClick={() => setVlaMode('discrete-ar')}
                >
                  Discrete 256-Bin AR (OpenVLA)
                </button>
                <button
                  type="button"
                  className={`step-btn ${vlaMode === 'flow-chunk' ? 'active' : ''}`}
                  onClick={() => setVlaMode('flow-chunk')}
                >
                  π0 Flow-Matching Action Chunk
                </button>
              </div>

              {vlaMode === 'flow-chunk' && (
                <>
                  <div className="slider-control" style={{ marginBottom: '0.55rem' }}>
                    <div className="kv-row">
                      <span>Euler Integration Steps N_Euler</span>
                      <span className="mono" style={{ fontWeight: 700 }}>
                        {eulerSteps} steps
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      step={1}
                      value={eulerSteps}
                      onChange={(e) => setEulerSteps(parseInt(e.target.value, 10))}
                    />
                  </div>
                  <div className="slider-control" style={{ marginBottom: '0.65rem' }}>
                    <div className="kv-row">
                      <span>Action Chunk Horizon H (50 Hz)</span>
                      <span className="mono" style={{ fontWeight: 700 }}>
                        H = {chunkHorizon} steps ({(chunkHorizon / 50).toFixed(2)}s)
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={50}
                      step={2}
                      value={chunkHorizon}
                      onChange={(e) => setChunkHorizon(parseInt(e.target.value, 10))}
                    />
                  </div>
                </>
              )}

              <div className="kv-list">
                <div className="kv-row">
                  <span>Effective Control Frequency</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: vlaData.controlHz >= 25 ? 'var(--ok)' : 'var(--warn)',
                    }}
                  >
                    {vlaData.controlHz} Hz
                  </span>
                </div>
                <div className="kv-row">
                  <span>Trajectory RMSE</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {vlaData.rmse.toFixed(4)}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Motion Smoothness Score</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: vlaData.smoothness >= 80 ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {vlaData.smoothness} / 100
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Continuous End-Effector Trajectory Tracking</div>
              <svg
                viewBox="0 0 380 170"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Target versus predicted VLA robot end-effector trajectory"
              >
                <rect x="28" y="14" width="336" height="126" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Target curve */}
                <polyline
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeDasharray="5 3"
                  strokeWidth="1.8"
                  points={vlaData.pts
                    .map((p) => `${(38 + p.s * 316).toFixed(1)},${(132 - p.targetY * 112).toFixed(1)}`)
                    .join(' ')}
                />
                {/* Predicted VLA curve */}
                <polyline
                  fill="none"
                  stroke={vlaMode === 'flow-chunk' ? 'var(--ok)' : 'var(--warn)'}
                  strokeWidth="2.4"
                  points={vlaData.pts
                    .map((p) => `${(38 + p.s * 316).toFixed(1)},${(132 - p.predY * 112).toFixed(1)}`)
                    .join(' ')}
                />
                <text x="38" y="28" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  --- Expert Demo Trajectory
                </text>
                <text
                  x="196"
                  y="28"
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={vlaMode === 'flow-chunk' ? 'var(--ok)' : 'var(--warn)'}
                >
                  — {vlaMode === 'flow-chunk' ? 'π0 Flow Chunk' : 'Discrete 256-Bin AR'}
                </text>
                <text x="38" y="155" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  t = 0s
                </text>
                <text x="314" y="155" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  t = 1.0s
                </text>
              </svg>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
