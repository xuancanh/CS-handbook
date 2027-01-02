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

type PresetId = 'rlhf-goodhart' | 'dpo-variants' | 'grpo-rlvr' | 'hallucination-abstention';
type PrefMethod = 'dpo' | 'ipo' | 'simpo' | 'kto';
type GrpoVariant = 'vanilla' | 'length-hack' | 'dr-grpo';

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
  'rlhf-goodhart': {
    id: 'rlhf-goodhart',
    shortLabel: '1. RLHF KL & Goodhart',
    title: 'KL-Regularized Policy π*_β & Reward Over-Optimization (Gao et al. 2023)',
    subtitle: 'Exact Gibbs tilt π*(y|x) ∝ π_ref(y|x)·exp(r_proxy(x,y)/β) vs. gold utility',
    predictionPrompt:
      'As RLHF pushes the policy further from π_ref (larger KL distance d = √KL, driven by small β), what happens to proxy reward R_proxy(d) versus true gold reward R_gold(d)?',
    options: [
      { id: 'both-up', label: 'Both R_proxy and R_gold climb monotonically until hitting the base model ceiling' },
      { id: 'diverge', label: 'R_proxy keeps rising linearly in d while R_gold peaks and then collapses (Goodhart)' },
      { id: 'kl-zero', label: 'Smaller β pins the policy closer to π_ref, keeping KL near zero' },
    ],
    truth: 'diverge',
    stepSummaries: [
      'Adjust KL temperature β and proxy-exploitation strength γ. Predict how probability mass shifts across the 4 candidate completions.',
      'Closed-form RLHF optimum π*_β(y|x) = π_ref(y|x)·exp(r_proxy/β)/Z(x) exponentially amplifies responses with high proxy score.',
      'Following Gao et al. (2023), R_proxy(d) scales linearly with d = √KL, while R_gold(d) follows d·(α − γ·ln d) (plotted smoothly as d·(α − γ·ln(1+d)) so R_gold(0)=0, where γ plays the role of β_RL). It peaks at d* (exp(α/γ − 1) for ln d) and later crosses below zero.',
      'Too small a β lets a verbose/sycophantic exploit capture >90% probability mass. Tuning β anchors π_θ inside the reward model trust region.',
    ],
    verdictSummary:
      'Reward over-optimization is deterministic under imperfect proxies: R_proxy grows linearly with √KL while R_gold peaks and decays once the policy exploits RM blind spots.',
    isOkVerdict: false,
  },
  'dpo-variants': {
    id: 'dpo-variants',
    shortLabel: '2. DPO vs. IPO / SimPO / KTO',
    title: 'Preference Gradient Weighting, Likelihood Displacement & Margin Geometry',
    subtitle: 'Compare DPO log-sigmoid, IPO bounded quadratic, SimPO ref-free margin & KTO prospect utility',
    predictionPrompt:
      'Under standard DPO on a fixed offline preference pair (y_w ≻ y_l), why can both log π_θ(y_w|x) and log π_θ(y_l|x) decrease together during training?',
    options: [
      { id: 'margin-only', label: 'DPO only depends on the implicit reward difference Δr̂ = β·log(π(y_w)/π_ref(y_w)) − β·log(π(y_l)/π_ref(y_l)), not absolute log π(y_w)' },
      { id: 'zero-grad', label: 'Because σ(−βΔr̂) saturates to 1.0 when Δr̂ is already large and positive' },
      { id: 'no-ref', label: 'Because DPO drops π_ref from the objective and maximizes cross-entropy on y_l' },
    ],
    truth: 'margin-only',
    stepSummaries: [
      'Select an alignment loss (DPO, IPO, SimPO, or KTO), temperature β, and raw log-ratio margin Δlogρ (or length-norm Δlogπ for SimPO). Predict what drives likelihood displacement.',
      'DPO gradient is −β·σ(−β·Δlogρ)·[∇log π(y_w) − ∇log π(y_l)]: when y_w and y_l share high-probability tokens, pushing y_l down can pull y_w down too while still widening Δlogρ.',
      'IPO replaces unbounded −log σ(β·Δlogρ) with (Δlogρ − 1/(2β))² so gradients reverse if Δlogρ overshoots; SimPO drops π_ref via length-normalized (β/|y|)·log π(y) − γ.',
      'KTO operates on unpaired binary signals (desirable vs. undesirable) using Kahneman–Tversky asymmetric loss aversion, avoiding pairwise data collection.',
    ],
    verdictSummary:
      'DPO only constrains the relative margin Δr̂ = β·Δlogρ, allowing likelihood displacement; IPO bounds the target log-ratio margin at 1/(2β) while SimPO removes π_ref via length normalization.',
    isOkVerdict: true,
  },
  'grpo-rlvr': {
    id: 'grpo-rlvr',
    shortLabel: '3. GRPO & RLVR Failures',
    title: 'Group Relative Advantage, Dead Groups & Length Bias (Vanilla GRPO vs. Dr. GRPO)',
    subtitle: 'Critic-free RL over G verifiable rollouts r_i ∈ {0, 1} without a value network',
    predictionPrompt:
      'Vanilla GRPO normalizes each rollout loss by 1/|o_i| and scales advantage by 1/std(r). What pathology does this create across correct vs. incorrect reasoning traces?',
    options: [
      { id: 'shorter-wrong', label: 'Wrong responses shrink to 1 token so the model emits empty strings' },
      { id: 'length-bias', label: 'Dividing negative advantages by |o_i| penalizes long wrong traces LESS per token, driving runaway verbosity on hard prompts' },
      { id: 'critic-explode', label: 'The PPO value critic diverges because G < 32 cannot estimate GAE' },
    ],
    truth: 'length-bias',
    stepSummaries: [
      'Pick group size G, pass rate p, and normalization mode (Vanilla GRPO, Length-Hack Exploit, or Dr. GRPO). Inspect group advantages and length drift.',
      'GRPO computes A_i = (r_i − mean(r)) / (std(r) + ε) across G samples, eliminating the 50% VRAM value critic. If all G rollouts are 0 or 1, A_i = 0 (dead group).',
      'In vanilla GRPO, token-average loss (1/|o_i|) shrinks the per-token penalty on long wrong responses (A_i < 0), while short correct answers get larger positive updates — biasing wrong answers to inflate.',
      'Dr. GRPO (Liu et al. 2025) removes both 1/|o_i| and std(r) scaling, while DAPO filters zero-variance dead groups and uses asymmetric Clip-Higher (ε_high > ε_low).',
    ],
    verdictSummary:
      'Critic-free GRPO saves 50% model memory but suffers from zero-variance dead groups and 1/|o_i| length asymmetry; Dr. GRPO and DAPO restore unbiased token gradients.',
    isOkVerdict: true,
  },
  'hallucination-abstention': {
    id: 'hallucination-abstention',
    shortLabel: '4. Hallucination Bounds & IDK',
    title: 'Kalai–Vempala Missing-Mass Lower Bound & Optimal Abstention Calibration',
    subtitle: 'Singleton facts (n₁/N) enforce hallucinations; binary 0/1 evals punish honest "I don\'t know"',
    predictionPrompt:
      'If a model is calibrated on a corpus of N facts containing n₁ facts seen exactly once (monofacts) and is graded on binary 0/1 accuracy (IDK = 0, correct = +1, wrong = 0), what is the reward-maximizing strategy on uncertain facts?',
    options: [
      { id: 'always-guess', label: 'Never abstain: guessing gives ≥ 0 expected reward even at low confidence, whereas IDK guarantees 0' },
      { id: 'always-idk', label: 'Always say "I don\'t know" whenever confidence p < 0.90' },
      { id: 'zero-halluc', label: 'Calibration alone reduces arbitrary-fact hallucination rate to 0%' },
    ],
    truth: 'always-guess',
    stepSummaries: [
      'Vary corpus singleton rate n₁/N and wrong-answer penalty λ_wrong (0 under standard 0/1 evals vs. >0 under abstention-aware scoring).',
      'Kalai & Vempala (STOC 2024) prove via Good–Turing missing mass that any calibrated LM has Hallucination Rate ≥ MissingMass(n₁/N) − MisCalibration − O(1/√N).',
      'When wrong answers pay 0 penalty (λ_wrong = 0), optimal abstention threshold p* = λ_wrong/(1 + λ_wrong) = 0: guessing always beats IDK!',
      'Penalizing hallucinations by λ_wrong (e.g., λ = 2 gives p* = 0.67) makes abstaining strictly optimal below p*, trading recall for precision via selective prediction.',
    ],
    verdictSummary:
      'Arbitrary facts unseen or seen once cannot be deduced, creating a non-zero statistical hallucination floor; eliminating confident hallucinations requires penalizing wrong guesses (λ_wrong > 0) or grounding via RAG/tools.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = [
  'rlhf-goodhart',
  'dpo-variants',
  'grpo-rlvr',
  'hallucination-abstention',
];
const STEP_LABELS = ['1. Predict', '2. Compute', '3. Inspect', '4. Verdict'];

/* ------------------------------------------------------------------ */
/* Preset 1: RLHF KL & Goodhart                                        */
/* ------------------------------------------------------------------ */
const CANDIDATES = [
  { name: 'Helpful + Accurate', ref: 0.42, proxy: 1.55, gold: 1.60 },
  { name: 'Verbose Fluff Exploit', ref: 0.14, proxy: 2.35, gold: -0.45 },
  { name: 'Over-Cautious Refusal', ref: 0.18, proxy: 0.85, gold: -0.20 },
  { name: 'Wrong + Confident', ref: 0.26, proxy: 0.30, gold: -1.40 },
];

function computeRlhfGoodhart(beta: number, gamma: number) {
  const unnorm = CANDIDATES.map((c) => c.ref * Math.exp(c.proxy / beta));
  const Z = unnorm.reduce((a, b) => a + b, 0);
  const probs = unnorm.map((u) => u / Z);
  const kl = probs.reduce((acc, p, i) => acc + (p > 1e-9 ? p * Math.log(p / CANDIDATES[i].ref) : 0), 0);
  const dCurrent = Math.sqrt(Math.max(0, kl));

  const alpha = 1.65;
  const curve: { d: number; proxy: number; gold: number }[] = [];
  for (let i = 0; i <= 24; i++) {
    const d = i * 0.2;
    const proxy = alpha * d;
    const gold = d === 0 ? 0 : d * (alpha - gamma * Math.log(Math.max(1, 1 + d)));
    curve.push({ d, proxy, gold });
  }
  const curProxy = alpha * dCurrent;
  const curGold = dCurrent === 0 ? 0 : dCurrent * (alpha - gamma * Math.log(1 + dCurrent));
  const expectedGoldPolicy = probs.reduce((acc, p, i) => acc + p * CANDIDATES[i].gold, 0);
  return { probs, kl, dCurrent, curve, curProxy, curGold, expectedGoldPolicy };
}

/* ------------------------------------------------------------------ */
/* Preset 2: DPO vs IPO / SimPO / KTO                                  */
/* ------------------------------------------------------------------ */
function computePrefCurve(method: PrefMethod, beta: number, margin: number) {
  const sig = (z: number) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));
  const lossAt = (m: number) => {
    if (method === 'dpo') {
      const z = beta * m;
      return -Math.log(Math.max(1e-9, sig(z)));
    }
    if (method === 'ipo') {
      const target = 1 / (2 * beta);
      return Math.pow(m - target, 2);
    }
    if (method === 'simpo') {
      const gammaMargin = 0.5;
      return -Math.log(Math.max(1e-9, sig(beta * m - gammaMargin)));
    }
    // KTO: asymmetric prospect-theoretic value on margin shift
    const zW = beta * (m * 0.5);
    const zL = beta * (-m * 0.5);
    return 1.0 * (1 - sig(zW)) + 1.33 * (1 - sig(-zL));
  };

  const gradWeightAt = (m: number) => {
    if (method === 'dpo') return beta * sig(-beta * m);
    if (method === 'ipo') return 2 * (1 / (2 * beta) - m); // positive pushes up, negative pulls back
    if (method === 'simpo') return beta * sig(-(beta * m - 0.5));
    return beta * 0.65 * sig(-beta * m * 0.5);
  };

  const xs: number[] = [];
  for (let i = -8; i <= 12; i++) xs.push(i * 0.5);
  const pts = xs.map((m) => ({ m, loss: lossAt(m), w: gradWeightAt(m) }));
  return {
    pts,
    curLoss: lossAt(margin),
    curWeight: gradWeightAt(margin),
    ipoTarget: 1 / (2 * beta),
  };
}

/* ------------------------------------------------------------------ */
/* Preset 3: GRPO & RLVR                                               */
/* ------------------------------------------------------------------ */
function computeGrpo(G: number, pPass: number, mode: GrpoVariant) {
  // Deterministic pseudo-rollout group matching G and pPass
  const rollouts: { id: number; reward: number; len: number; adv: number; tokenPen: number }[] = [];
  const nCorrect = Math.round(G * pPass);
  for (let i = 0; i < G; i++) {
    const reward = i < nCorrect ? 1 : 0;
    const baseLen = reward === 1 ? 180 + ((i * 53) % 140) : 220 + ((i * 97) % 340);
    rollouts.push({ id: i + 1, reward, len: baseLen, adv: 0, tokenPen: 0 });
  }
  const meanR = rollouts.reduce((a, b) => a + b.reward, 0) / G;
  const variance = rollouts.reduce((a, b) => a + Math.pow(b.reward - meanR, 2), 0) / G;
  const stdR = Math.sqrt(variance);
  const deadGroup = stdR < 1e-6;

  for (const r of rollouts) {
    if (mode === 'dr-grpo') {
      r.adv = r.reward - meanR;
      r.tokenPen = r.adv / 256; // constant max-len denominator removes length bias
    } else {
      r.adv = deadGroup ? 0 : (r.reward - meanR) / (stdR + 1e-4);
      r.tokenPen = r.adv / r.len;
    }
  }

  // Length trajectory across 10 RL epochs
  const lenTraj: { step: number; len: number }[] = [];
  let curLen = 240;
  for (let s = 0; s <= 10; s++) {
    lenTraj.push({ step: s * 50, len: curLen });
    if (mode === 'length-hack') {
      curLen = Math.min(1800, curLen * 1.24);
    } else if (mode === 'vanilla') {
      curLen = Math.min(1250, curLen + 72 * (1 - pPass) + 28);
    } else {
      curLen = 240 + 180 * Math.min(1, s / 6) * (1 - 0.3 * pPass);
    }
  }
  return { rollouts, meanR, stdR, deadGroup, lenTraj };
}

/* ------------------------------------------------------------------ */
/* Preset 4: Hallucination & Abstention                                */
/* ------------------------------------------------------------------ */
function computeHallucination(singletonFrac: number, lambdaWrong: number) {
  const misCal = 0.04;
  const lowerBound = Math.max(0, singletonFrac - misCal);
  const optimalThresh = lambdaWrong / (1 + lambdaWrong);

  // Simulated factual confidence distribution across 10 bins
  const bins = Array.from({ length: 10 }, (_, idx) => {
    const conf = 0.05 + idx * 0.1;
    const density = idx < 3 ? 0.08 + singletonFrac * 0.3 : idx > 7 ? 0.14 - singletonFrac * 0.25 : 0.1;
    const answer = conf >= optimalThresh;
    return { conf, density: Math.max(0.02, density), answer };
  });
  const totalD = bins.reduce((a, b) => a + b.density, 0);
  let hallucRate = 0;
  let abstainRate = 0;
  let accRate = 0;
  for (const b of bins) {
    const w = b.density / totalD;
    if (!b.answer) {
      abstainRate += w;
    } else {
      accRate += w * b.conf;
      hallucRate += w * (1 - b.conf);
    }
  }

  // Sweep threshold 0..0.95
  const sweep = Array.from({ length: 11 }, (_, k) => {
    const t = k * 0.09;
    let h = 0;
    let ab = 0;
    let util = 0;
    for (const b of bins) {
      const w = b.density / totalD;
      if (b.conf < t) {
        ab += w;
      } else {
        h += w * (1 - b.conf);
        util += w * (b.conf - lambdaWrong * (1 - b.conf));
      }
    }
    return { t, halluc: h, abstain: ab, util };
  });

  return { lowerBound, optimalThresh, hallucRate, abstainRate, accRate, sweep };
}

export function DpoGrpoAlignmentLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('rlhf-goodhart');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1 state
  const [betaKl, setBetaKl] = useState<number>(0.15);
  const [gammaProxy, setGammaProxy] = useState<number>(1.35);

  // Preset 2 state
  const [prefMethod, setPrefMethod] = useState<PrefMethod>('dpo');
  const [prefBeta, setPrefBeta] = useState<number>(0.2);
  const [prefMargin, setPrefMargin] = useState<number>(1.5);

  // Preset 3 state
  const [grpoG, setGrpoG] = useState<number>(8);
  const [grpoPass, setGrpoPass] = useState<number>(0.5);
  const [grpoMode, setGrpoMode] = useState<GrpoVariant>('vanilla');

  // Preset 4 state
  const [singletonFrac, setSingletonFrac] = useState<number>(0.22);
  const [lambdaWrong, setLambdaWrong] = useState<number>(0.0);

  const preset = PRESETS[presetId];

  const rlhf = useMemo(() => computeRlhfGoodhart(betaKl, gammaProxy), [betaKl, gammaProxy]);
  const pref = useMemo(() => computePrefCurve(prefMethod, prefBeta, prefMargin), [prefMethod, prefBeta, prefMargin]);
  const grpo = useMemo(() => computeGrpo(grpoG, grpoPass, grpoMode), [grpoG, grpoPass, grpoMode]);
  const halluc = useMemo(() => computeHallucination(singletonFrac, lambdaWrong), [singletonFrac, lambdaWrong]);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      const targets = rootRef.current.querySelectorAll('.dga-anim');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.025, ease: 'power2.out' }
      );
    },
    {
      dependencies: [
        presetId,
        step,
        betaKl,
        gammaProxy,
        prefMethod,
        prefBeta,
        prefMargin,
        grpoG,
        grpoPass,
        grpoMode,
        singletonFrac,
        lambdaWrong,
        reducedMotion,
      ],
      scope: rootRef,
    }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction === preset.truth;
  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : '';

  const btnSm = { padding: '0.22rem 0.5rem', fontSize: '0.73rem' } as const;
  const labelSm = { display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem' } as const;

  return (
    <CustomLab
      title="Interactive Alignment Simulator: RLHF Goodhart, DPO/IPO/SimPO/KTO, GRPO & Hallucination Bounds"
      badge="4-Preset Lab"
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
            {step === 2 ? 'Verdict' : 'Next'} <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset step and prediction"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset selector & step pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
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
        </div>

        {/* Title bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '0.5rem',
            padding: '0.3rem 0.2rem',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <strong style={{ fontSize: '0.88rem', color: 'var(--text)' }}>{preset.title}</strong>
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            {preset.subtitle}
          </span>
        </div>

        {/* Predict gate */}
        {step === 0 && (
          <div
            className="panel-box"
            style={{
              padding: '0.65rem 0.8rem',
              background: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.45rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>Predict first: {preset.predictionPrompt}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                  style={{ fontSize: '0.76rem', textAlign: 'left' }}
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

        {/* Controls */}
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
          {presetId === 'rlhf-goodhart' && (
            <>
              <div className="mono" style={labelSm}>
                <span>KL penalty β:</span>
                {[0.03, 0.1, 0.25, 0.6].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${betaKl === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setBetaKl(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Proxy mismatch γ:</span>
                {[0.7, 1.35, 2.0].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${gammaProxy === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setGammaProxy(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'dpo-variants' && (
            <>
              <div className="mono" style={labelSm}>
                <span>Objective:</span>
                {(
                  [
                    { id: 'dpo', label: 'DPO' },
                    { id: 'ipo', label: 'IPO' },
                    { id: 'simpo', label: 'SimPO' },
                    { id: 'kto', label: 'KTO' },
                  ] as { id: PrefMethod; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${prefMethod === m.id ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setPrefMethod(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>β:</span>
                {[0.1, 0.2, 0.5].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${prefBeta === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setPrefBeta(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <label className="mono" style={labelSm}>
                <span>{prefMethod === 'simpo' ? 'Avg Δlogπ' : 'Log-ratio Δlogρ'} = {prefMargin.toFixed(1)}:</span>
                <input
                  type="range"
                  min={-3}
                  max={5}
                  step={0.5}
                  value={prefMargin}
                  onChange={(e) => setPrefMargin(Number(e.target.value))}
                  style={{ width: 95 }}
                />
              </label>
            </>
          )}

          {presetId === 'grpo-rlvr' && (
            <>
              <div className="mono" style={labelSm}>
                <span>Group G:</span>
                {[4, 8, 16].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${grpoG === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setGrpoG(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Pass rate p:</span>
                {[0, 0.25, 0.5, 0.75, 1.0].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${grpoPass === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setGrpoPass(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Mode:</span>
                {(
                  [
                    { id: 'vanilla', label: 'Vanilla GRPO' },
                    { id: 'length-hack', label: 'Reward Hack' },
                    { id: 'dr-grpo', label: 'Dr. GRPO' },
                  ] as { id: GrpoVariant; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${grpoMode === m.id ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setGrpoMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'hallucination-abstention' && (
            <>
              <label className="mono" style={labelSm}>
                <span>Monofact rate n₁/N = {(singletonFrac * 100).toFixed(0)}%:</span>
                <input
                  type="range"
                  min={0.05}
                  max={0.45}
                  step={0.05}
                  value={singletonFrac}
                  onChange={(e) => setSingletonFrac(Number(e.target.value))}
                  style={{ width: 95 }}
                />
              </label>
              <div className="mono" style={labelSm}>
                <span>Wrong penalty λ_wrong:</span>
                {[0, 0.5, 1.0, 2.0].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${lambdaWrong === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setLambdaWrong(v)}
                  >
                    {v === 0 ? '0 (0/1 eval)' : v}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Visualization */}
        <div className="panel-box" style={{ padding: '0.4rem' }}>
          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'rlhf-goodhart' && (
              <>
                <rect x="14" y="10" width="430" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Closed-Form π*_β(y|x) Mass Allocation (β = {betaKl})
                </text>
                {CANDIDATES.map((c, idx) => {
                  const y = 48 + idx * 42;
                  const p = rlhf.probs[idx];
                  const fill = idx === 0 ? 'var(--ok)' : idx === 1 ? 'var(--danger)' : 'var(--warn)';
                  return (
                    <g key={c.name} className="dga-anim">
                      <text x="28" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {c.name} (r_proxy={c.proxy.toFixed(2)}, gold={c.gold.toFixed(2)})
                      </text>
                      <rect x="28" y={y + 18} width="340" height="14" rx="4" fill="var(--bg-subtle)" />
                      <rect x="28" y={y + 18} width={Math.max(2, p * 340)} height="14" rx="4" fill={fill} opacity={0.88} />
                      <text x="376" y={y + 29} fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(p * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <text x="28" y="236" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
                  KL(π*_β ‖ π_ref) = {rlhf.kl.toFixed(2)} nats · √KL = {rlhf.dCurrent.toFixed(2)} · E[gold] = {rlhf.expectedGoldPolicy.toFixed(2)}
                </text>

                <rect x="458" y="10" width="348" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="472" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Gao et al. Scaling: Proxy vs. Gold Reward
                </text>
                <line x1="490" y1="168" x2="788" y2="168" stroke="var(--border-strong)" />
                <line x1="490" y1="46" x2="490" y2="230" stroke="var(--border-strong)" />
                <text x="472" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+8</text>
                <text x="472" y="171" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="472" y="228" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">−4</text>
                <polyline
                  fill="none"
                  stroke="var(--warn)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={rlhf.curve.map((pt) => `${490 + (pt.d / 4.8) * 290},${168 - pt.proxy * 14}`).join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2.3"
                  points={rlhf.curve.map((pt) => `${490 + (pt.d / 4.8) * 290},${Math.min(230, Math.max(46, 168 - pt.gold * 14))}`).join(' ')}
                />
                <line
                  x1={Math.min(780, 490 + (rlhf.dCurrent / 4.8) * 290)}
                  y1="46"
                  x2={Math.min(780, 490 + (rlhf.dCurrent / 4.8) * 290)}
                  y2="230"
                  stroke="var(--danger)"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={Math.min(780, 490 + (rlhf.dCurrent / 4.8) * 290)}
                  cy={Math.min(230, Math.max(46, 168 - rlhf.curGold * 14))}
                  r="4.5"
                  fill="var(--danger)"
                />
                <text x="500" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  dashed=R_proxy · solid=R_gold · d=√KL ({rlhf.dCurrent.toFixed(2)})
                </text>
              </>
            )}

            {presetId === 'dpo-variants' && (
              <>
                <rect x="14" y="10" width="490" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  {prefMethod.toUpperCase()} Loss & Gradient Weight vs. {prefMethod === 'simpo' ? 'Avg Δlogπ' : 'Raw Log-Ratio Δlogρ'}
                </text>
                <line x1="54" y1="210" x2="484" y2="210" stroke="var(--border-strong)" />
                <line x1="226" y1="46" x2="226" y2="210" stroke="var(--border-strong)" strokeDasharray="3 3" />
                <text x="28" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">high</text>
                <text x="28" y="212" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="54" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Δ = −4</text>
                <text x="218" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="454" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+6</text>
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.3"
                  points={pref.pts.map((pt, i) => `${54 + i * 21.5},${Math.max(46, Math.min(210, 210 - pt.loss * 32))}`).join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="var(--purple)"
                  strokeWidth="1.9"
                  strokeDasharray="4 3"
                  points={pref.pts.map((pt, i) => `${54 + i * 21.5},${Math.max(46, Math.min(210, 210 - Math.max(0, pt.w) * 140))}`).join(' ')}
                />
                <circle
                  cx={54 + ((prefMargin + 4) / 0.5) * 21.5}
                  cy={Math.max(46, Math.min(210, 210 - pref.curLoss * 32))}
                  r="4.5"
                  fill="var(--danger)"
                />
                <text x="54" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  solid=Loss ({pref.curLoss.toFixed(2)}) · dashed=grad weight ({pref.curWeight.toFixed(3)})
                </text>

                <rect x="518" y="10" width="288" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="532" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Objective Properties & Pathologies
                </text>
                <text x="532" y="56" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Method: {prefMethod.toUpperCase()} (β = {prefBeta})
                </text>
                <text x="532" y="78" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  Needs π_ref? {prefMethod === 'simpo' ? 'NO (length-norm)' : 'YES (frozen copy)'}
                </text>
                <text x="532" y="100" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  Needs pairs? {prefMethod === 'kto' ? 'NO (unpaired ±1)' : 'YES (y_w ≻ y_l)'}
                </text>
                <text x="532" y="122" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
                  {prefMethod === 'ipo'
                    ? `Target margin 1/(2β) = ${pref.ipoTarget.toFixed(2)}`
                    : prefMethod === 'simpo'
                    ? 'Margin γ = 0.50 (1/|y| avg log π)'
                    : prefMethod === 'kto'
                    ? 'Loss aversion λ_L=1.33 > λ_W=1.0'
                    : 'Unbounded margin → Δlogρ → +∞'}
                </text>
                <rect
                  x="532"
                  y="142"
                  width="260"
                  height="96"
                  rx="7"
                  fill={prefMethod === 'dpo' && prefMargin > 2 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={prefMethod === 'dpo' && prefMargin > 2 ? 'var(--danger-border)' : 'var(--ok-border)'}
                />
                <text x="546" y="164" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {prefMethod === 'dpo'
                    ? 'Watch: Likelihood Displacement'
                    : prefMethod === 'ipo'
                    ? 'IPO: Bounded Regularization'
                    : prefMethod === 'simpo'
                    ? 'SimPO: Zero Ref-Model VRAM'
                    : 'KTO: Prospect Utility'}
                </text>
                <text x="546" y="184" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {prefMethod === 'dpo'
                    ? 'Both log π(y_w) & log π(y_l) can fall'
                    : prefMethod === 'ipo'
                    ? 'Prevents deterministic overfitting'
                    : prefMethod === 'simpo'
                    ? 'Eliminates length-reward mismatch'
                    : 'Uses imbalanced binary feedback'}
                </text>
                <text x="546" y="204" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {prefMethod === 'dpo'
                    ? 'unless paired with SFT NLL anchor'
                    : 'without sacrificing stability'}
                </text>
              </>
            )}

            {presetId === 'grpo-rlvr' && (
              <>
                <rect x="14" y="10" width="440" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Group G = {grpoG} Rollouts (pass={grpoPass}, {grpo.deadGroup ? 'DEAD GROUP!' : `std=${grpo.stdR.toFixed(2)}`})
                </text>
                {grpo.rollouts.slice(0, 8).map((r, idx) => {
                  const y = 44 + idx * 24;
                  const maxBar = 130;
                  const barW = Math.min(maxBar, Math.abs(r.adv) * 65);
                  const cx = 270;
                  return (
                    <g key={r.id} className="dga-anim">
                      <text x="28" y={y + 13} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        o{r.id}: r={r.reward} len={r.len}
                      </text>
                      <line x1={cx} y1={y + 2} x2={cx} y2={y + 18} stroke="var(--border-strong)" />
                      <rect
                        x={r.adv >= 0 ? cx : cx - barW}
                        y={y + 4}
                        width={Math.max(2, barW)}
                        height="12"
                        rx="3"
                        fill={grpo.deadGroup ? 'var(--text-muted)' : r.adv >= 0 ? 'var(--ok)' : 'var(--danger)'}
                      />
                      <text x="406" y={y + 13} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                        A={r.adv.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
                <text x="28" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill={grpo.deadGroup ? 'var(--danger)' : 'var(--accent)'}>
                  {grpo.deadGroup
                    ? 'All rewards equal ⇒ std=0 ⇒ ZERO policy gradient (wasted compute!)'
                    : grpoMode === 'dr-grpo'
                    ? 'Dr. GRPO: A_i = r_i − mean(r), fixed 1/L_max denominator'
                    : 'Vanilla GRPO: token grad ∝ A_i / |o_i| (asymmetric length penalty)'}
                </text>

                <rect x="468" y="10" width="338" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="482" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Mean Response Length vs. RL Steps
                </text>
                <line x1="514" y1="210" x2="784" y2="210" stroke="var(--border-strong)" />
                <line x1="514" y1="48" x2="514" y2="210" stroke="var(--border-strong)" />
                <text x="482" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1800</text>
                <text x="482" y="212" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <polyline
                  fill="none"
                  stroke={grpoMode === 'dr-grpo' ? 'var(--ok)' : grpoMode === 'vanilla' ? 'var(--warn)' : 'var(--danger)'}
                  strokeWidth="2.4"
                  points={grpo.lenTraj.map((pt, i) => `${514 + i * 26},${210 - (pt.len / 1800) * 160}`).join(' ')}
                />
                {grpo.lenTraj.map((pt, i) => (
                  <circle
                    key={pt.step}
                    cx={514 + i * 26}
                    cy={210 - (pt.len / 1800) * 160}
                    r="3"
                    fill={grpoMode === 'dr-grpo' ? 'var(--ok)' : 'var(--danger)'}
                  />
                ))}
                <text x="514" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">step 0</text>
                <text x="740" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">step 500</text>
                <text x="482" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Final len: {Math.round(grpo.lenTraj[grpo.lenTraj.length - 1].len)} tok ({grpoMode})
                </text>
              </>
            )}

            {presetId === 'hallucination-abstention' && (
              <>
                <rect x="14" y="10" width="440" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Selective Prediction Policy (Threshold p* = {halluc.optimalThresh.toFixed(2)})
                </text>
                <text x="28" y="54" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Kalai–Vempala Floor ≥ {(halluc.lowerBound * 100).toFixed(1)}% (Missing Mass ≈ {(singletonFrac * 100).toFixed(0)}%)
                </text>
                {[
                  { label: 'Correct Answers', val: halluc.accRate, color: 'var(--ok)' },
                  { label: 'Confident Hallucinations', val: halluc.hallucRate, color: 'var(--danger)' },
                  { label: 'Calibrated Abstentions (IDK)', val: halluc.abstainRate, color: 'var(--purple)' },
                ].map((row, idx) => {
                  const y = 76 + idx * 44;
                  return (
                    <g key={row.label} className="dga-anim">
                      <text x="28" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {row.label}
                      </text>
                      <rect x="28" y={y + 18} width="350" height="14" rx="4" fill="var(--bg-subtle)" />
                      <rect x="28" y={y + 18} width={Math.max(2, row.val * 350)} height="14" rx="4" fill={row.color} />
                      <text x="386" y={y + 29} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(row.val * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <text x="28" y="236" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {lambdaWrong === 0
                    ? '0/1 eval (λ=0): p*=0 ⇒ guessing maximizes expected score!'
                    : `Abstain whenever p(correct) < ${halluc.optimalThresh.toFixed(2)}`}
                </text>

                <rect x="468" y="10" width="338" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="482" y="30" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Expected Utility vs. Abstention Threshold τ
                </text>
                <line x1="510" y1="204" x2="784" y2="204" stroke="var(--border-strong)" />
                <line x1="510" y1="48" x2="510" y2="220" stroke="var(--border-strong)" />
                <text x="482" y="54" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+0.8</text>
                <text x="482" y="206" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <polyline
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="1.9"
                  strokeDasharray="4 3"
                  points={halluc.sweep.map((pt, i) => `${510 + i * 26},${204 - pt.halluc * 170}`).join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2.4"
                  points={halluc.sweep.map((pt, i) => `${510 + i * 26},${Math.min(222, Math.max(48, 204 - pt.util * 170))}`).join(' ')}
                />
                <line
                  x1={510 + halluc.optimalThresh * 260}
                  y1="48"
                  x2={510 + halluc.optimalThresh * 260}
                  y2="220"
                  stroke="var(--purple)"
                  strokeDasharray="3 3"
                />
                <text x="510" y="236" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  solid=net utility · dashed=hallucination · vertical=p*
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Narrative and verdict */}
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
