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

type PresetId = 'forward-tweedie' | 'sde-vs-ode' | 'cfg-guidance' | 'flow-reflow';
type SamplerMode = 'ode' | 'sde';
type CouplingMode = 'independent' | 'reflow';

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
  'forward-tweedie': {
    id: 'forward-tweedie',
    shortLabel: '1. Forward q(x_t|x_0) & Tweedie',
    title: 'VP Forward Marginals, Exact Score ∇ log p_t(x) & Tweedie Denoiser',
    subtitle: 'p_0 = ½N(−μ, s²) + ½N(+μ, s²),  x_t = √ᾱ_t·x_0 + √(1−ᾱ_t)·ε',
    predictionPrompt:
      'As t grows toward 1 (ᾱ_t → 0), what happens to the Tweedie denoiser E[x_0 | x_t] evaluated anywhere between the two modes?',
    options: [
      { id: 'identity', label: 'It stays the identity map E[x_0|x_t] = x_t at every noise level' },
      { id: 'mean', label: 'It flattens toward the data mean 0 — at high noise the MMSE denoiser can only predict the average (a blurry x̂_0)' },
      { id: 'mode', label: 'It snaps perfectly to the nearest mode ±μ at every noise level' },
    ],
    truth: 'mean',
    stepSummaries: [
      'Drag t from 0.02 to 1.0. Left: the noised marginal p_t (solid) vs. clean p_0 (dashed). Right: exact score s(x) = ∇ log p_t(x) and the Tweedie posterior mean E[x_0|x_t].',
      'Each mixture component diffuses in closed form: N(√ᾱ·μ_k, ᾱ·s² + 1 − ᾱ). The score is a responsibility-weighted average of per-component Gaussian scores −(x − √ᾱμ_k)/v_k.',
      'Tweedie: E[x_0|x_t] = (x_t + (1 − ᾱ_t)·∇log p_t(x_t)) / √ᾱ_t. At low noise it is a sharp step between ±μ; at high noise it flattens toward the mean.',
      'At t ≈ 1 the marginal is N(0, 1), the score is −x, and E[x_0|x_t] ≈ 0 everywhere: a single denoising jump from pure noise returns the blurry average — this is why diffusion needs many small steps (or distillation).',
    ],
    verdictSummary:
      'The network only ever learns the MMSE denoiser E[x_0|x_t] ≡ a rescaled score; at high noise it is a smooth average, so sharp samples emerge only by iterating many small denoising steps.',
    isOkVerdict: true,
  },
  'sde-vs-ode': {
    id: 'sde-vs-ode',
    shortLabel: '2. Reverse SDE vs. PF-ODE',
    title: 'Ancestral Reverse SDE (η = 1) vs. Probability-Flow ODE (DDIM η = 0)',
    subtitle: 'Same exact score, same marginals p_t — different trajectories & step-count sensitivity',
    predictionPrompt:
      'Using the EXACT score with only N = 4 steps, which sampler lands closer to the true bimodal p_0 (correct per-mode spread s)?',
    options: [
      { id: 'sde-better', label: 'The stochastic SDE — injected noise is required, so it is always sharper at low N' },
      { id: 'same', label: 'Both are identical at every N because they share the same marginals' },
      { id: 'ode-better', label: 'The deterministic PF-ODE (DDIM) — it tracks smooth trajectories and degrades gracefully at low N, while ancestral sampling over-smooths/over-disperses' },
    ],
    truth: 'ode-better',
    stepSummaries: [
      'Toggle ODE (η = 0) vs. SDE (η = 1) and drag steps N from 1 to 50. Left: 18 seeded trajectories from t = 1 → 0. Right: histogram of 600 final samples vs. true p_0.',
      'Both samplers are driven by the same analytic x̂_0 = E[x_0|x_t]. The ODE re-uses the predicted ε deterministically; the SDE replaces part of it with fresh Gaussian noise σ_t·z.',
      'At large N both converge to p_0 — they share marginals (Song et al., 2021). At small N (try 4) the ODE stays closer, while ancestral sampling is noisier: wider per-mode spread and more samples leaked into the low-density valley.',
      'The deterministic ODE is invertible (x_1 ↔ x_0 encoding) and supports high-order solvers (DPM-Solver, Heun); stochasticity helps correct accumulated error only when N is large enough.',
    ],
    verdictSummary:
      'Reverse SDE and PF-ODE share every marginal p_t, but the ODE is a smoother, invertible, few-step-friendly path; SDE noise trades step efficiency for error-correction at large N.',
    isOkVerdict: true,
  },
  'cfg-guidance': {
    id: 'cfg-guidance',
    shortLabel: '3. Classifier-Free Guidance w',
    title: 'Classifier-Free Guidance: ε̃ = ε_u + w·(ε_c − ε_u) Sharpens p(x)·p(c|x)^w',
    subtitle: 'Class c = right mode (+μ). w = 0: unconditional · w = 1: true conditional · w > 1: guided',
    predictionPrompt:
      'Raising guidance from w = 1 to w = 6 (DDIM, 30 steps) for class c = "+μ": what happens to the samples?',
    options: [
      { id: 'exact', label: 'Nothing changes: w = 1 already samples p(x|c) exactly, so larger w is a no-op' },
      { id: 'overshoot', label: 'Every sample lands in the target mode, but the distribution shifts outward past +μ and its spread deviates from s — fidelity ↑, diversity & calibration ↓' },
      { id: 'collapse-left', label: 'Samples flip into the wrong (left) mode because the guidance vector reverses sign' },
    ],
    truth: 'overshoot',
    stepSummaries: [
      'Drag guidance w from 0 to 8. Watch the fraction of samples in the target mode, the sample mean vs. +μ, and the per-mode spread vs. true s.',
      'The guided score ∇log p(x) + w·∇log p(c|x) points toward regions where the implicit classifier p(c|x) is MORE confident — i.e. away from the decision boundary at x = 0.',
      'For w > 1 this is no longer the score of any noised version of p(x|c); the sampled distribution over-shoots +μ (the 1D analogue of over-saturated, hyper-contrast images).',
      'Production: CFG rescale, guidance intervals (apply w only at mid noise levels), or Autoguidance tame the over-shoot while retaining prompt adherence.',
    ],
    verdictSummary:
      'CFG buys prompt adherence (target fraction → 100%) by sampling a sharpened, mis-calibrated distribution; large w trades diversity and fidelity to p(x|c) for "confidence".',
    isOkVerdict: false,
  },
  'flow-reflow': {
    id: 'flow-reflow',
    shortLabel: '4. Flow Matching vs. Reflow',
    title: 'Rectified Flow: Curved Marginal Velocity vs. Reflowed Straight Couplings',
    subtitle: 'x_t = (1 − t)·x_0 + t·x_1,  target v = x_1 − x_0,  x_0 ~ N(0, 1) noise,  x_1 ~ p_data',
    predictionPrompt:
      'With the exact flow-matching velocity v(x, t) = E[x_1 − x_0 | x_t] and a SINGLE Euler step (N = 1), where do samples land?',
    options: [
      { id: 'exact', label: 'Exactly on the data modes, because every conditional path x_0 → x_1 is a straight line' },
      { id: 'noise', label: 'They stay at the initial noise since v(x, 0) = 0' },
      { id: 'mean', label: 'At the data MEAN (≈ 0, between the modes): marginal paths cross, so the averaged velocity at t = 0 points at E[x_1]; only reflowed (decoupled) straight paths make 1 step exact' },
    ],
    truth: 'mean',
    stepSummaries: [
      'Toggle 1-Rectified Flow (independent coupling) vs. 2-Rectified Flow (reflowed coupling) and drag Euler steps N from 1 to 20.',
      'Each conditional path is straight, but conditional paths CROSS. The learned marginal velocity averages them: v(x, t) = (E[x_1|x_t] − x)/(1 − t), producing curved ODE trajectories.',
      'With N = 1, Euler evaluates v(x_0, 0) = E[x_1] − x_0 → every sample lands at the data mean. Curvature → discretization error ∝ 1/N.',
      'Reflow re-pairs each noise x_0 with its own ODE endpoint and retrains: the new coupling has non-crossing straight paths, so a single Euler step is (ideally) exact — the basis of InstaFlow / 2-RF one-step generation.',
    ],
    verdictSummary:
      'Straight conditional paths do NOT imply a straight marginal ODE; reflow (or distillation) is what removes path crossing and makes 1–2 step sampling accurate.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = ['forward-tweedie', 'sde-vs-ode', 'cfg-guidance', 'flow-reflow'];
const STEP_LABELS = ['1. Setup', '2. Mechanics', '3. Trade-Off', '4. Verdict'] as const;

const N_TRAJ = 18;
const N_HIST = 600;
const HIST_BINS = 48;
const X_RANGE = 4.2;

/* ------------------------------------------------------------------ */
/* Deterministic RNG (mulberry32 + Box–Muller)                         */
/* ------------------------------------------------------------------ */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGaussians(seed: number, n: number): number[] {
  const rnd = mulberry32(seed);
  const out: number[] = [];
  while (out.length < n) {
    const u1 = Math.max(1e-12, rnd());
    const u2 = rnd();
    const r = Math.sqrt(-2 * Math.log(u1));
    out.push(r * Math.cos(2 * Math.PI * u2));
    if (out.length < n) out.push(r * Math.sin(2 * Math.PI * u2));
  }
  return out;
}

// Pre-generated noise banks so the lab is fully reproducible.
const INIT_NOISE = makeGaussians(1234, N_HIST);
const STEP_NOISE = makeGaussians(98765, N_HIST * 64);

/* ------------------------------------------------------------------ */
/* Analytic VP diffusion on a 2-component Gaussian mixture              */
/* ------------------------------------------------------------------ */
const BETA_MIN = 0.1;
const BETA_MAX = 20;
const T_EPS = 1e-3;

function alphaBar(t: number): number {
  // VP-SDE (Song et al. 2021): log ᾱ(t) = −(β_min·t + ½(β_max − β_min)·t²)
  return Math.exp(-(BETA_MIN * t + 0.5 * (BETA_MAX - BETA_MIN) * t * t));
}

function gaussPdf(x: number, m: number, v: number): number {
  return Math.exp((-0.5 * (x - m) * (x - m)) / v) / Math.sqrt(2 * Math.PI * v);
}

interface MixtureInfo {
  density: number;
  score: number;
  x0hat: number;
}

/** Marginal p_t, exact score and Tweedie posterior mean for p_0 = Σ π_k N(μ_k, s²). */
function vpMixture(x: number, ab: number, mus: number[], pis: number[], s: number): MixtureInfo {
  const a = Math.sqrt(ab);
  const v = ab * s * s + (1 - ab);
  let dens = 0;
  let num = 0;
  const ws: number[] = [];
  for (let k = 0; k < mus.length; k++) {
    const w = pis[k] * gaussPdf(x, a * mus[k], v);
    ws.push(w);
    dens += w;
  }
  const safe = Math.max(dens, 1e-300);
  for (let k = 0; k < mus.length; k++) {
    num += (ws[k] / safe) * (-(x - a * mus[k]) / v);
  }
  // If all weights underflow, fall back to nearest component score.
  if (dens < 1e-300) {
    let best = 0;
    let bestD = Infinity;
    for (let k = 0; k < mus.length; k++) {
      const d = Math.abs(x - a * mus[k]);
      if (d < bestD) {
        bestD = d;
        best = k;
      }
    }
    num = -(x - a * mus[best]) / v;
  }
  const x0hat = (x + (1 - ab) * num) / Math.max(a, 1e-6);
  return { density: dens, score: num, x0hat };
}

/** DDIM-η sampler with optional classifier-free guidance on the analytic mixture. */
function runDiffusionSampler(
  nSteps: number,
  eta: number,
  mu: number,
  s: number,
  guidance: number | null,
  nParticles: number,
  recordTraj: number
): { finals: number[]; trajs: number[][]; times: number[] } {
  const times: number[] = [];
  for (let i = 0; i <= nSteps; i++) times.push(1 - ((1 - T_EPS) * i) / nSteps);
  const finals: number[] = [];
  const trajs: number[][] = [];
  const musU = [-mu, mu];
  const pisU = [0.5, 0.5];
  const musC = [mu];
  const pisC = [1];

  for (let p = 0; p < nParticles; p++) {
    let x = INIT_NOISE[p % INIT_NOISE.length];
    const traj: number[] = [x];
    for (let i = 0; i < nSteps; i++) {
      const ab = alphaBar(times[i]);
      const abNext = alphaBar(times[i + 1]);
      const a = Math.sqrt(ab);
      const sq = Math.sqrt(1 - ab);
      let epsHat: number;
      if (guidance === null) {
        const u = vpMixture(x, ab, musU, pisU, s);
        epsHat = -sq * u.score;
      } else {
        const u = vpMixture(x, ab, musU, pisU, s);
        const c = vpMixture(x, ab, musC, pisC, s);
        const epsU = -sq * u.score;
        const epsC = -sq * c.score;
        epsHat = epsU + guidance * (epsC - epsU);
      }
      let x0hat = (x - sq * epsHat) / Math.max(a, 1e-6);
      // Clip x̂_0 (static thresholding) and re-derive a consistent ε̂ from the clipped value.
      x0hat = Math.max(-8, Math.min(8, x0hat));
      epsHat = (x - a * x0hat) / Math.max(sq, 1e-6);
      const aN = Math.sqrt(abNext);
      let sigma = 0;
      if (eta > 0 && abNext < 1) {
        sigma = eta * Math.sqrt(Math.max(0, (1 - abNext) / (1 - ab))) * Math.sqrt(Math.max(0, 1 - ab / abNext));
      }
      const dirCoef = Math.sqrt(Math.max(0, 1 - abNext - sigma * sigma));
      const z = STEP_NOISE[(p * 64 + i) % STEP_NOISE.length];
      x = aN * x0hat + dirCoef * epsHat + sigma * z;
      if (p < recordTraj) traj.push(x);
    }
    finals.push(x);
    if (p < recordTraj) trajs.push(traj);
  }
  return { finals, trajs, times };
}

/* ------------------------------------------------------------------ */
/* Analytic flow matching (independent coupling) on a 2-mode mixture    */
/* ------------------------------------------------------------------ */
function fmVelocity(x: number, t: number, mu: number, s: number): number {
  // x_t = (1−t)x_0 + t·x_1, x_0 ~ N(0,1), x_1 ~ ½N(−μ,s²) + ½N(μ,s²)
  const mus = [-mu, mu];
  let wSum = 0;
  let ex1 = 0;
  for (const m of mus) {
    const V = t * t * s * s + (1 - t) * (1 - t);
    const w = 0.5 * gaussPdf(x, t * m, V);
    const condMean = m + ((t * s * s) / V) * (x - t * m);
    wSum += w;
    ex1 += w * condMean;
  }
  const e = wSum > 1e-300 ? ex1 / wSum : 0;
  return (e - x) / Math.max(1 - t, 1e-4);
}

function integrateFm(x0: number, nSteps: number, mu: number, s: number, record: boolean): { end: number; path: number[] } {
  let x = x0;
  const path: number[] = [x];
  for (let i = 0; i < nSteps; i++) {
    const t = i / nSteps;
    x = x + (1 / nSteps) * fmVelocity(x, t, mu, s);
    if (record) path.push(x);
  }
  return { end: x, path };
}

function histogram(samples: number[]): number[] {
  const bins = new Array<number>(HIST_BINS).fill(0);
  for (const v of samples) {
    const idx = Math.floor(((v + X_RANGE) / (2 * X_RANGE)) * HIST_BINS);
    if (idx >= 0 && idx < HIST_BINS) bins[idx] += 1;
  }
  const binW = (2 * X_RANGE) / HIST_BINS;
  return bins.map((c) => c / (samples.length * binW));
}

function modeStats(samples: number[], mu: number) {
  const right = samples.filter((v) => v > 0);
  const left = samples.filter((v) => v <= 0);
  const valley = samples.filter((v) => Math.abs(v) < mu * 0.45).length / samples.length;
  const std = (arr: number[]) => {
    if (arr.length < 2) return 0;
    const m = arr.reduce((acc, v) => acc + v, 0) / arr.length;
    return Math.sqrt(arr.reduce((acc, v) => acc + (v - m) * (v - m), 0) / arr.length);
  };
  const meanR = right.length ? right.reduce((acc, v) => acc + v, 0) / right.length : 0;
  return {
    fracRight: right.length / samples.length,
    stdRight: std(right),
    stdLeft: std(left),
    meanRight: meanR,
    stdAvg: 0.5 * (std(right) + std(left)),
    valley,
  };
}

export function DiffusionFlowSdeLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('forward-tweedie');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Shared data distribution
  const [modeMu, setModeMu] = useState<number>(2.0);
  const [modeStd, setModeStd] = useState<number>(0.3);

  // Preset 1
  const [tForward, setTForward] = useState<number>(0.3);

  // Preset 2
  const [sampler, setSampler] = useState<SamplerMode>('ode');
  const [nSteps, setNSteps] = useState<number>(4);

  // Preset 3
  const [guidanceW, setGuidanceW] = useState<number>(1.0);

  // Preset 4
  const [coupling, setCoupling] = useState<CouplingMode>('independent');
  const [fmSteps, setFmSteps] = useState<number>(1);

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
        '.ch10-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, sampler, coupling] }
  );

  /* ---------------- Preset 1: forward marginals & Tweedie ---------------- */
  const forwardStats = useMemo(() => {
    const ab = alphaBar(tForward);
    const pts: Array<{ x: number; pt: number; p0: number; score: number; x0hat: number }> = [];
    let maxScore = 0;
    for (let i = 0; i <= 160; i++) {
      const x = -X_RANGE + (2 * X_RANGE * i) / 160;
      const info = vpMixture(x, ab, [-modeMu, modeMu], [0.5, 0.5], modeStd);
      const p0 = 0.5 * gaussPdf(x, -modeMu, modeStd * modeStd) + 0.5 * gaussPdf(x, modeMu, modeStd * modeStd);
      pts.push({ x, pt: info.density, p0, score: info.score, x0hat: info.x0hat });
      maxScore = Math.max(maxScore, Math.abs(info.score));
    }
    const atHalf = vpMixture(modeMu * 0.5, ab, [-modeMu, modeMu], [0.5, 0.5], modeStd);
    return {
      ab,
      snr: ab / Math.max(1e-9, 1 - ab),
      pts,
      maxScore,
      tweedieAtHalf: atHalf.x0hat,
    };
  }, [tForward, modeMu, modeStd]);

  /* ---------------- Preset 2: SDE vs ODE ---------------- */
  const samplerStats = useMemo(() => {
    if (presetId !== 'sde-vs-ode') return null;
    const res = runDiffusionSampler(nSteps, sampler === 'sde' ? 1 : 0, modeMu, modeStd, null, N_HIST, N_TRAJ);
    return { ...res, hist: histogram(res.finals), stats: modeStats(res.finals, modeMu) };
  }, [presetId, nSteps, sampler, modeMu, modeStd]);

  /* ---------------- Preset 3: CFG ---------------- */
  const cfgStats = useMemo(() => {
    if (presetId !== 'cfg-guidance') return null;
    const res = runDiffusionSampler(30, 0, modeMu, modeStd, guidanceW, N_HIST, N_TRAJ);
    return { ...res, hist: histogram(res.finals), stats: modeStats(res.finals, modeMu) };
  }, [presetId, guidanceW, modeMu, modeStd]);

  /* ---------------- Preset 4: Flow matching vs reflow ---------------- */
  const fmStats = useMemo(() => {
    if (presetId !== 'flow-reflow') return null;
    const finals: number[] = [];
    const trajs: number[][] = [];
    let errSum = 0;
    for (let p = 0; p < N_HIST; p++) {
      const x0 = INIT_NOISE[p];
      const fine = integrateFm(x0, 200, modeMu, modeStd, p < N_TRAJ);
      if (coupling === 'independent') {
        const coarse = integrateFm(x0, fmSteps, modeMu, modeStd, p < N_TRAJ);
        finals.push(coarse.end);
        errSum += Math.abs(coarse.end - fine.end);
        if (p < N_TRAJ) trajs.push(coarse.path);
      } else {
        // Ideal 2-RF: straight path x0 → fine endpoint, Euler with any N is exact.
        const end = fine.end;
        finals.push(end);
        if (p < N_TRAJ) {
          const path: number[] = [];
          for (let i = 0; i <= fmSteps; i++) path.push(x0 + ((end - x0) * i) / fmSteps);
          trajs.push(path);
        }
      }
    }
    // Curvature proxy of the true (fine) 1-RF paths: mean max deviation from chord
    let curv = 0;
    for (let p = 0; p < N_TRAJ; p++) {
      const fine = integrateFm(INIT_NOISE[p], 60, modeMu, modeStd, true).path;
      const start = fine[0];
      const end = fine[fine.length - 1];
      let dev = 0;
      for (let i = 0; i < fine.length; i++) {
        const chord = start + ((end - start) * i) / (fine.length - 1);
        dev = Math.max(dev, Math.abs(fine[i] - chord));
      }
      curv += dev;
    }
    return {
      finals,
      trajs,
      hist: histogram(finals),
      stats: modeStats(finals, modeMu),
      endpointErr: coupling === 'independent' ? errSum / N_HIST : 0,
      curvature: coupling === 'independent' ? curv / N_TRAJ : 0,
    };
  }, [presetId, coupling, fmSteps, modeMu, modeStd]);

  const predictionMatched = prediction === preset.truth;
  const showVerdict = step === 3;
  const bannerClass = showVerdict ? (preset.isOkVerdict ? 'lab-banner--ok' : 'lab-banner--danger') : '';

  /* ---------------- SVG helpers ---------------- */
  const trueDensity = (x: number) =>
    0.5 * gaussPdf(x, -modeMu, modeStd * modeStd) + 0.5 * gaussPdf(x, modeMu, modeStd * modeStd);
  const condDensity = (x: number) => gaussPdf(x, modeMu, modeStd * modeStd);

  // Left trajectory panel: x ∈ [28, 386], y ∈ [44, 198]
  const trajX = (frac: number) => 34 + frac * 346;
  const trajY = (x: number) => 121 - (Math.max(-X_RANGE, Math.min(X_RANGE, x)) / X_RANGE) * 72;
  // Right histogram panel: x ∈ [444, 788]
  const histX = (x: number) => 444 + ((x + X_RANGE) / (2 * X_RANGE)) * 340;

  const renderHistogram = (hist: number[], refDensity: (x: number) => number, color: string) => {
    const peak = Math.max(refDensity(modeMu), ...hist, 0.2);
    const yMap = (d: number) => 198 - (Math.min(d, peak * 1.05) / (peak * 1.08)) * 150;
    const binW = 340 / HIST_BINS;
    const refPath = Array.from({ length: 121 }, (_, i) => {
      const x = -X_RANGE + (2 * X_RANGE * i) / 120;
      return `${i === 0 ? 'M' : 'L'} ${histX(x).toFixed(1)} ${yMap(refDensity(x)).toFixed(1)}`;
    }).join(' ');
    return (
      <>
        {hist.map((d, i) => (
          <rect
            key={i}
            x={444 + i * binW + 0.5}
            y={yMap(d)}
            width={Math.max(0.5, binW - 1)}
            height={Math.max(0, 198 - yMap(d))}
            fill={color}
            opacity={0.55}
          />
        ))}
        <path d={refPath} fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
        <line x1="444" y1="198" x2="788" y2="198" stroke="var(--border-strong)" strokeWidth="1.2" />
        {[-modeMu, 0, modeMu].map((m) => (
          <text key={m} x={histX(m)} y="210" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {m.toFixed(1)}
          </text>
        ))}
      </>
    );
  };

  const renderTrajectories = (trajs: number[][], reverseTime: boolean, color: string) => (
    <>
      <line x1="34" y1="121" x2="380" y2="121" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="34" y1={trajY(modeMu)} x2="380" y2={trajY(modeMu)} stroke="var(--ok-border)" strokeDasharray="2 3" />
      <line x1="34" y1={trajY(-modeMu)} x2="380" y2={trajY(-modeMu)} stroke="var(--ok-border)" strokeDasharray="2 3" />
      {trajs.map((tr, k) => {
        const d = tr
          .map((x, i) => `${i === 0 ? 'M' : 'L'} ${trajX(i / Math.max(1, tr.length - 1)).toFixed(1)} ${trajY(x).toFixed(1)}`)
          .join(' ');
        return <path key={k} d={d} fill="none" stroke={color} strokeWidth="1.3" opacity={0.75} />;
      })}
      <text x="34" y="210" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {reverseTime ? 't = 1 (noise)' : 't = 0 (noise x₀)'}
      </text>
      <text x="380" y="210" textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {reverseTime ? 't → 0 (data)' : 't = 1 (data x₁)'}
      </text>
    </>
  );

  return (
    <CustomLab
      title="DiffusionFlowSdeLab — Interactive Simulator (Tweedie, Reverse SDE/PF-ODE, CFG & Rectified Flow)"
      badge="Interactive Lab · Ch 10"
      actions={
        <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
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
        {/* Preset selector */}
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

        {/* Prediction gate */}
        <div
          className="panel-box ch10-lab-anim"
          style={{
            padding: '0.6rem 0.85rem',
            borderColor: prediction !== null ? 'var(--accent-border)' : 'var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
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
              const isTrue = opt.id === preset.truth;
              let btnClass = 'step-btn';
              if (showVerdict && isTrue) btnClass += ' active';
              else if (showVerdict && chosen && !isTrue) btnClass += ' danger-active';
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

        {/* Controls */}
        <div className="panel-box ch10-lab-anim" style={{ padding: '0.55rem 0.85rem' }}>
          <div className="lab-grid-4">
            <label className="slider-control">
              <span className="mono" style={{ fontSize: '0.73rem' }}>
                Mode centers ±μ = ±{modeMu.toFixed(2)}
              </span>
              <input
                type="range"
                min={1.0}
                max={3.0}
                step={0.1}
                value={modeMu}
                onChange={(e) => setModeMu(Number(e.target.value))}
              />
            </label>
            <label className="slider-control">
              <span className="mono" style={{ fontSize: '0.73rem' }}>
                Per-mode std s = {modeStd.toFixed(2)}
              </span>
              <input
                type="range"
                min={0.12}
                max={0.8}
                step={0.02}
                value={modeStd}
                onChange={(e) => setModeStd(Number(e.target.value))}
              />
            </label>

            {presetId === 'forward-tweedie' && (
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.73rem' }}>
                  Diffusion time t = {tForward.toFixed(2)} (ᾱ = {forwardStats.ab.toFixed(3)})
                </span>
                <input
                  type="range"
                  min={0.02}
                  max={1.0}
                  step={0.01}
                  value={tForward}
                  onChange={(e) => setTForward(Number(e.target.value))}
                />
              </label>
            )}

            {presetId === 'sde-vs-ode' && (
              <>
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`step-btn ${sampler === 'ode' ? 'active' : ''}`}
                    onClick={() => setSampler('ode')}
                  >
                    PF-ODE (DDIM η=0)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${sampler === 'sde' ? 'danger-active' : ''}`}
                    onClick={() => setSampler('sde')}
                  >
                    Reverse SDE (η=1)
                  </button>
                </div>
                <label className="slider-control">
                  <span className="mono" style={{ fontSize: '0.73rem' }}>
                    Sampling steps N = {nSteps}
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    step={1}
                    value={nSteps}
                    onChange={(e) => setNSteps(Number(e.target.value))}
                  />
                </label>
              </>
            )}

            {presetId === 'cfg-guidance' && (
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.73rem' }}>
                  Guidance w = {guidanceW.toFixed(1)} {guidanceW === 0 ? '(uncond.)' : guidanceW === 1 ? '(true cond.)' : ''}
                </span>
                <input
                  type="range"
                  min={0}
                  max={8}
                  step={0.5}
                  value={guidanceW}
                  onChange={(e) => setGuidanceW(Number(e.target.value))}
                />
              </label>
            )}

            {presetId === 'flow-reflow' && (
              <>
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`step-btn ${coupling === 'independent' ? 'danger-active' : ''}`}
                    onClick={() => setCoupling('independent')}
                  >
                    1-RF (independent)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${coupling === 'reflow' ? 'active' : ''}`}
                    onClick={() => setCoupling('reflow')}
                  >
                    2-RF (reflowed)
                  </button>
                </div>
                <label className="slider-control">
                  <span className="mono" style={{ fontSize: '0.73rem' }}>
                    Euler steps N = {fmSteps}
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={fmSteps}
                    onChange={(e) => setFmSteps(Number(e.target.value))}
                  />
                </label>
              </>
            )}
          </div>
        </div>

        {/* Metrics row */}
        <div className="panel-box ch10-lab-anim mono" style={{ padding: '0.45rem 0.85rem', fontSize: '0.74rem' }}>
          {presetId === 'forward-tweedie' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem' }}>
              <span>ᾱ_t = {forwardStats.ab.toFixed(4)}</span>
              <span>SNR = ᾱ/(1−ᾱ) = {forwardStats.snr < 0.01 ? forwardStats.snr.toExponential(2) : forwardStats.snr.toFixed(2)}</span>
              <span>max |∇log p_t| = {forwardStats.maxScore.toFixed(2)}</span>
              <span style={{ color: Math.abs(forwardStats.tweedieAtHalf) < modeMu * 0.3 ? 'var(--warn)' : 'var(--ok)' }}>
                E[x₀ | x_t = μ/2] = {forwardStats.tweedieAtHalf.toFixed(3)}
              </span>
            </div>
          )}
          {presetId === 'sde-vs-ode' && samplerStats && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem' }}>
              <span>NFE = {nSteps}</span>
              <span>right-mode fraction = {(samplerStats.stats.fracRight * 100).toFixed(1)}%</span>
              <span style={{ color: Math.abs(samplerStats.stats.stdAvg - modeStd) > 0.1 ? 'var(--danger)' : 'var(--ok)' }}>
                avg per-mode std = {samplerStats.stats.stdAvg.toFixed(3)} (true s = {modeStd.toFixed(2)})
              </span>
              <span style={{ color: samplerStats.stats.valley > 0.03 ? 'var(--danger)' : 'var(--ok)' }}>
                valley leak = {(samplerStats.stats.valley * 100).toFixed(1)}%
              </span>
            </div>
          )}
          {presetId === 'cfg-guidance' && cfgStats && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem' }}>
              <span>target-mode fraction = {(cfgStats.stats.fracRight * 100).toFixed(1)}%</span>
              <span style={{ color: Math.abs(cfgStats.stats.meanRight - modeMu) > 0.12 ? 'var(--danger)' : 'var(--ok)' }}>
                target mean = {cfgStats.stats.meanRight.toFixed(3)} (true +μ = {modeMu.toFixed(2)})
              </span>
              <span style={{ color: Math.abs(cfgStats.stats.stdRight - modeStd) > 0.08 ? 'var(--warn)' : 'var(--ok)' }}>
                target std = {cfgStats.stats.stdRight.toFixed(3)} (true s = {modeStd.toFixed(2)})
              </span>
            </div>
          )}
          {presetId === 'flow-reflow' && fmStats && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem' }}>
              <span>NFE = {fmSteps}</span>
              <span style={{ color: fmStats.endpointErr > 0.1 ? 'var(--danger)' : 'var(--ok)' }}>
                mean |x̂₁(N) − x₁(ODE)| = {fmStats.endpointErr.toFixed(3)}
              </span>
              <span>path curvature (max chord dev) = {fmStats.curvature.toFixed(3)}</span>
              <span style={{ color: fmStats.stats.valley > 0.05 ? 'var(--danger)' : 'var(--ok)' }}>
                between-mode samples = {(fmStats.stats.valley * 100).toFixed(1)}%
              </span>
            </div>
          )}
        </div>

        {/* Visualization */}
        <div className="panel-box ch10-lab-anim" style={{ padding: '0.4rem' }}>
          <svg
            viewBox="0 0 820 250"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label="Diffusion and flow matching simulator panels"
          >
            <rect x="14" y="10" width="388" height="230" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <rect x="416" y="10" width="390" height="230" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" />

            {presetId === 'forward-tweedie' &&
              (() => {
                const peak = Math.max(...forwardStats.pts.map((p) => Math.max(p.pt, p.p0)), 0.2);
                const xMapL = (x: number) => 34 + ((x + X_RANGE) / (2 * X_RANGE)) * 346;
                const yMapL = (d: number) => 198 - (d / (peak * 1.08)) * 150;
                const ptPath = forwardStats.pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xMapL(p.x).toFixed(1)} ${yMapL(p.pt).toFixed(1)}`)
                  .join(' ');
                const p0Path = forwardStats.pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xMapL(p.x).toFixed(1)} ${yMapL(p.p0).toFixed(1)}`)
                  .join(' ');
                const yR = (v: number) => 121 - (Math.max(-X_RANGE, Math.min(X_RANGE, v)) / X_RANGE) * 72;
                const scoreScale = Math.max(1, forwardStats.maxScore / X_RANGE);
                const scorePath = forwardStats.pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${histX(p.x).toFixed(1)} ${yR(p.score / scoreScale).toFixed(1)}`)
                  .join(' ');
                const tweediePath = forwardStats.pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${histX(p.x).toFixed(1)} ${yR(p.x0hat).toFixed(1)}`)
                  .join(' ');
                return (
                  <>
                    <text x="28" y="29" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                      Marginal p_t(x) (solid) vs. data p_0(x) (dashed)
                    </text>
                    <line x1="34" y1="198" x2="380" y2="198" stroke="var(--border-strong)" strokeWidth="1.2" />
                    <path d={p0Path} fill="none" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 2" />
                    <path d={ptPath} fill="none" stroke="var(--accent)" strokeWidth="2.3" />
                    <text x="28" y="218" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      components: N(√ᾱ·(±μ), ᾱs² + 1 − ᾱ) · var = {(forwardStats.ab * modeStd * modeStd + 1 - forwardStats.ab).toFixed(3)}
                    </text>
                    <text x="28" y="232" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      t → 1: p_t → N(0, 1) regardless of data (prior matching)
                    </text>

                    <text x="430" y="29" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                      Score ∇log p_t(x) & Tweedie E[x₀|x_t = x]
                    </text>
                    <line x1="444" y1="121" x2="784" y2="121" stroke="var(--border)" strokeDasharray="3 3" />
                    <line x1={histX(-X_RANGE)} y1={yR(-X_RANGE)} x2={histX(X_RANGE)} y2={yR(X_RANGE)} stroke="var(--text-faint)" strokeDasharray="2 3" />
                    <path d={scorePath} fill="none" stroke="var(--warn)" strokeWidth="1.9" />
                    <path d={tweediePath} fill="none" stroke="var(--purple)" strokeWidth="2.3" />
                    <text x="430" y="218" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      Amber: score{scoreScale > 1 ? ` (÷${scoreScale.toFixed(1)})` : ''} · Purple: E[x₀|x_t] · Dotted: identity
                    </text>
                    <text x="430" y="232" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      E[x₀|x_t] = (x_t + (1−ᾱ)·score) / √ᾱ
                    </text>
                  </>
                );
              })()}

            {presetId === 'sde-vs-ode' && samplerStats && (
              <>
                <text x="28" y="29" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  {sampler === 'ode' ? 'PF-ODE (DDIM η = 0) trajectories' : 'Reverse SDE (ancestral η = 1) trajectories'}
                </text>
                {renderTrajectories(samplerStats.trajs, true, sampler === 'ode' ? 'var(--accent)' : 'var(--danger)')}
                <text x="430" y="29" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                  600 final samples vs. true p_0 (dashed)
                </text>
                {renderHistogram(samplerStats.hist, trueDensity, sampler === 'ode' ? 'var(--accent)' : 'var(--danger)')}
                <text x="430" y="232" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Exact analytic score — all error is discretization error (N = {nSteps})
                </text>
              </>
            )}

            {presetId === 'cfg-guidance' && cfgStats && (
              <>
                <text x="28" y="29" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  Guided DDIM trajectories (w = {guidanceW.toFixed(1)}, 30 steps)
                </text>
                {renderTrajectories(cfgStats.trajs, true, guidanceW > 1.5 ? 'var(--warn)' : 'var(--accent)')}
                <text x="430" y="29" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                  Samples vs. true conditional p(x | c = +μ) (dashed)
                </text>
                {renderHistogram(cfgStats.hist, condDensity, guidanceW > 1.5 ? 'var(--warn)' : 'var(--accent)')}
                <text x="430" y="232" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  ε̃ = ε_u + w(ε_c − ε_u) ⇔ ∇log p(x) + w·∇log p(c|x)
                </text>
              </>
            )}

            {presetId === 'flow-reflow' && fmStats && (
              <>
                <text x="28" y="29" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                  {coupling === 'independent' ? '1-RF Euler paths (marginal velocity)' : '2-RF reflowed straight paths'}
                </text>
                {renderTrajectories(fmStats.trajs, false, coupling === 'independent' ? 'var(--danger)' : 'var(--ok)')}
                <text x="430" y="29" fontSize="9.2" fontWeight="700" fill="var(--purple)">
                  Endpoints x̂₁ after N = {fmSteps} Euler steps vs. p_data
                </text>
                {renderHistogram(fmStats.hist, trueDensity, coupling === 'independent' ? 'var(--danger)' : 'var(--ok)')}
                <text x="430" y="232" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  v(x,t) = (E[x₁|x_t] − x)/(1 − t) · ideal reflow ⇒ 1 step exact
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Narrative & verdict */}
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
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect the curves!'}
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
