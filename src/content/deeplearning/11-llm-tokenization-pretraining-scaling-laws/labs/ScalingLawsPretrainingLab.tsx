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

type PresetId = 'bpe-bytes' | 'chinchilla-isoflop' | 'inference-optimal' | 'wsd-stability';
type ScalingFit = 'hoffmann' | 'epoch';
type ScheduleKind = 'cosine' | 'wsd' | 'constant';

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
  'bpe-bytes': {
    id: 'bpe-bytes',
    shortLabel: '1. BPE Merges & UTF-8 Fertility',
    title: 'Byte-Pair Encoding Merge Trace & Script-Dependent Byte Fertility',
    subtitle: 'Sennrich toy corpus: low×5 · lower×2 · newest×6 · widest×3',
    predictionPrompt:
      'Starting from 79 character tokens, the first BPE merge picks the most frequent adjacent pair. Which pair wins, and how many tokens remain after merging it?',
    options: [
      { id: 'lo', label: '(l, o) wins with count 7 → 72 tokens remain' },
      { id: 'es', label: '(e, s) wins with count 9 (tie with (s, t), broken lexicographically) → 70 tokens remain' },
      { id: 'we', label: '(w, e) wins with count 8 → 71 tokens remain' },
    ],
    truth: 'es',
    stepSummaries: [
      'Inspect the toy corpus as character sequences (79 tokens). Predict the first merge before sliding the merge counter.',
      'Each merge replaces the most frequent adjacent pair everywhere it occurs. Count(e,s) = 6 (newest) + 3 (widest) = 9, so 9 tokens disappear: 79 → 70.',
      'Merges compound: (es, t) → est removes 9 more, then (l, o) and (lo, w) each remove 7. After 4 merges the corpus is 47 tokens — a 1.68× compression.',
      'Switch to the right panel: a byte-level model starts from UTF-8 bytes, so Hindi/Thai pay ~3 bytes per character vs. 1 for English — the root of tokenizer fertility skew.',
    ],
    verdictSummary:
      'BPE is greedy frequency compression; merges learned on English-heavy data leave multi-byte scripts under-merged, inflating sequence length, cost and context usage.',
    isOkVerdict: true,
  },
  'chinchilla-isoflop': {
    id: 'chinchilla-isoflop',
    shortLabel: '2. Chinchilla IsoFLOP',
    title: 'Compute-Optimal Allocation on an IsoFLOP Curve: L(N, D) = E + A/N^α + B/D^β',
    subtitle: 'Constraint C ≈ 6·N·D training FLOPs',
    predictionPrompt:
      'At fixed compute C, what happens to the final loss if you train a model 10× larger than compute-optimal (on 10× fewer tokens)?',
    options: [
      { id: 'better', label: 'Loss improves — bigger models are always strictly better at fixed compute' },
      { id: 'flat', label: 'Loss is unchanged because C = 6ND is preserved' },
      { id: 'worse', label: 'Loss gets worse: the data term B/D^β grows faster than the parameter term A/N^α shrinks' },
    ],
    truth: 'worse',
    stepSummaries: [
      'Pick a compute budget C. Every point on the curve uses exactly C FLOPs, trading parameters N against tokens D = C / (6N).',
      'The curve is U-shaped: small N is capacity-limited (A/N^α dominates), large N is data-starved (B/D^β dominates). The minimum is N_opt = G·(C/6)^(β/(α+β)).',
      'Slide tokens-per-parameter. 20 tok/param sits near the optimum; Gopher-style ~1 tok/param and heavy over-training both pay a loss penalty, but over-training buys a smaller model.',
      'Toggle the Epoch AI replication fit: the exponent a = β/(α+β) moves from ≈0.45 to ≈0.51, closer to the "scale N and D equally" rule N ∝ √C, D ∝ √C.',
    ],
    verdictSummary:
      'Compute-optimal training balances N and D (~20 tokens/param); deviating either way along an isoFLOP curve costs loss, quantified exactly by the fitted parametric law.',
    isOkVerdict: true,
  },
  'inference-optimal': {
    id: 'inference-optimal',
    shortLabel: '3. Inference-Optimal Over-Training',
    title: 'Beyond Chinchilla: Minimizing Training + Lifetime Inference FLOPs at Fixed Target Loss',
    subtitle: 'Total = 6·N·D_train + 2·N·D_inference',
    predictionPrompt:
      'If the model will serve 10T+ inference tokens over its lifetime, how should the compute-optimal model size change at the same target loss?',
    options: [
      { id: 'bigger', label: 'Larger model, fewer tokens — inference cost does not depend on N' },
      { id: 'smaller', label: 'Smaller model trained on many more tokens (well beyond 20 tok/param)' },
      { id: 'same', label: 'Unchanged — inference cost is independent of training allocation' },
    ],
    truth: 'smaller',
    stepSummaries: [
      'The target loss is fixed to the Chinchilla-optimal loss at the anchor training budget. Every curve point reaches that same loss.',
      'For each N, solve D_req(N) = [B / (ℓ − E − A / N^α)]^(1/β). Smaller N needs disproportionately more tokens; below a floor, no D can reach ℓ.',
      'Add lifetime inference tokens. Inference costs 2N FLOPs/token, so the total-cost minimum slides toward smaller N and far larger tokens/param.',
      'This is the economics behind Llama 3 8B (15T tokens, ~1,875 tok/param) and Qwen3 small models (36T tokens): extra training is amortized over billions of queries.',
    ],
    verdictSummary:
      'When inference demand is large, the cost-optimal model is smaller and over-trained; training FLOPs rise modestly while serving FLOPs fall proportionally to N.',
    isOkVerdict: true,
  },
  'wsd-stability': {
    id: 'wsd-stability',
    shortLabel: '4. WSD Schedules & Loss Spikes',
    title: 'Cosine vs. Warmup–Stable–Decay Schedules, Attention-Logit Growth & Loss-Spike Forensics',
    subtitle: 'Toy dynamical model (illustrative): 1,000 steps, 50-step warmup',
    predictionPrompt:
      'With peak LR 4e−3, WSD holds the peak for 80% of training. Without QK-Norm or z-loss, what does the forensic trace show?',
    options: [
      { id: 'smooth', label: 'Smoother than cosine, because the constant phase has no LR changes' },
      { id: 'spikes', label: 'Attention logits grow ∝ Σ η, cross the stability threshold, and trigger loss spikes (with partial self-recovery)' },
      { id: 'noeffect', label: 'Schedule shape has no effect on stability; only batch size matters' },
    ],
    truth: 'spikes',
    stepSummaries: [
      'Choose a schedule and peak LR. Watch the LR curve (top) and the loss curve (bottom).',
      'Loss ≈ deterministic progress driven by the LR area S₁ = Σ η plus a noise floor ∝ η(t). Annealing removes the noise floor — WSD drops sharply during its decay phase.',
      'Without QK-Norm, the max attention logit grows multiplicatively with Σ η; past the threshold, softmax saturates and the loss spikes. Without z-loss, log Z drifts upward too.',
      'Enable QK-Norm and z-loss: logits are bounded, spikes vanish, and WSD reaches the same or better final loss than cosine while supporting mid-run checkpoint branching.',
    ],
    verdictSummary:
      'WSD and cosine reach similar final loss, but high sustained LR amplifies logit drift; QK-Norm bounds attention logits and z-loss pins log Z — the standard spike-prevention stack.',
    isOkVerdict: false,
  },
};

const PRESET_ORDER: PresetId[] = ['bpe-bytes', 'chinchilla-isoflop', 'inference-optimal', 'wsd-stability'];
const STEP_LABELS = ['Predict', 'Mechanism', 'Trade-off', 'Verdict'];

// ---------- Preset 1: BPE ----------
const BPE_CORPUS: { word: string; count: number }[] = [
  { word: 'low', count: 5 },
  { word: 'lower', count: 2 },
  { word: 'newest', count: 6 },
  { word: 'widest', count: 3 },
];

interface BpeResult {
  merges: { pair: string; count: number; tokensAfter: number }[];
  segmentations: { word: string; count: number; tokens: string[] }[];
  totalTokens: number;
  initialTokens: number;
}

function runBpe(numMerges: number): BpeResult {
  let segs = BPE_CORPUS.map((w) => ({ word: w.word, count: w.count, tokens: w.word.split('') }));
  const tokenTotal = () => segs.reduce((acc, s) => acc + s.tokens.length * s.count, 0);
  const initialTokens = tokenTotal();
  const merges: BpeResult['merges'] = [];
  for (let m = 0; m < numMerges; m++) {
    const pairCounts = new Map<string, number>();
    for (const s of segs) {
      for (let i = 0; i < s.tokens.length - 1; i++) {
        const key = `${s.tokens[i]}\u0001${s.tokens[i + 1]}`;
        pairCounts.set(key, (pairCounts.get(key) ?? 0) + s.count);
      }
    }
    if (pairCounts.size === 0) break;
    const ranked = Array.from(pairCounts.entries()).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
    });
    const [bestKey, bestCount] = ranked[0];
    const [left, right] = bestKey.split('\u0001');
    segs = segs.map((s) => {
      const out: string[] = [];
      let i = 0;
      while (i < s.tokens.length) {
        if (i < s.tokens.length - 1 && s.tokens[i] === left && s.tokens[i + 1] === right) {
          out.push(left + right);
          i += 2;
        } else {
          out.push(s.tokens[i]);
          i += 1;
        }
      }
      return { ...s, tokens: out };
    });
    merges.push({ pair: `(${left}, ${right}) → ${left + right}`, count: bestCount, tokensAfter: tokenTotal() });
  }
  return { merges, segmentations: segs, totalTokens: tokenTotal(), initialTokens };
}

const SCRIPT_SAMPLES: { lang: string; text: string }[] = [
  { lang: 'English', text: 'hello world' },
  { lang: 'Vietnamese', text: 'xin chào thế giới' },
  { lang: 'Chinese', text: '你好世界' },
  { lang: 'Hindi', text: 'नमस्ते दुनिया' },
  { lang: 'Thai', text: 'สวัสดีชาวโลก' },
];

// ---------- Presets 2 & 3: scaling laws ----------
const FITS: Record<ScalingFit, { E: number; A: number; B: number; alpha: number; beta: number; label: string }> = {
  hoffmann: { E: 1.69, A: 406.4, B: 410.7, alpha: 0.34, beta: 0.28, label: 'Hoffmann et al. 2022 (Approach 3)' },
  epoch: { E: 1.8172, A: 482.01, B: 2085.43, alpha: 0.3478, beta: 0.3658, label: 'Besiroglu et al. 2024 (replication)' },
};

function lossAt(fit: ScalingFit, N: number, D: number) {
  const f = FITS[fit];
  return f.E + f.A / Math.pow(N, f.alpha) + f.B / Math.pow(D, f.beta);
}

function computeOptimal(fit: ScalingFit, C: number) {
  const f = FITS[fit];
  const G = Math.pow((f.alpha * f.A) / (f.beta * f.B), 1 / (f.alpha + f.beta));
  const a = f.beta / (f.alpha + f.beta);
  const N = G * Math.pow(C / 6, a);
  const D = C / (6 * N);
  return { N, D, a, G, L: lossAt(fit, N, D) };
}

function fmtSci(v: number, digits = 2) {
  if (!isFinite(v)) return '∞';
  const exp = Math.floor(Math.log10(Math.abs(v)));
  const mant = v / Math.pow(10, exp);
  return `${mant.toFixed(digits)}e${exp}`;
}

function fmtParams(n: number) {
  if (n >= 1e12) return `${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(0)}M`;
  return n.toFixed(0);
}

// ---------- Preset 4: WSD & stability toy model ----------
const T_STEPS = 1000;
const WARMUP = 50;
const LOGIT_THRESHOLD = 50;
const LOGZ_THRESHOLD = 25;

function lrAt(kind: ScheduleKind, t: number, peak: number, decayFrac: number) {
  const minLr = peak * 0.1;
  if (t < WARMUP) return (peak * (t + 1)) / WARMUP;
  if (kind === 'constant') return peak;
  if (kind === 'cosine') {
    const p = (t - WARMUP) / (T_STEPS - WARMUP);
    return minLr + 0.5 * (peak - minLr) * (1 + Math.cos(Math.PI * p));
  }
  const decayStart = Math.floor(T_STEPS * (1 - decayFrac));
  if (t < decayStart) return peak;
  const p = (t - decayStart) / (T_STEPS - decayStart);
  // 1 − sqrt cooldown shape (Hägele et al., 2024)
  return minLr + (peak - minLr) * (1 - Math.sqrt(p));
}

function simulateTraining(kind: ScheduleKind, peak: number, decayFrac: number, qkNorm: boolean, zLoss: boolean) {
  const lr: number[] = [];
  const loss: number[] = [];
  const maxLogit: number[] = [];
  const logZ: number[] = [];
  const spikeSteps: number[] = [];
  let S1 = 0;
  let m = 5;
  let lz = 2;
  let bump = 0;
  for (let t = 0; t < T_STEPS; t++) {
    const eta = lrAt(kind, t, peak, decayFrac);
    S1 += eta;
    // attention-logit growth: multiplicative in eta without QK-Norm, bounded with it
    if (qkNorm) {
      m = 8 + 4 * (1 - Math.exp(-S1));
    } else {
      m = m * (1 + 0.88 * eta);
    }
    // output log-partition drift: linear in eta without z-loss, pinned with it
    if (zLoss) {
      lz = lz + 6 * eta - 0.02 * lz;
    } else {
      lz = lz + 6 * eta;
    }
    let spiked = false;
    if (m > LOGIT_THRESHOLD) {
      spiked = true;
      m *= 0.55;
    }
    if (lz > LOGZ_THRESHOLD) {
      spiked = true;
      lz *= 0.55;
    }
    if (spiked) {
      bump += 1.4;
      spikeSteps.push(t);
    }
    bump *= 0.95;
    const det = 2.0 + 1.6 * Math.pow(1 + 35 * S1, -0.5);
    const noise = 0.22 * (eta / 3e-3);
    lr.push(eta);
    loss.push(det + noise + bump);
    maxLogit.push(m);
    logZ.push(lz);
  }
  return {
    lr,
    loss,
    maxLogit,
    logZ,
    spikeSteps,
    finalLoss: loss.slice(-10).reduce((a, c) => a + c, 0) / 10,
    peakLogit: Math.max(...maxLogit),
    peakLogZ: Math.max(...logZ),
  };
}

function polyline(values: number[], x0: number, y0: number, w: number, h: number, lo: number, hi: number, stride = 5) {
  const pts: string[] = [];
  for (let i = 0; i < values.length; i += stride) {
    const x = x0 + (i / (values.length - 1)) * w;
    const v = Math.min(hi, Math.max(lo, values[i]));
    const y = y0 + h - ((v - lo) / Math.max(hi - lo, 1e-9)) * h;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function ScalingLawsPretrainingLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('bpe-bytes');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1
  const [numMerges, setNumMerges] = useState<number>(0);
  // Presets 2 & 3
  const [fit, setFit] = useState<ScalingFit>('hoffmann');
  const [logC, setLogC] = useState<number>(23.8);
  const [tokPerParam, setTokPerParam] = useState<number>(20);
  const [logInf, setLogInf] = useState<number>(0);
  // Preset 4
  const [schedule, setSchedule] = useState<ScheduleKind>('wsd');
  const [peakLr, setPeakLr] = useState<number>(4e-3);
  const [decayFrac, setDecayFrac] = useState<number>(0.2);
  const [qkNorm, setQkNorm] = useState<boolean>(false);
  const [zLoss, setZLoss] = useState<boolean>(false);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'bpe-bytes') setNumMerges(0);
    if (id === 'chinchilla-isoflop') {
      setLogC(23.8);
      setTokPerParam(20);
      setFit('hoffmann');
    }
    if (id === 'inference-optimal') {
      setLogInf(0);
      setFit('hoffmann');
    }
    if (id === 'wsd-stability') {
      setSchedule('wsd');
      setPeakLr(4e-3);
      setDecayFrac(0.2);
      setQkNorm(false);
      setZLoss(false);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.scaling-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.025, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, fit, schedule, qkNorm, zLoss] }
  );

  // ----- Preset 1 -----
  const bpe = useMemo(() => runBpe(numMerges), [numMerges]);
  const scriptStats = useMemo(() => {
    const enc = new TextEncoder();
    return SCRIPT_SAMPLES.map((s) => {
      const bytes = enc.encode(s.text).length;
      const chars = Array.from(s.text).length;
      return { ...s, bytes, chars, bpc: bytes / chars };
    });
  }, []);

  // ----- Preset 2 -----
  const C = Math.pow(10, logC);
  const iso = useMemo(() => {
    const opt = computeOptimal(fit, C);
    const pts: { N: number; L: number }[] = [];
    for (let k = -60; k <= 60; k++) {
      const N = opt.N * Math.pow(10, k / 40);
      pts.push({ N, L: lossAt(fit, N, C / (6 * N)) });
    }
    const markerN = Math.sqrt(C / (6 * tokPerParam));
    const markerD = tokPerParam * markerN;
    const markerL = lossAt(fit, markerN, markerD);
    return { opt, pts, markerN, markerD, markerL };
  }, [fit, C, tokPerParam]);

  // ----- Preset 3 -----
  const inf = useMemo(() => {
    const anchorC = Math.pow(10, 23);
    const f = FITS[fit];
    const anchor = computeOptimal(fit, anchorC);
    const target = anchor.L;
    const Dinf = logInf <= 0 ? 0 : Math.pow(10, logInf);
    const curve: { N: number; D: number; total: number; train: number }[] = [];
    for (let k = -40; k <= 30; k++) {
      const N = anchor.N * Math.pow(10, k / 30);
      const slack = target - f.E - f.A / Math.pow(N, f.alpha);
      if (slack <= 1e-6) continue;
      const D = Math.pow(f.B / slack, 1 / f.beta);
      const train = 6 * N * D;
      const total = train + 2 * N * Dinf;
      curve.push({ N, D, total, train });
    }
    let best = curve[0];
    for (const c of curve) if (c.total < best.total) best = c;
    const chinchillaTotal = 6 * anchor.N * anchor.D + 2 * anchor.N * Dinf;
    return { anchor, target, curve, best, chinchillaTotal, Dinf };
  }, [fit, logInf]);

  // ----- Preset 4 -----
  const sim = useMemo(
    () => simulateTraining(schedule, peakLr, decayFrac, qkNorm, zLoss),
    [schedule, peakLr, decayFrac, qkNorm, zLoss]
  );
  const cosineRef = useMemo(
    () => simulateTraining('cosine', peakLr, decayFrac, true, true),
    [peakLr, decayFrac]
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;
  const verdictOk = presetId === 'wsd-stability' ? sim.spikeSteps.length === 0 : preset.isOkVerdict;
  const bannerClass = showVerdict ? (verdictOk ? 'lab-banner--ok' : 'lab-banner--danger') : step > 0 ? 'lab-banner--warn' : '';

  // Shared plotting helpers for preset 2/3
  const isoPlot = useMemo(() => {
    const xs = iso.pts.map((p) => Math.log10(p.N));
    const ys = iso.pts.map((p) => p.L);
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.min(Math.max(...ys), yMin + 0.6);
    const px = (logN: number) => 40 + ((logN - xMin) / (xMax - xMin)) * 420;
    const py = (L: number) => 230 - ((Math.min(L, yMax) - yMin) / Math.max(yMax - yMin, 1e-6)) * 170;
    return { xMin, xMax, yMin, yMax, px, py };
  }, [iso]);

  const infPlot = useMemo(() => {
    const xs = inf.curve.map((p) => Math.log10(p.N));
    const ys = inf.curve.map((p) => Math.log10(p.total));
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.min(Math.max(...ys), yMin + 1.5);
    const px = (logN: number) => 40 + ((logN - xMin) / Math.max(xMax - xMin, 1e-6)) * 420;
    const py = (logT: number) => 230 - ((Math.min(logT, yMax) - yMin) / Math.max(yMax - yMin, 1e-6)) * 170;
    return { xMin, xMax, yMin, yMax, px, py };
  }, [inf]);

  const lossLo = Math.min(...sim.loss, ...cosineRef.loss) - 0.05;
  const lossHi = Math.min(Math.max(...sim.loss), lossLo + 2.2);

  return (
    <CustomLab
      title="Interactive Lab: Tokenizer Compression, Chinchilla Scaling, Over-Training & Training Stability"
      badge="Predict · Observe · Explain"
      actions={
        <div className="prim-controls">
          <button type="button" className="step-btn" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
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

        {/* Prediction box */}
        {step === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.81rem', fontWeight: 700, color: 'var(--accent)' }}>
                Predict Before Stepping ({preset.title})
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.4rem' }}>{preset.predictionPrompt}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {preset.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`step-btn ${prediction === o.id ? 'active' : ''}`}
                  style={{ fontSize: '0.74rem', padding: '0.25rem 0.55rem', textAlign: 'left' }}
                  onClick={() => setPrediction(o.id)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Controls */}
        <div
          className="panel-box"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', padding: '0.5rem 0.75rem' }}
        >
          {presetId === 'bpe-bytes' && (
            <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>BPE merges = {numMerges}:</span>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={numMerges}
                onChange={(e) => setNumMerges(Number(e.target.value))}
                style={{ width: 160 }}
              />
            </label>
          )}

          {(presetId === 'chinchilla-isoflop' || presetId === 'inference-optimal') && (
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.75rem' }}>
                Fit:
              </span>
              {(['hoffmann', 'epoch'] as ScalingFit[]).map((fid) => (
                <button
                  key={fid}
                  type="button"
                  className={`step-btn ${fit === fid ? 'active' : ''}`}
                  style={{ padding: '0.15rem 0.48rem', fontSize: '0.72rem' }}
                  onClick={() => setFit(fid)}
                >
                  {FITS[fid].label}
                </button>
              ))}
            </div>
          )}

          {presetId === 'chinchilla-isoflop' && (
            <>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>C = 10<sup>{logC.toFixed(1)}</sup> FLOPs:</span>
                <input
                  type="range"
                  min={20}
                  max={26}
                  step={0.1}
                  value={logC}
                  onChange={(e) => setLogC(Number(e.target.value))}
                  style={{ width: 110 }}
                />
              </label>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Tokens/param = {tokPerParam.toFixed(0)}:</span>
                <input
                  type="range"
                  min={0}
                  max={3.3}
                  step={0.05}
                  value={Math.log10(tokPerParam)}
                  onChange={(e) => setTokPerParam(Math.pow(10, Number(e.target.value)))}
                  style={{ width: 110 }}
                />
              </label>
            </>
          )}

          {presetId === 'inference-optimal' && (
            <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span>Lifetime inference tokens = {logInf <= 0 ? '0' : `10^${logInf.toFixed(1)}`}:</span>
              <input
                type="range"
                min={0}
                max={14}
                step={0.2}
                value={logInf}
                onChange={(e) => setLogInf(Number(e.target.value))}
                style={{ width: 140 }}
              />
            </label>
          )}

          {presetId === 'wsd-stability' && (
            <>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.75rem' }}>
                  Schedule:
                </span>
                {(['cosine', 'wsd', 'constant'] as ScheduleKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-btn ${schedule === k ? 'active' : ''}`}
                    style={{ padding: '0.15rem 0.48rem', fontSize: '0.72rem' }}
                    onClick={() => setSchedule(k)}
                  >
                    {k === 'wsd' ? 'WSD' : k === 'cosine' ? 'Cosine' : 'Constant'}
                  </button>
                ))}
              </div>
              <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Peak η = {(peakLr * 1000).toFixed(1)}e−3:</span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={peakLr * 1000}
                  onChange={(e) => setPeakLr(Number(e.target.value) / 1000)}
                  style={{ width: 90 }}
                />
              </label>
              {schedule === 'wsd' && (
                <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span>Decay = {(decayFrac * 100).toFixed(0)}%:</span>
                  <input
                    type="range"
                    min={0.05}
                    max={0.4}
                    step={0.05}
                    value={decayFrac}
                    onChange={(e) => setDecayFrac(Number(e.target.value))}
                    style={{ width: 80 }}
                  />
                </label>
              )}
              <button
                type="button"
                className={`step-btn ${qkNorm ? 'active' : ''}`}
                style={{ padding: '0.15rem 0.48rem', fontSize: '0.72rem' }}
                onClick={() => setQkNorm((v) => !v)}
              >
                QK-Norm {qkNorm ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${zLoss ? 'active' : ''}`}
                style={{ padding: '0.15rem 0.48rem', fontSize: '0.72rem' }}
                onClick={() => setZLoss((v) => !v)}
              >
                z-loss {zLoss ? 'ON' : 'OFF'}
              </button>
            </>
          )}
        </div>

        {/* Main visualization */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem', background: 'var(--bg-elevated)' }}>
          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'bpe-bytes' && (
              <>
                <rect x="14" y="10" width="470" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Segmentation after {numMerges} merge(s): {bpe.totalTokens} tokens (from {bpe.initialTokens})
                </text>
                {bpe.segmentations.map((s, idx) => {
                  const y = 44 + idx * 28;
                  let x = 110;
                  return (
                    <g key={s.word} className="scaling-lab-anim">
                      <text x="28" y={y + 13} fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {s.word} ×{s.count}
                      </text>
                      {s.tokens.map((tok, ti) => {
                        const w = 16 + tok.length * 7;
                        const node = (
                          <g key={`${s.word}-${ti}`}>
                            <rect
                              x={x}
                              y={y}
                              width={w}
                              height={18}
                              rx="4"
                              fill={tok.length > 1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                              stroke={tok.length > 1 ? 'var(--ok-border)' : 'var(--border)'}
                            />
                            <text
                              x={x + w / 2}
                              y={y + 12.5}
                              fontSize="8"
                              textAnchor="middle"
                              fontFamily="var(--font-mono)"
                              fill="var(--text)"
                            >
                              {tok}
                            </text>
                          </g>
                        );
                        x += w + 4;
                        return node;
                      })}
                    </g>
                  );
                })}
                <text x="28" y="168" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Merge log (count → corpus tokens after merge)
                </text>
                {bpe.merges.slice(-5).map((mg, i) => {
                  const globalIdx = bpe.merges.length - Math.min(5, bpe.merges.length) + i + 1;
                  return (
                    <text
                      key={mg.pair + globalIdx}
                      x="28"
                      y={184 + i * 13}
                      fontSize="7.8"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                      className="scaling-lab-anim"
                    >
                      #{globalIdx}: {mg.pair} · count {mg.count} → {mg.tokensAfter} tokens
                    </text>
                  );
                })}
                {bpe.merges.length === 0 && (
                  <text x="28" y="186" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    No merges yet — every character is its own token.
                  </text>
                )}

                <rect x="498" y="10" width="308" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  UTF-8 Bytes per Character (byte-level base)
                </text>
                {scriptStats.map((s, idx) => {
                  const y = 46 + idx * 30;
                  const barW = (s.bpc / 3.2) * 150;
                  const color = s.bpc > 2.5 ? 'var(--danger)' : s.bpc > 1.3 ? 'var(--warn)' : 'var(--ok)';
                  return (
                    <g key={s.lang} className="scaling-lab-anim">
                      <text x="512" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {s.lang}
                      </text>
                      <rect x="590" y={y} width="150" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect x="590" y={y} width={barW} height="16" rx="3" fill={color} opacity="0.8" />
                      <text x="748" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                        {s.bpc.toFixed(2)}
                      </text>
                      <text x="590" y={y + 26} fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {s.chars} chars → {s.bytes} bytes
                      </text>
                    </g>
                  );
                })}
                <text x="512" y="212" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Bytes = token count for a raw byte model
                </text>
                <text x="512" y="226" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  before any merges or BLT patching.
                </text>
                <text x="512" y="242" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Under-merged scripts inherit this skew.
                </text>
              </>
            )}

            {presetId === 'chinchilla-isoflop' && (
              <>
                <rect x="14" y="10" width="470" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  IsoFLOP curve at C = {fmtSci(C, 1)} FLOPs (loss vs. log₁₀ N)
                </text>
                <line x1="40" y1="230" x2="460" y2="230" stroke="var(--border-strong)" />
                <line x1="40" y1="56" x2="40" y2="230" stroke="var(--border-strong)" />
                <polyline
                  points={iso.pts
                    .map((p) => `${isoPlot.px(Math.log10(p.N)).toFixed(1)},${isoPlot.py(p.L).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <circle cx={isoPlot.px(Math.log10(iso.opt.N))} cy={isoPlot.py(iso.opt.L)} r="5" fill="var(--ok)" />
                {Math.log10(iso.markerN) >= isoPlot.xMin && Math.log10(iso.markerN) <= isoPlot.xMax && (
                  <circle
                    cx={isoPlot.px(Math.log10(iso.markerN))}
                    cy={isoPlot.py(iso.markerL)}
                    r="5"
                    fill="none"
                    stroke="var(--warn)"
                    strokeWidth="2.2"
                  />
                )}
                <text x="44" y="246" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  N = {fmtParams(Math.pow(10, isoPlot.xMin))}
                </text>
                <text x="400" y="246" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  N = {fmtParams(Math.pow(10, isoPlot.xMax))}
                </text>
                <text x="48" y="64" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  L = {isoPlot.yMax.toFixed(3)}
                </text>
                <text x="48" y="224" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  L = {isoPlot.yMin.toFixed(3)}
                </text>

                <rect x="498" y="10" width="308" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Allocation Diagnostics
                </text>
                <rect x="512" y="42" width="280" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="524" y="60" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  ● Optimum: N = {fmtParams(iso.opt.N)}, D = {fmtSci(iso.opt.D, 2)}
                </text>
                <text x="524" y="76" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  D/N = {(iso.opt.D / iso.opt.N).toFixed(1)} tok/param · L* = {iso.opt.L.toFixed(4)}
                </text>
                <text x="524" y="92" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  N ∝ C<tspan baselineShift="super" fontSize="5.8">{iso.opt.a.toFixed(3)}</tspan> · D ∝ C<tspan baselineShift="super" fontSize="5.8">{(1 - iso.opt.a).toFixed(3)}</tspan>
                </text>
                <text x="524" y="104" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  G = {iso.opt.G.toFixed(3)} (closed form)
                </text>
                <rect x="512" y="118" width="280" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="524" y="136" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  ○ Marker: {tokPerParam.toFixed(0)} tok/param
                </text>
                <text x="524" y="152" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  N = {fmtParams(iso.markerN)}, D = {fmtSci(iso.markerD, 2)}
                </text>
                <text x="524" y="168" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  ΔL vs. optimum = +{(iso.markerL - iso.opt.L).toFixed(4)} nats
                </text>
                <text x="524" y="183" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Serving FLOPs/token = {(iso.markerN / iso.opt.N).toFixed(2)}× optimum
                </text>
                <text x="512" y="208" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Chinchilla (70B, 1.4T) ≈ 5.9e23 FLOPs
                </text>
                <text x="512" y="222" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Gopher (280B, 300B) ≈ 5.0e23 FLOPs
                </text>
                <text x="512" y="238" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Kaplan 2020: N ∝ C<tspan baselineShift="super" fontSize="5.6">0.73</tspan>, D ∝ C<tspan baselineShift="super" fontSize="5.6">0.27</tspan>
                </text>
              </>
            )}

            {presetId === 'inference-optimal' && (
              <>
                <rect x="14" y="10" width="470" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Total FLOPs to reach L = {inf.target.toFixed(4)} (log₁₀ total vs. log₁₀ N)
                </text>
                <line x1="40" y1="230" x2="460" y2="230" stroke="var(--border-strong)" />
                <line x1="40" y1="56" x2="40" y2="230" stroke="var(--border-strong)" />
                <polyline
                  points={inf.curve
                    .map((p) => `${infPlot.px(Math.log10(p.N)).toFixed(1)},${infPlot.py(Math.log10(p.train)).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeDasharray="4 3"
                  strokeWidth="1.5"
                />
                <polyline
                  points={inf.curve
                    .map((p) => `${infPlot.px(Math.log10(p.N)).toFixed(1)},${infPlot.py(Math.log10(p.total)).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <circle
                  cx={infPlot.px(Math.log10(inf.anchor.N))}
                  cy={infPlot.py(Math.log10(inf.chinchillaTotal))}
                  r="5"
                  fill="none"
                  stroke="var(--warn)"
                  strokeWidth="2.2"
                />
                <circle cx={infPlot.px(Math.log10(inf.best.N))} cy={infPlot.py(Math.log10(inf.best.total))} r="5" fill="var(--ok)" />
                <text x="44" y="246" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  N = {fmtParams(Math.pow(10, infPlot.xMin))}
                </text>
                <text x="400" y="246" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  N = {fmtParams(Math.pow(10, infPlot.xMax))}
                </text>
                <text x="250" y="48" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  dashed = training only · solid = total
                </text>

                <rect x="498" y="10" width="308" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="512" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Cost-Optimal vs. Chinchilla-Optimal
                </text>
                <rect x="512" y="42" width="280" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="524" y="60" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  ○ Chinchilla @ 1e23: N = {fmtParams(inf.anchor.N)}
                </text>
                <text x="524" y="76" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  D = {fmtSci(inf.anchor.D, 2)} ({(inf.anchor.D / inf.anchor.N).toFixed(0)} tok/param)
                </text>
                <text x="524" y="92" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Total = {fmtSci(inf.chinchillaTotal, 2)} FLOPs
                </text>
                <rect x="512" y="112" width="280" height="78" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="524" y="130" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  ● Cost-optimal: N = {fmtParams(inf.best.N)}
                </text>
                <text x="524" y="146" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  D = {fmtSci(inf.best.D, 2)} ({(inf.best.D / inf.best.N).toFixed(0)} tok/param)
                </text>
                <text x="524" y="162" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Train = {fmtSci(inf.best.train, 2)} · Total = {fmtSci(inf.best.total, 2)}
                </text>
                <text x="524" y="178" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Savings = {((1 - inf.best.total / inf.chinchillaTotal) * 100).toFixed(1)}% of total FLOPs
                </text>
                <text x="512" y="210" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Inference: 2N FLOPs/token (forward only)
                </text>
                <text x="512" y="224" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  D_inf = {inf.Dinf === 0 ? '0 (pure Chinchilla regime)' : fmtSci(inf.Dinf, 1)}
                </text>
                <text x="512" y="240" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Sardana et al. (ICML 2024) formulation
                </text>
              </>
            )}

            {presetId === 'wsd-stability' && (
              <>
                <rect x="14" y="10" width="520" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="28" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Learning rate η(t)
                </text>
                <polyline
                  points={polyline(sim.lr, 40, 34, 480, 50, 0, 8.2e-3)}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                />
                <text x="28" y="108" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  Training loss (solid) vs. stabilized cosine baseline (dashed)
                </text>
                <polyline
                  points={polyline(cosineRef.loss, 40, 114, 480, 110, lossLo, lossHi)}
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                />
                <polyline
                  points={polyline(sim.loss, 40, 114, 480, 110, lossLo, lossHi, 2)}
                  fill="none"
                  stroke={sim.spikeSteps.length > 0 ? 'var(--danger)' : 'var(--ok)'}
                  strokeWidth="1.8"
                />
                {sim.spikeSteps.slice(0, 12).map((s) => (
                  <line
                    key={s}
                    x1={40 + (s / (T_STEPS - 1)) * 480}
                    y1="114"
                    x2={40 + (s / (T_STEPS - 1)) * 480}
                    y2="224"
                    stroke="var(--danger)"
                    strokeOpacity="0.35"
                    strokeDasharray="2 2"
                  />
                ))}
                <text x="40" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  step 0
                </text>
                <text x="476" y="244" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  step 1000
                </text>

                <rect x="548" y="10" width="258" height="244" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="562" y="30" fontSize="10" fontWeight="700" fill="var(--text)">
                  Loss-Spike Forensics
                </text>
                <text
                  x="562"
                  y="52"
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={sim.spikeSteps.length > 0 ? 'var(--danger)' : 'var(--ok)'}
                >
                  Spikes detected: {sim.spikeSteps.length}
                </text>
                <text x="562" y="70" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Peak max|qᵀk|/√d = {sim.peakLogit.toFixed(1)} (thr {LOGIT_THRESHOLD})
                </text>
                <text x="562" y="86" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Peak log Z = {sim.peakLogZ.toFixed(1)} (thr {LOGZ_THRESHOLD})
                </text>
                <text x="562" y="102" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Final loss = {sim.finalLoss.toFixed(3)}
                </text>
                <text x="562" y="118" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Cosine baseline = {cosineRef.finalLoss.toFixed(3)}
                </text>
                <text x="562" y="134" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  LR area S₁ = Σ η = {sim.lr.reduce((a, c) => a + c, 0).toFixed(2)}
                </text>
                <rect x="562" y="146" width="230" height="94" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="574" y="164" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Mitigations active
                </text>
                <text x="574" y="181" fontSize="7.6" fontFamily="var(--font-mono)" fill={qkNorm ? 'var(--ok)' : 'var(--text-muted)'}>
                  QK-Norm: {qkNorm ? 'logits bounded' : <>OFF (logits ∝ e<tspan baselineShift="super" fontSize="5.8">0.88·S₁</tspan>)</>}
                </text>
                <text x="574" y="197" fontSize="7.6" fontFamily="var(--font-mono)" fill={zLoss ? 'var(--ok)' : 'var(--text-muted)'}>
                  z-loss: {zLoss ? 'log Z pinned near 0' : 'OFF (log Z drifts up)'}
                </text>
                <text x="574" y="213" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Spike = threshold crossing;
                </text>
                <text x="574" y="228" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  toy model, not a real run.
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Narrative & verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && verdictOk && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !verdictOk && (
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
