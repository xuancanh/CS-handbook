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
  | 'svrg-noise-floor'
  | 'mirror-simplex'
  | 'strict-saddle'
  | 'llm-optimizers-wsd';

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
  '1. Observe Setup',
  '2. Trace Dynamics',
  '3. Explain & Verdict',
];

const PRESETS: Record<PresetId, LabPreset> = {
  'svrg-noise-floor': {
    id: 'svrg-noise-floor',
    shortLabel: '1. SVRG vs. SGD Noise Floor',
    title: 'Stochastic Variance Reduction (SVRG) vs. Mini-Batch SGD Noise Floor',
    subtitle:
      'f(x) = ½(f₁(x) + f₂(x)),  f₁(x) = 0.75(x − 2)²,  f₂(x) = 0.25(x + 6)²  (x* = 0, σ*² = 9.0)',
    predictionPrompt:
      'Starting at x₀ = 2.5 with constant step size η = 0.25, why does Stochastic Gradient Descent (SGD) fail to reach x* = 0 while Stochastic Variance Reduced Gradient (SVRG) converges linearly?',
    options: [
      {
        id: 'svrg-anchor',
        label: 'SVRG’s anchor snapshot x̃ cancels ∇fᵢ(x*) ≠ 0 variance so update noise → 0 as xₜ, x̃ → x*',
      },
      {
        id: 'sgd-lr-zero',
        label: 'SGD only stalls because η = 0.25 exceeds the 2/L stability threshold and diverges to ∞',
      },
      {
        id: 'svrg-hessian',
        label: 'SVRG computes the exact inverse Hessian H⁻¹ every inner step to take Newton jumps',
      },
    ],
    truth: 'svrg-anchor',
    stepSummaries: [
      'Inspect the 2-component finite sum f(x) = ½(f₁(x)+f₂(x)): at the true optimum x* = 0, ∇f(0) = 0, yet ∇f₁(0) = −3 and ∇f₂(0) = +3! Predict how constant-step SGD and SVRG behave from x₀ = 2.5.',
      'Epoch 1 (t = 0..4): SGD takes raw ∇fᵢ(xₜ), while SVRG saves full-gradient snapshot ∇f(x̃) = 2.5 at x̃ = 2.5 and uses the unbiased control variate vₜ = ∇fᵢ(xₜ) − ∇fᵢ(x̃) + ∇f(x̃).',
      'Across Epochs 2–3 (t = 5..12): SGD bounces inside the noise ball (swinging from −0.717 at t=11 to +0.302 at t=12) because ∇fᵢ(0) = ±3 kicks it away from x* = 0. SVRG refreshes x̃ every m = 4 steps, driving anchor variance proxy from 9.0 down to 0.025!',
      'Variance-Reduced Linear Convergence: SVRG restores O((n + κ) log(1/ε)) convergence without decaying η to zero, whereas constant-step SGD stalls in an O(ησ*²) noise ball.',
    ],
    verdictSummary:
      'At t=12: SGD bounces across zero (x₁₁ = −0.717, x₁₂ = +0.302), while SVRG converges smoothly to x₁₂ = +0.072 (anchor variance proxy 0.025).',
    isOkVerdict: true,
  },
  'mirror-simplex': {
    id: 'mirror-simplex',
    shortLabel: '2. Mirror Descent (KL) vs. PGD',
    title: 'Mirror Descent (KL Divergence) vs. Euclidean Projected GD on Δ₃',
    subtitle:
      'min_{p ∈ Δ₃} ⟨g, p⟩  with loss g = (0.1, 1.2, 2.8),  p₀ = (0.30, 0.35, 0.35),  optimal vertex e₁ = (1, 0, 0)',
    predictionPrompt:
      'Comparing Euclidean Projected Gradient Descent (PGD) against Kullback–Leibler (KL) Mirror Descent (Exponentiated Gradient) on the probability simplex Δ_d, what distinguishes their geometry and dimension scaling?',
    options: [
      {
        id: 'pgd-faster',
        label: 'Euclidean PGD stays strictly positive (pᵢ > 0) and scales as O(√(ln d)), beating KL Mirror Descent',
      },
      {
        id: 'kl-interior',
        label: 'KL Mirror Descent updates multiplicatively inside Δ_d (pᵢ > 0) and achieves O(√(T ln d)) vs. PGD’s O(√(dT))',
      },
      {
        id: 'both-identical',
        label: 'Both methods produce identical trajectories because Δ₃ is convex and smooth',
      },
    ],
    truth: 'kl-interior',
    stepSummaries: [
      'Inspect the 3-category probability simplex Δ₃ starting at p₀ = (0.30, 0.35, 0.35) under loss g = (0.1, 1.2, 2.8). Predict how Euclidean PGD vs. KL Mirror Descent moves toward e₁ = (1, 0, 0).',
      'Step 1–2 comparison: PGD (η = 0.15) steps raw to (0.285, 0.170, −0.070), shifting onto (0.490, 0.375, 0.135) at t=1 and hard-clipping p₃ = 0 on step 2 (0.640, 0.360, 0.000)! KL Mirror Descent (η = 0.5) rescales multiplicatively pᵢ ∝ pᵢ exp(−ηgᵢ), staying strictly positive.',
      'After 6 steps: PGD slides piecewise along the boundary edge p₃ = 0 to (0.970, 0.030, 0.000), while KL Mirror Descent follows a smooth interior exponential-family curve to p₆ = (0.958, 0.041, 0.0003).',
      'Bregman Geometry Wins in High Dimensions: KL Mirror Descent matches the ℓ₁/simplex geometry, shrinking the dimension penalty from √d (PGD) to √(ln d) — e.g., 223.6× vs. 3.29× at d = 50,000 tokens!',
    ],
    verdictSummary:
      'PGD clips p₃ = 0 on step 2 and scales as √d; KL Mirror Descent stays interior via exp(−ηg) and scales as √(ln d).',
    isOkVerdict: true,
  },
  'strict-saddle': {
    id: 'strict-saddle',
    shortLabel: '3. Strict-Saddle Escape',
    title: 'Deterministic GD Trap vs. Perturbed SGD Escape at a Strict Saddle',
    subtitle:
      'f(x₁, x₂) = ½x₁² − ½x₂² + ¼x₂⁴  from near-stable manifold x₀ = (1.60, 0.00)  (saddle (0,0), minima (0, ±1))',
    predictionPrompt:
      'Initialized on the stable ridge x₀ = (1.60, 0.00) of f(x₁, x₂) = ½x₁² − ½x₂² + ¼x₂⁴ where λ_min(∇²f(0,0)) = −1 < 0, what happens to Deterministic GD vs. Perturbed SGD?',
    options: [
      {
        id: 'gd-trapped-psgd-escapes',
        label: 'Deterministic GD stalls forever at saddle (0, 0) (‖∇f‖ → 0), while Perturbed SGD’s noise kick escapes exponentially to (0, 1)',
      },
      {
        id: 'gd-escapes-alone',
        label: 'Deterministic GD automatically curves off x₂ = 0 toward (0, 1) because λ_min = −1 < 0',
      },
      {
        id: 'both-converge-saddle',
        label: 'Both algorithms converge to (0, 0) because First-Order Stationary Points (FOSP) attract all perturbations',
      },
    ],
    truth: 'gd-trapped-psgd-escapes',
    stepSummaries: [
      'Inspect the contour landscape of f(x₁, x₂) = ½x₁² − ½x₂² + ¼x₂⁴: (0, 0) is a strict saddle (λ₁ = +1, λ₂ = −1), while (0, ±1) are true global minima (f = −0.25). Predict how GD and Perturbed SGD behave from (1.60, 0.00).',
      'First 10 steps (η = 0.25): Both trajectories slide along the x₂ = 0 stable valley toward (0, 0). At step 10, Deterministic GD reaches (0.090, 0.000) with ‖∇f‖ = 0.090 — trapped on the measure-zero ridge!',
      'Perturbation Trigger (Step 10): Perturbed SGD detects ‖∇f‖ ≤ 0.15 and injects small isotropic ball noise ξ = (0, 0.12) before step 10. Negative curvature λ₂ = −1 amplifies x₂ by ~1.25× per step until curvature bends into (0, 1), reaching (0.003, 0.956) at t=22!',
      'Strict-Saddle Guarantee: Deterministic GD can stall for Ω(exp(d)) steps near saddles, whereas Perturbed SGD escapes every strict saddle (λ_min ≤ −γ) in polynomial time O(polylog(d)/ε²), reaching an (ε, γ)-Second-Order Stationary Point (SOSP).',
    ],
    verdictSummary:
      'At t=22: Deterministic GD stalls at f = 0.000 (strict saddle); Perturbed SGD escapes via λ_min = −1 to (0.003, 0.956) at f = −0.248 (near −0.250).',
    isOkVerdict: true,
  },
  'llm-optimizers-wsd': {
    id: 'llm-optimizers-wsd',
    shortLabel: '4. WSD, Lion/Muon & ZeRO-1',
    title: '2024–2026 LLM Stack: Warmup–Stable–Decay (WSD) & ZeRO-1 Memory Sizing',
    subtitle:
      '7B-parameter Transformer (Ψ = 7×10⁹) in BF16 mixed precision on 8× 80 GB H100 GPUs (N_DP = 8)',
    predictionPrompt:
      'A 7B Large Language Model (LLM) in BF16 mixed precision uses 16Ψ = 112 GB total under AdamW (OOM per GPU under standard DDP!). How do Zero Redundancy Optimizer Stage 1 (ZeRO-1) and 1×-state optimizers (Lion / Muon) change per-GPU memory?',
    options: [
      {
        id: 'zero1-shards-opt',
        label: 'ZeRO-1 shards the 12Ψ FP32 optimizer/master state across 8 GPUs (112 → 38.5 GB); Lion/Muon cut momentum state 2× (→ 35.0 GB)',
      },
      {
        id: 'zero1-no-effect',
        label: 'ZeRO-1 only shards activations, so AdamW still requires 112 GB per GPU unless gradients are dropped',
      },
      {
        id: 'lion-needs-3x',
        label: 'Lion and Muon require 3× FP32 state buffers (24Ψ), increasing memory compared to AdamW',
      },
    ],
    truth: 'zero1-shards-opt',
    stepSummaries: [
      'Inspect the 7B BF16 mixed-precision memory budget (Ψ = 7B): 2Ψ BF16 weights (14 GB) + 2Ψ BF16 grads (14 GB) + 4Ψ FP32 master weights (28 GB) + 8Ψ FP32 AdamW (m, v) (56 GB) = 112 GB (> 80 GB H100 limit!).',
      'Compare Learning Rate Schedules: Cosine decay locks you into a fixed token horizon T_max, whereas Warmup–Stable–Decay (WSD) holds a constant plateau LR so any checkpoint can branch into rapid cooldown annealing!',
      'Apply ZeRO-1 across N_DP = 8 GPUs: weights + grads remain replicated (28 GB), while the 12Ψ FP32 optimizer + master weights (84 GB) shard 8-ways to 10.5 GB/GPU (total 38.5 GB). Switching to Lion or Muon halves momentum state from 8Ψ to 4Ψ → 35.0 GB/GPU and 2× smaller checkpoints!',
      'Staff Architecture Sizing: ZeRO-1 eliminates optimizer redundancy without extra weight AllGather communication, while WSD + 1×-state optimizers (Muon/Lion) unlock flexible continual pretraining and lower checkpoint/PCIe overhead.',
    ],
    verdictSummary:
      'DDP AdamW = 112 GB (OOM) → ZeRO-1 AdamW = 38.5 GB/GPU → ZeRO-1 Lion/Muon = 35.0 GB/GPU (50% less optimizer state).',
    isOkVerdict: true,
  },
};

function computeSvrgVsSgd() {
  const eta = 0.25;
  const seq = [0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];
  const grad1 = (x: number) => 1.5 * (x - 2);
  const grad2 = (x: number) => 0.5 * (x + 6);
  const fullGrad = (x: number) => x;
  const sampleGrad = (idx: number, x: number) => (idx === 0 ? grad1(x) : grad2(x));

  const sgd: Array<{ t: number; x: number; err: number }> = [{ t: 0, x: 2.5, err: 2.5 }];
  const svrg: Array<{ t: number; x: number; err: number; varProxy: number }> = [
    { t: 0, x: 2.5, err: 2.5, varProxy: 9.0 },
  ];

  let xs = 2.5;
  let xv = 2.5;
  let anchor = 2.5;
  let anchorGrad = fullGrad(anchor);

  for (let t = 1; t <= 12; t++) {
    const idx = seq[t - 1];
    xs = xs - eta * sampleGrad(idx, xs);
    sgd.push({ t, x: xs, err: Math.abs(xs) });

    if ((t - 1) % 4 === 0 && t > 1) {
      anchor = xv;
      anchorGrad = fullGrad(anchor);
    }
    const v = sampleGrad(idx, xv) - sampleGrad(idx, anchor) + anchorGrad;
    xv = xv - eta * v;
    const varProxy = 0.5 * ((grad1(xv) - grad1(anchor)) ** 2 + (grad2(xv) - grad2(anchor)) ** 2);
    svrg.push({ t, x: xv, err: Math.abs(xv), varProxy: Math.max(varProxy, 0.004) });
  }
  return { sgd, svrg };
}

function projectSimplex3(v: [number, number, number]): [number, number, number] {
  const sorted = [...v].sort((a, b) => b - a);
  let tmpsum = 0;
  let tmax = 0;
  for (let i = 0; i < 3; i++) {
    tmpsum += sorted[i];
    const t = (tmpsum - 1) / (i + 1);
    if (i < 2 && t >= sorted[i + 1]) {
      tmax = t;
      break;
    }
    if (i === 2) tmax = t;
  }
  return [
    Math.max(0, v[0] - tmax),
    Math.max(0, v[1] - tmax),
    Math.max(0, v[2] - tmax),
  ];
}

function computeMirrorVsPgd() {
  const g: [number, number, number] = [0.1, 1.2, 2.8];
  const p0: [number, number, number] = [0.3, 0.35, 0.35];
  const pgd: Array<[number, number, number]> = [p0];
  const kl: Array<[number, number, number]> = [p0];

  let curPgd: [number, number, number] = [...p0];
  let curKl: [number, number, number] = [...p0];
  for (let t = 1; t <= 6; t++) {
    curPgd = projectSimplex3([
      curPgd[0] - 0.15 * g[0],
      curPgd[1] - 0.15 * g[1],
      curPgd[2] - 0.15 * g[2],
    ]);
    pgd.push(curPgd);

    const w0 = curKl[0] * Math.exp(-0.5 * g[0]);
    const w1 = curKl[1] * Math.exp(-0.5 * g[1]);
    const w2 = curKl[2] * Math.exp(-0.5 * g[2]);
    const z = w0 + w1 + w2;
    curKl = [w0 / z, w1 / z, w2 / z];
    kl.push(curKl);
  }
  return { pgd, kl };
}

function computeSaddleEscape() {
  const eta = 0.25;
  const gd: Array<[number, number]> = [[1.6, 0.0]];
  const psgd: Array<[number, number]> = [[1.6, 0.0]];

  let gx1 = 1.6;
  let gx2 = 0.0;
  let px1 = 1.6;
  let px2 = 0.0;

  for (let t = 1; t <= 22; t++) {
    // Deterministic GD
    gx1 = gx1 - eta * gx1;
    gx2 = gx2 - eta * (-gx2 + gx2 ** 3);
    gd.push([gx1, gx2]);

    // Perturbed SGD: injects isotropic kick when ||grad|| <= 0.15 at t = 10
    if (t === 10) {
      px2 += 0.12;
    }
    px1 = px1 - eta * px1;
    px2 = px2 - eta * (-px2 + px2 ** 3);
    psgd.push([px1, px2]);
  }
  return { gd, psgd };
}

const SVRG_DATA = computeSvrgVsSgd();
const SIMPLEX_DATA = computeMirrorVsPgd();
const SADDLE_DATA = computeSaddleEscape();

export function SvrgMirrorAndNonConvexLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('svrg-noise-floor');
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
        '.svrg-anim-target',
        { opacity: 0.45, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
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
      title="Interactive Lab: SVRG Variance Reduction, Mirror Descent & Non-Convex Frontier"
      badge="Step-0 POE · Stochastic & Non-Convex"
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

        {/* Step Navigation Pills */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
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
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.28rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => {
              const chosen = prediction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${chosen ? 'primary' : ''}`}
                  style={{ fontSize: '0.75rem', padding: '0.26rem 0.55rem' }}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
            {prediction !== null && !showVerdict && (
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)', marginLeft: 'auto' }}>
                Locked — click Next to observe!
              </span>
            )}
          </div>
        </div>

        {/* Interactive SVG Stage */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem', background: 'var(--bg-code)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
            <strong style={{ fontSize: '0.86rem' }}>{preset.title}</strong>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <svg
            viewBox="0 0 820 278"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            <rect x="8" y="8" width="486" height="262" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect x="506" y="8" width="306" height="262" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />

            {/* PRESET 1: SVRG VS SGD NOISE FLOOR */}
            {presetId === 'svrg-noise-floor' && (() => {
              const mapT = (t: number) => 64 + t * 33;
              const mapLogE = (err: number) => {
                const l = Math.log10(Math.max(err, 0.02));
                const minL = Math.log10(0.02);
                const maxL = Math.log10(3.5);
                return 240 - ((l - minL) / (maxL - minL)) * 175;
              };
              const maxT = showStep2 ? 12 : showStep1 ? 4 : 0;
              const visSgd = SVRG_DATA.sgd.slice(0, maxT + 1);
              const visSvrg = SVRG_DATA.svrg.slice(0, maxT + 1);
              const sgdPts = visSgd.map((d) => `${mapT(d.t)},${mapLogE(d.err).toFixed(1)}`).join(' ');
              const svrgPts = visSvrg.map((d) => `${mapT(d.t)},${mapLogE(d.err).toFixed(1)}`).join(' ');
              const lastSgd = visSgd[visSgd.length - 1];
              const lastSvrg = visSvrg[visSvrg.length - 1];

              return (
                <>
                  <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Parameter Error |xₜ − x*| (Log₁₀ Scale) across 12 Steps
                  </text>
                  <line x1="56" y1="240" x2="472" y2="240" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="64" y1="54" x2="64" y2="246" stroke="var(--border-strong)" strokeWidth="1.2" />

                  {[1.0, 0.1, 0.03].map((v) => (
                    <g key={v}>
                      <line x1="64" y1={mapLogE(v)} x2="470" y2={mapLogE(v)} stroke="var(--border)" strokeDasharray="4 3" />
                      <text x="54" y={mapLogE(v) + 4} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {v}
                      </text>
                    </g>
                  ))}

                  {/* Noise floor shaded band */}
                  <rect x="64" y={mapLogE(0.85)} width="406" height={mapLogE(0.25) - mapLogE(0.85)} fill="var(--danger-soft)" opacity="0.55" />
                  <text x="466" y={mapLogE(0.75) + 12} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                    SGD O(ησ*²) noise floor
                  </text>

                  {/* Snapshot vertical lines at t=0,4,8 */}
                  {[0, 4, 8].map((t) => (
                    <g key={`ep-${t}`}>
                      <line x1={mapT(t)} y1="54" x2={mapT(t)} y2="240" stroke="var(--accent-border)" strokeDasharray="3 3" />
                      <text x={mapT(t)} y="256" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                        t={t} (x̃)
                      </text>
                    </g>
                  ))}
                  <text x={mapT(12)} y="256" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    t=12
                  </text>

                  {maxT > 0 && (
                    <g className="svrg-anim-target">
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.2" points={sgdPts} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={svrgPts} />
                    </g>
                  )}

                  {visSgd.map((d) => (
                    <circle key={`s-${d.t}`} cx={mapT(d.t)} cy={mapLogE(d.err)} r="3.2" fill="var(--danger)" />
                  ))}
                  {visSvrg.map((d) => (
                    <circle key={`v-${d.t}`} cx={mapT(d.t)} cy={mapLogE(d.err)} r="3.5" fill="var(--ok)" />
                  ))}

                  <text x={mapT(0) + 8} y={mapLogE(2.5) - 6} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    x₀ = 2.5
                  </text>
                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <text x={mapT(12) - 8} y={mapLogE(lastSgd.err) - 10} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        SGD: {lastSgd.err.toFixed(3)}
                      </text>
                      <text x={mapT(12) - 8} y={mapLogE(lastSvrg.err) - 8} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        SVRG: {lastSvrg.err.toFixed(3)}
                      </text>
                    </g>
                  )}

                  {/* Right panel: Anchor Variance Breakdown */}
                  <text x="524" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Control Variate &amp; Estimator Variance
                  </text>

                  <rect x="522" y="46" width="274" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                  <text x="534" y="64" fontSize="9.5" fontWeight="700" fill="var(--danger)">
                    Mini-Batch SGD: gₜ = ∇fᵢ(xₜ)
                  </text>
                  <text x="534" y="81" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    At x*=0: ∇f₁(0)=−3, ∇f₂(0)=+3 ⇒ σ*² = 9.0
                  </text>
                  <text x="534" y="98" fontSize="8.9" fill="var(--text-muted)">
                    Variance never decays even when xₜ = x*.
                  </text>

                  <rect x="522" y="120" width="274" height="72" rx="7" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="534" y="138" fontSize="9.5" fontWeight="700" fill={showStep1 ? 'var(--ok)' : 'var(--text)'}>
                    SVRG: vₜ = ∇fᵢ(xₜ) − ∇fᵢ(x̃) + ∇f(x̃)
                  </text>
                  <text x="534" y="155" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    E[vₜ] = ∇f(xₜ) (exact unbiased!)
                  </text>
                  <text x="534" y="172" fontSize="8.9" fill="var(--text-muted)">
                    Current anchor proxy Var: {lastSvrg.varProxy.toFixed(3)}
                  </text>
                  <text x="534" y="185" fontSize="8.8" fill="var(--ok)">
                    Epoch snapshots shrink noise to 0 linearly!
                  </text>

                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <rect x="522" y="202" width="274" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="534" y="221" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Epoch Cost: n + 2m grads per epoch
                      </text>
                      <text x="534" y="239" fontSize="8.9" fill="var(--text)">
                        Restores O((n + κ) log 1/ε) vs. SGD O(1/ε)!
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 2: MIRROR DESCENT KL VS PGD */}
            {presetId === 'mirror-simplex' && (() => {
              // Barycentric equilateral triangle inside left box
              // e1 = (1,0,0) top, e2 = (0,1,0) bottom-left, e3 = (0,0,1) bottom-right
              const v1: [number, number] = [250, 56];
              const v2: [number, number] = [105, 240];
              const v3: [number, number] = [395, 240];
              const toXY = (p: [number, number, number]): [number, number] => [
                p[0] * v1[0] + p[1] * v2[0] + p[2] * v3[0],
                p[0] * v1[1] + p[1] * v2[1] + p[2] * v3[1],
              ];
              const maxShow = showStep2 ? 6 : showStep1 ? 1 : 0;
              const visPgd = SIMPLEX_DATA.pgd.slice(0, maxShow + 1).map(toXY);
              const visKl = SIMPLEX_DATA.kl.slice(0, maxShow + 1).map(toXY);
              const pgdPts = visPgd.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
              const klPts = visKl.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
              const p0xy = toXY(SIMPLEX_DATA.pgd[0]);

              return (
                <>
                  <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Simplex Δ₃ Trajectory: Euclidean PGD vs. KL Mirror Descent
                  </text>
                  <polygon
                    points={`${v1[0]},${v1[1]} ${v2[0]},${v2[1]} ${v3[0]},${v3[1]}`}
                    fill="var(--bg-subtle)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.8"
                  />
                  <text x={v1[0]} y={v1[1] - 9} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    e₁ = (1, 0, 0) [Optimum]
                  </text>
                  <text x={v2[0] - 8} y={v2[1] + 15} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    e₂ = (0, 1, 0)
                  </text>
                  <text x={v3[0] + 8} y={v3[1] + 15} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    e₃ = (0, 0, 1)
                  </text>

                  {/* Edge label p3 = 0 */}
                  <text x="162" y="138" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Boundary p₃ = 0
                  </text>

                  {maxShow > 0 && (
                    <g className="svrg-anim-target">
                      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.3" points={pgdPts} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={klPts} />
                    </g>
                  )}

                  {visPgd.map(([x, y], i) => (
                    <circle key={`pg-${i}`} cx={x} cy={y} r="3.4" fill="var(--warn)" />
                  ))}
                  {visKl.map(([x, y], i) => (
                    <circle key={`kl-${i}`} cx={x} cy={y} r="3.6" fill="var(--ok)" />
                  ))}

                  <circle cx={p0xy[0]} cy={p0xy[1]} r="5" fill="var(--accent)" />
                  <text x={p0xy[0] + 10} y={p0xy[1] + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    p₀
                  </text>

                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <text x={visPgd[2][0] - 8} y={visPgd[2][1] + 4} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
                        PGD clips p₃=0 (t=2)
                      </text>
                    </g>
                  )}

                  {/* Right Panel: Geometry & Dimension Scaling */}
                  <text x="524" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Bregman Geometry &amp; Dimension Scaling
                  </text>

                  <rect x="522" y="46" width="274" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
                  <text x="534" y="64" fontSize="9.5" fontWeight="700" fill="var(--warn)">
                    Euclidean PGD (ψ(p) = ½‖p‖₂²):
                  </text>
                  <text x="534" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    t=1: (0.49,0.38,0.14); clips p₃ at t=2
                  </text>
                  <text x="534" y="98" fontSize="8.9" fill="var(--text-muted)">
                    Regret under ‖·‖₂ scales with O(√(d T)).
                  </text>

                  <rect x="522" y="120" width="274" height="72" rx="7" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="534" y="138" fontSize="9.5" fontWeight="700" fill={showStep1 ? 'var(--ok)' : 'var(--text)'}>
                    KL Mirror Descent (ψ(p) = ∑ pᵢ ln pᵢ):
                  </text>
                  <text x="534" y="155" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    pᵢ ← pᵢ exp(−η gᵢ) / Z  (always &gt; 0)
                  </text>
                  <text x="534" y="172" fontSize="8.9" fill="var(--text-muted)">
                    Regret scales as O(√(T ln d)) — near-free in d!
                  </text>
                  <text x="534" y="185" fontSize="8.8" fill="var(--ok)">
                    Step 6: p₆ = (0.958, 0.041, 0.0003)
                  </text>

                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <rect x="522" y="202" width="274" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="534" y="221" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        At d = 50,000 LLM vocab tokens:
                      </text>
                      <text x="534" y="239" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
                        √d = 223.6  vs.  √(ln d) = 3.29 (68× smaller!)
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 3: STRICT SADDLE ESCAPE */}
            {presetId === 'strict-saddle' && (() => {
              const mapX1 = (x1: number) => 250 + x1 * 120;
              const mapX2 = (x2: number) => 152 - x2 * 82;
              const maxShow = showStep2 ? 22 : showStep1 ? 10 : 0;
              const visGd = SADDLE_DATA.gd.slice(0, maxShow + 1);
              const visPsgd = SADDLE_DATA.psgd.slice(0, maxShow + 1);
              const gdPts = visGd.map(([x, y]) => `${mapX1(x).toFixed(1)},${mapX2(y).toFixed(1)}`).join(' ');
              const psgdPts = visPsgd.map(([x, y]) => `${mapX1(x).toFixed(1)},${mapX2(y).toFixed(1)}`).join(' ');
              const lastGd = visGd[visGd.length - 1];
              const lastPsgd = visPsgd[visPsgd.length - 1];

              return (
                <>
                  <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    2D Strict Saddle f(x₁, x₂) = ½x₁² − ½x₂² + ¼x₂⁴
                  </text>
                  {/* Axes */}
                  <line x1="48" y1={mapX2(0)} x2="472" y2={mapX2(0)} stroke="var(--danger-border)" strokeWidth="1.6" strokeDasharray="5 3" />
                  <line x1={mapX1(0)} y1="48" x2={mapX1(0)} y2="256" stroke="var(--border-strong)" strokeWidth="1.2" />

                  <text x="468" y={mapX2(0) + 14} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Stable manifold x₂ = 0 (trap!)
                  </text>
                  <text x={mapX1(0) + 8} y="56" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Unstable x₂ axis (λ₂ = −1)
                  </text>

                  {/* Global minima at (0, +1) and (0, -1) */}
                  <circle cx={mapX1(0)} cy={mapX2(1)} r="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                  <text x={mapX1(0) + 10} y={mapX2(1) + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    (0, +1) Min (f=−0.25)
                  </text>
                  <circle cx={mapX1(0)} cy={mapX2(-1)} r="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                  <text x={mapX1(0) + 10} y={mapX2(-1) + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    (0, −1) Min (f=−0.25)
                  </text>

                  {/* Strict Saddle at (0, 0) */}
                  <circle cx={mapX1(0)} cy={mapX2(0)} r="5.5" fill="var(--warn)" />
                  <text x={mapX1(0) - 8} y={mapX2(0) - 9} textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Saddle (0, 0)
                  </text>

                  {maxShow > 0 && (
                    <g className="svrg-anim-target">
                      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.3" points={gdPts} />
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={psgdPts} />
                    </g>
                  )}

                  {/* Start x0 = (1.6, 0) */}
                  <circle cx={mapX1(1.6)} cy={mapX2(0)} r="5" fill="var(--accent)" />
                  <text x={mapX1(1.6) - 6} y={mapX2(0) - 10} textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    x₀ = (1.6, 0)
                  </text>

                  {showStep1 && (
                    <circle cx={mapX1(visPsgd[10][0])} cy={mapX2(visPsgd[10][1])} r="4.5" fill="var(--purple)" />
                  )}
                  {showStep1 && (
                    <text x={mapX1(visPsgd[10][0]) + 8} y={mapX2(visPsgd[10][1]) - 8} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                      t=10: +ξ kick
                    </text>
                  )}

                  {/* Right Panel: Hessian Eigenvalues & Escape Dynamics */}
                  <text x="524" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Stationarity &amp; Saddle Escape Rate
                  </text>

                  <rect x="522" y="46" width="274" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
                  <text x="534" y="64" fontSize="9.5" fontWeight="700" fill="var(--danger)">
                    Deterministic GD (t={maxShow}):
                  </text>
                  <text x="534" y="81" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    x = ({lastGd[0].toFixed(3)}, {lastGd[1].toFixed(3)})
                  </text>
                  <text x="534" y="98" fontSize="8.9" fill="var(--text-muted)">
                    ε-FOSP only: stalls on ridge x₂ = 0!
                  </text>

                  <rect x="522" y="120" width="274" height="72" rx="7" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="534" y="138" fontSize="9.5" fontWeight="700" fill={showStep1 ? 'var(--ok)' : 'var(--text)'}>
                    Perturbed SGD (t={maxShow}):
                  </text>
                  <text x="534" y="155" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    x = ({lastPsgd[0].toFixed(3)}, {lastPsgd[1].toFixed(3)})
                  </text>
                  <text x="534" y="172" fontSize="8.9" fill="var(--text-muted)">
                    Noise ξ triggers (1 + η|λ_min|)^k = 1.25^k escape!
                  </text>
                  <text x="534" y="185" fontSize="8.8" fill="var(--ok)">
                    Finds (ε, γ)-SOSP in O(polylog d) steps.
                  </text>

                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <rect x="522" y="202" width="274" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="534" y="221" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Final Objective Gap:
                      </text>
                      <text x="534" y="239" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
                        GD f = {(0.5 * lastGd[0] ** 2 - 0.5 * lastGd[1] ** 2 + 0.25 * lastGd[1] ** 4).toFixed(3)} vs. PSGD f = {(0.5 * lastPsgd[0] ** 2 - 0.5 * lastPsgd[1] ** 2 + 0.25 * lastPsgd[1] ** 4).toFixed(3)}
                      </text>
                    </g>
                  )}
                </>
              );
            })()}

            {/* PRESET 4: WSD SCHEDULE & ZERO-1 MEMORY */}
            {presetId === 'llm-optimizers-wsd' && (() => {
              // Left panel: Cosine vs WSD learning rate curve
              const mapS = (s: number) => 60 + s * 395;
              const mapLr = (lr: number) => 228 - lr * 145;
              const cosPts = Array.from({ length: 21 }, (_, i) => {
                const s = i / 20;
                const lr = s < 0.1 ? s / 0.1 : 0.5 * (1 + Math.cos((Math.PI * (s - 0.1)) / 0.9));
                return `${mapS(s).toFixed(1)},${mapLr(lr).toFixed(1)}`;
              }).join(' ');
              const wsdPts = `${mapS(0)},${mapLr(0)} ${mapS(0.1)},${mapLr(1)} ${mapS(0.8)},${mapLr(1)} ${mapS(1.0)},${mapLr(0.05)}`;
              const wsdBranch = `${mapS(0.55)},${mapLr(1)} ${mapS(0.75)},${mapLr(0.05)}`;

              return (
                <>
                  <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    Learning Rate Schedules: Fixed Cosine vs. Warmup–Stable–Decay (WSD)
                  </text>
                  <line x1="56" y1={mapLr(0)} x2="466" y2={mapLr(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
                  <line x1="60" y1="54" x2="60" y2="236" stroke="var(--border-strong)" strokeWidth="1.2" />

                  <text x="48" y={mapLr(1) + 4} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">η_max</text>
                  <text x="48" y={mapLr(0) + 4} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                  <text x={mapS(0.1)} y="246" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Warmup</text>
                  <text x={mapS(0.45)} y="246" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">Stable Plateau (Anytime!)</text>
                  <text x={mapS(0.9)} y="246" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Decay</text>

                  <polyline fill="none" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="5 3" points={cosPts} />
                  {showStep1 && (
                    <g className="svrg-anim-target">
                      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={wsdPts} />
                      <polyline fill="none" stroke="var(--purple)" strokeWidth="2.1" strokeDasharray="4 3" points={wsdBranch} />
                      <circle cx={mapS(0.55)} cy={mapLr(1)} r="4" fill="var(--purple)" />
                      <text x={mapS(0.55)} y={mapLr(1) - 10} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                        Branch decay anytime!
                      </text>
                    </g>
                  )}

                  <text x={mapS(0.32)} y={mapLr(0.75)} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Cosine (locked horizon T_max)
                  </text>

                  {/* Right Panel: Per-GPU Memory Sizing (7B on 8x 80GB H100) */}
                  <text x="524" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                    7B LLM Memory / GPU (8× 80 GB H100)
                  </text>

                  {/* 80 GB line */}
                  <line x1="522" y1="74" x2="792" y2="74" stroke="var(--border)" />
                  <text x="524" y="54" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    1. Standard DDP AdamW: 112.0 GB (OOM &gt; 80 GB!)
                  </text>
                  <rect x="524" y="60" width="260" height="14" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />

                  {showStep2 && (
                    <g className="svrg-anim-target">
                      <text x="524" y="102" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                        2. ZeRO-1 AdamW (N_DP=8): 38.5 GB / GPU
                      </text>
                      {/* 28 GB replicated + 10.5 GB sharded */}
                      <rect x="524" y="108" width="65" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
                      <rect x="591" y="108" width="25" height="14" rx="2" fill="var(--purple-soft)" stroke="var(--purple)" />
                      <text x="624" y="119" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        28G W+G + 10.5G FP32/8
                      </text>

                      <text x="524" y="148" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        3. ZeRO-1 Lion / Muon (1× m): 35.0 GB / GPU
                      </text>
                      <rect x="524" y="154" width="65" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
                      <rect x="591" y="154" width="16" height="14" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" />
                      <text x="615" y="165" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                        28G W+G + 7.0G (2× less opt!)
                      </text>

                      <rect x="522" y="186" width="274" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="534" y="205" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Cluster Optimizer State (7B):
                      </text>
                      <text x="534" y="223" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
                        AdamW (m, v): 56 GB  |  Lion/Muon (m): 28 GB
                      </text>
                      <text x="534" y="240" fontSize="8.7" fill="var(--text-muted)">
                        Sharding via ZeRO-1 + 1× state cuts ckpt I/O by 2×.
                      </text>
                    </g>
                  )}
                </>
              );
            })()}
          </svg>
        </div>

        {/* Step Narrative & POE Verdict Banner */}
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
                      : `Your prediction (${chosenOptionLabel}) differed`}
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
