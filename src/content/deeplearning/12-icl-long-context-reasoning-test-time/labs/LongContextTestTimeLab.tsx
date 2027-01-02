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

type PresetId = 'icl-bayes' | 'rope-yarn' | 'context-rot' | 'test-time';
type RopeMethod = 'none' | 'pi' | 'ntk' | 'yarn';
type StreamMode = 'full' | 'window' | 'window-sink';
type SelectMethod = 'oracle' | 'majority' | 'orm' | 'prm';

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
  'icl-bayes': {
    id: 'icl-bayes',
    shortLabel: '1. ICL as Bayesian Posterior',
    title: 'In-Context Learning as Implicit Posterior Concentration over Latent Concepts',
    subtitle: '4 latent concepts · per-demo likelihood 0.8 (true) vs 0.2 (distractor)',
    predictionPrompt:
      'You add k demonstrations to a prompt, but 30% of them carry random labels. What happens to the posterior on the true latent concept as k grows from 4 to 16?',
    options: [
      { id: 'collapse', label: 'It collapses to uniform: any label noise destroys in-context learning' },
      { id: 'slower', label: 'It still concentrates — log-odds grow linearly in k, just with a smaller slope' },
      { id: 'flip', label: 'It flips to a distractor concept because noisy labels dominate the evidence' },
    ],
    truth: 'slower',
    stepSummaries: [
      'Pick k (number of demonstrations), a label-noise fraction ε, and the pretraining prior on the true concept. Predict how fast the posterior concentrates.',
      'Each consistent demo multiplies the true-vs-distractor odds by 0.8/0.2 = 4; each random-label demo multiplies them by 0.2/0.25 = 0.8. Log-odds are a sum over demos.',
      'Expected log-odds slope per demo = (1−ε)·ln 4 + ε·ln 0.8. At ε = 0.3 this is 0.903 nats/demo — positive, so the posterior still concentrates exponentially in k.',
      'A rare concept (prior 0.05) needs ~3 extra demos to overcome its prior: ln(0.25/0.05)/0.903 ≈ 1.8 demos at ε = 0.3, plus the distractor mass. That is why many-shot ICL keeps improving.',
    ],
    verdictSummary:
      'ICL behaves like Bayesian evidence accumulation: log posterior odds grow linearly in k with slope (1−ε)·ln 4 + ε·ln 0.8, so moderate label noise slows but does not kill concentration.',
    isOkVerdict: true,
  },
  'rope-yarn': {
    id: 'rope-yarn',
    shortLabel: '2. RoPE Extension: PI / NTK / YaRN',
    title: 'RoPE Wavelength Physics: Extrapolation vs. Interpolation vs. NTK-aware vs. YaRN',
    subtitle: 'd_h = 128 (64 pairs) · θ_base = 10,000 · L_train = 4,096 · YaRN α = 1, β = 32',
    predictionPrompt:
      'Extending a 4K-trained RoPE model to 64K (s = 16): which method keeps local (high-frequency) resolution intact AND avoids unseen low-frequency phases?',
    options: [
      { id: 'pi', label: 'Position Interpolation: divide every frequency by s' },
      { id: 'none', label: 'Plain extrapolation: leave all frequencies unchanged' },
      { id: 'yarn', label: 'YaRN: keep high frequencies, interpolate low frequencies, ramp in between, plus temperature' },
    ],
    truth: 'yarn',
    stepSummaries: [
      'Choose a method and a scale factor s = L_target / L_train. Each bar shows log₂(θ′_i / θ_i) for one of 64 rotary pairs, high frequency on the left.',
      'Plain extrapolation leaves low-frequency pairs (wavelength λ_i > L_train) rotating into phases never seen in training → red OOD bars. PI divides everything by s → zero OOD but every high-frequency pair is compressed (amber).',
      'NTK-aware rescales the base b′ = b·s^{d/(d−2)} so θ′_i = θ_i·s^{−2i/(d−2)}: pair 0 is untouched and the lowest pair is scaled exactly 1/s, but the smooth geometric spread both compresses mid-high pairs AND under-interpolates low-mid pairs (they still overshoot their trained phase range).',
      'YaRN (NTK-by-parts) uses r_i = L_train/λ_i: r_i > β → untouched, r_i < α → divided by s, linear ramp in between; then multiplies logits by 1/t with mscale = √(1/t) = 0.1·ln s + 1 to restore attention entropy.',
    ],
    verdictSummary:
      'Only YaRN simultaneously has 0 OOD pairs and 0 compressed high-frequency pairs; its mscale = √(1/t) = 0.1·ln s + 1 compensates the entropy increase from attending over s× more keys.',
    isOkVerdict: true,
  },
  'context-rot': {
    id: 'context-rot',
    shortLabel: '3. Lost-in-the-Middle & Sinks',
    title: 'Lost-in-the-Middle U-Curve, Multi-Hop Compounding & StreamingLLM Attention Sinks',
    subtitle: 'Toy model calibrated to the qualitative shape of Liu et al. (2024) and RULER (2024)',
    predictionPrompt:
      'A model retrieves a single needle at 95% accuracy in the middle of a 16K context. What happens to a 4-hop variable-tracking query at 128K with the needle chain in the middle?',
    options: [
      { id: 'same', label: 'Stays ≈ 95%: if single-needle retrieval works, multi-hop works too' },
      { id: 'compound', label: 'Drops sharply: per-hop accuracy degrades with length AND compounds multiplicatively across hops' },
      { id: 'better', label: 'Improves: longer contexts give the model more evidence to reason over' },
    ],
    truth: 'compound',
    stepSummaries: [
      'Choose context length L, number of hops, and a KV-retention mode. The curve shows retrieval accuracy versus needle depth (0 = start, 1 = end).',
      'Per-hop accuracy is high at the start (primacy) and end (recency) but sags in the middle; the sag deepens with log₂(L) because softmax mass dilutes over more distractors.',
      'Multi-hop tasks multiply per-hop success: a(p)^h. A 0.9 per-hop accuracy becomes 0.9⁴ = 0.66 over four hops — the RULER / BABILong failure mode that single-needle tests hide.',
      'In window-only streaming, evicting the first tokens removes the attention sink that absorbed surplus softmax mass, so that mass is forcibly redistributed onto content tokens. Keeping 4 sink tokens restores the distribution.',
    ],
    verdictSummary:
      'Single-needle accuracy overstates usable context: middle-depth per-hop accuracy degrades with log L and compounds across hops; streaming must retain sink tokens to keep softmax mass calibrated.',
    isOkVerdict: false,
  },
  'test-time': {
    id: 'test-time',
    shortLabel: '4. Best-of-N: ORM vs PRM vs Vote',
    title: 'Test-Time Compute Scaling: Oracle pass@N vs. Majority Vote vs. ORM vs. PRM Best-of-N',
    subtitle: 'Seeded simulation · 600 problems per N · 4 wrong answers (one dominant distractor)',
    predictionPrompt:
      'An outcome reward model (ORM) has a 4% chance of giving an exploitably high score to a wrong solution. As N grows from 16 to 256, what happens to ORM best-of-N accuracy?',
    options: [
      { id: 'mono', label: 'It keeps increasing monotonically, approaching oracle pass@N' },
      { id: 'peak', label: 'It peaks and then declines: more samples → more chances to find a reward-hacking wrong answer' },
      { id: 'flat', label: 'It is flat: the verifier ignores N entirely' },
    ],
    truth: 'peak',
    stepSummaries: [
      'Set per-sample accuracy p and a selection method. The chart sweeps N = 1…256 samples for all four methods; your selected method is highlighted.',
      'Oracle pass@N = 1 − (1 − p)^N is an upper bound (coverage). Majority vote plateaus — and fails entirely when the dominant wrong answer is more frequent than the correct one.',
      'ORM best-of-N scores whole solutions with separation d′ = 1.0 SD (correct vs. wrong score gap) and a 4% exploit rate: as N grows the max-score sample is increasingly a reward hack, so accuracy peaks then declines (Goodhart).',
      'A PRM scores every step (separation d′ = 2.0 SD, 1% exploit rate) and degrades far later. BoN KL from the base policy grows only as ln N − (N−1)/N, so the gains are a cheap re-ranking of the same policy.',
    ],
    verdictSummary:
      'Coverage grows smoothly with N, but realized accuracy is capped by the verifier: majority vote saturates, an exploitable ORM over-optimizes, and a PRM keeps converting samples into accuracy longer.',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = ['icl-bayes', 'rope-yarn', 'context-rot', 'test-time'];
const STEP_LABELS = ['1. Predict', '2. Compute', '3. Inspect', '4. Verdict'];

/* ------------------------------------------------------------------ */
/* Preset 1: ICL Bayesian posterior                                    */
/* ------------------------------------------------------------------ */
const CONCEPTS = ['antonym (true)', 'synonym', 'translate-fr', 'uppercase'];

function computeIclPosterior(k: number, noise: number, priorTrue: number) {
  const nNoisy = Math.round(noise * k);
  const nClean = k - nNoisy;
  const priorOther = (1 - priorTrue) / 3;
  // log-likelihoods: clean demo => true 0.8, distractor 0.2; noisy demo => true 0.2, distractor 0.25
  const logTrue = Math.log(priorTrue) + nClean * Math.log(0.8) + nNoisy * Math.log(0.2);
  const logOther = Math.log(priorOther) + nClean * Math.log(0.2) + nNoisy * Math.log(0.25);
  const m = Math.max(logTrue, logOther);
  const wT = Math.exp(logTrue - m);
  const wO = Math.exp(logOther - m);
  const Z = wT + 3 * wO;
  const posterior = [wT / Z, wO / Z, wO / Z, wO / Z];
  const slope = (1 - noise) * Math.log(4) + noise * Math.log(0.8);
  const logOdds = logTrue - logOther;
  const acc = posterior[0] * 0.95 + (1 - posterior[0]) * 0.25;
  // trajectory over k = 0..16
  const traj: number[] = [];
  for (let kk = 0; kk <= 16; kk++) {
    const nn = Math.round(noise * kk);
    const nc = kk - nn;
    const lt = Math.log(priorTrue) + nc * Math.log(0.8) + nn * Math.log(0.2);
    const lo = Math.log(priorOther) + nc * Math.log(0.2) + nn * Math.log(0.25);
    const mm = Math.max(lt, lo);
    const a = Math.exp(lt - mm);
    const b = Math.exp(lo - mm);
    traj.push(a / (a + 3 * b));
  }
  return { posterior, slope, logOdds, acc, nNoisy, nClean, traj };
}

/* ------------------------------------------------------------------ */
/* Preset 2: RoPE scaling                                              */
/* ------------------------------------------------------------------ */
const ROPE_D = 128;
const ROPE_PAIRS = ROPE_D / 2;
const ROPE_BASE = 10000;
const L_TRAIN = 4096;
const YARN_ALPHA = 1;
const YARN_BETA = 32;

function computeRope(method: RopeMethod, s: number) {
  const ntkBase = ROPE_BASE * Math.pow(s, ROPE_D / (ROPE_D - 2));
  const rows = Array.from({ length: ROPE_PAIRS }, (_, i) => {
    const theta = Math.pow(ROPE_BASE, (-2 * i) / ROPE_D);
    const lambda = (2 * Math.PI) / theta;
    const r = L_TRAIN / lambda;
    let thetaNew = theta;
    if (method === 'pi') thetaNew = theta / s;
    else if (method === 'ntk') thetaNew = Math.pow(ntkBase, (-2 * i) / ROPE_D);
    else if (method === 'yarn') {
      const gamma = r < YARN_ALPHA ? 0 : r > YARN_BETA ? 1 : (r - YARN_ALPHA) / (YARN_BETA - YARN_ALPHA);
      thetaNew = (1 - gamma) * (theta / s) + gamma * theta;
    }
    const coverage = Math.min(2 * Math.PI, L_TRAIN * theta);
    const needed = Math.min(2 * Math.PI, s * L_TRAIN * thetaNew);
    const ood = needed > coverage * 1.02;
    const ratio = thetaNew / theta;
    // high-frequency pairs (r_i > β, i.e. λ_i < L_train/32) whose angular resolution was reduced by > 5%
    const compressed = r > YARN_BETA && ratio < 0.95;
    return { i, theta, lambda, r, thetaNew, ratio, ood, compressed };
  });
  const oodCount = rows.filter((x) => x.ood).length;
  const compressedCount = rows.filter((x) => x.compressed).length;
  const fullCycle = rows.filter((x) => x.lambda <= L_TRAIN).length;
  const sqrtInvT = method === 'yarn' ? 0.1 * Math.log(s) + 1 : 1;
  return { rows, oodCount, compressedCount, fullCycle, sqrtInvT, invT: sqrtInvT * sqrtInvT, ntkBase };
}

/* ------------------------------------------------------------------ */
/* Preset 3: Lost in the middle / sinks                                */
/* ------------------------------------------------------------------ */
const DEPTHS = Array.from({ length: 11 }, (_, i) => i / 10);

function perHopAcc(p: number, L: number) {
  const dilution = 0.05 + 0.045 * Math.log2(L / 4096);
  const edge = Math.max(Math.exp(-p / 0.1), Math.exp(-(1 - p) / 0.12));
  return Math.max(0.05, Math.min(0.99, 0.985 - dilution * (1 - edge) * 2.2));
}

function computeRot(L: number, hops: number, mode: StreamMode) {
  const curve = DEPTHS.map((p) => Math.pow(perHopAcc(p, L), hops));
  const single = DEPTHS.map((p) => perHopAcc(p, L));
  const mid = curve[5];
  // attention mass on [sink, window content, evicted middle]
  const sinkMass = 0.45;
  let mass: { sink: number; window: number; evicted: number };
  if (mode === 'full') mass = { sink: sinkMass, window: 0.35, evicted: 0.2 };
  else if (mode === 'window-sink') mass = { sink: sinkMass, window: 0.55, evicted: 0 };
  else mass = { sink: 0, window: 1.0, evicted: 0 };
  const windowInflation = mass.window / 0.35;
  return { curve, single, mid, mass, windowInflation };
}

/* ------------------------------------------------------------------ */
/* Preset 4: Best-of-N simulation                                      */
/* ------------------------------------------------------------------ */
const N_GRID = [1, 2, 4, 8, 16, 32, 64, 128, 256];
const TRIALS = 600;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function computeBestOfN(p: number) {
  const rand = mulberry32(1234 + Math.round(p * 1000));
  const gauss = () => {
    const u = Math.max(1e-9, rand());
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  // wrong answers 1..4; answer 1 is the dominant distractor (50% of wrong mass)
  const wrongCdf = [0.5, 0.7, 0.85, 1.0];
  const res: Record<SelectMethod, number[]> = { oracle: [], majority: [], orm: [], prm: [] };
  for (const N of N_GRID) {
    let okOracle = 0;
    let okMaj = 0;
    let okOrm = 0;
    let okPrm = 0;
    for (let t = 0; t < TRIALS; t++) {
      const counts = [0, 0, 0, 0, 0];
      let anyCorrect = false;
      let bestOrm = -Infinity;
      let bestOrmCorrect = false;
      let bestPrm = -Infinity;
      let bestPrmCorrect = false;
      for (let j = 0; j < N; j++) {
        const correct = rand() < p;
        let ans = 0;
        if (!correct) {
          const u = rand();
          ans = 1 + wrongCdf.findIndex((c) => u <= c);
        }
        counts[ans] += 1;
        if (correct) anyCorrect = true;
        const ormHack = !correct && rand() < 0.04 ? 2.6 : 0;
        const prmHack = !correct && rand() < 0.01 ? 2.6 : 0;
        const ormScore = (correct ? 1.0 : 0) + gauss() + ormHack;
        const prmScore = (correct ? 2.0 : 0) + gauss() + prmHack;
        if (ormScore > bestOrm) {
          bestOrm = ormScore;
          bestOrmCorrect = correct;
        }
        if (prmScore > bestPrm) {
          bestPrm = prmScore;
          bestPrmCorrect = correct;
        }
      }
      if (anyCorrect) okOracle += 1;
      // plurality with random tie-break
      const maxC = Math.max(...counts);
      const winners = counts.map((c, idx) => (c === maxC ? idx : -1)).filter((x) => x >= 0);
      const pick = winners[Math.floor(rand() * winners.length)];
      if (pick === 0) okMaj += 1;
      if (bestOrmCorrect) okOrm += 1;
      if (bestPrmCorrect) okPrm += 1;
    }
    res.oracle.push(okOracle / TRIALS);
    res.majority.push(okMaj / TRIALS);
    res.orm.push(okOrm / TRIALS);
    res.prm.push(okPrm / TRIALS);
  }
  return res;
}

const METHOD_META: Record<SelectMethod, { label: string; color: string }> = {
  oracle: { label: 'Oracle pass@N', color: 'var(--text-muted)' },
  majority: { label: 'Majority vote', color: 'var(--warn)' },
  orm: { label: 'ORM best-of-N', color: 'var(--danger)' },
  prm: { label: 'PRM best-of-N', color: 'var(--ok)' },
};

export function LongContextTestTimeLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('icl-bayes');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1
  const [iclK, setIclK] = useState<number>(8);
  const [iclNoise, setIclNoise] = useState<number>(0.3);
  const [iclPrior, setIclPrior] = useState<number>(0.25);

  // Preset 2
  const [ropeMethod, setRopeMethod] = useState<RopeMethod>('none');
  const [ropeScale, setRopeScale] = useState<number>(16);

  // Preset 3
  const [rotLen, setRotLen] = useState<number>(131072);
  const [rotHops, setRotHops] = useState<number>(4);
  const [streamMode, setStreamMode] = useState<StreamMode>('full');

  // Preset 4
  const [ttP, setTtP] = useState<number>(0.3);
  const [ttMethod, setTtMethod] = useState<SelectMethod>('orm');
  const [ttNIdx, setTtNIdx] = useState<number>(6);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'icl-bayes') {
      setIclK(8);
      setIclNoise(0.3);
      setIclPrior(0.25);
    } else if (id === 'rope-yarn') {
      setRopeMethod('none');
      setRopeScale(16);
    } else if (id === 'context-rot') {
      setRotLen(131072);
      setRotHops(4);
      setStreamMode('full');
    } else {
      setTtP(0.3);
      setTtMethod('orm');
      setTtNIdx(6);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lctt-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.02, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, ropeMethod, streamMode, ttMethod] }
  );

  const icl = useMemo(() => computeIclPosterior(iclK, iclNoise, iclPrior), [iclK, iclNoise, iclPrior]);
  const rope = useMemo(() => computeRope(ropeMethod, ropeScale), [ropeMethod, ropeScale]);
  const rot = useMemo(() => computeRot(rotLen, rotHops, streamMode), [rotLen, rotHops, streamMode]);
  const bon = useMemo(() => computeBestOfN(ttP), [ttP]);

  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;
  const bannerClass = showVerdict
    ? preset.isOkVerdict
      ? 'lab-banner--ok'
      : 'lab-banner--danger'
    : step > 0
    ? 'lab-banner--warn'
    : '';

  const btnSm = { padding: '0.15rem 0.45rem', fontSize: '0.73rem' } as const;
  const labelSm = { fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' } as const;

  const selN = N_GRID[ttNIdx];
  const bonKl = Math.log(selN) - (selN - 1) / selN;

  return (
    <CustomLab
      title="Interactive Lab: ICL Posterior, RoPE/YaRN Extension, Context Rot & Test-Time Compute"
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
        {/* Preset selector */}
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

        {/* Step pills */}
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

        {/* Prediction */}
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
          {presetId === 'icl-bayes' && (
            <>
              <label className="mono" style={labelSm}>
                <span>k demos = {iclK}:</span>
                <input
                  type="range"
                  min={0}
                  max={16}
                  step={1}
                  value={iclK}
                  onChange={(e) => setIclK(Number(e.target.value))}
                  style={{ width: 110 }}
                />
              </label>
              <div className="mono" style={labelSm}>
                <span>Label noise ε:</span>
                {[0, 0.1, 0.3, 0.5].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${iclNoise === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setIclNoise(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Prior p(true):</span>
                {[0.05, 0.25].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${iclPrior === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setIclPrior(v)}
                  >
                    {v === 0.05 ? 'rare 0.05' : 'uniform 0.25'}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'rope-yarn' && (
            <>
              <div className="mono" style={labelSm}>
                <span>Method:</span>
                {(
                  [
                    { id: 'none', label: 'Extrapolate' },
                    { id: 'pi', label: 'PI' },
                    { id: 'ntk', label: 'NTK-aware' },
                    { id: 'yarn', label: 'YaRN' },
                  ] as { id: RopeMethod; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${ropeMethod === m.id ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setRopeMethod(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Scale s:</span>
                {[2, 4, 8, 16, 32].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${ropeScale === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setRopeScale(v)}
                  >
                    {v}× ({(4 * v).toString()}K)
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'context-rot' && (
            <>
              <div className="mono" style={labelSm}>
                <span>Context L:</span>
                {[4096, 16384, 65536, 131072].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${rotLen === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setRotLen(v)}
                  >
                    {v / 1024}K
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Hops:</span>
                {[1, 2, 4].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${rotHops === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setRotHops(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>KV mode:</span>
                {(
                  [
                    { id: 'full', label: 'Full cache' },
                    { id: 'window', label: 'Window only' },
                    { id: 'window-sink', label: 'Window + 4 sinks' },
                  ] as { id: StreamMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`step-btn ${streamMode === m.id ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setStreamMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {presetId === 'test-time' && (
            <>
              <div className="mono" style={labelSm}>
                <span>Per-sample p:</span>
                {[0.05, 0.15, 0.3, 0.5].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${ttP === v ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setTtP(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mono" style={labelSm}>
                <span>Selector:</span>
                {(['oracle', 'majority', 'orm', 'prm'] as SelectMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${ttMethod === m ? 'active' : ''}`}
                    style={btnSm}
                    onClick={() => setTtMethod(m)}
                  >
                    {METHOD_META[m].label}
                  </button>
                ))}
              </div>
              <label className="mono" style={labelSm}>
                <span>N = {selN}:</span>
                <input
                  type="range"
                  min={0}
                  max={N_GRID.length - 1}
                  step={1}
                  value={ttNIdx}
                  onChange={(e) => setTtNIdx(Number(e.target.value))}
                  style={{ width: 100 }}
                />
              </label>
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
            {presetId === 'icl-bayes' && (
              <>
                <rect x="14" y="10" width="470" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Posterior p(concept | {iclK} demos) — {icl.nClean} clean, {icl.nNoisy} random-label
                </text>
                {icl.posterior.map((pv, idx) => {
                  const y = 50 + idx * 34;
                  const w = Math.max(2, pv * 300);
                  return (
                    <g key={CONCEPTS[idx]} className="lctt-anim">
                      <text x="30" y={y + 15} fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {CONCEPTS[idx]}
                      </text>
                      <rect x="124" y={y + 3} width="300" height="18" rx="4" fill="var(--bg-subtle)" />
                      <rect
                        x="124"
                        y={y + 3}
                        width={w}
                        height="18"
                        rx="4"
                        fill={idx === 0 ? 'var(--ok)' : 'var(--warn)'}
                        opacity={0.85}
                      />
                      <text x="432" y={y + 15} fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(pv * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <rect x="30" y="192" width="438" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="44" y="210" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
                  log-odds(true : one distractor) = {icl.logOdds.toFixed(2)} nats
                </text>
                <text x="44" y="228" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  slope/demo = (1−ε)·ln4 + ε·ln0.8 = {icl.slope.toFixed(3)} · toy acc ≈ {(icl.acc * 100).toFixed(1)}%
                </text>

                <rect x="498" y="10" width="308" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="514" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  p(true concept) vs. k (0…16)
                </text>
                <line x1="530" y1="220" x2="790" y2="220" stroke="var(--border-strong)" />
                <line x1="530" y1="50" x2="530" y2="220" stroke="var(--border-strong)" />
                <text x="514" y="54" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
                <text x="514" y="222" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <polyline
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2"
                  points={icl.traj.map((v, kk) => `${530 + kk * 16},${220 - v * 170}`).join(' ')}
                />
                {icl.traj.map((v, kk) => (
                  <circle
                    key={kk}
                    cx={530 + kk * 16}
                    cy={220 - v * 170}
                    r={kk === iclK ? 4.5 : 2}
                    fill={kk === iclK ? 'var(--accent)' : 'var(--ok)'}
                  />
                ))}
                <text x="530" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  k = 0
                </text>
                <text x="760" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  k = 16
                </text>
              </>
            )}

            {presetId === 'rope-yarn' && (
              <>
                <rect x="14" y="10" width="540" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  log₂(θ′ᵢ / θᵢ) per rotary pair (i = 0 high-freq → i = 63 low-freq)
                </text>
                <line x1="40" y1="62" x2="536" y2="62" stroke="var(--border-strong)" />
                <text x="30" y="58" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="30" y="214" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  −log₂ s
                </text>
                {rope.rows.map((row) => {
                  const maxDown = Math.log2(32);
                  const h = (-Math.log2(row.ratio) / maxDown) * 150;
                  const x = 44 + row.i * 7.6;
                  const fill = row.ood ? 'var(--danger)' : row.compressed ? 'var(--warn)' : 'var(--ok)';
                  return (
                    <rect
                      key={row.i}
                      className="lctt-anim"
                      x={x}
                      y={62}
                      width={5.6}
                      height={Math.max(1.5, h)}
                      fill={fill}
                      opacity={0.85}
                    />
                  );
                })}
                <line
                  x1={44 + rope.fullCycle * 7.6 - 1}
                  y1="44"
                  x2={44 + rope.fullCycle * 7.6 - 1}
                  y2="226"
                  stroke="var(--purple)"
                  strokeDasharray="3 3"
                />
                <text x={44 + rope.fullCycle * 7.6 + 4} y="50" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
                  λᵢ = L_train
                </text>
                <rect x="40" y="230" width="10" height="8" fill="var(--ok)" />
                <text x="56" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">in-distribution</text>
                <rect x="160" y="230" width="10" height="8" fill="var(--warn)" />
                <text x="176" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">high-freq compressed</text>
                <rect x="310" y="230" width="10" height="8" fill="var(--danger)" />
                <text x="326" y="238" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">OOD phase (unseen)</text>

                <rect x="568" y="10" width="238" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="584" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Extension Diagnostics
                </text>
                <text x="584" y="54" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  L_target = {(ropeScale * 4).toString()}K (s = {ropeScale})
                </text>
                <text x="584" y="76" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill={rope.oodCount > 0 ? 'var(--danger)' : 'var(--ok)'}>
                  OOD pairs: {rope.oodCount} / 64
                </text>
                <text x="584" y="98" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill={rope.compressedCount > 0 ? 'var(--warn)' : 'var(--ok)'}>
                  Compressed hi-freq: {rope.compressedCount}
                </text>
                <text x="584" y="120" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Pairs with λᵢ ≤ 4K: {rope.fullCycle}
                </text>
                <text x="584" y="142" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
                  mscale √(1/t) = {rope.sqrtInvT.toFixed(3)} · 1/t = {rope.invT.toFixed(3)}
                </text>
                <text x="584" y="164" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {ropeMethod === 'ntk'
                    ? `NTK base b′ = ${Math.round(rope.ntkBase).toLocaleString()}`
                    : ropeMethod === 'yarn'
                    ? 'ramp: r<1 → θ/s · r>32 → θ'
                    : ropeMethod === 'pi'
                    ? 'every θᵢ divided by s'
                    : 'θᵢ unchanged (raw RoPE)'}
                </text>
                <rect
                  x="584"
                  y="180"
                  width="206"
                  height="58"
                  rx="7"
                  fill={rope.oodCount === 0 && rope.compressedCount === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                  stroke={rope.oodCount === 0 && rope.compressedCount === 0 ? 'var(--ok-border)' : 'var(--danger-border)'}
                />
                <text x="598" y="200" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {rope.oodCount === 0 && rope.compressedCount === 0
                    ? 'HEALTHY: local + global intact'
                    : rope.oodCount > 0
                    ? 'FAIL: unseen rotation angles'
                    : 'DEGRADED: blurred local order'}
                </text>
                <text x="598" y="218" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {rope.oodCount > 0 ? 'expect PPL blow-up past 4K' : rope.compressedCount > 0 ? 'short-ctx PPL regresses' : 'brief fine-tune recommended'}
                </text>
              </>
            )}

            {presetId === 'context-rot' && (
              <>
                <rect x="14" y="10" width="520" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Accuracy vs. needle depth — L = {rotLen / 1024}K, {rotHops}-hop (toy model)
                </text>
                <line x1="60" y1="210" x2="510" y2="210" stroke="var(--border-strong)" />
                <line x1="60" y1="46" x2="60" y2="210" stroke="var(--border-strong)" />
                <text x="30" y="50" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>
                <text x="36" y="212" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>
                <polyline
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                  points={rot.single.map((v, i) => `${60 + i * 45},${210 - v * 160}`).join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2.2"
                  points={rot.curve.map((v, i) => `${60 + i * 45},${210 - v * 160}`).join(' ')}
                />
                {rot.curve.map((v, i) => (
                  <circle key={i} className="lctt-anim" cx={60 + i * 45} cy={210 - v * 160} r="3" fill="var(--danger)" />
                ))}
                <text x="60" y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">depth 0 (start)</text>
                <text x="250" y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">middle</text>
                <text x="436" y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">depth 1 (end)</text>
                <text x="60" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  dashed = 1-hop per-hop accuracy · solid = per-hop<tspan baselineShift="super" fontSize="5.8">{rotHops}</tspan> · middle = {(rot.mid * 100).toFixed(1)}%
                </text>

                <rect x="548" y="10" width="258" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="564" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Softmax mass per query (sinks)
                </text>
                {(
                  [
                    { k: 'sink', label: 'first 4 tokens (sink)', v: rot.mass.sink, c: 'var(--purple)' },
                    { k: 'window', label: 'recent window', v: rot.mass.window, c: 'var(--accent)' },
                    { k: 'evicted', label: 'middle (full cache)', v: rot.mass.evicted, c: 'var(--teal)' },
                  ] as const
                ).map((row, idx) => {
                  const y = 46 + idx * 40;
                  return (
                    <g key={row.k} className="lctt-anim">
                      <text x="564" y={y + 10} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {row.label}
                      </text>
                      <rect x="564" y={y + 16} width="200" height="12" rx="3" fill="var(--bg-elevated)" />
                      <rect x="564" y={y + 16} width={Math.max(1, row.v * 200)} height="12" rx="3" fill={row.c} />
                      <text x="770" y={y + 26} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
                        {row.v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
                <rect
                  x="564"
                  y="170"
                  width="226"
                  height="68"
                  rx="7"
                  fill={streamMode === 'window' ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                  stroke={streamMode === 'window' ? 'var(--danger-border)' : 'var(--ok-border)'}
                />
                <text x="578" y="190" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {streamMode === 'window' ? 'SINK EVICTED: mass forced onto' : streamMode === 'window-sink' ? 'StreamingLLM: sinks retained' : 'Full cache: O(L) memory'}
                </text>
                <text x="578" y="208" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {streamMode === 'window'
                    ? `content tokens (${rot.windowInflation.toFixed(2)}× inflation)`
                    : streamMode === 'window-sink'
                    ? 'O(window) memory, stable PPL'
                    : 'sink + content mass preserved'}
                </text>
                <text x="578" y="226" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {streamMode === 'window' ? '→ perplexity spikes (Xiao 2024)' : 'Σ softmax = 1 always holds'}
                </text>
              </>
            )}

            {presetId === 'test-time' && (
              <>
                <rect x="14" y="10" width="540" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  Accuracy vs. samples N (log₂ axis), per-sample p = {ttP}
                </text>
                <line x1="60" y1="210" x2="530" y2="210" stroke="var(--border-strong)" />
                <line x1="60" y1="44" x2="60" y2="210" stroke="var(--border-strong)" />
                <text x="30" y="48" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>
                <text x="36" y="212" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>
                {N_GRID.map((n, i) => (
                  <text key={n} x={56 + i * 57} y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {n}
                  </text>
                ))}
                <line
                  x1={60 + ttNIdx * 57}
                  y1="44"
                  x2={60 + ttNIdx * 57}
                  y2="210"
                  stroke="var(--accent)"
                  strokeDasharray="3 3"
                />
                {(['oracle', 'majority', 'orm', 'prm'] as SelectMethod[]).map((m) => (
                  <polyline
                    key={m}
                    fill="none"
                    stroke={METHOD_META[m].color}
                    strokeWidth={m === ttMethod ? 3 : 1.3}
                    opacity={m === ttMethod ? 1 : 0.55}
                    strokeDasharray={m === 'oracle' ? '4 3' : undefined}
                    points={bon[m].map((v, i) => `${60 + i * 57},${210 - v * 160}`).join(' ')}
                  />
                ))}
                {(['oracle', 'majority', 'orm', 'prm'] as SelectMethod[]).map((m, idx) => (
                  <g key={m}>
                    <rect x={64 + idx * 118} y="234" width="10" height="8" fill={METHOD_META[m].color} />
                    <text x={80 + idx * 118} y="242" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {METHOD_META[m].label}
                    </text>
                  </g>
                ))}

                <rect x="568" y="10" width="238" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="584" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
                  At N = {selN}
                </text>
                {(['oracle', 'majority', 'orm', 'prm'] as SelectMethod[]).map((m, idx) => (
                  <text
                    key={m}
                    className="lctt-anim"
                    x="584"
                    y={54 + idx * 20}
                    fontSize="7.9"
                    fontWeight={m === ttMethod ? 700 : 400}
                    fontFamily="var(--font-mono)"
                    fill={METHOD_META[m].color}
                  >
                    {METHOD_META[m].label}: {(bon[m][ttNIdx] * 100).toFixed(1)}%
                  </text>
                ))}
                <text x="584" y="146" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Peak {METHOD_META[ttMethod].label}:
                </text>
                <text x="584" y="162" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {(Math.max(...bon[ttMethod]) * 100).toFixed(1)}% at N ={' '}
                  {N_GRID[bon[ttMethod].indexOf(Math.max(...bon[ttMethod]))]}
                </text>
                <text x="584" y="186" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
                  KL(BoN ‖ π) = ln N − (N−1)/N
                </text>
                <text x="584" y="202" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
                  = {bonKl.toFixed(3)} nats
                </text>
                <text x="584" y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Gen cost ∝ N · trace length
                </text>
                <text x="584" y="242" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  (2K-token traces → {(selN * 2).toString()}K tokens)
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
