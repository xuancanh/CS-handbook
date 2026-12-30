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

type PresetId = 'superposition' | 'sae-pareto' | 'causal-patching' | 'model-merging';
type SaeVariant = 'relu-l1' | 'topk' | 'jumprelu';
type PatchMode = 'clean' | 'corrupt' | 'patch-nmh' | 'patch-sih' | 'steer-caa';
type MergeMethod = 'linear' | 'task-arith' | 'ties' | 'dare';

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
  superposition: {
    id: 'superposition',
    shortLabel: '1. Superposition Packing (2D)',
    title: 'Toy Model of Superposition: Packing M > d Features into d = 2 Dimensions',
    subtitle: 'Elhage et al. (2022) · ReLU(WᵀW x + b) reconstruction under feature sparsity S = 1 − p',
    predictionPrompt:
      'In d = 2 dimensions with M = 5 uniform-importance features, what happens to the learned feature vectors w₁..w₅ as activation probability p drops from 0.70 (dense) to 0.12 (sparse)?',
    options: [
      {
        id: 'stay-2',
        label: 'Only 2 features can ever be represented in ℝ² regardless of sparsity; the other 3 stay zero',
      },
      {
        id: 'pentagon',
        label: 'It undergoes a phase transition from 2 orthogonal features (dense) to a 5-way pentagon in superposition (sparse)',
      },
      {
        id: 'collinear',
        label: 'All 5 features align along the exact same unit vector [1, 0]ᵀ to maximize norm',
      },
    ],
    truth: 'pentagon',
    stepSummaries: [
      'Adjust feature count M (2–6) and active probability p (0.08–0.75). Predict when features stay orthogonal vs. snap into polygons.',
      'When features are dense (p > 0.45), co-activation probability p² is large: overlapping features corrupt each other via WᵀW cross-terms, so the model keeps only d = 2 orthogonal features.',
      'As sparsity increases (p < 0.25), two features are rarely active together. Packing M > d vectors symmetrically (triangle 120°, digon pairs 90°, pentagon 72°) stores all M features at low expected interference.',
      'Negative bias b < 0 acts as a noise threshold: small positive interference (like cos 72° = +0.309) is clipped to zero by ReLU while genuine active signals (norm ≈ 1) pass cleanly.',
    ],
    verdictSummary:
      'Superposition is a sparsity-driven geometric phase transition: sparse features pack almost-orthogonally (M ≫ d) using ReLU negative bias to filter interference.',
    isOkVerdict: true,
  },
  'sae-pareto': {
    id: 'sae-pareto',
    shortLabel: '2. SAE Sparsity–MSE Pareto',
    title: 'Sparse Autoencoders: ReLU + L₁ Shrinkage vs. TopK vs. JumpReLU (STE)',
    subtitle: 'd = 8 residual activations from M = 24 ground-truth sparse concepts (k_true = 3 active)',
    predictionPrompt:
      'When matching the same average sparsity L₀ = 3 active latents, why does a standard ReLU + L₁ SAE suffer higher reconstruction MSE than TopK or JumpReLU SAEs?',
    options: [
      {
        id: 'shrinkage',
        label: 'L₁ = λΣ|zᵢ| penalizes active latent magnitudes continuously, shrinking true amplitudes toward zero (shrinkage bias)',
      },
      {
        id: 'no-dec',
        label: 'ReLU SAEs do not use a linear decoder matrix W_dec, whereas TopK uses a quadratic decoder',
      },
      {
        id: 'dead-all',
        label: 'TopK SAEs set all decoder columns equal to zero to minimize L₀',
      },
    ],
    truth: 'shrinkage',
    stepSummaries: [
      'Select an SAE variant (ReLU+L₁, TopK, or JumpReLU) and tune its sparsity knob to inspect the MSE-vs-L₀ Pareto curve and latent amplitudes.',
      'ReLU + L₁ uses one penalty λ for both feature detection (L₀) and magnitude. Raising λ kills noise, but shrinks genuine active latents by ≈ λ/2, inflating MSE.',
      'TopK hard-keeps the k largest pre-activations without an L₁ amplitude penalty on survivors, eliminating shrinkage bias while locking L₀ = k.',
      'JumpReLU applies a Heaviside gate z·1(z > θ) trained with Straight-Through Estimator (STE) gradients, allowing variable per-token L₀ without shrinking active magnitudes.',
    ],
    verdictSummary:
      'Decoupling feature gating from magnitude estimation (TopK, JumpReLU, or Gated SAEs) removes L₁ shrinkage bias and strictly dominates ReLU+L₁ on the MSE–L₀ Pareto frontier.',
    isOkVerdict: true,
  },
  'causal-patching': {
    id: 'causal-patching',
    shortLabel: '3. Patching & CAA Steering',
    title: 'Causal Activation Patching (IOI Circuit) & Contrastive Activation Addition (CAA)',
    subtitle: '4-node indirect object circuit + linear steering vector v_steer injected at layer ℓ',
    predictionPrompt:
      'During an IOI run ("When Mary and John went to the store, John gave a drink to ___"), patching ONLY the S-Inhibition Head (S2→NMH) from clean into corrupted restores most of the Mary-vs-John logit gap. What does this prove?',
    options: [
      {
        id: 'correl',
        label: 'Nothing causal — only that S-Inhibition Head activations correlate with prompt length',
      },
      {
        id: 'causal-med',
        label: 'The S-Inhibition Head is a causal mediator along the path suppressing the repeated subject name (John)',
      },
      {
        id: 'backup-dead',
        label: 'Name Mover Heads are uninvolved because they sit downstream of S-Inhibition',
      },
    ],
    truth: 'causal-med',
    stepSummaries: [
      'Toggle between Clean, Corrupted (subject-swapped), Denoising Patching (NMH vs. S-Inhibition), and CAA Steering α.',
      'In the corrupted baseline, swapping the indirect object flips the S-Inhibition signal so Name Mover Heads attend to John instead of Mary (logit diff < 0).',
      'Denoising-patching S-Inhibition or Name Mover activations from clean into corrupted restores positive logit("Mary") − logit("John"), proving causal mediation along that edge.',
      'Inference-time CAA adds α·v_steer linearly to the residual stream: moderate α shifts target behavior cleanly, while excessive α inflates residual norm and spikes KL divergence.',
    ],
    verdictSummary:
      'Activation/path patching isolates causal circuit mediators via counterfactual interventions, while CAA shifts behavior along 1D linear directions within norm-safe bounds.',
    isOkVerdict: true,
  },
  'model-merging': {
    id: 'model-merging',
    shortLabel: '4. Task Arith / TIES / DARE',
    title: 'Model Merging Forensics: Task Arithmetic vs. TIES-Merging vs. DARE',
    subtitle: 'Merging 3 specialist task vectors (τ_code, τ_math, τ_safety) over an 8-parameter block',
    predictionPrompt:
      'When merging τ_code and τ_math, 75% of coordinates are tiny fine-tuning jitter with conflicting signs, while 25% carry large task signal. What does TIES-Merging do before averaging?',
    options: [
      {
        id: 'ties-steps',
        label: 'Trims low-magnitude jitter, elects the dominant sign per coordinate, and averages only sign-agreeing vectors',
      },
      {
        id: 'ties-retrain',
        label: 'Runs 1,000 steps of AdamW on the merged checkpoint to re-orthogonalize the embeddings',
      },
      {
        id: 'ties-drop-large',
        label: 'Drops the largest weights and keeps only the smallest 10% to minimize L₂ norm',
      },
    ],
    truth: 'ties-steps',
    stepSummaries: [
      'Switch between Naive Linear Averaging, Task Arithmetic, TIES-Merging, and DARE; vary trim/drop rate p and merge scale λ.',
      'Naive summation averages noisy tails and opposite-sign updates: destructive cancellation shrinks true task signal even when vectors are sparse.',
      'TIES-Merging (Trim → Elect Sign → Disjoint Merge) prunes bottom-p% noise, chooses majority sign γ_j, and averages only vectors matching γ_j.',
      'DARE randomly drops fraction p of delta weights and rescales survivors by 1/(1−p), keeping the unbiased expectation E[τ̃] = τ while cutting parameter interference.',
    ],
    verdictSummary:
      'Both TIES (deterministic magnitude trim + sign election) and DARE (unbiased Bernoulli drop + 1/(1−p) rescale) prevent destructive sign cancellation during multi-task merging.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'superposition',
  'sae-pareto',
  'causal-patching',
  'model-merging',
];

const STEP_LABELS = [
  '1. Predict',
  '2. Inspect Mechanism',
  '3. Trace Trade-Off',
  '4. Verify & Explain',
];

/* ------------------------------------------------------------------ */
/* Preset 1: Toy Model of Superposition (d=2, M=2..6)                 */
/* ------------------------------------------------------------------ */
function solveToySuperposition(M: number, densityP: number, decayImportance: boolean) {
  const d = 2;
  const importance = Array.from({ length: M }, (_, i) =>
    decayImportance ? Math.pow(0.72, i) : 1.0
  );

  // Deterministic stratified sparse samples (64 samples)
  const N = 64;
  const samples: number[][] = [];
  for (let s = 0; s < N; s++) {
    const row: number[] = [];
    for (let i = 0; i < M; i++) {
      // Quasi-random deterministic phase in [0, 1)
      const h = ((s * 2654435761 + i * 1013904223) >>> 0) / 4294967296;
      const h2 = (((s + 17) * 2246822519 + i * 3266489917) >>> 0) / 4294967296;
      row.push(h < densityP ? 0.25 + 0.75 * h2 : 0);
    }
    samples.push(row);
  }

  // Initialize W around unit circle with slight asymmetry breaking
  const W: [number, number][] = Array.from({ length: M }, (_, i) => {
    const ang = (2 * Math.PI * i) / M + 0.08 * Math.sin(i * 1.7);
    return [0.9 * Math.cos(ang), 0.9 * Math.sin(ang)];
  });
  const b: number[] = Array.from({ length: M }, () => -0.1);

  const lr = 0.09;
  const steps = 140;
  for (let iter = 0; iter < steps; iter++) {
    const gW: [number, number][] = Array.from({ length: M }, () => [0, 0]);
    const gb: number[] = Array.from({ length: M }, () => 0);

    for (let s = 0; s < N; s++) {
      const x = samples[s];
      // h = W x in R^2
      let h0 = 0;
      let h1 = 0;
      for (let i = 0; i < M; i++) {
        h0 += W[i][0] * x[i];
        h1 += W[i][1] * x[i];
      }
      // xHat = ReLU(W^T h + b)
      for (let i = 0; i < M; i++) {
        const pre = W[i][0] * h0 + W[i][1] * h1 + b[i];
        const xHat = pre > 0 ? pre : 0;
        const err = xHat - x[i];
        if (pre > 0) {
          const dL_dpre = (2 * importance[i] * err) / N;
          gb[i] += dL_dpre;
          // gradient wrt W[i] from W[i]^T h
          gW[i][0] += dL_dpre * h0;
          gW[i][1] += dL_dpre * h1;
          // gradient wrt h
          const dh0 = dL_dpre * W[i][0];
          const dh1 = dL_dpre * W[i][1];
          for (let j = 0; j < M; j++) {
            if (x[j] > 0) {
              gW[j][0] += dh0 * x[j];
              gW[j][1] += dh1 * x[j];
            }
          }
        }
      }
    }

    for (let i = 0; i < M; i++) {
      W[i][0] = Math.max(-1.6, Math.min(1.6, W[i][0] - lr * gW[i][0]));
      W[i][1] = Math.max(-1.6, Math.min(1.6, W[i][1] - lr * gW[i][1]));
      b[i] = Math.max(-0.8, Math.min(0.4, b[i] - lr * 0.6 * gb[i]));
    }
  }

  // Compute diagnostics
  let totalLoss = 0;
  for (let s = 0; s < N; s++) {
    const x = samples[s];
    let h0 = 0;
    let h1 = 0;
    for (let i = 0; i < M; i++) {
      h0 += W[i][0] * x[i];
      h1 += W[i][1] * x[i];
    }
    for (let i = 0; i < M; i++) {
      const pre = W[i][0] * h0 + W[i][1] * h1 + b[i];
      const xHat = pre > 0 ? pre : 0;
      totalLoss += (importance[i] * (xHat - x[i]) * (xHat - x[i])) / N;
    }
  }

  const norms = W.map(([u, v]) => Math.hypot(u, v));
  const activeRepresented = norms.filter((n) => n > 0.35).length;
  let maxCos = 0;
  for (let i = 0; i < M; i++) {
    for (let j = i + 1; j < M; j++) {
      if (norms[i] > 0.35 && norms[j] > 0.35) {
        const dot = (W[i][0] * W[j][0] + W[i][1] * W[j][1]) / (norms[i] * norms[j]);
        maxCos = Math.max(maxCos, Math.abs(dot));
      }
    }
  }
  const avgBias = b.reduce((acc, v) => acc + v, 0) / M;
  const dimsPerFeature = d / Math.max(1, activeRepresented);

  return { W, b, norms, importance, totalLoss, activeRepresented, maxCos, avgBias, dimsPerFeature };
}

/* ------------------------------------------------------------------ */
/* Preset 2: SAE Variant Simulator (ReLU+L1 vs TopK vs JumpReLU)      */
/* ------------------------------------------------------------------ */
function simulateSaePareto(variant: SaeVariant, knob: number) {
  // Ground-truth active amplitudes (3 true features out of 24) + 5 interference leakage latents
  const trueAmps = [1.45, 1.05, 0.72];
  const leakagePre = [0.42, 0.31, 0.24, 0.16, 0.09];
  const allPre = [...trueAmps, ...leakagePre];

  // Evaluate at current knob (knob in [0.1 .. 1.0])
  const evaluateAt = (v: SaeVariant, kNorm: number) => {
    let reconZ: number[] = [];
    let l0 = 0;
    let deadFrac = 0;

    if (v === 'relu-l1') {
      const lambda = 0.05 + kNorm * 0.75; // 0.05 .. 0.80
      const shrink = lambda * 0.65;
      reconZ = allPre.map((z) => Math.max(0, z - shrink));
      l0 = reconZ.filter((z) => z > 0.02).length;
      deadFrac = Math.min(0.45, Math.max(0.02, (lambda - 0.18) * 0.52));
    } else if (v === 'topk') {
      // Map kNorm [0.1..1.0] -> k in 7 down to 1
      const k = Math.max(1, Math.min(7, Math.round(7 - kNorm * 6)));
      const sorted = [...allPre].sort((a, b) => b - a);
      const cutoff = sorted[k - 1] ?? 0;
      reconZ = allPre.map((z) => (z >= cutoff ? z : 0));
      l0 = k;
      deadFrac = k <= 2 ? 0.12 : 0.03; // AuxK keeps dead latents very low
    } else {
      // JumpReLU: threshold theta without shrinking survivors
      const theta = 0.05 + kNorm * 0.75;
      reconZ = allPre.map((z) => (z > theta ? z : 0));
      l0 = reconZ.filter((z) => z > 0).length;
      deadFrac = Math.min(0.24, Math.max(0.03, (theta - 0.35) * 0.36));
    }

    // MSE = sum over trueAmps of (z_hat - z_true)^2 + 0.35 * sum over leakage^2
    let mse = 0;
    for (let i = 0; i < trueAmps.length; i++) {
      const diff = reconZ[i] - trueAmps[i];
      mse += diff * diff;
    }
    for (let i = trueAmps.length; i < allPre.length; i++) {
      mse += 0.35 * reconZ[i] * reconZ[i];
    }
    mse = mse / 3.0;
    const avgShrinkRatio =
      trueAmps.reduce((acc, t, idx) => acc + reconZ[idx] / t, 0) / trueAmps.length;
    return { reconZ, l0, mse, deadFrac, avgShrinkRatio };
  };

  const current = evaluateAt(variant, knob);
  const grid = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 0.98];
  const curveRelu = grid.map((g) => evaluateAt('relu-l1', g));
  const curveJump = grid.map((g) => evaluateAt('jumprelu', g));
  const curveTopk = grid.map((g) => evaluateAt('topk', g));

  return { trueAmps, allPre, current, curveRelu, curveJump, curveTopk };
}

/* ------------------------------------------------------------------ */
/* Preset 3: Causal Patching & CAA Steering                           */
/* ------------------------------------------------------------------ */
function computeCausalPatching(mode: PatchMode, alpha: number) {
  // Base activations for IOI ("Mary ... John ... John -> [Mary]")
  // Nodes: DupHead -> S-InhibHead -> NameMoverHead -> LogitDiff
  let dupClean = 1.0;
  let sihClean = 1.0;
  let nmhClean = 1.0;

  let dupVal = mode === 'clean' ? 1.0 : -0.9;
  let sihVal = mode === 'clean' ? 1.0 : -0.85;
  let nmhVal = mode === 'clean' ? 1.0 : -0.8;

  if (mode === 'patch-sih') {
    sihVal = sihClean;
    nmhVal = 0.72 * sihVal + 0.15 * dupVal; // downstream updates
  } else if (mode === 'patch-nmh') {
    nmhVal = nmhClean;
  } else if (mode === 'steer-caa') {
    // Corrupted context + steering vector added at residual stream
    dupVal = -0.9;
    sihVal = -0.85 + 0.55 * alpha;
    nmhVal = -0.8 + 0.88 * alpha;
  }

  // Norm blowup penalty when |alpha| > 1.8 in CAA
  const normRatio = mode === 'steer-caa' ? Math.hypot(1.0, 0.42 * alpha) : 1.0;
  const coherencePenalty = mode === 'steer-caa' && Math.abs(alpha) > 1.8 ? (Math.abs(alpha) - 1.8) * 1.4 : 0;
  const klDiv =
    mode === 'clean'
      ? 0.0
      : mode === 'steer-caa'
      ? 0.08 * alpha * alpha + coherencePenalty * 0.9
      : mode === 'corrupt'
      ? 1.92
      : mode === 'patch-nmh'
      ? 0.28
      : 0.41;

  const logitDiff = 3.2 * nmhVal + 0.9 * sihVal - 0.35 * coherencePenalty;
  const probMary = 1 / (1 + Math.exp(-logitDiff));

  return {
    dupVal,
    sihVal,
    nmhVal,
    dupClean,
    sihClean,
    nmhClean,
    logitDiff,
    probMary,
    normRatio,
    klDiv,
  };
}

/* ------------------------------------------------------------------ */
/* Preset 4: Model Merging (Task Arith vs TIES vs DARE)               */
/* ------------------------------------------------------------------ */
const TASK_VECTORS = {
  code: [0.85, -0.14, 0.62, 0.08, -0.78, 0.11, -0.09, 0.54],
  math: [0.72, 0.16, -0.11, 0.76, -0.68, -0.13, 0.07, 0.61],
  safety: [-0.15, 0.81, 0.58, -0.14, 0.12, 0.79, 0.71, -0.12],
};

function computeModelMerge(method: MergeMethod, dropTrimP: number, lambda: number) {
  const vecs = [TASK_VECTORS.code, TASK_VECTORS.math, TASK_VECTORS.safety];
  const nParams = vecs[0].length;
  const merged: number[] = [];
  let conflictCoords = 0;

  // Deterministic mask for DARE
  const dareMasks = [
    [1, 0, 1, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 0, 0, 1],
    [0, 1, 1, 0, 0, 1, 1, 0],
  ];

  for (let p = 0; p < nParams; p++) {
    const vals = vecs.map((v) => v[p]);
    const pos = vals.filter((x) => x > 0.15).length;
    const neg = vals.filter((x) => x < -0.15).length;
    if (pos > 0 && neg > 0) conflictCoords++;

    if (method === 'linear') {
      merged.push((vals[0] + vals[1] + vals[2]) / 3);
    } else if (method === 'task-arith') {
      merged.push(lambda * (vals[0] + vals[1] + vals[2]));
    } else if (method === 'ties') {
      // Trim below percentile threshold
      const thresh = dropTrimP * 0.8;
      const trimmed = vals.map((x) => (Math.abs(x) >= thresh ? x : 0));
      const sumSign = trimmed.reduce((a, b) => a + b, 0);
      const elected = sumSign >= 0 ? 1 : -1;
      const aligned = trimmed.filter((x) => x !== 0 && Math.sign(x) === elected);
      const avg = aligned.length > 0 ? aligned.reduce((a, b) => a + b, 0) / aligned.length : 0;
      merged.push(lambda * avg);
    } else {
      // DARE: drop with rate dropTrimP (deterministic rank-based + mask) and rescale by 1/(1-p)
      const scale = 1 / Math.max(0.15, 1 - dropTrimP);
      const dropped = vals.map((x, ti) => {
        const keepProb = dareMasks[ti][p] === 1 ? 1 - dropTrimP * 0.65 : 1 - dropTrimP * 1.25;
        return keepProb > 0.35 ? x * scale : 0;
      });
      merged.push(lambda * ((dropped[0] + dropped[1] + dropped[2]) / 3));
    }
  }

  // Cosine alignment with each specialist task vector
  const cos = (a: number[], b: number[]) => {
    const na = Math.hypot(...a);
    const nb = Math.hypot(...b);
    if (na < 1e-6 || nb < 1e-6) return 0;
    return a.reduce((acc, v, i) => acc + v * b[i], 0) / (na * nb);
  };

  const alignCode = cos(merged, TASK_VECTORS.code);
  const alignMath = cos(merged, TASK_VECTORS.math);
  const alignSafety = cos(merged, TASK_VECTORS.safety);
  const avgAlign = (alignCode + alignMath + alignSafety) / 3;
  const mergedNorm = Math.hypot(...merged);

  return { merged, conflictCoords, alignCode, alignMath, alignSafety, avgAlign, mergedNorm };
}

export function SuperpositionSaeLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('superposition');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1 state
  const [numFeatures, setNumFeatures] = useState(5);
  const [densityP, setDensityP] = useState(0.14);
  const [decayImp, setDecayImp] = useState(false);

  // Preset 2 state
  const [saeVariant, setSaeVariant] = useState<SaeVariant>('topk');
  const [sparsityKnob, setSparsityKnob] = useState(0.65);

  // Preset 3 state
  const [patchMode, setPatchMode] = useState<PatchMode>('patch-sih');
  const [steerAlpha, setSteerAlpha] = useState(1.2);

  // Preset 4 state
  const [mergeMethod, setMergeMethod] = useState<MergeMethod>('ties');
  const [dropTrimP, setDropTrimP] = useState(0.35);
  const [mergeLambda, setMergeLambda] = useState(1.0);

  const preset = PRESETS[presetId];

  const supData = useMemo(
    () => solveToySuperposition(numFeatures, densityP, decayImp),
    [numFeatures, densityP, decayImp]
  );

  const saeData = useMemo(
    () => simulateSaePareto(saeVariant, sparsityKnob),
    [saeVariant, sparsityKnob]
  );

  const patchData = useMemo(
    () => computeCausalPatching(patchMode, steerAlpha),
    [patchMode, steerAlpha]
  );

  const mergeData = useMemo(
    () => computeModelMerge(mergeMethod, dropTrimP, mergeLambda),
    [mergeMethod, dropTrimP, mergeLambda]
  );

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      gsap.fromTo(
        '.sae-lab-anim',
        { opacity: 0.35, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.025, ease: 'power2.out' }
      );
    },
    {
      scope: rootRef,
      dependencies: [
        presetId,
        step,
        numFeatures,
        densityP,
        decayImp,
        saeVariant,
        sparsityKnob,
        patchMode,
        steerAlpha,
        mergeMethod,
        dropTrimP,
        mergeLambda,
      ],
    }
  );

  const selectPreset = (next: PresetId) => {
    setPresetId(next);
    setStep(0);
    setPrediction(null);
  };

  const resetAll = () => {
    setStep(0);
    setPrediction(null);
    setNumFeatures(5);
    setDensityP(0.14);
    setDecayImp(false);
    setSaeVariant('topk');
    setSparsityKnob(0.65);
    setPatchMode('patch-sih');
    setSteerAlpha(1.2);
    setMergeMethod('ties');
    setDropTrimP(0.35);
    setMergeLambda(1.0);
  };

  const showVerdict = step === 3;
  const predictionMatched = prediction === preset.truth;
  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: Superposition, SAEs, Patching & Merging"
      badge="4-Scenario Simulator"
      actions={
        <div className="prim-controls">
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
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
        </div>
      }
    >
      <div ref={rootRef} className="lab-body">
        {/* Preset Selector Pills */}
        <div className="step-pills">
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

        {/* Title & Subtitle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '0.5rem',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text)' }}>
            {preset.title}
          </div>
          <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {preset.subtitle}
          </div>
        </div>

        {/* Prediction Gate */}
        <div
          className="panel-box"
          style={{
            background: 'var(--bg-subtle)',
            padding: '0.62rem 0.78rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--text)',
              marginBottom: '0.45rem',
            }}
          >
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span>Predict before stepping: {preset.predictionPrompt}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              const isTruth = opt.id === preset.truth;
              let border = 'var(--border-strong)';
              let bg = 'var(--bg-elevated)';
              let color = 'var(--text-secondary)';
              if (showVerdict && isTruth) {
                border = 'var(--ok-border)';
                bg = 'var(--ok-soft)';
                color = 'var(--ok)';
              } else if (selected && showVerdict && !isTruth) {
                border = 'var(--danger-border)';
                bg = 'var(--danger-soft)';
                color = 'var(--danger)';
              } else if (selected) {
                border = 'var(--accent)';
                bg = 'var(--accent-soft)';
                color = 'var(--accent)';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPrediction(opt.id)}
                  style={{
                    border: `1px solid ${border}`,
                    background: bg,
                    color,
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.35rem 0.65rem',
                    fontSize: '0.78rem',
                    fontWeight: selected ? 700 : 500,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Parameter Controls */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.85rem',
            padding: '0.45rem 0.7rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
          }}
        >
          {presetId === 'superposition' && (
            <>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                <span className="mono">M = {numFeatures} features</span>
                <input
                  type="range"
                  min={2}
                  max={6}
                  step={1}
                  value={numFeatures}
                  onChange={(e) => setNumFeatures(Number(e.target.value))}
                />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                <span className="mono">density p = {densityP.toFixed(2)} (S = {(1 - densityP).toFixed(2)})</span>
                <input
                  type="range"
                  min={0.08}
                  max={0.75}
                  step={0.02}
                  value={densityP}
                  onChange={(e) => setDensityP(Number(e.target.value))}
                />
              </label>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${!decayImp ? 'active' : ''}`}
                  onClick={() => setDecayImp(false)}
                >
                  Uniform Iᵢ = 1
                </button>
                <button
                  type="button"
                  className={`step-btn ${decayImp ? 'active' : ''}`}
                  onClick={() => setDecayImp(true)}
                >
                  Decaying Iᵢ = 0.72ⁱ
                </button>
              </div>
            </>
          )}

          {presetId === 'sae-pareto' && (
            <>
              <div className="prim-controls">
                {(
                  [
                    ['relu-l1', 'ReLU + L₁'],
                    ['topk', 'TopK SAE'],
                    ['jumprelu', 'JumpReLU (STE)'],
                  ] as [SaeVariant, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${saeVariant === id ? 'active' : ''}`}
                    onClick={() => setSaeVariant(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                <span className="mono">
                  {saeVariant === 'topk'
                    ? `k = ${saeData.current.l0}`
                    : saeVariant === 'relu-l1'
                    ? `λ = ${(0.05 + sparsityKnob * 0.75).toFixed(2)}`
                    : `θ = ${(0.05 + sparsityKnob * 0.75).toFixed(2)}`}
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={0.98}
                  step={0.04}
                  value={sparsityKnob}
                  onChange={(e) => setSparsityKnob(Number(e.target.value))}
                />
              </label>
            </>
          )}

          {presetId === 'causal-patching' && (
            <>
              <div className="prim-controls">
                {(
                  [
                    ['clean', 'Clean Run'],
                    ['corrupt', 'Corrupted'],
                    ['patch-sih', 'Patch S-Inhib'],
                    ['patch-nmh', 'Patch NameMover'],
                    ['steer-caa', 'CAA Steer'],
                  ] as [PatchMode, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${patchMode === id ? 'active' : ''}`}
                    onClick={() => setPatchMode(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {patchMode === 'steer-caa' && (
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                  <span className="mono">α = {steerAlpha.toFixed(1)}</span>
                  <input
                    type="range"
                    min={-1.0}
                    max={3.0}
                    step={0.2}
                    value={steerAlpha}
                    onChange={(e) => setSteerAlpha(Number(e.target.value))}
                  />
                </label>
              )}
            </>
          )}

          {presetId === 'model-merging' && (
            <>
              <div className="prim-controls">
                {(
                  [
                    ['linear', 'Linear Avg'],
                    ['task-arith', 'Task Arith'],
                    ['ties', 'TIES-Merging'],
                    ['dare', 'DARE'],
                  ] as [MergeMethod, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${mergeMethod === id ? 'active' : ''}`}
                    onClick={() => setMergeMethod(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                <span className="mono">
                  {mergeMethod === 'ties' ? `trim p=${dropTrimP.toFixed(2)}` : `drop p=${dropTrimP.toFixed(2)}`}
                </span>
                <input
                  type="range"
                  min={0.0}
                  max={0.8}
                  step={0.05}
                  value={dropTrimP}
                  onChange={(e) => setDropTrimP(Number(e.target.value))}
                />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.79rem' }}>
                <span className="mono">λ = {mergeLambda.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.3}
                  max={1.4}
                  step={0.1}
                  value={mergeLambda}
                  onChange={(e) => setMergeLambda(Number(e.target.value))}
                />
              </label>
            </>
          )}
        </div>

        {/* SVG Stage */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-elevated)',
            padding: '0.5rem',
          }}
        >
          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: SUPERPOSITION */}
            {presetId === 'superposition' && (
              <>
                <rect x="14" y="10" width="320" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Learned 2D Feature Vectors w₁..w<tspan baselineShift="sub" fontSize="7">{numFeatures}</tspan>
                </text>
                {/* Coordinate circle */}
                <circle cx="174" cy="142" r="76" fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />
                <line x1="82" y1="142" x2="266" y2="142" stroke="var(--border)" />
                <line x1="174" y1="50" x2="174" y2="234" stroke="var(--border)" />
                <defs>
                  <marker id="supArrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 z" fill="var(--accent)" />
                  </marker>
                  <marker id="supArrowWarn" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 z" fill="var(--warn)" />
                  </marker>
                </defs>
                {supData.W.map(([wx, wy], i) => {
                  const norm = supData.norms[i];
                  const px = 174 + wx * 70;
                  const py = 142 - wy * 70;
                  const isCollapsed = norm < 0.35;
                  const tone = isCollapsed ? 'var(--text-muted)' : i < 2 ? 'var(--accent)' : 'var(--ok)';
                  return (
                    <g key={i} className="sae-lab-anim">
                      <line
                        x1="174"
                        y1="142"
                        x2={px}
                        y2={py}
                        stroke={tone}
                        strokeWidth={isCollapsed ? 1.2 : 2.3}
                        strokeDasharray={isCollapsed ? '2 2' : undefined}
                      />
                      <circle cx={px} cy={py} r={isCollapsed ? 3.5 : 5} fill={tone} />
                      <text
                        x={174 + wx * 84}
                        y={145 - wy * 84}
                        textAnchor="middle"
                        fontSize="7.8"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={tone}
                      >
                        w{i + 1}
                      </text>
                    </g>
                  );
                })}
                <text x="174" y="244" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Unit circle ‖wᵢ‖ = 1 · Collapsed features sit near origin
                </text>

                {/* Right Panel: Metrics + Norms */}
                <rect x="350" y="10" width="456" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="366" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Phase Transition Diagnostics &amp; Feature Norms
                </text>

                <rect
                  x="366"
                  y="44"
                  width="424"
                  height="56"
                  rx="7"
                  fill={supData.activeRepresented > 2 ? 'var(--ok-soft)' : 'var(--warn-soft)'}
                  stroke={supData.activeRepresented > 2 ? 'var(--ok-border)' : 'var(--warn-border)'}
                />
                <text
                  x="380"
                  y="63"
                  fontSize="8.2"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={supData.activeRepresented > 2 ? 'var(--ok)' : 'var(--warn)'}
                >
                  Regime: {supData.activeRepresented > 2 ? `SUPERPOSITION (${supData.activeRepresented}/${numFeatures} in ℝ²)` : `MONOSEMANTIC ORTHOGONAL (${supData.activeRepresented} active)`}
                </text>
                <text x="380" y="80" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Dims/feature = {supData.dimsPerFeature.toFixed(2)} · Max |cos θ| = {supData.maxCos.toFixed(2)} · Avg bias b = {supData.avgBias.toFixed(2)}
                </text>

                {supData.norms.map((nm, i) => {
                  const y = 114 + i * 22;
                  const barW = Math.min(230, Math.max(2, (nm / 1.4) * 200));
                  return (
                    <g key={i} className="sae-lab-anim">
                      <text x="368" y={y + 11} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
                        w{i + 1} (I={supData.importance[i].toFixed(2)})
                      </text>
                      <rect x="464" y={y + 1} width="220" height="13" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect
                        x="464"
                        y={y + 1}
                        width={barW}
                        height="13"
                        rx="3"
                        fill={nm > 0.35 ? 'var(--accent)' : 'var(--text-muted)'}
                      />
                      <text x="694" y={y + 11} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        ‖w‖={nm.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {/* PRESET 2: SAE PARETO */}
            {presetId === 'sae-pareto' && (
              <>
                <rect x="14" y="10" width="430" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Pareto Frontier: Reconstruction MSE vs. Sparsity L₀
                </text>
                {/* Plot axes */}
                <line x1="60" y1="212" x2="420" y2="212" stroke="var(--border-strong)" />
                <line x1="60" y1="48" x2="60" y2="212" stroke="var(--border-strong)" />
                <text x="240" y="238" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Active Latents L₀ (k_true = 3)
                </text>
                <text x="24" y="130" transform="rotate(-90 24 130)" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  MSE
                </text>

                {(() => {
                  const mapX = (l0: number) => 68 + (Math.min(7.5, Math.max(0.5, l0)) / 7.5) * 340;
                  const mapY = (mse: number) => 206 - Math.min(1, mse / 1.1) * 146;
                  const toPts = (arr: typeof saeData.curveRelu) =>
                    arr.map((p) => `${mapX(p.l0).toFixed(1)},${mapY(p.mse).toFixed(1)}`).join(' ');
                  return (
                    <>
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" points={toPts(saeData.curveRelu)} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.2" points={toPts(saeData.curveTopk)} />
                      <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={toPts(saeData.curveJump)} />
                      <circle
                        cx={mapX(saeData.current.l0)}
                        cy={mapY(saeData.current.mse)}
                        r="6"
                        fill={saeVariant === 'relu-l1' ? 'var(--danger)' : saeVariant === 'topk' ? 'var(--ok)' : 'var(--accent)'}
                        stroke="var(--bg-elevated)"
                        strokeWidth="2"
                      />
                      <text x="290" y="64" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">--- ReLU + L₁ (shrinkage)</text>
                      <text x="290" y="79" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">─── TopK SAE</text>
                      <text x="290" y="94" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">─── JumpReLU (STE)</text>
                    </>
                  );
                })()}

                {/* Right panel: Latent magnitudes */}
                <rect x="458" y="10" width="348" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="474" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Latent Amplitudes &amp; Shrinkage Check
                </text>

                <rect x="474" y="44" width="316" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="486" y="63" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  L₀ = {saeData.current.l0} · MSE = {saeData.current.mse.toFixed(3)} · Dead = {(saeData.current.deadFrac * 100).toFixed(0)}%
                </text>
                <text x="486" y="80" fontSize="7.6" fontFamily="var(--font-mono)" fill={saeData.current.avgShrinkRatio < 0.85 ? 'var(--danger)' : 'var(--ok)'}>
                  Magnitude Retention (ẑ / z_true): {(saeData.current.avgShrinkRatio * 100).toFixed(0)}%
                </text>

                {saeData.allPre.slice(0, 6).map((pre, i) => {
                  const y = 104 + i * 24;
                  const est = saeData.current.reconZ[i];
                  const isTrue = i < 3;
                  return (
                    <g key={i} className="sae-lab-anim">
                      <text x="474" y={y + 12} fontSize="7.5" fontFamily="var(--font-mono)" fill={isTrue ? 'var(--text)' : 'var(--text-muted)'}>
                        {isTrue ? `True f${i + 1}` : `Noise n${i - 2}`}
                      </text>
                      <rect x="546" y={y + 2} width="160" height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect x="546" y={y + 2} width={Math.min(160, (pre / 1.6) * 160)} height="5" rx="2" fill="var(--border-strong)" />
                      <rect
                        x="546"
                        y={y + 8}
                        width={Math.min(160, (est / 1.6) * 160)}
                        height="6"
                        rx="2"
                        fill={isTrue ? 'var(--ok)' : 'var(--warn)'}
                      />
                      <text x="714" y={y + 12} fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {est.toFixed(2)}/{pre.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {/* PRESET 3: CAUSAL PATCHING & CAA */}
            {presetId === 'causal-patching' && (
              <>
                <rect x="14" y="10" width="468" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  IOI Causal Circuit Flow &amp; Counterfactual Mediation
                </text>

                {[
                  { label: 'Duplicate Token', sub: 'detects repeated "John"', val: patchData.dupVal, x: 32, y: 56 },
                  { label: 'S-Inhibition Head', sub: 'suppresses Subject key', val: patchData.sihVal, x: 184, y: 56 },
                  { label: 'Name Mover Head', sub: 'copies IO ("Mary")', val: patchData.nmhVal, x: 336, y: 56 },
                ].map((node, idx) => {
                  const ok = node.val > 0.2;
                  return (
                    <g key={node.label} className="sae-lab-anim">
                      <rect
                        x={node.x}
                        y={node.y}
                        width="132"
                        height="68"
                        rx="8"
                        fill={ok ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                        stroke={ok ? 'var(--ok-border)' : 'var(--danger-border)'}
                      />
                      <text x={node.x + 12} y={node.y + 20} fontSize="8" fontWeight="700" fill={ok ? 'var(--ok)' : 'var(--danger)'}>
                        {node.label}
                      </text>
                      <text x={node.x + 12} y={node.y + 35} fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {node.sub}
                      </text>
                      <text x={node.x + 12} y={node.y + 54} fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        act = {node.val >= 0 ? '+' : ''}{node.val.toFixed(2)}
                      </text>
                      {idx < 2 && (
                        <line x1={node.x + 132} y1={node.y + 34} x2={node.x + 152} y2={node.y + 34} stroke="var(--accent)" strokeWidth="2" />
                      )}
                    </g>
                  );
                })}

                <rect x="32" y="148" width="436" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="46" y="169" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Direct Logit Attribution: Δ = logit("Mary") − logit("John")
                </text>
                <rect x="46" y="184" width="320" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                <rect
                  x={patchData.logitDiff >= 0 ? 206 : Math.max(46, 206 + (patchData.logitDiff / 4.5) * 150)}
                  y="184"
                  width={Math.min(160, (Math.abs(patchData.logitDiff) / 4.5) * 150)}
                  height="16"
                  rx="3"
                  fill={patchData.logitDiff >= 0 ? 'var(--ok)' : 'var(--danger)'}
                />
                <line x1="206" y1="180" x2="206" y2="204" stroke="var(--text-muted)" />
                <text x="378" y="196" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={patchData.logitDiff >= 0 ? 'var(--ok)' : 'var(--danger)'}>
                  {patchData.logitDiff >= 0 ? '+' : ''}{patchData.logitDiff.toFixed(2)}
                </text>
                <text x="46" y="224" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  P("Mary" | "Mary" vs "John") = {(patchData.probMary * 100).toFixed(1)}%
                </text>

                {/* Right panel: Norm & KL safety */}
                <rect x="496" y="10" width="310" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Off-Manifold Drift &amp; KL Diagnostics
                </text>
                <rect
                  x="512"
                  y="48"
                  width="278"
                  height="72"
                  rx="7"
                  fill={patchData.klDiv > 1.2 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={patchData.klDiv > 1.2 ? 'var(--danger-border)' : 'var(--ok-border)'}
                />
                <text x="526" y="70" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={patchData.klDiv > 1.2 ? 'var(--danger)' : 'var(--ok)'}>
                  KL(P_clean ‖ P_int) = {patchData.klDiv.toFixed(2)} nats
                </text>
                <text x="526" y="89" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Residual Norm Ratio: {patchData.normRatio.toFixed(2)}×
                </text>
                <text x="526" y="106" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {patchData.normRatio > 1.22 ? 'WARNING: Steering norm inflation!' : 'On-manifold representation'}
                </text>

                <rect x="512" y="134" width="278" height="104" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="526" y="155" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Intervention Interpretation
                </text>
                <text x="526" y="175" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {patchMode === 'patch-sih'
                    ? 'S-Inhib patch restores downstream NMH'
                    : patchMode === 'patch-nmh'
                    ? 'NMH patch directly injects "Mary"'
                    : patchMode === 'steer-caa'
                    ? `h' = h + ${steerAlpha.toFixed(1)}·v_steer (linear shift)`
                    : patchMode === 'clean'
                    ? 'Clean baseline: Mary > John'
                    : 'Corrupted: S-Inhib flips to John'}
                </text>
                <text x="526" y="198" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {patchMode === 'steer-caa' && Math.abs(steerAlpha) > 1.8
                    ? 'Large α breaks coherence / perplexity!'
                    : 'Use Path Patching to separate direct edges'}
                </text>
              </>
            )}

            {/* PRESET 4: MODEL MERGING */}
            {presetId === 'model-merging' && (
              <>
                <rect x="14" y="10" width="468" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Merged Parameter Delta Vector τ_merged (8 coordinates)
                </text>
                <line x1="36" y1="138" x2="462" y2="138" stroke="var(--border-strong)" />
                {mergeData.merged.map((v, idx) => {
                  const x = 48 + idx * 51;
                  const h = Math.min(82, Math.abs(v) * 65);
                  const pos = v >= 0;
                  return (
                    <g key={idx} className="sae-lab-anim">
                      <rect
                        x={x}
                        y={pos ? 138 - h : 138}
                        width="32"
                        height={Math.max(2, h)}
                        rx="3"
                        fill={pos ? 'var(--accent)' : 'var(--purple)'}
                      />
                      <text
                        x={x + 16}
                        y={pos ? 138 - h - 5 : 138 + h + 12}
                        textAnchor="middle"
                        fontSize="7.4"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {v >= 0 ? '+' : ''}{v.toFixed(2)}
                      </text>
                      <text x={x + 16} y="242" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        w{idx}
                      </text>
                    </g>
                  );
                })}

                <rect x="496" y="10" width="310" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
                  Specialist Alignment &amp; Interference
                </text>
                {[
                  { label: 'Code cos(τ_m, τ_code)', val: mergeData.alignCode, y: 52 },
                  { label: 'Math cos(τ_m, τ_math)', val: mergeData.alignMath, y: 92 },
                  { label: 'Safety cos(τ_m, τ_safe)', val: mergeData.alignSafety, y: 132 },
                ].map((row) => (
                  <g key={row.label} className="sae-lab-anim">
                    <text x="514" y={row.y + 10} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.label}
                    </text>
                    <rect x="514" y={row.y + 16} width="200" height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <rect
                      x="514"
                      y={row.y + 16}
                      width={Math.max(4, Math.max(0, row.val) * 200)}
                      height="12"
                      rx="3"
                      fill={row.val > 0.5 ? 'var(--ok)' : row.val > 0.25 ? 'var(--accent)' : 'var(--warn)'}
                    />
                    <text x="724" y={row.y + 26} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.val.toFixed(2)}
                    </text>
                  </g>
                ))}

                <rect x="514" y="178" width="276" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="526" y="198" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Mean Task Alignment: {(mergeData.avgAlign * 100).toFixed(1)}%
                </text>
                <text x="526" y="216" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Sign conflicts: {mergeData.conflictCoords}/8 coords · ‖τ_m‖ = {mergeData.mergedNorm.toFixed(2)}
                </text>
                <text x="526" y="231" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {mergeMethod === 'ties'
                    ? 'TIES keeps majority-sign coherent entries'
                    : mergeMethod === 'dare'
                    ? 'DARE rescales sparse survivors by 1/(1−p)'
                    : mergeMethod === 'linear'
                    ? 'Naive avg dilutes signal by 1/3'
                    : 'Task Arithmetic sums raw conflicts'}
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
