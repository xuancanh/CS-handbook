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

type PresetId = 'flow-jacobian' | 'elbo-beta-vae' | 'vq-vs-fsq' | 'gan-js-vs-w1';
type QuantMode = 'vq' | 'fsq';
type GanLossMode = 'minimax' | 'non-saturating' | 'wgan';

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
  'flow-jacobian': {
    id: 'flow-jacobian',
    shortLabel: '1. Flow |det J|⁻¹',
    title: 'Exact Change-of-Variables Density Warping (1D Diffeomorphism)',
    subtitle: 'x = f(z) = exp(s)·z + t + α·tanh(z),  z ~ N(0, 1)',
    predictionPrompt:
      'If you stretch a standard Gaussian by factor exp(s) = 2.0 (s ≈ 0.69), what happens to the peak density p_X(x) and the integral if you forget the |det J|⁻¹ factor?',
    options: [
      { id: 'unchanged', label: 'Peak stays 0.399 and the integral remains 1.0 automatically' },
      { id: 'halve-area2', label: 'True peak halves to ~0.199 (area = 1.0); forgetting |J|⁻¹ keeps peak 0.399 and inflates total area to 2.0' },
      { id: 'double-area05', label: 'True peak doubles to ~0.798 because stretching adds probability mass' },
    ],
    truth: 'halve-area2',
    stepSummaries: [
      'Adjust log-scale s, shift t, and monotonic warp α. Compare the valid density p_X(x) against naive p_Z(f⁻¹(x)).',
      'Expanding space by J(z) = dx/dz > 1 spreads the same probability mass over a wider interval dx, so height must shrink by 1/|J(z)|.',
      'Adding α·tanh(z) bends local slope J(z) = e^s + α·sech²(z) > 0: density compresses near z = 0 where slope is steepest, preserving skewness.',
      'Trapezoidal quadrature confirms ∫ p_X(x) dx = 1.000 exactly, whereas dropping |det J|⁻¹ violates conservation of mass (area = exp(s)).',
    ],
    verdictSummary:
      'The Jacobian term −log|det J_f(z)| is strictly mandatory to conserve probability mass ∫ p_X(x) dx = 1 across every invertible flow layer.',
    isOkVerdict: true,
  },
  'elbo-beta-vae': {
    id: 'elbo-beta-vae',
    shortLabel: '2. ELBO & β-VAE Gap',
    title: 'Exact Conjugate-Gaussian ELBO, Tightness Gap & Posterior Collapse',
    subtitle: 'Prior p(z) = N(0, 1), Likelihood p(x|z) = N(z, 0.8²), observed x = 1.60',
    predictionPrompt:
      'For a fixed dataset point x = 1.60, what equals the exact gap log p(x) − ELBO(q), and what happens to D_KL(q‖p) as β → 4.0?',
    options: [
      { id: 'recon-only', label: 'The gap equals reconstruction MSE, and D_KL(q‖p) grows to infinity as β increases' },
      { id: 'kl-gap-collapse', label: 'The gap equals D_KL(q(z|x) ‖ p(z|x)) ≥ 0 exactly; large β drives q → p(z) and D_KL(q‖p) → 0 (collapse)' },
      { id: 'zero-gap', label: 'ELBO always equals log p(x) exactly for any Gaussian q(z|x)' },
    ],
    truth: 'kl-gap-collapse',
    stepSummaries: [
      'Move μ_q and σ_q away from the true posterior p(z|x) = N(0.98, 0.62²), then raise β or toggle Autoregressive Collapse.',
      'Every step preserves the algebraic identity ELBO + D_KL(q ‖ p(z|x)) = log p(x) = −1.9468 nats to 4 decimal places.',
      'Raising β in E_q[log p(x|z)] − β·D_KL(q‖p) penalizes latent bitrate: the optimal μ*_β shrinks toward 0 while σ*_β approaches 1.',
      'When D_KL(q‖p) → 0 (posterior collapse), the latent z carries zero mutual information about x and the decoder ignores z entirely.',
    ],
    verdictSummary:
      'log p(x) = ELBO + D_KL(q ‖ p(z|x)) is exact; excessive β (or an overly expressive autoregressive decoder) collapses D_KL(q‖p) → 0.',
    isOkVerdict: true,
  },
  'vq-vs-fsq': {
    id: 'vq-vs-fsq',
    shortLabel: '3. VQ vs. FSQ Grid',
    title: 'VQ-VAE Dead-Code Collapse vs. FSQ Implicit Scalar Grid',
    subtitle: '24 encoder latents z_e ∈ ℝ² mapped to discrete tokens under distribution shift',
    predictionPrompt:
      'When encoder activations drift into one quadrant (skew > 1.2), why does FSQ stay dramatically healthier than a vanilla learned VQ codebook?',
    options: [
      { id: 'fsq-fixed', label: 'FSQ bounds each coordinate with tanh and rounds onto a fixed Cartesian grid — zero learned embeddings to starve or die' },
      { id: 'fsq-ema', label: 'FSQ runs k-means clustering after every batch to delete unused codes' },
      { id: 'vq-infinite', label: 'Vanilla VQ never suffers dead codes because nearest-neighbor gradients update all K entries' },
    ],
    truth: 'fsq-fixed',
    stepSummaries: [
      'Increase the latent shift skew slider to push encoder outputs z_e toward the upper-right quadrant, then switch between VQ-VAE and FSQ.',
      'In VQ-VAE, only the single winning argmin embedding e_k receives a nonzero gradient; unvisited centroids stagnate outside the data support.',
      'Even with commitment loss β, VQ utilization drops sharply under skew — perplexity collapses well below codebook size K.',
      'FSQ uses a parameter-free bounding map (tanh) + round() onto fixed levels L×L: no commitment loss, no EMA decay, and predictable grid geometry.',
    ],
    verdictSummary:
      'VQ-VAE requires EMA + dead-code resets to fight sparse argmin updates; FSQ (ICLR 2024) eliminates the learned codebook altogether via bounded scalar rounding.',
    isOkVerdict: true,
  },
  'gan-js-vs-w1': {
    id: 'gan-js-vs-w1',
    shortLabel: '4. JS vs. WGAN W₁',
    title: 'Disjoint Supports: KL Explosion, JS Saturation & Wasserstein-1 Linearity',
    subtitle: 'P_r = N(0, σ²), P_g = N(θ, σ²) as separation θ grows from 0 to 3.0',
    predictionPrompt:
      'When P_r and P_g barely overlap (θ = 2.0, σ = 0.14), how do D_JS(P_r ‖ P_g) and W₁(P_r, P_g) behave with respect to θ?',
    options: [
      { id: 'js-flat-w1-lin', label: 'D_JS saturates flat at ln 2 ≈ 0.693 (∂D_JS/∂θ ≈ 0); W₁(P_r, P_g) = |θ| stays linear with unit slope ∂W₁/∂θ = 1' },
      { id: 'both-zero', label: 'Both D_JS and W₁ drop to 0 because the discriminator cannot classify distant samples' },
      { id: 'js-linear', label: 'D_JS grows quadratically like KL, while W₁ saturates flat at 1.0' },
    ],
    truth: 'js-flat-w1-lin',
    stepSummaries: [
      'Drag separation θ from 0.0 to 2.5 with σ = 0.14 and compare D_KL, D_JS, and W₁ curves in the right panel.',
      'For θ > 0.8, the distributions are nearly disjoint: optimal D*(x) becomes a sharp step function (1 near 0, 0 near θ) with flat derivative.',
      'Consequently, Minimax JS hits its ceiling ln 2 ≈ 0.6931 — yielding vanishing generator gradients — while KL explodes as θ² / (2σ²).',
      'The optimal 1-Lipschitz Wasserstein critic f*(x) = −x stays linear everywhere, delivering clean gradient magnitude 1.0 regardless of support overlap.',
    ],
    verdictSummary:
      'Disjoint high-dimensional manifolds break KL (∞) and JS (flat ln 2); WGAN-GP Kantorovich–Rubinstein duality maintains informative linear gradients.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = ['flow-jacobian', 'elbo-beta-vae', 'vq-vs-fsq', 'gan-js-vs-w1'];
const STEP_LABELS = ['1. Setup', '2. Mechanics', '3. Trade-Off', '4. Verdict'] as const;

function stdNormalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

// Deterministic pseudo-random offsets for VQ vs FSQ 2D scatter
const BASE_LATENTS: Array<[number, number]> = [
  [-0.95, -0.75], [-0.72, -0.58], [-0.55, -0.82], [-0.42, -0.35],
  [-0.28, -0.62], [-0.15, -0.18], [-0.62, -0.12], [-0.88, 0.05],
  [-0.32, 0.15], [-0.10, 0.42], [0.08, -0.45], [0.22, -0.22],
  [0.14, 0.08], [0.35, -0.05], [0.48, 0.25], [0.62, 0.12],
  [0.25, 0.48], [0.55, 0.58], [0.78, 0.42], [0.85, 0.72],
  [0.42, 0.85], [0.12, 0.78], [0.68, -0.28], [-0.18, 0.82],
];

// Initial 9 VQ centroids scattered across [-1.3, 1.3]^2
const VQ_CENTROIDS_9: Array<[number, number]> = [
  [-1.25, -1.2], [0.0, -1.25], [1.2, -1.15],
  [-1.2, 0.0], [0.05, 0.05], [1.15, 0.1],
  [-1.15, 1.15], [0.1, 1.2], [1.25, 1.25],
];

// Initial 16 VQ centroids
const VQ_CENTROIDS_16: Array<[number, number]> = Array.from({ length: 16 }, (_, i) => {
  const r = Math.floor(i / 4);
  const c = i % 4;
  return [-1.2 + c * 0.8, -1.2 + r * 0.8] as [number, number];
});

function computeJsGaussian(theta: number, sigma: number): number {
  const lo = Math.min(-1.0, theta - 5 * sigma);
  const hi = Math.max(1.0, theta + 5 * sigma);
  const steps = 160;
  const dx = (hi - lo) / steps;
  let js = 0;
  for (let i = 0; i <= steps; i++) {
    const x = lo + i * dx;
    const w = i === 0 || i === steps ? 0.5 : 1.0;
    const pr = Math.exp(-0.5 * (x / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
    const pg = Math.exp(-0.5 * ((x - theta) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
    const m = 0.5 * (pr + pg);
    if (m > 1e-18) {
      let term = 0;
      if (pr > 1e-18) term += 0.5 * pr * Math.log(pr / m);
      if (pg > 1e-18) term += 0.5 * pg * Math.log(pg / m);
      js += w * term * dx;
    }
  }
  return Math.max(0, Math.min(Math.log(2), js));
}

export function ElboVaeGanLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('flow-jacobian');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1: Normalizing Flow
  const [flowLogS, setFlowLogS] = useState<number>(0.69);
  const [flowShift, setFlowShift] = useState<number>(0.4);
  const [flowWarp, setFlowWarp] = useState<number>(0.35);

  // Preset 2: ELBO & beta-VAE
  const [muQ, setMuQ] = useState<number>(0.4);
  const [sigmaQ, setSigmaQ] = useState<number>(0.9);
  const [betaVae, setBetaVae] = useState<number>(1.0);
  const [arCollapse, setArCollapse] = useState<boolean>(false);

  // Preset 3: VQ vs FSQ
  const [quantMode, setQuantMode] = useState<QuantMode>('vq');
  const [latentSkew, setLatentSkew] = useState<number>(1.15);
  const [gridLevels, setGridLevels] = useState<number>(3);

  // Preset 4: GAN JS vs W1
  const [ganTheta, setGanTheta] = useState<number>(1.8);
  const [ganSigma, setGanSigma] = useState<number>(0.18);
  const [ganLoss, setGanLoss] = useState<GanLossMode>('minimax');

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
        '.ch9-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, quantMode, ganLoss, arCollapse] }
  );

  // Preset 1 calculations: x = e^s * z + t + alpha * tanh(z)
  const flowStats = useMemo(() => {
    const scale = Math.exp(flowLogS);
    const zMin = -4.2;
    const zMax = 4.2;
    const n = 120;
    const pts: Array<{ z: number; x: number; pz: number; px: number; naive: number; jac: number }> = [];
    let areaTrue = 0;
    let areaNaive = 0;

    for (let i = 0; i <= n; i++) {
      const z = zMin + ((zMax - zMin) * i) / n;
      const th = Math.tanh(z);
      const sech2 = 1 - th * th;
      const x = scale * z + flowShift + flowWarp * th;
      const jac = scale + flowWarp * sech2; // strictly > 0
      const pz = stdNormalPdf(z);
      const px = pz / jac;
      pts.push({ z, x, pz, px, naive: pz, jac });
      if (i > 0) {
        const prev = pts[i - 1];
        const dx = x - prev.x;
        areaTrue += 0.5 * (px + prev.px) * dx;
        areaNaive += 0.5 * (pz + prev.pz) * dx;
      }
    }

    const peakPx = Math.max(...pts.map((p) => p.px));
    const logDetAt0 = -Math.log(scale + flowWarp);
    return { pts, scale, areaTrue, areaNaive, peakPx, logDetAt0 };
  }, [flowLogS, flowShift, flowWarp]);

  // Preset 2 calculations: Conjugate Gaussian ELBO
  const elboStats = useMemo(() => {
    const xObs = 1.6;
    const sigmaX = 0.8;
    const varX = sigmaX * sigmaX; // 0.64
    const marginalVar = 1.0 + varX; // 1.64
    const logPx = -0.5 * (Math.log(2 * Math.PI * marginalVar) + (xObs * xObs) / marginalVar);

    const postPrec = 1.0 + 1.0 / varX;
    const postVar = 1.0 / postPrec;
    const postStd = Math.sqrt(postVar);
    const postMean = (xObs / varX) / postPrec;

    const betaPrec = betaVae + 1.0 / varX;
    const betaOptVar = 1.0 / betaPrec;
    const betaOptStd = Math.sqrt(betaOptVar);
    const betaOptMean = (xObs / varX) / betaPrec;

    const effMu = arCollapse ? 0.0 : muQ;
    const effSigma = arCollapse ? 1.0 : sigmaQ;
    const effVar = effSigma * effSigma;

    const recon = -0.5 * Math.log(2 * Math.PI * varX) - ((xObs - effMu) ** 2 + effVar) / (2 * varX);
    const klPrior = 0.5 * (effMu * effMu + effVar - Math.log(effVar) - 1);
    const elbo = recon - klPrior;
    const betaObj = recon - betaVae * klPrior;
    const klGap =
      0.5 * ((effVar + (effMu - postMean) ** 2) / postVar - 1 + Math.log(postVar / effVar));

    const collapsed = klPrior < 0.04;
    return {
      xObs,
      sigmaX,
      logPx,
      postMean,
      postStd,
      betaOptMean,
      betaOptStd,
      effMu,
      effSigma,
      recon,
      klPrior,
      elbo,
      betaObj,
      klGap,
      collapsed,
    };
  }, [muQ, sigmaQ, betaVae, arCollapse]);

  // Preset 3 calculations: VQ vs FSQ
  const quantStats = useMemo(() => {
    const shifted = BASE_LATENTS.map(([x, y]) => [
      Math.max(-1.6, Math.min(1.6, x * 0.72 + latentSkew * 0.72)),
      Math.max(-1.6, Math.min(1.6, y * 0.72 + latentSkew * 0.58)),
    ] as [number, number]);

    if (quantMode === 'vq') {
      const codebook = gridLevels === 3 ? VQ_CENTROIDS_9 : VQ_CENTROIDS_16;
      const counts = new Array<number>(codebook.length).fill(0);
      let sqErr = 0;
      const assigns: Array<{ src: [number, number]; dst: [number, number]; idx: number }> = [];

      for (const [x, y] of shifted) {
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let k = 0; k < codebook.length; k++) {
          const d = (x - codebook[k][0]) ** 2 + (y - codebook[k][1]) ** 2;
          if (d < bestDist) {
            bestDist = d;
            bestIdx = k;
          }
        }
        counts[bestIdx] += 1;
        sqErr += bestDist;
        assigns.push({ src: [x, y], dst: codebook[bestIdx], idx: bestIdx });
      }

      const active = counts.filter((c) => c > 0).length;
      const totalCodes = codebook.length;
      const entropy = counts.reduce((acc, c) => {
        if (c === 0) return acc;
        const p = c / shifted.length;
        return acc - p * Math.log(p);
      }, 0);
      const perplexity = Math.exp(entropy);
      return {
        points: assigns,
        codebook,
        counts,
        active,
        totalCodes,
        utilPct: (active / totalCodes) * 100,
        perplexity,
        mse: sqErr / shifted.length,
        auxLosses: 'EMA + Commit (β) + Dead-Code Reset',
      };
    }

    // FSQ: bounded tanh(z) mapped to fixed L levels in [-1.15, 1.15]
    const L = gridLevels;
    const codebook: Array<[number, number]> = [];
    const coordVals = Array.from({ length: L }, (_, i) =>
      L === 1 ? 0 : -1.0 + (2.0 * i) / (L - 1)
    );
    for (let r = 0; r < L; r++) {
      for (let c = 0; c < L; c++) {
        codebook.push([coordVals[c] * 1.15, coordVals[r] * 1.15]);
      }
    }

    const counts = new Array<number>(codebook.length).fill(0);
    let sqErr = 0;
    const assigns: Array<{ src: [number, number]; dst: [number, number]; idx: number }> = [];
    const half = (L - 1) / 2;

    for (const [x, y] of shifted) {
      // Bound with tanh and round independently on each axis (FSQ!)
      const bx = Math.tanh(x * 1.1);
      const by = Math.tanh(y * 1.1);
      const ix = Math.max(0, Math.min(L - 1, Math.round((bx + 1) * half)));
      const iy = Math.max(0, Math.min(L - 1, Math.round((by + 1) * half)));
      const idx = iy * L + ix;
      counts[idx] += 1;
      const dst = codebook[idx];
      sqErr += (bx * 1.15 - dst[0]) ** 2 + (by * 1.15 - dst[1]) ** 2;
      assigns.push({ src: [bx * 1.15, by * 1.15], dst, idx });
    }

    const active = counts.filter((c) => c > 0).length;
    const totalCodes = codebook.length;
    const entropy = counts.reduce((acc, c) => {
      if (c === 0) return acc;
      const p = c / shifted.length;
      return acc - p * Math.log(p);
    }, 0);
    return {
      points: assigns,
      codebook,
      counts,
      active,
      totalCodes,
      utilPct: (active / totalCodes) * 100,
      perplexity: Math.exp(entropy),
      mse: sqErr / shifted.length,
      auxLosses: 'ZERO (pure tanh + round + STE)',
    };
  }, [quantMode, latentSkew, gridLevels]);

  // Preset 4 calculations: KL, JS, W1 across separation theta
  const ganStats = useMemo(() => {
    const kl = Math.min(999, (ganTheta * ganTheta) / (2 * ganSigma * ganSigma));
    const js = computeJsGaussian(ganTheta, ganSigma);
    const w1 = Math.abs(ganTheta);

    // Approximate generator gradient norm at theta for minimax vs non-saturating vs WGAN
    const eps = 0.02;
    const jsPlus = computeJsGaussian(ganTheta + eps, ganSigma);
    const jsMinus = computeJsGaussian(Math.max(0, ganTheta - eps), ganSigma);
    const minimaxGrad = Math.abs((jsPlus - jsMinus) / (ganTheta > eps ? 2 * eps : eps)) * 2;
    // Non-saturating loss mirrors reverse KL - 2 JS, stays stronger when overlap exists, still vanishes far out
    const nsGrad =
      ganLoss === 'wgan'
        ? 1.0
        : ganLoss === 'non-saturating'
        ? Math.exp(-0.5 * (ganTheta / (ganSigma * 3.8)) ** 2) * (ganTheta / (ganSigma * 2.5))
        : minimaxGrad;

    const curveSamples = Array.from({ length: 25 }, (_, i) => {
      const th = (i / 24) * 2.8;
      return {
        th,
        js: computeJsGaussian(th, ganSigma),
        w1: th,
        kl: Math.min(3.0, (th * th) / (2 * ganSigma * ganSigma)),
      };
    });

    return { kl, js, w1, gradMag: ganLoss === 'wgan' ? 1.0 : nsGrad, curveSamples };
  }, [ganTheta, ganSigma, ganLoss]);

  const predictionMatched = prediction === preset.truth;
  const showVerdict = step === 3;
  const bannerClass =
    showVerdict
      ? preset.isOkVerdict
        ? 'lab-banner--ok'
        : 'lab-banner--danger'
      : '';

  return (
    <CustomLab
      title="ElboVaeGanLab — Interactive Simulator (Flows, ELBO/β-VAE, VQ vs. FSQ & GAN/WGAN)"
      badge="Interactive Lab · Ch 9"
      actions={
        <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={13} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={13} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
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

        {/* Prediction Gate (Step 0) */}
        <div
          className="panel-box ch9-lab-anim"
          style={{
            padding: '0.6rem 0.85rem',
            borderColor: prediction !== null ? 'var(--accent-border)' : 'var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong style={{ fontSize: '0.82rem' }}>{preset.title}</strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              {preset.subtitle}
            </span>
          </div>
          <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            <strong>Predict first:</strong> {preset.predictionPrompt}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
            {preset.options.map((opt) => {
              const chosen = prediction === opt.id;
              const revealed = showVerdict;
              const isTrue = opt.id === preset.truth;
              let btnClass = 'step-btn';
              if (revealed && isTrue) btnClass += ' active';
              else if (revealed && chosen && !isTrue) btnClass += ' danger-active';
              else if (chosen) btnClass += ' active';
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={btnClass}
                  style={{ fontSize: '0.73rem', textAlign: 'left', padding: '0.26rem 0.55rem' }}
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
        </div>

        {/* Preset-specific Controls */}
        <div className="panel-box ch9-lab-anim" style={{ padding: '0.55rem 0.85rem' }}>
          {presetId === 'flow-jacobian' && (
            <div className="lab-grid-3">
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  log-scale s = {flowLogS.toFixed(2)} (e^s = {flowStats.scale.toFixed(2)}×)
                </span>
                <input
                  type="range"
                  min={-0.9}
                  max={1.1}
                  step={0.05}
                  value={flowLogS}
                  onChange={(e) => setFlowLogS(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  Shift t = {flowShift.toFixed(2)}
                </span>
                <input
                  type="range"
                  min={-1.8}
                  max={1.8}
                  step={0.1}
                  value={flowShift}
                  onChange={(e) => setFlowShift(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  Monotonic warp α = {flowWarp.toFixed(2)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={1.2}
                  step={0.05}
                  value={flowWarp}
                  onChange={(e) => setFlowWarp(Number(e.target.value))}
                />
              </label>
            </div>
          )}

          {presetId === 'elbo-beta-vae' && (
            <div className="lab-grid-4">
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.73rem' }}>μ_q = {elboStats.effMu.toFixed(2)}</span>
                <input
                  type="range"
                  min={-1.2}
                  max={2.0}
                  step={0.05}
                  disabled={arCollapse}
                  value={muQ}
                  onChange={(e) => setMuQ(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.73rem' }}>σ_q = {elboStats.effSigma.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.2}
                  max={1.8}
                  step={0.05}
                  disabled={arCollapse}
                  value={sigmaQ}
                  onChange={(e) => setSigmaQ(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.73rem' }}>β weight = {betaVae.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.0}
                  max={4.0}
                  step={0.1}
                  value={betaVae}
                  onChange={(e) => setBetaVae(Number(e.target.value))}
                />
              </label>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="step-btn active"
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => {
                    setArCollapse(false);
                    setMuQ(Number(elboStats.betaOptMean.toFixed(2)));
                    setSigmaQ(Number(elboStats.betaOptStd.toFixed(2)));
                  }}
                >
                  Snap to β-Optimum
                </button>
                <button
                  type="button"
                  className={`step-btn ${arCollapse ? 'danger-active' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setArCollapse((v) => !v)}
                >
                  {arCollapse ? 'AR Collapse ON' : 'Simulate Collapse'}
                </button>
              </div>
            </div>
          )}

          {presetId === 'vq-vs-fsq' && (
            <div className="lab-grid-3">
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`step-btn ${quantMode === 'vq' ? 'danger-active' : ''}`}
                  onClick={() => setQuantMode('vq')}
                >
                  VQ-VAE (Learned)
                </button>
                <button
                  type="button"
                  className={`step-btn ${quantMode === 'fsq' ? 'active' : ''}`}
                  onClick={() => setQuantMode('fsq')}
                >
                  FSQ (Fixed Grid)
                </button>
              </div>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  Encoder quadrant skew = {latentSkew.toFixed(2)}
                </span>
                <input
                  type="range"
                  min={0.0}
                  max={1.6}
                  step={0.05}
                  value={latentSkew}
                  onChange={(e) => setLatentSkew(Number(e.target.value))}
                />
              </label>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Grid:</span>
                <button
                  type="button"
                  className={`step-btn ${gridLevels === 3 ? 'active' : ''}`}
                  onClick={() => setGridLevels(3)}
                >
                  3×3 (K=9)
                </button>
                <button
                  type="button"
                  className={`step-btn ${gridLevels === 4 ? 'active' : ''}`}
                  onClick={() => setGridLevels(4)}
                >
                  4×4 (K=16)
                </button>
              </div>
            </div>
          )}

          {presetId === 'gan-js-vs-w1' && (
            <div className="lab-grid-3">
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  Separation θ = {ganTheta.toFixed(2)}
                </span>
                <input
                  type="range"
                  min={0.0}
                  max={2.6}
                  step={0.05}
                  value={ganTheta}
                  onChange={(e) => setGanTheta(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>
                  Support width σ = {ganSigma.toFixed(2)}
                </span>
                <input
                  type="range"
                  min={0.12}
                  max={0.65}
                  step={0.02}
                  value={ganSigma}
                  onChange={(e) => setGanSigma(Number(e.target.value))}
                />
              </label>
              <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center', flexWrap: 'wrap' }}>
                {(['minimax', 'non-saturating', 'wgan'] as GanLossMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${ganLoss === m ? (m === 'wgan' ? 'active' : 'danger-active') : ''}`}
                    style={{ fontSize: '0.71rem' }}
                    onClick={() => setGanLoss(m)}
                  >
                    {m === 'minimax' ? 'Minimax JS' : m === 'non-saturating' ? 'Non-Sat' : 'WGAN-GP'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Interactive SVG Canvas */}
        <div className="panel-box ch9-lab-anim" style={{ padding: '0.4rem' }}>
          <svg
            viewBox="0 0 820 250"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive simulation plot for ${preset.title}`}
          >
            <defs>
              <clipPath id="ch9-flow-clip">
                <rect x="20" y="34" width="474" height="178" />
              </clipPath>
              <clipPath id="ch9-elbo-clip">
                <rect x="20" y="34" width="472" height="174" />
              </clipPath>
            </defs>
            {/* PRESET 1: NORMALIZING FLOW */}
            {presetId === 'flow-jacobian' && (() => {
              const mapX = (x: number) => 40 + ((x + 5.5) / 11.0) * 445;
              const mapY = (y: number) => 210 - (y / 0.9) * 165;
              const pzPath = flowStats.pts
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.z).toFixed(1)} ${mapY(p.pz).toFixed(1)}`)
                .join(' ');
              const pxPath = flowStats.pts
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(1)} ${mapY(p.px).toFixed(1)}`)
                .join(' ');
              const naivePath = flowStats.pts
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(1)} ${mapY(p.naive).toFixed(1)}`)
                .join(' ');

              return (
                <>
                  <rect x="14" y="10" width="486" height="230" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="28" y="29" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                    Density Warping: p_X(x) = p_Z(z) · |dx/dz|⁻¹
                  </text>
                  <line x1="36" y1="210" x2="486" y2="210" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1={mapX(0)} y1="38" x2={mapX(0)} y2="212" stroke="var(--border)" strokeDasharray="3 3" />

                  <g clipPath="url(#ch9-flow-clip)">
                    <path d={pzPath} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
                    <path d={naivePath} fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="2 3" opacity="0.85" />
                    <path d={pxPath} fill="none" stroke="var(--ok)" strokeWidth="2.6" />
                  </g>

                  <text x="34" y="228" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Dashed gray: p_Z(z)  ·  Dotted red: naive p_Z(f⁻¹(x))  ·  Solid teal: exact p_X(x)
                  </text>

                  {/* Metrics panel */}
                  <rect x="514" y="10" width="292" height="230" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
                  <text x="528" y="30" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                    Exact Conservation Audit
                  </text>

                  <rect x="528" y="44" width="264" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="540" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    ∫ p_X(x) dx (with |det J|⁻¹)
                  </text>
                  <text x="540" y="79" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {flowStats.areaTrue.toFixed(4)}   ✓ VALID PDF
                  </text>

                  <rect x="528" y="98" width="264" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                  <text x="540" y="115" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    ∫ p_Z(f⁻¹(x)) dx (missing |J|⁻¹)
                  </text>
                  <text x="540" y="133" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {flowStats.areaNaive.toFixed(4)}   ✗ VIOLATES MASS
                  </text>

                  <rect x="528" y="152" width="264" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="540" y="170" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
                    Peak p_X(x):       {flowStats.peakPx.toFixed(4)} (base 0.3989)
                  </text>
                  <text x="540" y="188" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    −log|J(0)|:        {flowStats.logDetAt0.toFixed(4)} nats
                  </text>
                  <text x="540" y="206" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Local slope J(z) = e<tspan baselineShift="super" fontSize="5.4">s</tspan> + α·sech²(z) &gt; 0
                  </text>
                </>
              );
            })()}

            {/* PRESET 2: ELBO & BETA-VAE */}
            {presetId === 'elbo-beta-vae' && (() => {
              const mapX = (z: number) => 36 + ((z + 3.0) / 6.0) * 444;
              const mapY = (y: number) => 206 - (y / 0.85) * 158;
              const gaussPath = (mu: number, sig: number) => {
                const segs: string[] = [];
                for (let i = 0; i <= 80; i++) {
                  const z = -3.0 + (6.0 * i) / 80;
                  const pdf = Math.exp(-0.5 * ((z - mu) / sig) ** 2) / (sig * Math.sqrt(2 * Math.PI));
                  segs.push(`${i === 0 ? 'M' : 'L'} ${mapX(z).toFixed(1)} ${mapY(pdf).toFixed(1)}`);
                }
                return segs.join(' ');
              };

              // Bar heights for exact identity log p(x) = ELBO + KL gap
              const minVal = -4.6;
              const maxVal = -1.6;
              const barY = (v: number) => 56 + ((maxVal - Math.max(minVal, Math.min(maxVal, v))) / (maxVal - minVal)) * 130;

              return (
                <>
                  <rect x="14" y="10" width="484" height="230" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="28" y="29" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                    Posterior Alignment: q_φ(z|x) vs. True p(z|x) vs. Prior p(z)
                  </text>
                  <line x1="32" y1="206" x2="482" y2="206" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <g clipPath="url(#ch9-elbo-clip)">
                    <path d={gaussPath(0, 1.0)} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
                    <path d={gaussPath(elboStats.postMean, elboStats.postStd)} fill="none" stroke="var(--ok)" strokeWidth="2.4" />
                    <path
                      d={gaussPath(elboStats.effMu, elboStats.effSigma)}
                      fill="none"
                      stroke={elboStats.collapsed ? 'var(--danger)' : 'var(--purple)'}
                      strokeWidth="2.6"
                    />
                  </g>
                  <line x1={mapX(elboStats.xObs)} y1="42" x2={mapX(elboStats.xObs)} y2="206" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="2 2" />
                  <text x={mapX(elboStats.xObs) - 2} y="49" textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--warn)">
                    x={elboStats.xObs}
                  </text>
                  <text x="28" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Gray dashed: p(z)  ·  Teal: true p(z|x)=N(0.98,0.62²)  ·  Purple/Red: q_φ(z|x)
                  </text>

                  {/* Right panel: Exact Gap Decomposition */}
                  <rect x="512" y="10" width="294" height="230" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
                  <text x="526" y="30" fontSize="9.5" fontWeight="700" fill="var(--purple)">
                    Exact Identity (nats)
                  </text>

                  {/* Visual bar showing log p(x) ceiling & ELBO bar */}
                  <line x1="530" y1={barY(elboStats.logPx)} x2="660" y2={barY(elboStats.logPx)} stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="530" y={barY(elboStats.logPx) - 5} fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                    log p(x) = {elboStats.logPx.toFixed(3)}
                  </text>
                  <rect
                    x="555"
                    y={barY(elboStats.logPx)}
                    width="54"
                    height={Math.max(2, barY(elboStats.elbo) - barY(elboStats.logPx))}
                    fill="var(--danger-soft)"
                    stroke="var(--danger)"
                  />
                  <rect
                    x="555"
                    y={barY(elboStats.elbo)}
                    width="54"
                    height={Math.max(6, 186 - barY(elboStats.elbo))}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                  />
                  <text x="582" y="200" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    ELBO + Gap
                  </text>

                  {/* Numbers table */}
                  <rect x="626" y="44" width="168" height="148" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="638" y="64" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                    log p(x):  {elboStats.logPx.toFixed(3)}
                  </text>
                  <text x="638" y="83" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                    ELBO:      {elboStats.elbo.toFixed(3)}
                  </text>
                  <text x="638" y="102" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
                    KL Gap:    {elboStats.klGap.toFixed(3)}
                  </text>
                  <line x1="638" y1="112" x2="782" y2="112" stroke="var(--border-strong)" />
                  <text x="638" y="129" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                    Recon:     {elboStats.recon.toFixed(3)}
                  </text>
                  <text x="638" y="148" fontSize="7.5" fontFamily="var(--font-mono)" fill={elboStats.collapsed ? 'var(--danger)' : 'var(--purple)'}>
                    D_KL(q‖p): {elboStats.klPrior.toFixed(3)}
                  </text>
                  <text x="638" y="167" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    β-Obj:     {elboStats.betaObj.toFixed(3)}
                  </text>

                  <rect
                    x="526"
                    y="207"
                    width="268"
                    height="24"
                    rx="5"
                    fill={elboStats.collapsed ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                    stroke={elboStats.collapsed ? 'var(--danger-border)' : 'var(--ok-border)'}
                  />
                  <text
                    x="660"
                    y="222"
                    textAnchor="middle"
                    fontSize="7.7"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={elboStats.collapsed ? 'var(--danger)' : 'var(--ok)'}
                  >
                    {elboStats.collapsed
                      ? 'POSTERIOR COLLAPSE: D_KL(q‖p) ≈ 0 (z ignored!)'
                      : `ACTIVE LATENT · β=${betaVae.toFixed(1)} opt μ*=${elboStats.betaOptMean.toFixed(2)}`}
                  </text>
                </>
              );
            })()}

            {/* PRESET 3: VQ VS FSQ */}
            {presetId === 'vq-vs-fsq' && (() => {
              const mapX = (x: number) => 255 + x * 105;
              const mapY = (y: number) => 126 - y * 58;
              return (
                <>
                  <rect x="14" y="10" width="484" height="230" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="28" y="29" fontSize="9.5" fontWeight="700" fill={quantMode === 'vq' ? 'var(--danger)' : 'var(--ok)'}>
                    {quantMode === 'vq'
                      ? `VQ-VAE Learned Codebook (K=${quantStats.totalCodes})`
                      : `FSQ Bounded Implicit Grid (${gridLevels}×${gridLevels}=${quantStats.totalCodes})`}
                  </text>

                  <line x1="80" y1="126" x2="430" y2="126" stroke="var(--border)" strokeDasharray="3 3" />
                  <line x1="255" y1="38" x2="255" y2="216" stroke="var(--border)" strokeDasharray="3 3" />

                  {/* Assignment lines */}
                  {quantStats.points.map((pt, i) => (
                    <line
                      key={`line-${i}`}
                      x1={mapX(pt.src[0])}
                      y1={mapY(pt.src[1])}
                      x2={mapX(pt.dst[0])}
                      y2={mapY(pt.dst[1])}
                      stroke="var(--border-strong)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Codebook nodes */}
                  {quantStats.codebook.map(([cx, cy], k) => {
                    const used = quantStats.counts[k] > 0;
                    return (
                      <rect
                        key={`cb-${k}`}
                        x={mapX(cx) - 6}
                        y={mapY(cy) - 6}
                        width="12"
                        height="12"
                        rx={quantMode === 'fsq' ? '2' : '6'}
                        fill={used ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                        stroke={used ? 'var(--ok)' : 'var(--danger)'}
                        strokeWidth={used ? '2' : '1.2'}
                        strokeDasharray={used ? undefined : '2 1'}
                      />
                    );
                  })}

                  {/* Encoder samples */}
                  {quantStats.points.map((pt, i) => (
                    <circle
                      key={`pt-${i}`}
                      cx={mapX(pt.src[0])}
                      cy={mapY(pt.src[1])}
                      r="3.2"
                      fill="var(--accent)"
                    />
                  ))}

                  <text x="28" y="229" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Blue dots: z_e (24 samples) · Teal nodes: active codes · Red dashed: DEAD codes
                  </text>

                  {/* Metrics box */}
                  <rect x="512" y="10" width="294" height="230" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x="526" y="30" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                    Codebook Health Telemetry
                  </text>

                  <rect
                    x="526"
                    y="44"
                    width="266"
                    height="50"
                    rx="6"
                    fill={quantStats.utilPct >= 65 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                    stroke={quantStats.utilPct >= 65 ? 'var(--ok-border)' : 'var(--danger-border)'}
                  />
                  <text x="538" y="61" fontSize="7.7" fontFamily="var(--font-mono)" fill={quantStats.utilPct >= 65 ? 'var(--ok)' : 'var(--danger)'}>
                    Active Utilization ({quantStats.active} / {quantStats.totalCodes})
                  </text>
                  <text x="538" y="83" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill={quantStats.utilPct >= 65 ? 'var(--ok)' : 'var(--danger)'}>
                    {quantStats.utilPct.toFixed(1)}%
                  </text>

                  <rect x="526" y="106" width="266" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="538" y="126" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
                    Perplexity exp(H):  {quantStats.perplexity.toFixed(2)} / {quantStats.totalCodes}
                  </text>
                  <text x="538" y="146" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Mean Quant MSE:     {quantStats.mse.toFixed(4)}
                  </text>
                  <text x="538" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Aux Loss: {quantStats.auxLosses}
                  </text>

                  <rect x="526" y="198" width="266" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                  <text x="659" y="217" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {quantMode === 'vq'
                      ? 'Argmin starves unvisited centroids under skew!'
                      : 'FSQ bounds coords to [-1,1] via tanh+round!'}
                  </text>
                </>
              );
            })()}

            {/* PRESET 4: GAN JS vs W1 */}
            {presetId === 'gan-js-vs-w1' && (() => {
              // Left panel: Densities + D*(x) or f*(x)
              const xMin = -0.9;
              const xMax = 3.2;
              const mapX1 = (x: number) => 30 + ((x - xMin) / (xMax - xMin)) * 356;
              const mapY1 = (y: number) => 198 - (y / 3.4) * 146;
              const mapCrit = (y: number) => 198 - y * 130;

              const densityPath = (mu: number) => {
                const segs: string[] = [];
                for (let i = 0; i <= 80; i++) {
                  const x = xMin + ((xMax - xMin) * i) / 80;
                  const pdf = Math.exp(-0.5 * ((x - mu) / ganSigma) ** 2) / (ganSigma * Math.sqrt(2 * Math.PI));
                  segs.push(`${i === 0 ? 'M' : 'L'} ${mapX1(x).toFixed(1)} ${mapY1(Math.min(3.3, pdf)).toFixed(1)}`);
                }
                return segs.join(' ');
              };

              const dStarPath = Array.from({ length: 81 }, (_, i) => {
                const x = xMin + ((xMax - xMin) * i) / 80;
                if (ganLoss === 'wgan') {
                  const fNorm = 1 - (x - xMin) / (xMax - xMin);
                  return `${i === 0 ? 'M' : 'L'} ${mapX1(x).toFixed(1)} ${mapCrit(fNorm).toFixed(1)}`;
                }
                const pr = Math.exp(-0.5 * (x / ganSigma) ** 2);
                const pg = Math.exp(-0.5 * ((x - ganTheta) / ganSigma) ** 2);
                const d = pr / Math.max(1e-18, pr + pg);
                return `${i === 0 ? 'M' : 'L'} ${mapX1(x).toFixed(1)} ${mapCrit(d).toFixed(1)}`;
              }).join(' ');

              // Right panel: Divergence curves vs theta
              const mapX2 = (th: number) => 444 + (th / 2.8) * 340;
              const mapY2 = (v: number) => 198 - (v / 2.9) * 145;
              const jsCurve = ganStats.curveSamples
                .map((s, i) => `${i === 0 ? 'M' : 'L'} ${mapX2(s.th).toFixed(1)} ${mapY2(s.js).toFixed(1)}`)
                .join(' ');
              const w1Curve = ganStats.curveSamples
                .map((s, i) => `${i === 0 ? 'M' : 'L'} ${mapX2(s.th).toFixed(1)} ${mapY2(s.w1).toFixed(1)}`)
                .join(' ');
              const klCurve = ganStats.curveSamples
                .map((s, i) => `${i === 0 ? 'M' : 'L'} ${mapX2(s.th).toFixed(1)} ${mapY2(s.kl).toFixed(1)}`)
                .join(' ');

              return (
                <>
                  {/* Left: Supports + Critic */}
                  <rect x="14" y="10" width="388" height="230" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="28" y="29" fontSize="9.3" fontWeight="700" fill="var(--accent)">
                    {ganLoss === 'wgan' ? 'P_r, P_g & Linear 1-Lip Critic f*(x)' : 'P_r, P_g & Optimal Discriminator D*(x)'}
                  </text>
                  <line x1="28" y1="198" x2="386" y2="198" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <path d={densityPath(0)} fill="none" stroke="var(--ok)" strokeWidth="2.2" />
                  <path d={densityPath(ganTheta)} fill="none" stroke="var(--warn)" strokeWidth="2.2" />
                  <path
                    d={dStarPath}
                    fill="none"
                    stroke={ganLoss === 'wgan' ? 'var(--accent)' : 'var(--danger)'}
                    strokeWidth="2.1"
                    strokeDasharray={ganLoss === 'wgan' ? undefined : '4 2'}
                  />
                  <text x="28" y="218" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Teal: P_r(0) · Amber: P_g({ganTheta.toFixed(2)}) · {ganLoss === 'wgan' ? 'Blue: f*(x) slope=1' : 'Red dashed: D*(x)'}
                  </text>
                  <text x="28" y="232" fontSize="7.4" fontFamily="var(--font-mono)" fill={ganLoss === 'wgan' ? 'var(--ok)' : 'var(--danger)'}>
                    |∇_θ G| ≈ {ganStats.gradMag.toFixed(3)} {ganLoss === 'wgan' ? '(constant linear!)' : ganStats.gradMag < 0.05 ? '(VANISHED!)' : ''}
                  </text>

                  {/* Right: Divergences vs theta */}
                  <rect x="416" y="10" width="390" height="230" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                  <text x="430" y="29" fontSize="9.3" fontWeight="700" fill="var(--purple)">
                    Divergence Curves vs. Separation θ
                  </text>
                  <line x1="444" y1="198" x2="788" y2="198" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="444" y1={mapY2(Math.log(2))} x2="788" y2={mapY2(Math.log(2))} stroke="var(--danger-border)" strokeDasharray="3 3" />
                  <text x="784" y={mapY2(Math.log(2)) - 4} textAnchor="end" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--danger)">
                    ln 2 = 0.693
                  </text>

                  <path d={klCurve} fill="none" stroke="var(--purple)" strokeWidth="1.7" strokeDasharray="3 3" />
                  <path d={jsCurve} fill="none" stroke="var(--danger)" strokeWidth="2.3" />
                  <path d={w1Curve} fill="none" stroke="var(--ok)" strokeWidth="2.4" />

                  <line x1={mapX2(ganTheta)} y1="44" x2={mapX2(ganTheta)} y2="198" stroke="var(--text-faint)" strokeDasharray="2 2" />
                  <circle cx={mapX2(ganTheta)} cy={mapY2(ganStats.js)} r="4" fill="var(--danger)" />
                  <circle cx={mapX2(ganTheta)} cy={mapY2(ganStats.w1)} r="4" fill="var(--ok)" />

                  <text x="430" y="218" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    JS={ganStats.js.toFixed(3)} · W₁={ganStats.w1.toFixed(2)} · KL={ganStats.kl > 99 ? '∞' : ganStats.kl.toFixed(2)}
                  </text>
                  <text x="430" y="232" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Purple dashed: KL (explodes) · Red: JS (flat) · Teal: W₁ (linear)
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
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
                  fontSize: '0.76rem',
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
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect curve!'}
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
