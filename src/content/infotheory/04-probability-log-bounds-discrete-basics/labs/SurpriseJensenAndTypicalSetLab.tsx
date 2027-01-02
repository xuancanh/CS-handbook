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

type PresetId = 'surprise-tree' | 'jensen-gap' | 'aep-n64' | 'aep-n256';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'surprise-tree': {
    id: 'surprise-tree',
    title: 'Binary Decision Tree & Logarithmic Surprisal (-log₂ p)',
    shortLabel: '1. Surprise Tree',
    subtitle: 'Source P = [0.50, 0.25, 0.125, 0.125] · Bits (log₂) vs. Nats (ln)',
    questionStem:
      'For skewed source P = [1/2, 1/4, 1/8, 1/8], how many yes/no questions on average does the optimal binary surprise tree ask compared to a balanced 4-way tree (2.000 bits)?',
    options: [
      { id: '1.75-bits', label: '1.750 bits (1.213 nats) — saves 0.250 bits/symbol' },
      { id: '2.00-bits', label: '2.000 bits (1.386 nats) — same as uniform 4 symbols' },
      { id: '2.25-bits', label: '2.250 bits (1.560 nats) — average of [1, 2, 3, 3]' },
      { id: '1.00-bit', label: '1.000 bit (0.693 nats) — dominated by symbol A' },
    ],
    truth: '1.75-bits',
    stepSummaries: [
      'Inspect the 4-symbol Probability Mass Function (PMF) P = [1/2, 1/4, 1/8, 1/8]. Predict the expected yes/no depth of the optimal binary decision tree.',
      'Leaf surprisals I(x) = -log₂ p(x) match exact tree depths: A costs 1 bit (0.693 nats), B costs 2 bits (1.386 nats), and C, D each cost 3 bits (2.079 nats).',
      'Weighting by probability gives H(X) = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.750 bits (or 1.750 × ln 2 = 1.213 nats).',
      'Verified: putting the 50% symbol A at depth 1 saves 0.250 bits/symbol over the balanced 2.000-bit tree while still uniquely decoding all 4 symbols!',
    ],
    verdictDetail:
      'H(P) = 1.750 bits/symbol (1.213 nats): unweighted mean of depths is 2.25, but probability-weighted expectation yields 1.750 bits.',
  },
  'jensen-gap': {
    id: 'jensen-gap',
    title: "Jensen's Inequality on Concave log₂(x) & Gibbs' Proof",
    shortLabel: "2. Jensen's Gap",
    subtitle: 'True P = [0.60, 0.40], Model Q = [0.30, 0.70] · Z = Q(x) / P(x)',
    questionStem:
      'Given concave f(z) = log₂(z) and ratio Z = Q(x)/P(x) taking values 0.50 (prob 0.60) and 1.75 (prob 0.40), predict E_P[log₂(Q/P)] and D_KL(P || Q) = -E_P[log₂(Q/P)]:',
    options: [
      { id: 'gap-neg', label: 'E_P[log₂ Z] = -0.277 bits < 0, so D_KL(P || Q) = +0.277 bits > 0' },
      { id: 'gap-zero', label: 'E_P[log₂ Z] = 0.000 bits because E_P[Q/P] = 1.000' },
      { id: 'gap-pos', label: 'E_P[log₂ Z] = +0.277 bits > 0, so D_KL(P || Q) = -0.277 bits' },
      { id: 'gap-mean', label: 'E_P[log₂ Z] = -0.096 bits (midpoint of -1.000 and +0.807)' },
    ],
    truth: 'gap-neg',
    stepSummaries: [
      'Inspect the strictly concave curve f(z) = log₂(z) and the secant chord joining z₁ = 0.50 and z₂ = 1.75. Predict where the P-weighted average falls relative to log₂(E_P[Z]).',
      'Compute E_P[Z] = 0.60(0.50) + 0.40(1.75) = 0.30 + 0.70 = 1.000. On the curve, f(E_P[Z]) = log₂(1.000) = 0.000 bits!',
      'On the secant chord, E_P[log₂ Z] = 0.60(-1.000) + 0.40(+0.807) = -0.277 bits — strictly BELOW the curve because log₂ is strictly concave.',
      "Jensen's Gap is +0.277 bits! Negating E_P[log₂(Q/P)] ≤ 0 proves Gibbs' Inequality: D_KL(P || Q) = +0.277 bits > 0.",
    ],
    verdictDetail:
      "Because log₂(z) is strictly concave, E_P[log₂(Q/P)] = -0.277 < log₂(E_P[Q/P]) = 0, forcing D_KL(P || Q) = +0.277 bits ≥ 0.",
  },
  'aep-n64': {
    id: 'aep-n64',
    title: 'Binomial AEP Concentration (n = 64, Bernoulli p = 0.25)',
    shortLabel: '3. AEP (n = 64)',
    subtitle: 'Binary entropy H₂(0.25) = 0.8113 bits/symbol · ε = 0.10 bits/symbol',
    questionStem:
      'For 64 independent flips of a biased coin (p = 0.25, H = 0.811 bits/flip), which region holds most of the total probability mass?',
    options: [
      { id: 'mode-zero', label: 'Near the single highest-probability sequence 0⁶⁴ (k = 0 ones)' },
      { id: 'typical-64', label: 'Inside the Typical Set band around k ≈ np = 16 ones (within ±ε of H)' },
      { id: 'half-32', label: 'Around balanced bitstrings k = 32 where (64 choose 32) is largest' },
      { id: 'uniform-all', label: 'Spread evenly across all 2⁶⁴ sequences because flips are random' },
    ],
    truth: 'typical-64',
    stepSummaries: [
      'Inspect the Binomial probability mass over Hamming weight k ∈ [0, 64] for p = 0.25. Notice the single likeliest string 0⁶⁴ sits at k = 0! Predict where the mass concentrates.',
      'Even though 0⁶⁴ has the highest single-sequence probability (0.75⁶⁴ ≈ 10⁻⁸), there is only 1 such string! Conversely, k = 32 has huge count (1.8×10¹⁸) but tiny per-string prob (2⁻⁷⁹).',
      'Inside the Typical Set A_ε^(64) (|(-1/n)log₂ p(xⁿ) - H| ≤ 0.10), combinatorial count ~2⁵² balances per-string probability ~2⁻⁵² to capture 80.7% of total mass!',
      'Verified: the single mode 0⁶⁴ captures ~0% mass, balanced k = 32 captures < 0.01%, while the Typical Set around k ∈ [12, 20] holds 80.7% in just 0.18% of 2⁶⁴ strings.',
    ],
    verdictDetail:
      'At n = 64, P(A_ε^(64)) = 80.7% concentrates around k ∈ [12, 20] (within ε = 0.10 of H = 0.811), even though 0⁶⁴ is individually most probable.',
  },
  'aep-n256': {
    id: 'aep-n256',
    title: 'Asymptotic Equipartition Property at Scale (n = 256, p = 0.25)',
    shortLabel: '4. AEP (n = 256)',
    subtitle: 'H₂(0.25) = 0.8113 bits/symbol · ε = 0.10 bits/symbol · Hypercube 2²⁵⁶',
    questionStem:
      'Keeping the same band ε = 0.10 bits/symbol and scaling from n = 64 to n = 256 (H = 0.811 bits/symbol), predict how the Typical Set mass and fraction of 2²⁵⁶ sequences behave:',
    options: [
      { id: 'mass-drops', label: 'Mass shrinks below 50% because 2²⁵⁶ is vastly larger than 2⁶⁴' },
      { id: 'fraction-half', label: 'Mass exceeds 98%, occupying roughly half (50%) of all 2²⁵⁶ strings' },
      { id: 'typical-scale', label: 'Mass rises to 98.3%, yet occupies < 10⁻⁶ of all 2²⁵⁶ sequences' },
      { id: 'mode-wins', label: 'The all-zeros mode 0²⁵⁶ finally catches up to 50% of total mass' },
    ],
    truth: 'typical-scale',
    stepSummaries: [
      'Compare n = 256 against n = 64 at the same ε = 0.10 bits/symbol tolerance. Predict what happens to P(A_ε^(256)) and |A_ε^(256)| / 2²⁵⁶.',
      'By the Weak Law of Large Numbers (WLLN), sample surprisal -(1/n)log₂ p(Xⁿ) narrows with standard deviation σ/√n: at n = 256, std dev drops by 2×!',
      'Exact Binomial sum inside |-(1/256)log₂ p(x²⁵⁶) - 0.8113| ≤ 0.10 (k ∈ [48, 80]) captures 98.3% of all probability mass!',
      'Meanwhile |A_ε^(256)| ≤ 2^(256 × 0.9113) ≈ 2²³³·³ — less than 1.5 × 10⁻⁷ of 2²⁵⁶ (exact count ~9.4 × 10⁻¹⁰)! Lossless coding only needs n·H bits/block.',
    ],
    verdictDetail:
      'At n = 256, P(A_ε^(256)) = 98.3% inside k ∈ [48, 80], while typical sequences occupy < 1.5 × 10⁻⁷ of 2²⁵⁶ — unlocking compression at H(X) bits/symbol.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Local Measure',
  '3. Aggregate Bound',
  '4. Verdict & Proof',
] as const;

// Exact log-gamma via Lanczos approximation for clean Binomial probabilities up to n=256
function logGamma(z: number): number {
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const x = z - 1;
  let a = c[0];
  const t = x + g + 0.5;
  for (let i = 1; i < c.length; i++) {
    a += c[i] / (x + i);
  }
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

function binomProb(n: number, k: number, p: number): number {
  const logComb = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  const logP = (k > 0 ? k * Math.log(p) : 0) + (n - k > 0 ? (n - k) * Math.log(1 - p) : 0);
  return Math.exp(logComb + logP);
}

function binomSeqRate(n: number, k: number, p: number): number {
  const log2P = (k > 0 ? k * Math.log2(p) : 0) + (n - k > 0 ? (n - k) * Math.log2(1 - p) : 0);
  return -log2P / n;
}

export function SurpriseJensenAndTypicalSetLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('surprise-tree');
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
        '.sj-lab-anim',
        { opacity: 0.62, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Precompute exact Binomial AEP curve when in AEP presets
  const aepStats = useMemo(() => {
    const is256 = presetId === 'aep-n256';
    const n = is256 ? 256 : 64;
    const p = 0.25;
    const eps = 0.10;
    const h = -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);

    const rows: { k: number; mass: number; rate: number; inTypical: boolean }[] = [];
    let typicalMass = 0;
    let maxMass = 0;
    let kMin = n;
    let kMax = 0;

    for (let k = 0; k <= n; k++) {
      const mass = binomProb(n, k, p);
      const rate = binomSeqRate(n, k, p);
      const inTypical = Math.abs(rate - h) <= eps;
      if (inTypical) {
        typicalMass += mass;
        if (k < kMin) kMin = k;
        if (k > kMax) kMax = k;
      }
      if (mass > maxMass) maxMass = mass;
      rows.push({ k, mass, rate, inTypical });
    }

    // Group into ~32 bars if n=256, or 32 pairs if n=64, for crisp legible SVG bars
    const binSize = is256 ? 8 : 2;
    const bins: { kStart: number; kEnd: number; mass: number; hasTypical: boolean }[] = [];
    let maxBinMass = 0;
    for (let start = 0; start <= n; start += binSize) {
      const end = Math.min(n, start + binSize - 1);
      let bMass = 0;
      let hasTip = false;
      for (let k = start; k <= end; k++) {
        bMass += rows[k].mass;
        if (rows[k].inTypical) hasTip = true;
      }
      if (bMass > maxBinMass) maxBinMass = bMass;
      bins.push({ kStart: start, kEnd: end, mass: bMass, hasTypical: hasTip });
    }

    return { n, p, eps, h, rows, bins, maxBinMass, typicalMass, kMin, kMax };
  }, [presetId]);

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;
  const showVerdict = step >= 3;

  const svgW = 820;
  const svgH = 266;

  return (
    <CustomLab
      title="Interactive Lab: Surprise Trees, Jensen's Inequality & Typical-Set Concentration"
      badge="Foundations Lab · Predict–Observe–Explain (POE)"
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
        {/* Preset & Step Selectors */}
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

        {/* POE Question Stem Directly ABOVE Predict: Buttons */}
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
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visualization Panel */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitle}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'surprise-tree' && (
              <g>
                {/* Left Card: Binary Decision Tree */}
                <rect x="12" y="8" width="444" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  Binary Surprise Tree (1 yes/no query = 1 bit)
                </text>

                {/* Tree edges */}
                <line x1="210" y1="68" x2="108" y2="112" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="148" y="85" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
                <line x1="210" y1="68" x2="292" y2="112" stroke="var(--border-strong)" strokeWidth="1.8" />
                <text x="258" y="85" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

                <line x1="292" y1="128" x2="218" y2="168" stroke="var(--teal)" strokeWidth="1.8" />
                <text x="244" y="146" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">0</text>
                <line x1="292" y1="128" x2="354" y2="168" stroke="var(--border-strong)" strokeWidth="1.8" />
                <text x="331" y="146" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

                <line x1="354" y1="184" x2="306" y2="218" stroke="var(--purple)" strokeWidth="1.8" />
                <text x="320" y="199" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">0</text>
                <line x1="354" y1="184" x2="402" y2="218" stroke="var(--purple)" strokeWidth="1.8" />
                <text x="387" y="199" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">1</text>

                {/* Internal nodes */}
                <circle cx="210" cy="60" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="210" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Q₁
                </text>
                <circle cx="292" cy="120" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="292" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Q₂
                </text>
                <circle cx="354" cy="176" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="354" y="180" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Q₃
                </text>

                {/* Leaf A */}
                <rect x="44" y="112" width="128" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="108" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  A (p = 0.500)
                </text>
                <text x="108" y="142" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {step >= 1 ? 'code "0" · 1 bit' : 'depth = ?'}
                </text>

                {/* Leaf B */}
                <rect x="156" y="168" width="124" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="218" y="184" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  B (p = 0.250)
                </text>
                <text x="218" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {step >= 1 ? 'code "10" · 2 bits' : 'depth = ?'}
                </text>

                {/* Leaf C & D */}
                <rect x="256" y="216" width="90" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="301" y="230" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  C (1/8)
                </text>
                <text x="301" y="243" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {step >= 1 ? '"110" · 3b' : '? bits'}
                </text>

                <rect x="356" y="216" width="90" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="401" y="230" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  D (1/8)
                </text>
                <text x="401" y="243" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {step >= 1 ? '"111" · 3b' : '? bits'}
                </text>

                {/* Right Card: Bits vs Nats & Expected Depth */}
                <rect x="470" y="8" width="338" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="486" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  Surprisal &amp; Expected Cost
                </text>

                {[
                  { sym: 'A', p: '0.500', bits: '1.000 b', nats: '0.693 n', contrib: '0.500 b', y: 48 },
                  { sym: 'B', p: '0.250', bits: '2.000 b', nats: '1.386 n', contrib: '0.500 b', y: 80 },
                  { sym: 'C', p: '0.125', bits: '3.000 b', nats: '2.079 n', contrib: '0.375 b', y: 112 },
                  { sym: 'D', p: '0.125', bits: '3.000 b', nats: '2.079 n', contrib: '0.375 b', y: 144 },
                ].map((r) => (
                  <g key={r.sym} className="sj-lab-anim">
                    <rect x="486" y={r.y} width="306" height="25" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                    <text x="496" y={r.y + 16} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {r.sym} ({r.p})
                    </text>
                    <text x="580" y={r.y + 16} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
                      {step >= 1 ? r.bits : '—'}
                    </text>
                    <text x="646" y={r.y + 16} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--teal)">
                      {step >= 1 ? r.nats : '—'}
                    </text>
                    <text x="722" y={r.y + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      {step >= 2 ? `p·I=${r.contrib}` : 'p·I=?'}
                    </text>
                  </g>
                ))}

                <rect
                  x="486"
                  y="182"
                  width="306"
                  height="64"
                  rx="7"
                  fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={step >= 2 ? 'var(--ok-border)' : 'var(--border)'}
                />
                <text x="639" y="203" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {step >= 2 ? 'H(X) = 1.750 bits  (1.213 nats)' : 'H(X) = Σ p(x)·I(x) = ?'}
                </text>
                <text x="639" y="222" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {step >= 3 ? 'Saves 0.250 bits/sym vs 2.000-bit uniform tree' : 'Compare vs balanced 2.000-bit tree'}
                </text>
                <text x="639" y="237" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  1 nat = 1 / ln(2) ≈ 1.4427 bits
                </text>
              </g>
            )}

            {presetId === 'jensen-gap' && (() => {
              // Map z in [0.2, 2.2] to x in [64, 434], y = log2(z) in [-1.6, 1.4] to y in [224, 52]
              const zx = (z: number) => 64 + ((z - 0.2) / 2.0) * 370;
              const zy = (v: number) => 224 - ((v - (-1.6)) / 3.0) * 172;
              const curvePts: string[] = [];
              for (let i = 0; i <= 48; i++) {
                const z = 0.25 + (i / 48) * 1.95;
                curvePts.push(`${zx(z).toFixed(1)},${zy(Math.log2(z)).toFixed(1)}`);
              }
              const z1 = 0.5;
              const z2 = 1.75;
              const y1 = Math.log2(z1); // -1
              const y2 = Math.log2(z2); // 0.80735
              const zMean = 1.0; // 0.6*0.5 + 0.4*1.75
              const yCurveAtMean = 0.0; // log2(1)
              const yChordAtMean = 0.6 * y1 + 0.4 * y2; // -0.27706

              return (
                <g>
                  {/* Left: Concave Curve & Secant Chord */}
                  <rect x="12" y="8" width="444" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                    Concave Curve f(z) = log₂(z) vs. Secant Chord
                  </text>

                  {/* Zero axis y=0 */}
                  <line x1="56" y1={zy(0)} x2="438" y2={zy(0)} stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <text x="48" y={zy(0) + 4} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                  <line x1="64" y1="44" x2="64" y2="232" stroke="var(--border-strong)" strokeWidth="1.3" />
                  <line x1="64" y1="224" x2="438" y2="224" stroke="var(--border-strong)" strokeWidth="1.3" />

                  {/* Curve */}
                  <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={curvePts.join(' ')} />
                  <text x="396" y={zy(Math.log2(2.0)) - 8} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    log₂(z)
                  </text>

                  {/* Secant Chord */}
                  <line
                    x1={zx(z1)}
                    y1={zy(y1)}
                    x2={zx(z2)}
                    y2={zy(y2)}
                    stroke="var(--warn)"
                    strokeWidth="2.1"
                    strokeDasharray="5 3"
                  />
                  <circle cx={zx(z1)} cy={zy(y1)} r="4.5" fill="var(--warn)" />
                  <text x={zx(z1) + 8} y={zy(y1) + 12} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    (0.50, -1.00)
                  </text>
                  <circle cx={zx(z2)} cy={zy(y2)} r="4.5" fill="var(--warn)" />
                  <text x={zx(z2) - 48} y={zy(y2) - 9} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    (1.75, +0.81)
                  </text>

                  {/* Mean E[Z] = 1.00 vertical marker */}
                  {step >= 1 && (
                    <g className="sj-lab-anim">
                      <line x1={zx(zMean)} y1={zy(0)} x2={zx(zMean)} y2="224" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.3" />
                      <circle cx={zx(zMean)} cy={zy(yCurveAtMean)} r="5" fill="var(--ok)" />
                      <text x={zx(zMean)} y="240" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        E[Z] = 1.00
                      </text>
                    </g>
                  )}

                  {/* Chord expectation point & Jensen Gap arrow */}
                  {step >= 2 && (
                    <g className="sj-lab-anim">
                      <line
                        x1={zx(zMean)}
                        y1={zy(yCurveAtMean)}
                        x2={zx(zMean)}
                        y2={zy(yChordAtMean)}
                        stroke="var(--purple)"
                        strokeWidth="3.2"
                      />
                      <circle cx={zx(zMean)} cy={zy(yChordAtMean)} r="5" fill="var(--purple)" />
                      <rect x="228" y="126" width="178" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                      <text x="317" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                        Jensen Gap = +0.277 bits
                      </text>
                    </g>
                  )}

                  {/* Right Card: Step-by-Step Numerical Proof */}
                  <rect x="470" y="8" width="338" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x="486" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                    From Jensen to Gibbs&apos; Inequality
                  </text>

                  <rect x="486" y="46" width="306" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="498" y="64" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Z = Q/P ∈ &#123;0.50 (w=0.60), 1.75 (w=0.40)&#125;
                  </text>
                  <text x="498" y="81" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {step >= 1 ? 'E_P[Z] = 0.60(0.50)+0.40(1.75) = 1.000 → f(1)=0' : 'Step 2 reveals E_P[Z] and log₂(E_P[Z])'}
                  </text>

                  <rect x="486" y="100" width="306" height="54" rx="6" fill={step >= 2 ? 'var(--purple-soft)' : 'var(--bg-subtle)'} stroke={step >= 2 ? 'var(--purple-border)' : 'var(--border)'} />
                  <text x="498" y="119" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--purple)' : 'var(--text-muted)'}>
                    {step >= 2 ? 'Chord E_P[log₂ Z] = 0.6(-1.0) + 0.4(0.807)' : 'Chord E_P[log₂ Z] = ?'}
                  </text>
                  <text x="498" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--purple)' : 'var(--text-muted)'}>
                    {step >= 2 ? '= -0.277 bits  ≤  log₂(1.000) = 0' : 'Strictly below curve when concave'}
                  </text>

                  <rect x="486" y="166" width="306" height="78" rx="7" fill={step >= 3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={step >= 3 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="639" y="189" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 3 ? 'var(--ok)' : 'var(--text-muted)'}>
                    {step >= 3 ? 'D_KL(P || Q) = -E_P[log₂(Q/P)] = +0.277 bits' : 'Negate both sides to get D_KL(P || Q)'}
                  </text>
                  <text x="639" y="209" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {step >= 3 ? 'Strict concavity ⇒ equality iff Q/P = 1 everywhere' : 'Wait for Step 4 verdict'}
                  </text>
                  <text x="639" y="227" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Gibbs&apos; Inequality holds for every PMF pair (P, Q)
                  </text>
                </g>
              );
            })()}

            {(presetId === 'aep-n64' || presetId === 'aep-n256') && (() => {
              const chartLeft = 48;
              const chartRight = 468;
              const baseY = 204;
              const maxH = 136;
              const count = aepStats.bins.length;
              const barSlot = (chartRight - chartLeft) / count;
              const barW = Math.max(4, barSlot - 2.2);

              return (
                <g>
                  {/* Left: Binomial Mass Distribution by Hamming Weight k */}
                  <rect x="12" y="8" width="474" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x="28" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                    Binomial Mass over Hamming Weight k (n = {aepStats.n}, p = 0.25)
                  </text>

                  {/* Legend */}
                  <rect x="330" y="15" width="70" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="365" y="28" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Typical A_ε
                  </text>
                  <rect x="406" y="15" width="70" height="19" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="441" y="28" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Non-typical
                  </text>

                  <line x1={chartLeft} y1={baseY} x2={chartRight} y2={baseY} stroke="var(--border-strong)" strokeWidth="1.4" />

                  {aepStats.bins.map((b, idx) => {
                    const h = Math.max(1.5, (b.mass / aepStats.maxBinMass) * maxH);
                    const x = chartLeft + idx * barSlot + 1;
                    const y = baseY - h;
                    const highlightTypical = step >= 2 && b.hasTypical;
                    return (
                      <rect
                        key={b.kStart}
                        x={x}
                        y={y}
                        width={barW}
                        height={h}
                        rx="2"
                        fill={highlightTypical ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                        stroke={highlightTypical ? 'var(--ok)' : 'var(--accent)'}
                        strokeWidth={highlightTypical ? 1.4 : 0.9}
                      />
                    );
                  })}

                  {/* Mode marker at k=0 */}
                  {step >= 1 && (
                    <g className="sj-lab-anim">
                      <line x1={chartLeft + 4} y1={baseY - 4} x2={chartLeft + 4} y2="90" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
                      <rect x="24" y="62" width="114" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                      <text x="81" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                        Mode 0<tspan baselineShift="super" fontSize="6.5">{aepStats.n}</tspan> (mass≈0)
                      </text>
                    </g>
                  )}

                  {/* Axis ticks */}
                  <text x={chartLeft} y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    k=0
                  </text>
                  <text x={chartLeft + (chartRight - chartLeft) * 0.25} y="220" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    np={aepStats.n * 0.25}
                  </text>
                  <text x={chartLeft + (chartRight - chartLeft) * 0.5} y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    n/2={aepStats.n / 2}
                  </text>
                  <text x={chartRight} y="220" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    k={aepStats.n}
                  </text>
                  <text x="258" y="242" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                    Notice the mode k = 0 is maximally probable per string, yet carries ~0% total probability mass!
                  </text>

                  {/* Right Card: AEP Concentration Metrics */}
                  <rect x="498" y="8" width="310" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                  <text x="514" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                    Typical Set A_ε^({aepStats.n}) Metrics
                  </text>

                  <rect x="514" y="46" width="278" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="526" y="64" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Band: |(-1/n)log₂ p(xⁿ) - 0.811| ≤ {aepStats.eps.toFixed(2)}
                  </text>
                  <text x="526" y="80" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {step >= 1 ? `Hamming window: k ∈ [${aepStats.kMin}, ${aepStats.kMax}]` : 'Reveal window in Step 2'}
                  </text>

                  <rect x="514" y="100" width="278" height="60" rx="6" fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={step >= 2 ? 'var(--ok-border)' : 'var(--border)'} />
                  <text x="526" y="120" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
                    {step >= 2 ? `Total Mass P(A_ε) = ${(aepStats.typicalMass * 100).toFixed(1)}%` : 'Total Mass P(A_ε) = ?'}
                  </text>
                  <text x="526" y="138" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {step >= 2
                      ? `Each xⁿ ∈ A_ε has p(xⁿ) ≈ 2^(-${(aepStats.n * aepStats.h).toFixed(1)})`
                      : 'Compare n=64 vs n=256 concentration'}
                  </text>
                  <text x="526" y="152" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {step >= 2 ? `|A_ε| ≤ 2^(${(aepStats.n * (aepStats.h + aepStats.eps)).toFixed(1)}) strings` : ''}
                  </text>

                  <rect x="514" y="172" width="278" height="72" rx="7" fill={step >= 3 ? 'var(--purple-soft)' : 'var(--bg-subtle)'} stroke={step >= 3 ? 'var(--purple-border)' : 'var(--border)'} />
                  <text x="653" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 3 ? 'var(--purple)' : 'var(--text-muted)'}>
                    {step >= 3
                      ? presetId === 'aep-n64'
                        ? '|A_ε| / 2⁶⁴ ≈ 0.18%  (bound ≤ 2%)'
                        : '|A_ε| / 2²⁵⁶ ≈ 9.4×10⁻¹⁰ (≤ 1.5×10⁻⁷)'
                      : 'Fraction of 2ⁿ hypercube = ?'}
                  </text>
                  <text x="653" y="213" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {step >= 3
                      ? 'Nearly 100% mass in vanishing volume'
                      : 'Step 4 reveals hypercube compression ratio'}
                  </text>
                  <text x="653" y="230" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {step >= 3 ? `Needs only ~${Math.ceil(aepStats.n * aepStats.h)} bits instead of ${aepStats.n}!` : ''}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div
          className={`lab-banner ${
            showVerdict ? 'lab-banner--ok' : ''
          }`}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', flex: 1 }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
            </div>
            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--ok)',
                  fontWeight: 700,
                }}
              >
                {preset.verdictDetail}
              </div>
            )}
          </div>

          {prediction && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: 650,
                color: !showVerdict
                  ? 'var(--accent)'
                  : predictionMatched
                  ? 'var(--ok)'
                  : 'var(--danger)',
              }}
            >
              {!showVerdict ? (
                <span>Prediction locked — step to Verdict to check</span>
              ) : predictionMatched ? (
                <>
                  <CheckCircle2 size={15} /> Prediction matched!
                </>
              ) : (
                <>
                  <AlertTriangle size={15} /> Actual: {truthLabel}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
