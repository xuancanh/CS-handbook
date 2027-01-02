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

type PresetId = 'infonce-tau' | 'collapse-symmetry' | 'dino-balance' | 'mae-vs-jepa';
type ContrastiveLossMode = 'infonce' | 'siglip';
type NonContrastiveMode = 'naive' | 'simsiam' | 'barlow' | 'vicreg';
type PredictiveMode = 'mae' | 'ijepa' | 'vjepa21';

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
  'infonce-tau': {
    id: 'infonce-tau',
    shortLabel: '1. InfoNCE τ & SigLIP',
    title: 'Temperature-Scaled InfoNCE, MI Bound & Pairwise SigLIP',
    subtitle: 'Unit hypersphere cosine logits with positive s⁺ and K negatives',
    predictionPrompt:
      'Holding similarity scores fixed, what happens when you lower InfoNCE temperature τ from 0.50 to 0.05?',
    options: [
      { id: 'flatten', label: 'The softmax flattens toward uniform, treating easy and hard negatives equally' },
      { id: 'hard-neg', label: 'Gradient weight concentrates sharply on the hardest negative (largest s⁻), raising risk of false-negative repulsion' },
      { id: 'mi-drop', label: 'The log(K) mutual information upper bound disappears and InfoNCE becomes convex' },
    ],
    truth: 'hard-neg',
    stepSummaries: [
      'Inspect the positive view (green) and negative samples (red/amber) arranged by cosine similarity on the unit circle.',
      'Lowering τ divides every logit s/τ, amplifying small similarity gaps exponentially inside softmax(s/τ).',
      'Exact InfoNCE gradient |∂L/∂s_k⁻| = p_k⁻ / τ concentrates repulsion almost entirely on the closest negative (hard negative).',
      'Switching to SigLIP replaces global softmax normalization with independent pairwise sigmoid loss anchored by learnable bias b ≈ −10.',
    ],
    verdictSummary:
      'Low τ performs implicit hard-negative mining (p_k⁻/τ spike) but magnifies false-negative collisions; SigLIP removes cross-node softmax coupling.',
    isOkVerdict: true,
  },
  'collapse-symmetry': {
    id: 'collapse-symmetry',
    shortLabel: '2. Collapse & Barlow/VICReg',
    title: 'Representation Collapse Modes & Effective Rank Recovery',
    subtitle: '4-dimensional embedding batch statistics: cross-correlation C & erank(Σ)',
    predictionPrompt:
      'If you train a symmetric Siamese network with pure cosine/MSE invariance loss and NO negatives, NO stop-gradient, and NO variance/covariance term, what happens to effective rank erank(Σ)?',
    options: [
      { id: 'full-rank', label: 'erank(Σ) approaches 4.0 automatically because SGD favors orthogonal features' },
      { id: 'collapse-1', label: 'All inputs map to the same constant vector: invariance loss hits 0 while erank(Σ) collapses to 1.0' },
      { id: 'oscillate', label: 'Off-diagonal cross-correlation entries diverge to −∞ while diagonal entries stay zero' },
    ],
    truth: 'collapse-1',
    stepSummaries: [
      'Scrub training step t = 0 → 20 and watch the 4×4 cross-correlation matrix C and singular-value spectrum.',
      'Naive Siamese collapses every embedding onto a single ray: off-diagonals swell to +1.0 and effective rank drops toward 1.0.',
      'SimSiam breaks symmetry with stop-gradient + asymmetric predictor h, avoiding constant collapse without explicit negative pairs.',
      'Barlow Twins (push C → I_D) and VICReg (variance hinge + covariance penalty) explicitly enforce full-rank isotropic embeddings (erank → 4.0).',
    ],
    verdictSummary:
      'Invariance alone admits the trivial constant solution (erank = 1); break symmetry (stopgrad + predictor) or explicitly penalize variance/covariance.',
    isOkVerdict: true,
  },
  'dino-balance': {
    id: 'dino-balance',
    shortLabel: '3. DINO Center & Sharpen',
    title: 'DINO Self-Distillation Equilibrium: Centering vs. Sharpening',
    subtitle: 'K = 6 softmax prototypes with EMA center c and asymmetric temperatures (τ_t < τ_s)',
    predictionPrompt:
      'In DINO, what specific collapse mode occurs if you keep sharpening (τ_t = 0.04) ON but turn teacher centering OFF?',
    options: [
      { id: 'uniform', label: 'Uniform collapse: every image outputs [1/6, 1/6, 1/6, 1/6, 1/6, 1/6]' },
      { id: 'dominant', label: 'Dominant-dimension collapse: one prototype absorbs ~100% probability mass (H(p_t) → 0)' },
      { id: 'orthogonal', label: 'Prototypes automatically become perfectly orthogonal across all 6 slots' },
    ],
    truth: 'dominant',
    stepSummaries: [
      'Adjust initial logit skew, teacher temperature τ_t, student temperature τ_s, and the centering toggle.',
      'Without centering (c = 0), positive feedback pushes the highest-scoring prototype to 100% mass across all inputs (H → 0).',
      'With centering ON but τ_t too high (e.g., 0.18), subtracting the mean flattens teacher outputs into uniform noise (H → log 6).',
      'Balancing centering (prevents dominance) against sharpening τ_t < τ_s (prevents uniformity) yields crisp, balanced semantic prototypes.',
    ],
    verdictSummary:
      'Centering fights single-dimension dominance while sharpening fights uniform collapse — only both together sustain high-information prototypes.',
    isOkVerdict: true,
  },
  'mae-vs-jepa': {
    id: 'mae-vs-jepa',
    shortLabel: '4. MAE vs. I-JEPA / V-JEPA',
    title: 'Pixel Reconstruction Entropy vs. Latent-Space JEPA Prediction',
    subtitle: '8×8 patch grid (N = 64 tokens): masking geometry, ViT FLOPs & wasted bit budget',
    predictionPrompt:
      'Why does increasing masking ratio from 15% to 75% yield a much larger self-attention FLOP speedup in MAE/I-JEPA encoders than simply masking with [MASK] tokens in BERT?',
    options: [
      { id: 'drop-tokens', label: 'MAE and I-JEPA drop masked tokens from the encoder sequence entirely, cutting O(N²) attention by (1 − m)² (16× at m = 75%)' },
      { id: 'quantize', label: 'Masked patches are automatically quantized to 1-bit integers inside the projection matrix' },
      { id: 'skip-ffn', label: 'Transformers skip every FFN layer whenever more than half of the batch is masked' },
    ],
    truth: 'drop-tokens',
    stepSummaries: [
      'Compare random fine-grained masking (MAE) against contiguous multi-block semantic target masking (I-JEPA / V-JEPA 2.1).',
      'Dropping masked tokens shrinks encoder sequence length N_vis = N(1 − m), reducing quadratic attention cost by (1 − m)² (16× at m = 75%).',
      'Raise background noise entropy (wind in grass, water ripples): pixel L2 spends growing capacity memorizing stochastic uninformative bits.',
      'JEPA predicts abstract EMA teacher latents instead of raw RGB pixels — dropping unpredictable detail while preserving object dynamics.',
    ],
    verdictSummary:
      'Dropping masked tokens cuts attention FLOPs by (1 − m)², while latent prediction (I-JEPA / V-JEPA 2.1) ignores stochastic pixel entropy.',
    isOkVerdict: true,
  },
};

function computeEffectiveRank(eigvals: number[]): number {
  const pos = eigvals.map((v) => Math.max(v, 1e-9));
  const sum = pos.reduce((a, b) => a + b, 0);
  const probs = pos.map((v) => v / sum);
  const entropy = probs.reduce((acc, p) => acc - p * Math.log(p), 0);
  return Math.exp(entropy);
}

// Deterministic 6-prototype teacher simulation for DINO centering vs sharpening
function computeDinoSimulation(
  tauT: number,
  tauS: number,
  centering: boolean,
  skew: number
) {
  const K = 6;
  const B = 6;
  // Base batch of 6 distinct images whose logits exhibit initial prototype-0 dominance skew
  const rawBatch: number[][] = Array.from({ length: B }, (_, b) =>
    Array.from({ length: K }, (_, k) => {
      const semantic = b === k ? 1.15 : 0.25 * Math.cos((b + 1) * (k + 0.7));
      const bias = k === 0 ? skew : k === 1 ? skew * 0.22 : 0;
      return semantic + bias;
    })
  );

  // Iterate EMA teacher centering + self-sharpening feedback (simplified 18-step dynamics)
  const center = new Array<number>(K).fill(0);
  const logitDrift = new Array<number>(K).fill(0);
  const m = 0.72;

  const avgTeacherProbs = new Array<number>(K).fill(1 / K);
  const avgStudentProbs = new Array<number>(K).fill(1 / K);

  for (let step = 0; step < 18; step++) {
    const batchMean = new Array<number>(K).fill(0);
    const pTSum = new Array<number>(K).fill(0);
    const pSSum = new Array<number>(K).fill(0);

    for (let b = 0; b < B; b++) {
      const tLogits = rawBatch[b].map(
        (v, k) => v + logitDrift[k] - (centering ? center[k] : 0)
      );
      const tScaled = tLogits.map((v) => v / tauT);
      const tMax = Math.max(...tScaled);
      const tExp = tScaled.map((v) => Math.exp(Math.max(-40, v - tMax)));
      const tZ = tExp.reduce((a, c) => a + c, 0);
      const pT = tExp.map((e) => e / tZ);

      const sScaled = rawBatch[b].map((v, k) => (v + 0.4 * logitDrift[k]) / tauS);
      const sMax = Math.max(...sScaled);
      const sExp = sScaled.map((v) => Math.exp(Math.max(-40, v - sMax)));
      const sZ = sExp.reduce((a, c) => a + c, 0);
      const pS = sExp.map((e) => e / sZ);

      for (let k = 0; k < K; k++) {
        batchMean[k] += (rawBatch[b][k] + logitDrift[k]) / B;
        pTSum[k] += pT[k] / B;
        pSSum[k] += pS[k] / B;
      }
    }

    for (let k = 0; k < K; k++) {
      avgTeacherProbs[k] = pTSum[k];
      avgStudentProbs[k] = pSSum[k];
      // Positive self-distillation reinforcement proportional to teacher marginal
      logitDrift[k] += 0.28 * (pTSum[k] - 1 / K);
      if (centering) {
        center[k] = m * center[k] + (1 - m) * batchMean[k];
      }
    }
  }

  const maxH = Math.log(K);
  const teacherH = avgTeacherProbs.reduce(
    (acc, p) => (p > 1e-12 ? acc - p * Math.log(p) : acc),
    0
  );
  const studentH = avgStudentProbs.reduce(
    (acc, p) => (p > 1e-12 ? acc - p * Math.log(p) : acc),
    0
  );
  const crossH = avgTeacherProbs.reduce(
    (acc, p, k) => acc - p * Math.log(Math.max(avgStudentProbs[k], 1e-12)),
    0
  );
  const maxP = Math.max(...avgTeacherProbs);

  let regime: 'dominant' | 'uniform' | 'balanced' = 'balanced';
  if (maxP > 0.62 || teacherH < 0.72) regime = 'dominant';
  else if (teacherH > maxH * 0.94 && maxP < 0.24) regime = 'uniform';

  return { avgTeacherProbs, avgStudentProbs, teacherH, studentH, crossH, maxH, maxP, regime };
}

export function ContrastiveJepaLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('infonce-tau');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1: InfoNCE & SigLIP
  const [tau, setTau] = useState<number>(0.12);
  const [negCount, setNegCount] = useState<number>(64);
  const [posSim, setPosSim] = useState<number>(0.82);
  const [contrastiveMode, setContrastiveMode] = useState<ContrastiveLossMode>('infonce');

  // Preset 2: Collapse & Barlow/VICReg
  const [ncMode, setNcMode] = useState<NonContrastiveMode>('naive');
  const [trainStep, setTrainStep] = useState<number>(14);
  const [regWeight, setRegWeight] = useState<number>(0.65);

  // Preset 3: DINO Centering vs Sharpening
  const [tauT, setTauT] = useState<number>(0.04);
  const [tauS, setTauS] = useState<number>(0.10);
  const [centeringOn, setCenteringOn] = useState<boolean>(false);
  const [dinoSkew, setDinoSkew] = useState<number>(0.55);

  // Preset 4: MAE vs I-JEPA
  const [predMode, setPredMode] = useState<PredictiveMode>('ijepa');
  const [maskRatio, setMaskRatio] = useState<number>(0.75);
  const [noiseEntropy, setNoiseEntropy] = useState<number>(0.65);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'infonce-tau') {
      setTau(0.12);
      setNegCount(64);
      setPosSim(0.82);
      setContrastiveMode('infonce');
    } else if (id === 'collapse-symmetry') {
      setNcMode('naive');
      setTrainStep(14);
      setRegWeight(0.65);
    } else if (id === 'dino-balance') {
      setTauT(0.04);
      setTauS(0.10);
      setCenteringOn(false);
      setDinoSkew(0.55);
    } else if (id === 'mae-vs-jepa') {
      setPredMode('ijepa');
      setMaskRatio(0.75);
      setNoiseEntropy(0.65);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ssl-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, contrastiveMode, ncMode, centeringOn, predMode] }
  );

  // Preset 1 calculations: 6 representative displayed negatives + tail mass scaling for K
  const contrastiveStats = useMemo(() => {
    const displayedNegSims = [0.68, 0.42, 0.18, -0.05, -0.34, -0.62];
    const displayedLabels = ['Hard', 'Med+', 'Mid', 'Orth', 'Opp−', 'Far'];
    const posLogit = posSim / tau;
    const negLogits = displayedNegSims.map((s) => s / tau);
    // Approximate bulk negatives drawn uniformly around orthogonal equator (mean cos = 0)
    const extraNegCount = Math.max(0, negCount - displayedNegSims.length);
    const bulkLogit = Math.exp(0.12 / tau);
    const maxL = Math.max(posLogit, ...negLogits, extraNegCount > 0 ? 0.12 / tau : -Infinity);
    const posExp = Math.exp(posLogit - maxL);
    const negExps = negLogits.map((l) => Math.exp(l - maxL));
    const bulkExp = extraNegCount * Math.exp(0.12 / tau - maxL);
    const denom = posExp + negExps.reduce((a, b) => a + b, 0) + bulkExp;

    const pPos = posExp / denom;
    const pNegs = negExps.map((e) => e / denom);
    const infoNceLoss = -Math.log(Math.max(pPos, 1e-12));
    const miCeiling = Math.log(negCount + 1);
    const gradPos = (1 - pPos) / tau;
    const gradNegs = pNegs.map((p) => p / tau);
    const maxNegGrad = Math.max(...gradNegs);

    // Wang & Isola metrics (squared Euclidean on unit sphere = 2 - 2 cos)
    const lAlign = 2 - 2 * posSim;
    const avgNegSqDist =
      displayedNegSims.reduce((acc, s) => acc + Math.exp(-2 * (2 - 2 * s)), 0) /
      displayedNegSims.length;
    const lUniform = Math.log(Math.max(avgNegSqDist, 1e-9));

    // SigLIP pairwise sigmoid (t = 1/tau capped, bias b = -10 when K large, scaled for display)
    const tSig = 1 / tau;
    const bSig = -Math.log(Math.max(negCount, 2)) * 1.4;
    const sigmoid = (z: number) => 1 / (1 + Math.exp(-Math.max(-35, Math.min(35, z))));
    const sigPosP = sigmoid(tSig * posSim + bSig);
    const sigPosLoss = -Math.log(Math.max(sigPosP, 1e-12));
    const sigNegLosses = displayedNegSims.map((s) => -Math.log(Math.max(1 - sigmoid(tSig * s + bSig), 1e-12)));
    const sigTotalLoss =
      sigPosLoss + sigNegLosses.reduce((a, b) => a + b, 0) / displayedNegSims.length;
    const sigHardGrad = tSig * sigmoid(tSig * displayedNegSims[0] + bSig);

    void bulkLogit;
    return {
      displayedNegSims,
      displayedLabels,
      pPos,
      pNegs,
      infoNceLoss,
      miCeiling,
      gradPos,
      gradNegs,
      maxNegGrad,
      lAlign,
      lUniform,
      sigPosP,
      sigTotalLoss,
      sigHardGrad,
      bSig,
    };
  }, [tau, negCount, posSim]);

  // Preset 2 calculations: 4x4 cross-correlation matrix C & eigenvalue spectrum
  const ncStats = useMemo(() => {
    const progress = trainStep / 20;
    const D = 4;
    const C: number[][] = Array.from({ length: D }, () => new Array<number>(D).fill(0));
    let offDiagVal = 0.35;
    let diagScale = 1.0;
    let invLoss = 0.45;
    let eigvals: number[] = [1.8, 1.1, 0.7, 0.4];

    if (ncMode === 'naive') {
      // Complete collapse: all features become colinear replicas -> C approaches all-ones
      offDiagVal = 0.32 + progress * 0.67;
      diagScale = 1.0;
      invLoss = 0.42 * Math.pow(1 - progress, 2) + 0.002;
      const top = 1 + (D - 1) * offDiagVal;
      const rest = Math.max(0.005, 1 - offDiagVal);
      eigvals = [top, rest, rest, rest];
    } else if (ncMode === 'simsiam') {
      // Avoids constant collapse, slight dimensional shrinkage (realistic mild subspace anisotropy)
      const shrink = 0.45 * progress;
      offDiagVal = 0.28 * (1 - 0.55 * progress) + 0.14 * shrink;
      invLoss = 0.08 + 0.34 * Math.pow(1 - progress, 1.7);
      eigvals = [
        1.45 + 0.25 * progress,
        1.15 + 0.05 * progress,
        0.92 - 0.20 * progress,
        Math.max(0.28, 0.48 - 0.18 * progress),
      ];
    } else if (ncMode === 'barlow') {
      // Redundancy reduction explicitly drives C -> I_D
      const damp = Math.exp(-3.0 * progress * (0.45 + regWeight));
      offDiagVal = 0.48 * damp;
      invLoss = 0.06 + 0.38 * Math.exp(-2.6 * progress);
      eigvals = [
        1 + 0.9 * damp,
        1 + 0.3 * damp,
        1 - 0.3 * damp,
        Math.max(0.15, 1 - 0.75 * damp),
      ];
    } else {
      // VICReg: variance hinge prevents collapse + covariance term decorrelates
      const damp = Math.exp(-3.4 * progress * (0.5 + regWeight));
      offDiagVal = 0.44 * damp;
      invLoss = 0.05 + 0.36 * Math.exp(-2.8 * progress);
      eigvals = [
        1 + 0.75 * damp,
        1 + 0.2 * damp,
        1 - 0.2 * damp,
        Math.max(0.2, 1 - 0.65 * damp),
      ];
    }

    for (let i = 0; i < D; i++) {
      for (let j = 0; j < D; j++) {
        if (i === j) {
          C[i][j] = ncMode === 'barlow' ? diagScale - 0.06 * (1 - progress) : diagScale;
        } else {
          const sign = ncMode === 'naive' ? 1 : (i + j) % 2 === 0 ? 1 : 0.75;
          C[i][j] = Math.min(0.995, offDiagVal * sign);
        }
      }
    }

    let offDiagPenalty = 0;
    for (let i = 0; i < D; i++) {
      for (let j = 0; j < D; j++) {
        if (i !== j) offDiagPenalty += C[i][j] * C[i][j];
      }
    }
    const erank = computeEffectiveRank(eigvals);
    const isCollapsed = erank < 1.65;
    return { C, eigvals, erank, offDiagPenalty, invLoss, isCollapsed };
  }, [ncMode, trainStep, regWeight]);

  // Preset 3 calculations
  const dinoStats = useMemo(
    () => computeDinoSimulation(tauT, tauS, centeringOn, dinoSkew),
    [tauT, tauS, centeringOn, dinoSkew]
  );

  // Preset 4 calculations: 8x8 patch grid = 64 tokens
  const predStats = useMemo(() => {
    const N = 64;
    const maskedCount = Math.round(N * maskRatio);
    const visCount = N - maskedCount;
    const attnFlopsRatio = Math.pow(1 - maskRatio, 2);
    const speedup = 1 / Math.max(attnFlopsRatio, 0.01);

    // Build deterministic 8x8 mask grid
    const maskedSet = new Set<number>();
    if (predMode === 'mae') {
      // Pseudo-random scattered fine patches (solvable by local neighbor interpolation)
      const order = Array.from({ length: N }, (_, i) => ({
        i,
        score: Math.sin(i * 12.9898 + 4.1414) * 43758.5453 % 1,
      }))
        .map((x) => ({ i: x.i, s: x.score < 0 ? x.score + 1 : x.score }))
        .sort((a, b) => a.s - b.s);
      for (let k = 0; k < maskedCount; k++) maskedSet.add(order[k].i);
    } else {
      // Contiguous semantic multi-block target regions (I-JEPA / V-JEPA)
      const blocks = [
        [1, 2, 3, 9, 10, 11, 17, 18, 19],
        [4, 5, 6, 12, 13, 14, 20, 21, 22],
        [33, 34, 35, 41, 42, 43, 49, 50, 51],
        [36, 37, 38, 44, 45, 46, 52, 53, 54],
        [0, 8, 16, 24, 25, 26, 27, 28, 29, 30, 31],
        [7, 15, 23, 32, 39, 40, 47, 48, 55, 56, 57, 58, 59, 60, 61, 62, 63],
      ];
      for (const blk of blocks) {
        for (const idx of blk) {
          if (maskedSet.size < maskedCount) maskedSet.add(idx);
        }
      }
    }

    // Fraction of gradient/bit budget spent on unpredictable high-frequency noise vs semantic signal
    const noiseWastePct =
      predMode === 'mae'
        ? Math.min(88, Math.round(18 + noiseEntropy * 66))
        : predMode === 'ijepa'
        ? Math.min(28, Math.round(6 + noiseEntropy * 18))
        : Math.min(18, Math.round(4 + noiseEntropy * 11));
    const semanticPct = 100 - noiseWastePct;

    return { N, maskedCount, visCount, attnFlopsRatio, speedup, maskedSet, noiseWastePct, semanticPct };
  }, [predMode, maskRatio, noiseEntropy]);

  return (
    <CustomLab
      title="Contrastive, DINO & JEPA Representation Geometry Lab"
      badge="Stage 6 · Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => selectPreset(presetId)}
          title="Reset current preset"
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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

        {/* Title & Prediction Strip */}
        <div
          className="panel-box"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <div className="panel-box-title" style={{ textTransform: 'none', fontSize: '0.86rem' }}>{preset.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{preset.subtitle}</div>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                <ChevronLeft size={13} /> Prev
              </button>
              <span className="slide-counter">Step {step + 1} / 4</span>
              <button
                type="button"
                className="step-btn primary"
                disabled={step === 3}
                onClick={() => setStep((s) => Math.min(3, s + 1))}
              >
                Next <ChevronRight size={13} />
              </button>
            </div>
          </div>

          <div
            style={{
              padding: '0.5rem 0.7rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span>Predict before toggling: {preset.predictionPrompt}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {preset.options.map((opt) => {
                const chosen = prediction === opt.id;
                const isTruth = opt.id === preset.truth;
                let cls = 'step-btn';
                if (chosen && isTruth) cls = 'step-btn active';
                else if (chosen && !isTruth) cls = 'step-btn danger-active';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={cls}
                    style={{ textAlign: 'left', fontSize: '0.74rem' }}
                    onClick={() => {
                      setPrediction(opt.id);
                      if (step === 0) setStep(1);
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {prediction && (
              <div
                style={{
                  marginTop: '0.4rem',
                  fontSize: '0.76rem',
                  color: prediction === preset.truth ? 'var(--ok)' : 'var(--danger)',
                  fontWeight: 600,
                }}
              >
                {prediction === preset.truth
                  ? 'Prediction verified — explore the controls below to inspect the exact numbers.'
                  : 'Good hypothesis to test! Inspect the controls and Step 2–4 summaries to see the mechanism.'}
              </div>
            )}
          </div>

          <div className="state-step-summary" style={{ fontSize: '0.8rem' }}>
            <strong>Beat {step + 1}:</strong> {preset.stepSummaries[step]}
          </div>
        </div>

        {/* Preset 1: InfoNCE, τ & SigLIP */}
        {presetId === 'infonce-tau' && (
          <div className="ssl-lab-anim lab-grid-2" style={{ gap: '0.75rem', alignItems: 'start' }}>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Controls</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${contrastiveMode === 'infonce' ? 'active' : ''}`}
                  onClick={() => setContrastiveMode('infonce')}
                >
                  InfoNCE Softmax
                </button>
                <button
                  type="button"
                  className={`step-btn ${contrastiveMode === 'siglip' ? 'active' : ''}`}
                  onClick={() => setContrastiveMode('siglip')}
                >
                  SigLIP Sigmoid
                </button>
              </div>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Temperature τ = <strong>{tau.toFixed(2)}</strong> (1/τ = {(1 / tau).toFixed(1)})
                </span>
                <input
                  type="range"
                  min={0.05}
                  max={0.80}
                  step={0.01}
                  value={tau}
                  onChange={(e) => setTau(Number(e.target.value))}
                />
              </label>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Positive cosine s⁺ = <strong>{posSim.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.20}
                  max={0.98}
                  step={0.01}
                  value={posSim}
                  onChange={(e) => setPosSim(Number(e.target.value))}
                />
              </label>
              <div style={{ fontSize: '0.78rem' }}>
                <div className="mono" style={{ marginBottom: '0.25rem' }}>
                  Negatives K = <strong>{negCount}</strong> (MI ceiling log(K+1) ={' '}
                  {contrastiveStats.miCeiling.toFixed(2)} nats)
                </div>
                <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                  {[6, 16, 64, 256, 4096].map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`step-btn ${negCount === k ? 'active' : ''}`}
                      onClick={() => setNegCount(k)}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lab-grid-2" style={{ gap: '0.4rem' }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {contrastiveMode === 'infonce' ? 'InfoNCE Loss' : 'SigLIP Pair Loss'}
                  </div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {(contrastiveMode === 'infonce'
                      ? contrastiveStats.infoNceLoss
                      : contrastiveStats.sigTotalLoss
                    ).toFixed(3)}{' '}
                    nats
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {contrastiveMode === 'infonce' ? 'p⁺ / Hard |∇|' : 'Pos σ / Bias b'}
                  </div>
                  <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: tau < 0.08 ? 'var(--danger)' : 'var(--ok)' }}>
                    {contrastiveMode === 'infonce'
                      ? `${contrastiveStats.pPos.toFixed(3)} / ${contrastiveStats.maxNegGrad.toFixed(2)}`
                      : `${contrastiveStats.sigPosP.toFixed(3)} / ${contrastiveStats.bSig.toFixed(1)}`}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>L_align (pull ↓)</div>
                  <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                    {contrastiveStats.lAlign.toFixed(3)}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>L_uniform (spread ↓)</div>
                  <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                    {contrastiveStats.lUniform.toFixed(3)}
                  </div>
                </div>
              </div>
            </div>

            {/* SVG Hypersphere + Hard Negative Gradient Bars */}
            <div className="panel-box">
              <svg viewBox="0 0 390 232" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <text x="14" y="18" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Unit Circle S¹ &amp; Gradient Repulsion Weight |∂L/∂s_k⁻|
                </text>
                {/* Unit circle */}
                <circle cx="94" cy="122" r="66" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <line x1="20" y1="122" x2="168" y2="122" stroke="var(--border)" strokeDasharray="3 3" />
                <line x1="94" y1="48" x2="94" y2="196" stroke="var(--border)" strokeDasharray="3 3" />
                {/* Anchor z_i at angle 0 (right) */}
                <line x1="94" y1="122" x2="160" y2="122" stroke="var(--accent)" strokeWidth="2.2" />
                <circle cx="160" cy="122" r="5" fill="var(--accent)" />
                <text x="150" y="136" fontSize="7.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
                  anchor
                </text>
                {/* Positive view */}
                {(() => {
                  const ang = Math.acos(Math.max(-1, Math.min(1, posSim)));
                  const px = 94 + 66 * Math.cos(ang);
                  const py = 122 - 66 * Math.sin(ang);
                  return (
                    <g>
                      <line x1="94" y1="122" x2={px} y2={py} stroke="var(--ok)" strokeWidth="1.8" />
                      <circle cx={px} cy={py} r="5" fill="var(--ok)" />
                      <text x={px - 10} y={py - 9} fontSize="7.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
                        z⁺
                      </text>
                    </g>
                  );
                })()}
                {/* Negative dots */}
                {contrastiveStats.displayedNegSims.map((s, idx) => {
                  const ang = (idx % 2 === 0 ? -1 : 1) * Math.acos(Math.max(-1, Math.min(1, s)));
                  const nx = 94 + 66 * Math.cos(ang);
                  const ny = 122 - 66 * Math.sin(ang);
                  return (
                    <circle
                      key={`neg-pt-${idx}`}
                      cx={nx}
                      cy={ny}
                      r={idx === 0 ? 5.2 : 3.8}
                      fill={idx === 0 ? 'var(--danger)' : 'var(--warn)'}
                    />
                  );
                })}
                <text x="94" y="210" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {contrastiveMode === 'infonce' ? `Global Softmax (K=${negCount})` : 'Pairwise Sigmoid (no all-gather)'}
                </text>

                {/* Right panel: gradient magnitude bars */}
                <text x="200" y="42" fontSize="8.2" fontWeight="700" fill="var(--text-secondary)">
                  Negative Gradient Share
                </text>
                {contrastiveStats.displayedNegSims.map((s, idx) => {
                  const y = 54 + idx * 25;
                  const share =
                    contrastiveStats.pNegs[idx] /
                    Math.max(
                      contrastiveStats.pNegs.reduce((a, b) => a + b, 0),
                      1e-9
                    );
                  const bw = Math.max(3, share * 116);
                  return (
                    <g key={`grad-bar-${idx}`}>
                      <text x="196" y={y + 12} fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {contrastiveStats.displayedLabels[idx]}
                      </text>
                      <rect x="234" y={y + 2} width="118" height="14" rx="3" fill="var(--bg-subtle)" />
                      <rect
                        x="234"
                        y={y + 2}
                        width={bw}
                        height="14"
                        rx="3"
                        fill={idx === 0 ? 'var(--danger)' : 'var(--warn)'}
                      />
                      <text x="357" y={y + 12} fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(share * 100).toFixed(0)}%
                      </text>
                      <title>{`cos=${s.toFixed(2)}, grad=${contrastiveStats.gradNegs[idx].toFixed(3)}`}</title>
                    </g>
                  );
                })}
                <text x="292" y="210" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {tau <= 0.08 ? 'Extreme hard-neg spike!' : 'Balanced repulsion across circle'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* Preset 2: Collapse & Barlow/VICReg */}
        {presetId === 'collapse-symmetry' && (
          <div className="ssl-lab-anim lab-grid-2" style={{ gap: '0.75rem', alignItems: 'start' }}>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Objective &amp; Training Step</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {(
                  [
                    ['naive', 'Naive Siamese'],
                    ['simsiam', 'SimSiam (sg)'],
                    ['barlow', 'Barlow Twins'],
                    ['vicreg', 'VICReg'],
                  ] as [NonContrastiveMode, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${ncMode === id ? (id === 'naive' ? 'danger-active' : 'active') : ''}`}
                    onClick={() => setNcMode(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Training Step t = <strong>{trainStep}</strong> / 20
                </span>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={trainStep}
                  onChange={(e) => setTrainStep(Number(e.target.value))}
                />
              </label>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Decorrelation / Var Weight = <strong>{regWeight.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.10}
                  max={1.20}
                  step={0.05}
                  value={regWeight}
                  onChange={(e) => setRegWeight(Number(e.target.value))}
                />
              </label>

              <div className="lab-grid-3" style={{ gap: '0.4rem' }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>erank(Σ) / 4</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      color: ncStats.isCollapsed ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {ncStats.erank.toFixed(2)}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Invariance Loss</div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                    {ncStats.invLoss.toFixed(3)}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Σ Off-Diag C²</div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: ncStats.offDiagPenalty > 3 ? 'var(--danger)' : 'var(--teal)' }}>
                    {ncStats.offDiagPenalty.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <svg viewBox="0 0 390 218" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <text x="14" y="18" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  4×4 Cross-Correlation Matrix C
                </text>
                {ncStats.C.map((row, r) =>
                  row.map((val, c) => {
                    const x = 22 + c * 38;
                    const y = 32 + r * 38;
                    const isDiag = r === c;
                    const alpha = Math.max(0.08, Math.min(0.95, Math.abs(val)));
                    const fill = isDiag
                      ? `rgba(4, 120, 87, ${alpha})`
                      : `rgba(185, 28, 28, ${alpha})`;
                    return (
                      <g key={`c-${r}-${c}`}>
                        <rect
                          x={x}
                          y={y}
                          width="34"
                          height="34"
                          rx="4"
                          fill={fill}
                          stroke="var(--border-strong)"
                          strokeWidth="0.8"
                        />
                        <text
                          x={x + 17}
                          y={y + 20}
                          textAnchor="middle"
                          fontSize="7.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={alpha > 0.55 ? '#ffffff' : 'var(--text)'}
                        >
                          {val.toFixed(2)}
                        </text>
                      </g>
                    );
                  })
                )}
                <text x="98" y="200" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Target: C → I₄ (green diag, 0 off-diag)
                </text>

                {/* Eigenvalue spectrum */}
                <text x="206" y="18" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  Covariance Eigenvalues λ₁..λ₄
                </text>
                {ncStats.eigvals.map((ev, idx) => {
                  const barH = Math.max(4, Math.min(130, (ev / 4.0) * 130));
                  const bx = 216 + idx * 42;
                  return (
                    <g key={`eig-${idx}`}>
                      <rect x={bx} y={38} width="26" height="130" rx="4" fill="var(--bg-subtle)" />
                      <rect
                        x={bx}
                        y={38 + (130 - barH)}
                        width="26"
                        height={barH}
                        rx="4"
                        fill={ncStats.isCollapsed ? 'var(--danger)' : 'var(--accent)'}
                      />
                      <text x={bx + 13} y={182} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        λ{idx + 1}
                      </text>
                      <text x={bx + 13} y={Math.max(48, 34 + (130 - barH))} textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
                        {ev.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
                <text x="292" y="200" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill={ncStats.isCollapsed ? 'var(--danger)' : 'var(--ok)'}>
                  {ncStats.isCollapsed ? 'COLLAPSED: Rank → 1!' : 'Healthy multi-axis variance'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* Preset 3: DINO Centering vs Sharpening */}
        {presetId === 'dino-balance' && (
          <div className="ssl-lab-anim lab-grid-2" style={{ gap: '0.75rem', alignItems: 'start' }}>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">DINO Opposing Forces</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${centeringOn ? 'active' : 'danger-active'}`}
                  onClick={() => setCenteringOn((v) => !v)}
                >
                  Centering c: {centeringOn ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setCenteringOn(true);
                    setTauT(0.04);
                    setTauS(0.10);
                  }}
                >
                  Balanced Preset
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setCenteringOn(true);
                    setTauT(0.20);
                    setTauS(0.10);
                  }}
                >
                  Uniform Collapse
                </button>
              </div>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Teacher temp τ_t = <strong>{tauT.toFixed(2)}</strong> (sharpening)
                </span>
                <input
                  type="range"
                  min={0.02}
                  max={0.22}
                  step={0.01}
                  value={tauT}
                  onChange={(e) => setTauT(Number(e.target.value))}
                />
              </label>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Student temp τ_s = <strong>{tauS.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.05}
                  max={0.22}
                  step={0.01}
                  value={tauS}
                  onChange={(e) => setTauS(Number(e.target.value))}
                />
              </label>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Initial Prototype-0 Skew = <strong>{dinoSkew.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.0}
                  max={1.2}
                  step={0.05}
                  value={dinoSkew}
                  onChange={(e) => setDinoSkew(Number(e.target.value))}
                />
              </label>

              <div className="lab-grid-3" style={{ gap: '0.4rem' }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>H(p_t) / log 6</div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: dinoStats.regime === 'balanced' ? 'var(--ok)' : 'var(--danger)' }}>
                    {dinoStats.teacherH.toFixed(2)} / {dinoStats.maxH.toFixed(2)}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>max(p_t)</div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                    {(dinoStats.maxP * 100).toFixed(1)}%
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>H(p_t, p_s)</div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                    {dinoStats.crossH.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <svg viewBox="0 0 390 218" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <text x="16" y="18" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  Batch-Mean Prototype Probabilities (Step 18)
                </text>
                {/* Uniform reference line */}
                <line x1="28" y1="150" x2="366" y2="150" stroke="var(--text-muted)" strokeDasharray="4 3" strokeWidth="1" />
                <text x="368" y="153" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  1/6
                </text>
                {dinoStats.avgTeacherProbs.map((pt, idx) => {
                  const ps = dinoStats.avgStudentProbs[idx];
                  const hT = Math.max(3, pt * 136);
                  const hS = Math.max(3, ps * 136);
                  const gx = 36 + idx * 54;
                  return (
                    <g key={`dino-${idx}`}>
                      <rect
                        x={gx}
                        y={173 - hT}
                        width="18"
                        height={hT}
                        rx="3"
                        fill={dinoStats.regime === 'dominant' && idx === 0 ? 'var(--danger)' : 'var(--purple)'}
                      />
                      <rect
                        x={gx + 21}
                        y={173 - hS}
                        width="18"
                        height={hS}
                        rx="3"
                        fill="var(--accent)"
                        opacity="0.72"
                      />
                      <text x={gx + 19} y="187" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        P{idx}
                      </text>
                      <text x={gx + 9} y={Math.max(34, 168 - hT)} textAnchor="middle" fontSize="6.6" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(pt * 100).toFixed(0)}
                      </text>
                    </g>
                  );
                })}
                <rect x="24" y="198" width="10" height="8" rx="2" fill="var(--purple)" />
                <text x="38" y="205" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Teacher p_t</text>
                <rect x="108" y="198" width="10" height="8" rx="2" fill="var(--accent)" opacity="0.72" />
                <text x="122" y="205" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Student p_s</text>
                <text
                  x="370"
                  y="205"
                  textAnchor="end"
                  fontSize="7.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={dinoStats.regime === 'balanced' ? 'var(--ok)' : 'var(--danger)'}
                >
                  {dinoStats.regime === 'dominant'
                    ? 'DOMINANT COLLAPSE'
                    : dinoStats.regime === 'uniform'
                    ? 'UNIFORM COLLAPSE'
                    : 'BALANCED EQUILIBRIUM'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* Preset 4: MAE vs I-JEPA / V-JEPA 2.1 */}
        {presetId === 'mae-vs-jepa' && (
          <div className="ssl-lab-anim lab-grid-2" style={{ gap: '0.75rem', alignItems: 'start' }}>
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Architecture &amp; Masking Regime</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {(
                  [
                    ['mae', 'MAE (Pixel L2)'],
                    ['ijepa', 'I-JEPA (Latent)'],
                    ['vjepa21', 'V-JEPA 2.1 (Dense)'],
                  ] as [PredictiveMode, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-btn ${predMode === id ? 'active' : ''}`}
                    onClick={() => setPredMode(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.78rem' }}>
                <div className="mono" style={{ marginBottom: '0.25rem' }}>
                  Mask ratio m = <strong>{Math.round(maskRatio * 100)}%</strong> ({predStats.visCount} visible / 64)
                </div>
                <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                  {[0.15, 0.5, 0.75, 0.9].map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={`step-btn ${Math.abs(maskRatio - r) < 0.01 ? 'active' : ''}`}
                      onClick={() => setMaskRatio(r)}
                    >
                      {Math.round(r * 100)}%
                    </button>
                  ))}
                </div>
              </div>
              <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="mono">
                  Stochastic High-Freq Entropy = <strong>{(noiseEntropy * 100).toFixed(0)}%</strong>
                </span>
                <input
                  type="range"
                  min={0.05}
                  max={1.0}
                  step={0.05}
                  value={noiseEntropy}
                  onChange={(e) => setNoiseEntropy(Number(e.target.value))}
                />
              </label>

              <div className="lab-grid-3" style={{ gap: '0.4rem' }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Attn Speedup</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {predStats.speedup.toFixed(1)}×
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Noise Bit Waste</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: predStats.noiseWastePct > 45 ? 'var(--danger)' : 'var(--ok)' }}>
                    {predStats.noiseWastePct}%
                  </div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 6 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Semantic Bits</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--ok)' }}>
                    {predStats.semanticPct}%
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <svg viewBox="0 0 390 220" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <text x="14" y="18" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  {predMode === 'mae'
                    ? 'Random Patch Masking (MAE)'
                    : 'Multi-Block Semantic Masking (JEPA)'}
                </text>
                {Array.from({ length: 64 }, (_, idx) => {
                  const r = Math.floor(idx / 8);
                  const c = idx % 8;
                  const x = 18 + c * 20;
                  const y = 30 + r * 20;
                  const isMasked = predStats.maskedSet.has(idx);
                  return (
                    <rect
                      key={`patch-${idx}`}
                      x={x}
                      y={y}
                      width="17"
                      height="17"
                      rx="2.5"
                      fill={
                        isMasked
                          ? predMode === 'mae'
                            ? 'var(--danger-soft)'
                            : 'var(--purple-soft)'
                          : 'var(--ok-soft)'
                      }
                      stroke={
                        isMasked
                          ? predMode === 'mae'
                            ? 'var(--danger-border)'
                            : 'var(--purple-border)'
                          : 'var(--ok-border)'
                      }
                    />
                  );
                })}
                <text x="100" y="204" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Context: {predStats.visCount} (green) · Target: {predStats.maskedCount}
                </text>

                {/* Loss bit allocation stacked bar */}
                <text x="200" y="38" fontSize="8.3" fontWeight="700" fill="var(--text-secondary)">
                  Objective Bit Allocation
                </text>
                <rect x="200" y="50" width="174" height="28" rx="5" fill="var(--bg-subtle)" />
                <rect
                  x="200"
                  y="50"
                  width={(predStats.semanticPct / 100) * 174}
                  height="28"
                  rx="5"
                  fill="var(--ok)"
                />
                <rect
                  x={200 + (predStats.semanticPct / 100) * 174}
                  y="50"
                  width={(predStats.noiseWastePct / 100) * 174}
                  height="28"
                  rx="5"
                  fill="var(--danger)"
                />
                <text x="200" y="92" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Semantic: {predStats.semanticPct}%
                </text>
                <text x="374" y="92" textAnchor="end" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Noise: {predStats.noiseWastePct}%
                </text>

                {/* Relative Attention FLOPs */}
                <text x="200" y="124" fontSize="8.3" fontWeight="700" fill="var(--text-secondary)">
                  Encoder O(N_vis²) Attention FLOPs
                </text>
                <rect x="200" y="136" width="174" height="16" rx="4" fill="var(--bg-subtle)" />
                <rect x="200" y="136" width="174" height="16" rx="4" fill="var(--border-strong)" />
                <text x="206" y="147" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text)">
                  Full 64 tokens: 100%
                </text>

                <rect x="200" y="159" width="174" height="16" rx="4" fill="var(--bg-subtle)" />
                <rect
                  x="200"
                  y="159"
                  width={Math.max(5, predStats.attnFlopsRatio * 174)}
                  height="16"
                  rx="4"
                  fill="var(--accent)"
                />
                <text x="206" y="188" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Active: {(predStats.attnFlopsRatio * 100).toFixed(1)}% ({predStats.speedup.toFixed(1)}× faster)
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* Verdict Banner */}
        <div className={`lab-banner ${preset.isOkVerdict ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            {preset.isOkVerdict ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0 }} />
            )}
            <span>
              <strong>Takeaway:</strong> {preset.verdictSummary}
            </span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
