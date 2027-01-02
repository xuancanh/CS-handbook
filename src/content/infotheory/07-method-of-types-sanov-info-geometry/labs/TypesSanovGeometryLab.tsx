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
  | 'types-sanov'
  | 'chernoff-stein'
  | 'fisher-natural-grad'
  | 'kl-vs-wasserstein';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'types-sanov': {
    id: 'types-sanov',
    shortLabel: '1. Method of Types & Sanov',
    title: 'Empirical Concentration, Type Class Sizes & Sanov Large-Deviations Rate',
    subtitle: 'True source Q = Bernoulli(0.25) vs. rare empirical type P = (k/n, 1 − k/n) with k/n ≥ 0.50',
    questionStem:
      'Suppose a fair-looking telemetry anomaly triggers when n = 20 i.i.d. draws from Q = Bernoulli(0.25) produce k ≥ 10 ones (empirical fraction p̂ ≥ 0.50). By Method of Types & Sanov’s Theorem, how does Qⁿ(p̂ ≥ 0.50) behave?',
    options: [
      { id: 'poly', label: 'Decays polynomially as O(1/n²) because 20 draws have n+1 = 21 possible types' },
      { id: 'sanov-kl', label: 'Decays exponentially as 2^(−n·D(P*‖Q)) dominated by I-projection P* = (0.50, 0.50)' },
      { id: 'reverse-kl', label: 'Decays with reverse KL exponent D(Q‖P*) instead of D(P*‖Q)' },
    ],
    truth: 'sanov-kl',
    stepSummaries: [
      'Inspect all n + 1 binary types T(k/n) for Q = Bernoulli(0.25). Even though 2ⁿ = 1,048,576 sequences exist, there are only n + 1 = 21 distinct empirical types!',
      'Group sequences by type: every xⁿ ∈ T(P) has exact probability Qⁿ(xⁿ) = 2^(−n[H(P) + D(P‖Q)]), while |T(P)| ≈ 2^(nH(P))—so H(P) cancels in Qⁿ(T(P)) ≈ 2^(−n D(P‖Q))!',
      'Sanov’s Theorem picks the closest distribution P* ∈ E = {p̂ ≥ 0.50} to Q in KL divergence (the I-Projection P* = (0.50, 0.50)): D(P*‖Q) = 0.5·log₂(0.5/0.25) + 0.5·log₂(0.5/0.75) = 0.2075 bits/draw.',
      'Across n = 20 draws, the boundary type P* decays at 2^(−20 × 0.2075) ≈ 0.0563 (exact tail sum = 0.0139 vs. loose finite-n upper bound 21 × 0.0563 = 1.18; by n = 40 the bound drops to 0.130 vs. exact 0.00057). Doubling n squares the exponential suppression!',
    ],
    verdictDetail:
      'Sanov’s exponent D(P*‖Q) = 0.2075 bits/draw governs rare-event tail probability up to polynomial factor (n+1)^|X|, with I-projection P* = (0.50, 0.50) dominating the tail.',
    isOkVerdict: true,
  },
  'chernoff-stein': {
    id: 'chernoff-stein',
    shortLabel: '2. Chernoff–Stein & Chernoff',
    title: 'Neyman–Pearson Asymmetric Exponent D(P₀‖P₁) vs. Symmetric Chernoff C(P₀, P₁)',
    subtitle: 'Distinguishing H₀: P₀ = Bernoulli(0.20) from H₁: P₁ = Bernoulli(0.70)',
    questionStem:
      'You test H₀: P₀ = Bern(0.20) vs. H₁: P₁ = Bern(0.70). If you fix Type-I false-alarm α ≤ 0.01 (Neyman–Pearson) vs. minimizing balanced Bayesian error (Chernoff), which exponent is larger?',
    options: [
      { id: 'stein-bigger', label: 'Chernoff–Stein D(P₀‖P₁) ≈ 0.771 bits/sample beats symmetric C(P₀, P₁) ≈ 0.211 bits/sample' },
      { id: 'chernoff-bigger', label: 'Symmetric Chernoff C(P₀, P₁) is always strictly larger than both D(P₀‖P₁) and D(P₁‖P₀)' },
      { id: 'equal', label: 'Both exponents are identical because KL divergence is symmetric between P₀ and P₁' },
    ],
    truth: 'stein-bigger',
    stepSummaries: [
      'Compare H₀: Bern(0.20) vs. H₁: Bern(0.70). Notice KL asymmetry: D(P₀‖P₁) = 0.7706 bits/sample while D(P₁‖P₀) = 0.8406 bits/sample.',
      'Under Chernoff–Stein (αₙ ≤ ε fixed), the acceptance region hugs P₀’s typical set—so Type-II error βₙ decays at the full endpoint KL D(P₀‖P₁) = 0.7706 bits/sample!',
      'Under Bayesian symmetric error, the optimal likelihood threshold places the boundary at tilted midpoint P_λ* (λ* ≈ 0.489, p* ≈ 0.439) where D(P_λ*‖P₀) = D(P_λ*‖P₁) = C(P₀, P₁) = 0.2109 bits/sample.',
      'Sample-sizing takeaway: achieving β ≤ 10⁻⁶ at fixed α = 0.01 needs only n ≈ ⌈19.93 / 0.7706⌉ = 26 samples (Stein), whereas forcing BOTH α and β ≤ 10⁻⁶ simultaneously needs n ≈ ⌈19.93 / 0.2109⌉ = 95 samples (Chernoff)!',
    ],
    verdictDetail:
      'Symmetric Chernoff C(P₀, P₁) = 0.211 bits/sample sits at the midpoint between P₀ and P₁, so it is always ≤ min(D(P₀‖P₁), D(P₁‖P₀)) (0.771 bits/sample).',
    isOkVerdict: true,
  },
  'fisher-natural-grad': {
    id: 'fisher-natural-grad',
    shortLabel: '3. Fisher & Natural Gradient',
    title: 'Fisher Information Metric & Amari Natural Gradient on a Curved Probability Manifold',
    subtitle: 'Bernoulli(p) manifold where F(p) = 1 / [p(1−p)] scales local KL curvature ½ F(p)(dp)²',
    questionStem:
      'Suppose a policy probability sits near the boundary p = 0.05 vs. the center p = 0.50. If you take the same Euclidean parameter step dp = +0.04, why does Natural Gradient F(p)⁻¹∇L shrink the step near p = 0.05?',
    options: [
      { id: 'euclid-fine', label: 'Euclidean step dp = 0.04 causes the exact same KL shift at p = 0.05 and p = 0.50' },
      { id: 'fisher-scales', label: 'Fisher F(0.05) = 21.05 is 5.26× larger than F(0.50) = 4.0, so dp = 0.04 triggers 5.26× larger KL jump unless scaled by F⁻¹' },
      { id: 'fisher-zero', label: 'Fisher information vanishes near p = 0.05, making Natural Gradient take huge steps near 0' },
    ],
    truth: 'fisher-scales',
    stepSummaries: [
      'Inspect the Fisher Information of Bernoulli(p): F(p) = E[(∂_p ln P(X))²] = 1 / [p(1−p)]. At p = 0.50, F = 4.0; at p = 0.05, F = 21.05!',
      'Second-order Taylor expansion of KL gives the Riemannian line element: D_KL(p ‖ p+dp) ≈ ½ F(p)(dp)² nats. A Euclidean step dp = 0.04 moves only 0.0032 nats at p = 0.50, vs. ~0.0168 nats (5.26× larger!) at p = 0.05.',
      'Amari’s Natural Gradient pre-multiplies by F(p)⁻¹ = p(1−p), solving the KL trust-region problem min L(p+dp) s.t. D_KL(p‖p+dp) ≤ ε—automatically taking cautious steps near sharp probability boundaries and larger steps in flat regions.',
      'Invariant verified: Natural Gradient moves at constant speed in KL / Fisher-Rao geometry and is strictly invariant to smooth reparameterizations (e.g., optimizing logits θ = ln(p/(1−p)) instead of p)!',
    ],
    verdictDetail:
      'F(p) = 1/[p(1−p)] spikes near 0 and 1; multiplying by F(p)⁻¹ = p(1−p) keeps every optimizer step inside a uniform KL trust region.',
    isOkVerdict: true,
  },
  'kl-vs-wasserstein': {
    id: 'kl-vs-wasserstein',
    shortLabel: '4. Mode-Seeking & Disjoint KL',
    title: 'Forward vs. Reverse KL Mode-Seeking (RLHF/DPO) & Disjoint-Support Wasserstein',
    subtitle: 'Bimodal target P_data = 0.5·N(−2, 0.4²) + 0.5·N(+2, 0.4²) vs. unimodal model Q_θ, plus disjoint Dirac spikes',
    questionStem:
      'When fitting a unimodal model Q_θ to a bimodal distribution P_data (modes at −2 and +2), or measuring drift between two disjoint spikes δ₀ and δ_Δ, how do Forward KL, Reverse KL, and Wasserstein W₁ behave?',
    options: [
      { id: 'rev-covers', label: 'Reverse KL D(Q‖P) covers both modes while Forward KL D(P‖Q) locks onto one mode' },
      { id: 'fwd-covers-rev-seeks', label: 'Forward KL D(P‖Q) averages across μ=0 (mode-covering); Reverse KL D(Q‖P) locks onto μ=±2 (mode-seeking); W₁=|Δ| stays smooth on disjoint spikes where KL=∞' },
      { id: 'kl-smooth-disjoint', label: 'KL divergence smoothly equals |Δ| when two distributions have disjoint supports' },
    ],
    truth: 'fwd-covers-rev-seeks',
    stepSummaries: [
      'Compare Forward KL D(P‖Q) = E_P[ln(P/Q)] (zero-avoiding: infinite penalty wherever P(x)>0 and Q(x)→0) against Reverse KL D(Q‖P) = E_Q[ln(Q/P)] (zero-forcing: infinite penalty wherever Q(x)>0 and P(x)→0).',
      'On bimodal P_data with modes at −2 and +2: minimizing Forward KL forces unimodal Q_θ to stretch across μ = 0, σ ≈ 2.04—putting massive probability in the dead valley at x = 0!',
      'Minimizing Reverse KL (used in RLHF / PPO / MiniLLM distillation) forces Q_θ to collapse cleanly onto a single high-density mode (μ = +2, σ ≈ 0.40), zeroing out hallucinated valley mass.',
      'Finally, on disjoint spikes δ₀ vs. δ_Δ (sparse telemetry bins with zero overlap): KL = +∞ and Jensen–Shannon saturates at ln 2 regardless of distance Δ, whereas Wasserstein W₁(δ₀, δ_Δ) = |Δ| gives a smooth metric gradient!',
    ],
    verdictDetail:
      'Forward KL covers modes (hallucinates valleys); Reverse KL seeks a crisp mode (RLHF/distillation); Wasserstein W₁ stays finite and metric-aware on disjoint supports where f-divergences saturate or explode.',
    isOkVerdict: false,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Geometry & Bounds',
  '3. Exact Rates / Metric',
  '4. Engineering Verdict',
] as const;

function h2(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

function klBin(p: number, q: number): number {
  if (q <= 0 || q >= 1) return p === q ? 0 : Infinity;
  let s = 0;
  if (p > 0) s += p * Math.log2(p / q);
  if (p < 1) s += (1 - p) * Math.log2((1 - p) / (1 - q));
  return s;
}

function chernoffInfo(p0: number, p1: number): { c: number; lam: number; pStar: number } {
  let bestLam = 0.5;
  let bestSum = Infinity;
  for (let i = 0; i <= 200; i++) {
    const lam = i / 200;
    const z = Math.pow(p0, lam) * Math.pow(p1, 1 - lam) + Math.pow(1 - p0, lam) * Math.pow(1 - p1, 1 - lam);
    if (z < bestSum) {
      bestSum = z;
      bestLam = lam;
    }
  }
  const num = Math.pow(p0, bestLam) * Math.pow(p1, 1 - bestLam);
  const pStar = num / bestSum;
  return { c: -Math.log2(bestSum), lam: bestLam, pStar };
}

export function TypesSanovGeometryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('types-sanov');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [sanovN, setSanovN] = useState<number>(20);
  const [fisherP, setFisherP] = useState<number>(0.12);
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
        '.tsg-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, sanovN, fisherP, reducedMotion] }
  );

  const showGeom = step >= 1;
  const showRates = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // Live computations for Preset 1 & 2 & 3
  const dStarSanov = klBin(0.5, 0.25); // 0.2075187
  const sanovDecay = Math.pow(2, -sanovN * dStarSanov);
  const chernoff = chernoffInfo(0.2, 0.7);
  const dStein01 = klBin(0.2, 0.7);
  const dStein10 = klBin(0.7, 0.2);

  const fisherVal = 1 / (fisherP * (1 - fisherP));
  const fisherCenter = 1 / (0.5 * 0.5); // 4.0
  const euclidKlAtP = 0.5 * fisherVal * 0.04 * 0.04;
  const euclidKlAtCenter = 0.5 * fisherCenter * 0.04 * 0.04;
  const natStep = 0.04 * Math.sqrt(fisherCenter / fisherVal);
  const effNatKl = 0.5 * fisherVal * natStep * natStep;

  const svgW = 820;
  const svgH = 248;

  return (
    <CustomLab
      title="Interactive Lab: Types, Sanov Exponents, Chernoff Bounds & Fisher Geometry"
      badge="Types & Info Geometry · POE Lab"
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
              setSanovN(20);
              setFisherP(0.12);
            }}
            title="Reset preset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

        {/* POE Prediction Prompt */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'primary' : ''}`}
                style={{ fontSize: '0.74rem', padding: '0.28rem 0.58rem' }}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
            {prediction && (
              <span
                className="mono"
                style={{
                  marginLeft: 'auto',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  color: !showVerdict
                    ? 'var(--accent)'
                    : predictionMatched
                    ? 'var(--ok)'
                    : 'var(--warn)',
                }}
              >
                {!showVerdict
                  ? 'Prediction locked — click Next to observe!'
                  : predictionMatched
                  ? 'Matched truth!'
                  : `Surprise! Truth: ${truthLabel}`}
              </span>
            )}
          </div>
        </div>

        {/* Live parameter sliders for Preset 1 & Preset 3 */}
        {presetId === 'types-sanov' && (
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.78rem', display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}
          >
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              Sample Size n = {sanovN}
            </span>
            <input
              type="range"
              min={8}
              max={64}
              step={4}
              value={sanovN}
              onChange={(e) => setSanovN(Number(e.target.value))}
              aria-label="Sample size n"
              style={{ flex: '1 1 200px', accentColor: 'var(--accent)' }}
            />
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
              Types: {sanovN + 1} · Sequences: {sanovN <= 20 ? (2 ** sanovN).toLocaleString() : `2^${sanovN}`} · 2^(−nD*):{' '}
              {sanovDecay.toExponential(2)}
            </span>
          </div>
        )}

        {presetId === 'fisher-natural-grad' && (
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.78rem', display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}
          >
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              Bernoulli Parameter p = {fisherP.toFixed(2)}
            </span>
            <input
              type="range"
              min={0.05}
              max={0.5}
              step={0.01}
              value={fisherP}
              onChange={(e) => setFisherP(Number(e.target.value))}
              aria-label="Bernoulli probability p"
              style={{ flex: '1 1 200px', accentColor: 'var(--accent)' }}
            />
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
              F(p) = {fisherVal.toFixed(2)} ({(fisherVal / fisherCenter).toFixed(2)}× center) · Trust-region dp_nat ={' '}
              {natStep.toFixed(4)}
            </span>
          </div>
        )}

        {/* Step Banner */}
        <div className={`state-step-summary ${bannerClass}`} style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {showVerdict &&
              (preset.isOkVerdict ? (
                <CheckCircle2 size={15} color="var(--ok)" />
              ) : (
                <AlertTriangle size={15} color="var(--warn)" />
              ))}
            <strong>
              {STEP_LABELS[step]} — {preset.title}:
            </strong>
          </div>
          <div style={{ marginTop: '0.2rem', fontSize: '0.8rem' }}>{preset.stepSummaries[step]}</div>
          {showVerdict && (
            <div className="mono" style={{ marginTop: '0.28rem', fontSize: '0.74rem', opacity: 0.9 }}>
              Verdict: {preset.verdictDetail}
            </div>
          )}
        </div>

        {/* SVG Canvas */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'types-sanov' && (
              <g className="tsg-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Type Class Probability Qⁿ(T(p̂)) ≈ 2^(−n·D(p̂‖0.25)) Across Empirical Types p̂ = k/n (n = {sanovN})
                </text>
                <text x="20" y="38" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Unshaded left: typical region around Q = 0.25 · Shaded right (p̂ ≥ 0.50): Sanov rare-event set E with I-projection P* = 0.50
                </text>

                {/* Shaded region p >= 0.50 */}
                <rect x="412" y="50" width="380" height="154" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" strokeWidth="1.2" />
                <text x="602" y="66" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Rare Set E: p̂ ≥ 0.50 (I-Projection P* = 0.50)
                </text>

                {/* Draw 11 representative type bars p_hat = 0.0..1.0 step 0.1 */}
                {[0.05, 0.15, 0.25, 0.35, 0.45, 0.5, 0.6, 0.7, 0.8, 0.9].map((pHat, idx) => {
                  const kl = klBin(pHat, 0.25);
                  const prob = Math.pow(2, -sanovN * kl);
                  const barX = 42 + idx * 74;
                  const barW = 54;
                  const maxH = 118;
                  const barH = Math.max(4, Math.min(maxH, prob * maxH));
                  const isPStar = Math.abs(pHat - 0.5) < 0.01;
                  const inE = pHat >= 0.5;
                  const fill = isPStar
                    ? 'var(--danger)'
                    : pHat === 0.25
                    ? 'var(--ok)'
                    : inE
                    ? 'var(--warn)'
                    : 'var(--accent)';
                  return (
                    <g key={pHat}>
                      <rect
                        x={barX}
                        y={192 - barH}
                        width={barW}
                        height={barH}
                        rx="4"
                        fill={fill}
                        opacity={showGeom || pHat === 0.25 ? 0.88 : 0.38}
                      />
                      <text x={barX + barW / 2} y="207" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {pHat.toFixed(2)}
                      </text>
                      {showRates && (
                        <text x={barX + barW / 2} y={Math.max(82, 187 - barH)} textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
                          {prob >= 0.01 ? prob.toFixed(2) : prob.toExponential(0)}
                        </text>
                      )}
                    </g>
                  );
                })}

                <rect x="20" y="218" width="772" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="406" y="233" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showRates
                    ? `H(0.50)=${h2(0.5).toFixed(3)} b | D(0.50‖0.25)=${dStarSanov.toFixed(4)} b/draw → 2^(−${sanovN}·D*) = ${sanovDecay.toExponential(3)} (Pinsker TV² lower bound)`
                    : 'Advance to Steps 2–3 to compute H(P), D(P*‖Q), and exact exponential decay 2^(−n·D*)'}
                </text>
              </g>
            )}

            {presetId === 'chernoff-stein' && (
              <g className="tsg-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Hypothesis Testing Exponents: H₀: Bern(0.20) vs. H₁: Bern(0.70)
                </text>
                <text x="20" y="38" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Exponential family geodesic P_λ between P₀ = 0.20 and P₁ = 0.70
                </text>

                {/* Geodesic track */}
                <line x1="80" y1="108" x2="740" y2="108" stroke="var(--border-strong)" strokeWidth="4" strokeLinecap="round" />
                <circle cx="150" cy="108" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                <text x="150" y="112" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">P₀</text>
                <text x="150" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">p=0.20</text>

                <circle cx="670" cy="108" r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
                <text x="670" y="112" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">P₁</text>
                <text x="670" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">p=0.70</text>

                {showGeom && (() => {
                  const midX = 150 + ((chernoff.pStar - 0.2) / 0.5) * (670 - 150);
                  return (
                    <>
                      <circle cx={midX} cy="108" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                      <text x={midX} y="88" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        Chernoff Midpoint P_λ* (p*={chernoff.pStar.toFixed(3)})
                      </text>
                      <text x={midX} y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
                        D(P_λ*‖P₀) = D(P_λ*‖P₁) = {chernoff.c.toFixed(3)} b
                      </text>
                    </>
                  );
                })()}

                {showRates && (
                  <>
                    <rect x="44" y="156" width="232" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" />
                    <text x="160" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      Chernoff–Stein (α ≤ 0.01)
                    </text>
                    <text x="160" y="194" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
                      βₙ ≈ 2^(−n · {dStein01.toFixed(3)})
                    </text>
                    <text x="160" y="210" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      β ≤ 10⁻⁶ → n ≈ {Math.ceil(Math.log2(1e6) / dStein01)} samples
                    </text>

                    <rect x="294" y="156" width="232" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" />
                    <text x="410" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Symmetric Chernoff C(P₀, P₁)
                    </text>
                    <text x="410" y="194" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
                      P_e ≈ 2^(−n · {chernoff.c.toFixed(3)})
                    </text>
                    <text x="410" y="210" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      P_e ≤ 10⁻⁶ → n ≈ {Math.ceil(Math.log2(1e6) / chernoff.c)} samples
                    </text>

                    <rect x="544" y="156" width="232" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--purple)" />
                    <text x="660" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                      Reverse Stein (β ≤ 0.01)
                    </text>
                    <text x="660" y="194" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
                      αₙ ≈ 2^(−n · {dStein10.toFixed(3)})
                    </text>
                    <text x="660" y="210" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      Asymmetric: D(P₁‖P₀) ≠ D(P₀‖P₁)
                    </text>
                  </>
                )}
              </g>
            )}

            {presetId === 'fisher-natural-grad' && (
              <g className="tsg-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Fisher Information Metric F(p) = 1 / [p(1−p)] &amp; Euclidean vs. Natural Gradient Trust Region
                </text>
                <text x="20" y="38" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Local KL divergence D_KL(p ‖ p+dp) ≈ ½ F(p)(dp)² grows sharply near boundaries p → 0 or p → 1
                </text>

                {/* Left box: Euclidean step */}
                <rect x="24" y="54" width="376" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="40" y="76" fontSize="9.5" fontWeight="700" fill="var(--warn)">
                  A. Naive Euclidean Step (dp = +0.04 everywhere)
                </text>
                <text x="40" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  At center p = 0.50: F = 4.00 → ΔKL ≈ {euclidKlAtCenter.toFixed(4)} nats
                </text>
                <rect x="40" y="106" width={Math.min(330, euclidKlAtCenter * 11000)} height="16" rx="4" fill="var(--accent)" />
                <text x="40" y="142" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  At p = {fisherP.toFixed(2)}: F = {fisherVal.toFixed(2)} → ΔKL ≈ {euclidKlAtP.toFixed(4)} nats
                </text>
                <rect x="40" y="152" width={Math.min(330, euclidKlAtP * 11000)} height="16" rx="4" fill="var(--danger)" />
                <text x="40" y="192" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {(fisherVal / fisherCenter).toFixed(2)}× policy shock near boundary!
                </text>

                {/* Right box: Natural Gradient */}
                <rect x="420" y="54" width="376" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="436" y="76" fontSize="9.5" fontWeight="700" fill="var(--ok)">
                  B. KL-Normalized Natural Gradient (F(p)⁻¹ trust region)
                </text>
                <text x="436" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  dp_nat = 0.04·√(F(0.5)/F(p)) = {natStep.toFixed(4)} at p = {fisherP.toFixed(2)}
                </text>
                <text x="436" y="118" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Effective ΔKL = ½ F(p)(dp_nat)² = {effNatKl.toFixed(4)} nats
                </text>
                <rect x="436" y="132" width={Math.min(330, effNatKl * 11000)} height="16" rx="4" fill="var(--ok)" opacity="0.85" />
                <text x="436" y="170" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Exact match to center ΔKL = {euclidKlAtCenter.toFixed(4)} nats!
                </text>
                <text x="436" y="190" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Powers K-FAC, TRPO, PPO-KL &amp; Fisher-Rao trust regions
                </text>
              </g>
            )}

            {presetId === 'kl-vs-wasserstein' && (
              <g className="tsg-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Forward KL (Mode-Covering) vs. Reverse KL (Mode-Seeking) &amp; Disjoint-Support Wasserstein
                </text>
                <text x="20" y="38" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Bimodal P_data (peaks at −2 and +2) vs. unimodal Gaussian Q_θ
                </text>

                {/* Left panel: Forward vs Reverse KL */}
                <rect x="24" y="54" width="440" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="40" y="74" fontSize="9" fontWeight="700" fill="var(--text)">
                  A. Bimodal P_data vs. Unimodal Q_θ
                </text>
                {/* Bimodal peaks */}
                <path d="M 60 198 Q 115 198 135 110 Q 155 198 210 198" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                <path d="M 270 198 Q 325 198 345 110 Q 365 198 420 198" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                {showGeom && (
                  <path d="M 70 198 Q 240 120 410 198" fill="none" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="5 3" />
                )}
                {showRates && (
                  <path d="M 278 198 Q 345 96 412 198" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
                )}
                <text x="135" y="216" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">μ = −2</text>
                <text x="240" y="216" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">Fwd KL (μ=0)</text>
                <text x="345" y="216" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">Rev KL (μ=+2)</text>

                {/* Right panel: Disjoint support */}
                <rect x="480" y="54" width="316" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" />
                <text x="496" y="74" fontSize="9" fontWeight="700" fill="var(--danger)">
                  B. Disjoint Spikes δ₀ vs. δ_Δ (Δ = 3.0)
                </text>
                <line x1="548" y1="196" x2="548" y2="108" stroke="var(--accent)" strokeWidth="3.5" />
                <line x1="728" y1="196" x2="728" y2="108" stroke="var(--purple)" strokeWidth="3.5" />
                <text x="548" y="212" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">δ₀</text>
                <text x="728" y="212" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">δ_Δ</text>
                <text x="638" y="132" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  KL = +∞ | JSD = 1.0 bit
                </text>
                <text x="638" y="156" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Wasserstein W₁ = |Δ| = 3.0
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </CustomLab>
  );
}
