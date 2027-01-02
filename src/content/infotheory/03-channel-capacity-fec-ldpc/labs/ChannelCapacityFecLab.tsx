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
  | 'bsc-bec-capacity'
  | 'shannon-hartley'
  | 'hamming-syndrome'
  | 'ldpc-bp';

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
  'bsc-bec-capacity': {
    id: 'bsc-bec-capacity',
    shortLabel: '1. BSC vs. BEC Capacity',
    title: 'Binary Symmetric Channel (BSC) vs. Binary Erasure Channel (BEC)',
    subtitle: 'Flip probability p = 0.11 vs. Erasure probability ε = 0.11 (equal 11% corruption rate)',
    predictionPrompt:
      'At equal corruption rate p = ε = 0.11, why is the Binary Erasure Channel (BEC) capacity C_BEC = 0.89 bits/use strictly larger than the Binary Symmetric Channel (BSC) capacity C_BSC ≈ 0.50 bits/use?',
    options: [
      {
        id: 'bec-loc',
        label: 'BEC flags erasure positions (?), whereas BSC hides which bits flipped',
      },
      {
        id: 'bsc-higher',
        label: 'BSC actually has higher capacity because 0↔1 flips cancel out in expectation',
      },
      {
        id: 'equal-cap',
        label: 'Both equal 1 − 0.11 = 0.89 bits/use because 89% of bits arrive intact',
      },
    ],
    truth: 'bec-loc',
    stepSummaries: [
      'Inspect both channel transition graphs at p = ε = 0.11. BSC silently flips 0 ↔ 1 with probability 0.11; BEC outputs a visible erasure marker (?) with probability 0.11. Predict which achieves higher Shannon capacity.',
      'Evaluate conditional equivocation H(Y | X) and mutual information I(X; Y) = H(Y) − H(Y | X) under uniform input P(X = 0) = P(X = 1) = 0.5: BSC incurs H₂(0.11) = 0.500 bits of ambiguity, whereas BEC leaves zero doubt on the 89% un-erased bits.',
      'Compare capacity curves across corruption rate [0, 0.5]: C_BEC(ε) = 1 − ε drops linearly (0.890 at ε = 0.11), while C_BSC(p) = 1 − H₂(p) plunges convexly to 0.500 at p = 0.11 and hits 0 at p = 0.5.',
      'Capacity gap ΔC = 0.390 bits/use! Knowing WHERE noise hit (erasure) is dramatically cheaper to correct than silent bit flips whose locations must also be discovered.',
    ],
    verdictSummary:
      'C_BEC(0.11) = 1 − 0.11 = 0.890 bits/use vs. C_BSC(0.11) = 1 − H₂(0.11) ≈ 0.500 bits/use: erasure location information saves 0.390 bits/use.',
    isOkVerdict: true,
  },
  'shannon-hartley': {
    id: 'shannon-hartley',
    shortLabel: '2. Shannon–Hartley Trade-Off',
    title: 'Nyquist Inter-Symbol Interference (ISI) & Shannon–Hartley Capacity',
    subtitle: 'Additive White Gaussian Noise (AWGN) baseline: B = 20 MHz, Signal-to-Noise Ratio (SNR) = 15 → C₀ = 80 Mbps',
    predictionPrompt:
      'Starting from B = 20 MHz and SNR = 15 (C₀ = 80 Mbps), what happens if you double bandwidth to B = 40 MHz while holding total transmit power P fixed (so thermal noise N = N₀B doubles, halving SNR to 7.5)?',
    options: [
      {
        id: 'cap-doubles',
        label: 'Capacity doubles to 160 Mbps because C = B log₂(1 + SNR) is linear in B',
      },
      {
        id: 'cap-123',
        label: 'Capacity rises sub-linearly to 123.5 Mbps (lower SNR partially offsets wider B)',
      },
      {
        id: 'cap-drops',
        label: 'Capacity drops below 80 Mbps because doubling noise power destroys the link',
      },
    ],
    truth: 'cap-123',
    stepSummaries: [
      'Inspect the baseline link: Nyquist limits noiseless symbol rate to 2B = 40 Mbaud without Inter-Symbol Interference (ISI), and Shannon–Hartley gives C₀ = 20·log₂(1 + 15) = 80.0 Mbps. Predict the effect of doubling B at fixed power P.',
      'Account for white noise N = N₀B: widening bandwidth from 20 MHz to 40 MHz admits twice the thermal noise power, cutting SNR = P/(N₀B) from 15.0 (11.8 dB) down to 7.5 (8.8 dB).',
      'Compare regimes: doubling B at fixed P yields C_A = 40·log₂(1 + 7.5) = 123.5 Mbps (+54%), beating doubled SNR at fixed B (C_B = 20·log₂(31) = 99.1 Mbps, +24%)—while infinite B asymptotes to C_∞ = P/(N₀ ln 2) = 432.8 Mbps.',
      'Bandwidth-vs-Power trade-off verified: C_A = 123.5 Mbps! Trading power for bandwidth wins in the SNR ≫ 1 regime, until SNR drops below 1 and capacity saturates at the power-limited Shannon ceiling.',
    ],
    verdictSummary:
      'At fixed P, B = 40 MHz halves SNR to 7.5 and yields C = 40·log₂(8.5) = 123.5 Mbps (approaching power-limited ceiling C_∞ = 432.8 Mbps as B → ∞).',
    isOkVerdict: true,
  },
  'hamming-syndrome': {
    id: 'hamming-syndrome',
    shortLabel: '3. Hamming (7,4) Double-Bit Trap',
    title: 'Hamming (7,4) Syndrome Decoding & Double-Bit Aliasing',
    subtitle: 'Valid codeword c = [0, 1, 1, 0, 0, 1, 1] (d_min = 3) corrupted at positions 3 (011₂) and 5 (101₂)',
    predictionPrompt:
      'Hamming (7,4) codeword c = [0, 1, 1, 0, 0, 1, 1] (minimum distance d_min = 3) suffers TWO bit flips at positions 3 (011₂) and 5 (101₂). What syndrome s = H·rᵀ does the decoder compute?',
    options: [
      {
        id: 'syn-zero',
        label: 's = 000₂ (0): two bit flips cancel out all three parity checks',
      },
      {
        id: 'syn-6',
        label: 's = 110₂ (6 = 3 ⊕ 5): decoder mis-blames bit 6 and corrupts a 3rd bit',
      },
      {
        id: 'syn-two',
        label: 's identifies both positions {3, 5} so both data bits are repaired',
      },
    ],
    truth: 'syn-6',
    stepSummaries: [
      'Inspect transmitted codeword c = [p₁=0, p₂=1, d₁=1, p₄=0, d₂=0, d₃=1, d₄=1] and received vector r = [0, 1, 0, 0, 1, 1, 1] with flips at pos 3 and pos 5. Predict the 3-bit syndrome s = (s₄, s₂, s₁).',
      'Compute even-parity checks on r: s₁ (bits 1,3,5,7) = 0⊕0⊕1⊕1 = 0; s₂ (bits 2,3,6,7) = 1⊕0⊕1⊕1 = 1; s₄ (bits 4,5,6,7) = 0⊕1⊕1⊕1 = 1.',
      'Decode syndrome s = (s₄,s₂,s₁) = 110₂ = 6 (which equals 011₂ ⊕ 101₂)! The single-error decoder flips bit 6 (d₃: 1→0), turning a 2-bit error into a 3-bit silent corruption [0, 1, 0, 0, 1, 0, 1]!',
      'Sphere-packing limit hit: with d_min = 3, balls of radius t = 1 touch. A 2-bit error lands inside bit 6’s radius-1 ball—which is why DRAM adds an 8th overall parity bit for Single-Error Correcting, Double-Error Detecting (SECDED)!',
    ],
    verdictSummary:
      's = 3 ⊕ 5 = 6 (110₂): standard Hamming (7,4) miscorrects bit 6 into another valid codeword; adding p₀ (SECDED, d_min = 4) catches all 2-bit errors.',
    isOkVerdict: false,
  },
  'ldpc-bp': {
    id: 'ldpc-bp',
    shortLabel: '4. LDPC Belief Propagation',
    title: 'Low-Density Parity-Check (LDPC) Sparse Tanner Graph Min-Sum Pass',
    subtitle: '6 variable nodes (v₁..v₆), 3 sparse parity checks (c₁..c₃) · Channel Log-Likelihood Ratio (LLR) L_ch(v₃) = +0.2 (wrong sign!)',
    predictionPrompt:
      'Variable v₃ arrives with a weak, noise-flipped channel LLR +0.2 (leaning toward bit 0), while its neighbors have strong LLRs (v₁ = −4, v₂ = +4 on c₁; v₅ = −4, v₆ = +4 on c₃). After 1 Min-Sum check-to-variable pass, what happens to v₃?',
    options: [
      {
        id: 'v3-flips-1',
        label: 'c₁ and c₃ each send −4.0, flipping v₃ to posterior LLR −7.8 (bit 1) and passing all checks',
      },
      {
        id: 'v3-stays-0',
        label: 'v₃ keeps +0.2 (bit 0) because parity checks only exchange hard bits, not confidence magnitudes',
      },
      {
        id: 'v3-oscillates',
        label: 'All 6 variables invert signs together, leaving checks c₁ and c₃ unsatisfied',
      },
    ],
    truth: 'v3-flips-1',
    stepSummaries: [
      'Inspect initial channel LLRs (+ favors 0, − favors 1). Hard decisions give [1, 0, 0, 1, 1, 0], failing checks c₁ (1⊕0⊕0 = 1) and c₃ (0⊕1⊕0 = 1), which intersect at v₃. Predict the Min-Sum update at v₃.',
      'Variable-to-check pass (Iter 1): each variable sends its initial channel LLR along sparse Tanner edges: v₁→c₁: −4.0, v₂→c₁: +4.0, v₅→c₃: −4.0, v₆→c₃: +4.0.',
      'Check-to-variable Min-Sum pass (unscaled α = 1.0 for clean mental math; normalized α = 0.75 gives −3.0 each and −5.8 total): c₁ and c₃ each send sign(−4 · +4)·min(4, 4) = −4.0 to v₃, so posterior becomes +0.2 − 4.0 − 4.0 = −7.8!',
      'Converged in 1 iteration! Hard decision on v₃ flips 0 → 1, giving [1, 0, 1, 1, 1, 0], and every parity check c₁, c₂, c₃ evaluates to 0.',
    ],
    verdictSummary:
      'L_post(v₃) = +0.2 − 4.0 − 4.0 = −7.8 → bit 1 (with α = 0.75: −5.8 → still bit 1)! Sparse Belief Propagation exploits soft LLR reliability to rescue weak flipped bits.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Channel / Parity Probe',
  '3. Curve / Message Update',
  '4. Verdict & Proof',
] as const;

function h2(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

export function ChannelCapacityFecLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bsc-bec-capacity');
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
        '.fec-anim-target',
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

  // Capacity curve polyline points for Preset 1
  const bscPts = Array.from({ length: 26 }, (_, i) => {
    const p = i * 0.02; // 0 .. 0.5
    const x = 448 + (p / 0.5) * 320;
    const c = 1 - h2(p);
    const y = 198 - c * 136;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const becPts = Array.from({ length: 26 }, (_, i) => {
    const eps = i * 0.02; // 0 .. 0.5
    const x = 448 + (eps / 0.5) * 320;
    const c = 1 - eps;
    const y = 198 - c * 136;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  // Shannon-Hartley curve points for Preset 2: B from 2 to 80 MHz at fixed P (P/N0 = 300 MHz)
  const shCurvePts = Array.from({ length: 40 }, (_, i) => {
    const B = 2 + i * 2; // 2 .. 80 MHz
    const C = B * Math.log2(1 + 300 / B); // max ~ 280 at 80 MHz, asymptote 432.8
    const x = 448 + ((B - 2) / 78) * 320;
    const y = 198 - (C / 460) * 136;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <CustomLab
      title="Interactive Channel & FEC Lab: Capacity Limits, Hamming Syndromes & LDPC"
      badge="Step-0 POE · Channel Coding"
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
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginRight: '0.15rem',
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

        {/* SVG Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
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
            viewBox="0 0 820 236"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive visualization for ${preset.title}`}
          >
            <defs>
              <marker id="fec-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="fec-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="fec-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
            </defs>

            {presetId === 'bsc-bec-capacity' && (
              <g>
                {/* Left Panel: Channel Transition Diagrams */}
                <rect x="14" y="8" width="382" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                  A. Channel Models (p = ε = 0.11)
                </text>

                {/* BSC Sub-block */}
                <text x="28" y="49" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  BSC (silent bit flips):
                </text>
                <circle cx="62" cy="74" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="62" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=0</text>
                <circle cx="62" cy="120" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="62" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=1</text>

                <circle cx="176" cy="74" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="176" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=0</text>
                <circle cx="176" cy="120" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="176" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=1</text>

                <line x1="78" y1="74" x2="159" y2="74" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fec-arr-ok)" />
                <line x1="78" y1="120" x2="159" y2="120" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fec-arr-ok)" />
                <line x1="76" y1="80" x2="161" y2="115" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#fec-arr-danger)" />
                <line x1="76" y1="114" x2="161" y2="79" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#fec-arr-danger)" />
                <text x="119" y="67" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">0.89</text>
                <text x="119" y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">0.89</text>
                <text x="119" y="101" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">p=0.11</text>

                {/* BEC Sub-block */}
                <text x="214" y="49" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  BEC (located erasures):
                </text>
                <circle cx="238" cy="74" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="238" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=0</text>
                <circle cx="238" cy="120" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="238" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=1</text>

                <circle cx="362" cy="64" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="362" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=0</text>
                <circle cx="362" cy="97" r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="362" y="101" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">?</text>
                <circle cx="362" cy="130" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="362" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=1</text>

                <line x1="254" y1="71" x2="346" y2="65" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fec-arr-ok)" />
                <line x1="254" y1="123" x2="346" y2="129" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#fec-arr-ok)" />
                <line x1="253" y1="78" x2="346" y2="95" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#fec-arr-accent)" />
                <line x1="253" y1="116" x2="346" y2="99" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#fec-arr-accent)" />
                <text x="300" y="62" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">0.89</text>
                <text x="300" y="138" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">0.89</text>
                <text x="300" y="100" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">ε=0.11</text>

                {/* Equivocation Box (Step >= 1) */}
                <rect x="26" y="152" width="356" height="64" rx="7" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--accent)' : 'var(--border)'} />
                {showStep1 ? (
                  <g className="fec-anim-target">
                    <text x="38" y="171" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      BSC: H(Y|X) = H₂(0.11) = 0.500 bits ⇒ C_BSC = 0.500
                    </text>
                    <text x="38" y="189" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      BEC: I(X;Y) = 1 − ε = 0.890 bits ⇒ C_BEC = 0.890
                    </text>
                    <text x="38" y="206" fontSize="9.2" fill="var(--text-muted)">
                      Known (?) positions tell the decoder WHICH slots need solving!
                    </text>
                  </g>
                ) : (
                  <text x="204" y="188" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 2 to compute conditional entropy H(Y|X)
                  </text>
                )}

                {/* Right Panel: Capacity Curve Plot */}
                <rect x="410" y="8" width="396" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="424" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                  B. Channel Capacity C (bits/use) vs. Error Rate
                </text>

                {/* Axes */}
                <line x1="448" y1="62" x2="448" y2="198" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="448" y1="198" x2="776" y2="198" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="438" y="66" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
                <text x="438" y="134" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
                <text x="438" y="201" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="448" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="518" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">0.11</text>
                <text x="608" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.25</text>
                <text x="768" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.50</text>

                {showStep2 ? (
                  <g className="fec-anim-target">
                    <polyline fill="none" stroke="var(--ok)" strokeWidth="2.4" points={becPts} />
                    <polyline fill="none" stroke="var(--danger)" strokeWidth="2.4" points={bscPts} />

                    {/* Marker at p = 0.11 */}
                    <line x1="518.4" y1="62" x2="518.4" y2="198" stroke="var(--accent)" strokeDasharray="3 3" />
                    <circle cx="518.4" cy={198 - 0.89 * 136} r="5" fill="var(--ok)" />
                    <circle cx="518.4" cy={198 - 0.5 * 136} r="5" fill="var(--danger)" />

                    <rect x="556" y="42" width="232" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                    <text x="568" y="58" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      C_BEC(0.11) = 0.890 bits/use
                    </text>
                    <text x="568" y="75" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      C_BSC(0.11) = 0.500 bits/use
                    </text>
                  </g>
                ) : (
                  <text x="608" y="132" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 3 to reveal C_BEC vs. C_BSC curves
                  </text>
                )}
              </g>
            )}

            {presetId === 'shannon-hartley' && (
              <g>
                {/* Left Panel: Nyquist & Link Parameter Box */}
                <rect x="14" y="8" width="382" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                  A. Link Budget (Fixed Total Signal Power P)
                </text>

                <rect x="28" y="42" width="354" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="40" y="61" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Baseline: B = 20 MHz, N = N₀B, SNR = 15.0 (11.8 dB)
                </text>
                <text x="40" y="80" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  Nyquist ≤ 40 Mbaud · C₀ = 20·log₂(1 + 15) = 80.0 Mbps
                </text>

                <rect x="28" y="102" width="354" height="52" rx="7" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--teal)' : 'var(--border)'} />
                {showStep1 ? (
                  <g className="fec-anim-target">
                    <text x="40" y="122" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      Case A (2× Bandwidth): B = 40 MHz ⇒ N doubles!
                    </text>
                    <text x="40" y="140" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      SNR_A = P/(2N) = 15/2 = 7.5 (8.8 dB) · P/N₀ = 300 MHz
                    </text>
                  </g>
                ) : (
                  <text x="205" y="132" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 2 to compute noise N = N₀B effect on SNR
                  </text>
                )}

                <rect x="28" y="164" width="354" height="50" rx="7" fill="var(--bg-subtle)" stroke={showStep2 ? 'var(--ok)' : 'var(--border)'} />
                {showStep2 ? (
                  <g className="fec-anim-target">
                    <text x="40" y="184" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      C_A (2× B) = 40·log₂(8.5) = 123.5 Mbps (+54%)
                    </text>
                    <text x="40" y="202" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">
                      C_B (2× P, B=20) = 20·log₂(31) = 99.1 Mbps (+24%)
                    </text>
                  </g>
                ) : (
                  <text x="205" y="193" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 3 to compare 2× B vs. 2× Power
                  </text>
                )}

                {/* Right Panel: C(B) Curve & Power-Limited Asymptote */}
                <rect x="410" y="8" width="396" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="424" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                  B. Capacity C(B) vs. Bandwidth (Fixed P/N₀ = 300 MHz)
                </text>

                <line x1="448" y1="62" x2="448" y2="198" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="448" y1="198" x2="776" y2="198" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="442" y="66" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">460</text>
                <text x="442" y="135" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">230</text>
                <text x="442" y="201" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="452" y="214" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">2</text>
                <text x="522" y="214" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">20</text>
                <text x="604" y="214" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">40</text>
                <text x="768" y="214" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">80 MHz</text>

                {showStep2 ? (
                  <g className="fec-anim-target">
                    {/* C_inf ceiling line = 432.8 Mbps */}
                    <line x1="448" y1={198 - (432.8 / 460) * 136} x2="776" y2={198 - (432.8 / 460) * 136} stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="5 3" />
                    <text x="772" y={193 - (432.8 / 460) * 136} textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      C_∞ = P/(N₀ ln 2) = 432.8 Mbps
                    </text>

                    <polyline fill="none" stroke="var(--teal)" strokeWidth="2.5" points={shCurvePts} />

                    {/* Points B=20 (80 Mbps) and B=40 (123.5 Mbps) */}
                    <circle cx={448 + ((20 - 2) / 78) * 320} cy={198 - (80 / 460) * 136} r="5" fill="var(--accent)" />
                    <circle cx={448 + ((40 - 2) / 78) * 320} cy={198 - (123.5 / 460) * 136} r="5.5" fill="var(--ok)" />

                    <text x={448 + ((20 - 2) / 78) * 320 + 6} y={198 - (80 / 460) * 136 + 13} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      80.0
                    </text>
                    <text x={448 + ((40 - 2) / 78) * 320 + 6} y={198 - (123.5 / 460) * 136 - 7} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      123.5 Mbps
                    </text>
                  </g>
                ) : (
                  <text x="612" y="132" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 3 to plot C(B) vs. C_∞ limit
                  </text>
                )}
              </g>
            )}

            {presetId === 'hamming-syndrome' && (
              <g>
                <rect x="14" y="8" width="792" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
                  Hamming (7,4) Frame Layout [p₁, p₂, d₁, p₄, d₂, d₃, d₄] — Errors Injected at Pos 3 &amp; Pos 5
                </text>

                {[
                  { pos: 1, name: 'p₁', bin: '001', tx: 0, rx: 0, err: false, mis: false },
                  { pos: 2, name: 'p₂', bin: '010', tx: 1, rx: 1, err: false, mis: false },
                  { pos: 3, name: 'd₁', bin: '011', tx: 1, rx: 0, err: true, mis: false },
                  { pos: 4, name: 'p₄', bin: '100', tx: 0, rx: 0, err: false, mis: false },
                  { pos: 5, name: 'd₂', bin: '101', tx: 0, rx: 1, err: true, mis: false },
                  { pos: 6, name: 'd₃', bin: '110', tx: 1, rx: 1, err: false, mis: true },
                  { pos: 7, name: 'd₄', bin: '111', tx: 1, rx: 1, err: false, mis: false },
                ].map((b, idx) => {
                  const x = 34 + idx * 108;
                  const isFlip = b.err;
                  const isMis = showStep2 && b.mis;
                  const stroke = isMis ? 'var(--warn)' : isFlip ? 'var(--danger)' : b.name.startsWith('p') ? 'var(--purple)' : 'var(--accent)';
                  const fill = isMis ? 'var(--warn-soft)' : isFlip ? 'var(--danger-soft)' : 'var(--bg-subtle)';
                  return (
                    <g key={b.pos} className="fec-anim-target">
                      <rect x={x} y="44" width="96" height="82" rx="8" fill={fill} stroke={stroke} strokeWidth={isFlip || isMis ? 2.2 : 1.4} />
                      <text x={x + 48} y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                        pos {b.pos} ({b.bin})
                      </text>
                      <text x={x + 48} y="78" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {b.name} · tx={b.tx}
                      </text>
                      <text x={x + 48} y="101" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        rx={b.rx}
                      </text>
                      <text x={x + 48} y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={isMis ? 'var(--warn)' : isFlip ? 'var(--danger)' : 'var(--text-faint)'}>
                        {isMis ? 'MIS-FLIPPED!' : isFlip ? 'CHANNEL FLIP' : 'ok'}
                      </text>
                    </g>
                  );
                })}

                {/* Syndrome Computation Strip */}
                <rect x="34" y="140" width="744" height="74" rx="8" fill="var(--bg-subtle)" stroke={showStep1 ? 'var(--accent)' : 'var(--border)'} />
                {showStep1 ? (
                  <g className="fec-anim-target">
                    <text x="50" y="160" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      s₁ (1,3,5,7) = 0⊕0⊕1⊕1 = 0   |   s₂ (2,3,6,7) = 1⊕0⊕1⊕1 = 1   |   s₄ (4,5,6,7) = 0⊕1⊕1⊕1 = 1
                    </text>
                    {showStep2 ? (
                      <>
                        <text x="50" y="182" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                          Syndrome s = (s₄,s₂,s₁) = 110₂ = 6 (3 ⊕ 5) → Decoder flips bit 6!
                        </text>
                        <text x="50" y="201" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
                          Decoded word [0, 1, 0, 0, 1, 0, 1] is a valid codeword (d = 3 away) ⇒ SILENT CORRUPTION unless SECDED p₀ is added!
                        </text>
                      </>
                    ) : (
                      <text x="50" y="188" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        Advance to Step 3 to assemble (s₄, s₂, s₁) and apply the single-error repair rule...
                      </text>
                    )}
                  </g>
                ) : (
                  <text x="406" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    Advance to Step 2 to evaluate parity checks s₁, s₂, s₄ on received vector r
                  </text>
                )}
              </g>
            )}

            {presetId === 'ldpc-bp' && (
              <g>
                <rect x="14" y="8" width="792" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="28" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                  Sparse Tanner Graph (6 Variables × 3 Checks) · LLR &gt; 0 favors 0, LLR &lt; 0 favors 1
                </text>

                {/* Edges */}
                {[
                  { vx: 82, cx: 192, highlight: true, label: showStep1 ? '−4.0' : '' },
                  { vx: 212, cx: 192, highlight: true, label: showStep1 ? '+4.0' : '' },
                  { vx: 342, cx: 192, highlight: true, label: showStep2 ? '← −4.0' : '' },
                  { vx: 212, cx: 410, highlight: false, label: '' },
                  { vx: 472, cx: 410, highlight: false, label: '' },
                  { vx: 602, cx: 410, highlight: false, label: '' },
                  { vx: 342, cx: 628, highlight: true, label: showStep2 ? '← −4.0' : '' },
                  { vx: 602, cx: 628, highlight: true, label: showStep1 ? '−4.0' : '' },
                  { vx: 732, cx: 628, highlight: true, label: showStep1 ? '+4.0' : '' },
                ].map((e, i) => (
                  <g key={`edge-${i}`}>
                    <line
                      x1={e.vx}
                      y1="96"
                      x2={e.cx}
                      y2="162"
                      stroke={showStep2 && (i === 2 || i === 6) ? 'var(--ok)' : e.highlight && showStep1 ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth={showStep2 && (i === 2 || i === 6) ? 2.5 : 1.5}
                    />
                    {e.label && (
                      <text
                        x={(e.vx + e.cx) / 2 + (i === 2 ? -24 : i === 6 ? 26 : 0)}
                        y={(96 + 162) / 2 + 2}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={showStep2 && (i === 2 || i === 6) ? 'var(--ok)' : 'var(--accent)'}
                      >
                        {e.label}
                      </text>
                    )}
                  </g>
                ))}

                {/* 6 Variable Nodes */}
                {[
                  { id: 'v₁', x: 82, llr: '−4.0', post: '−4.0', bit: '1', wrong: false },
                  { id: 'v₂', x: 212, llr: '+4.0', post: '+4.0', bit: '0', wrong: false },
                  { id: 'v₃', x: 342, llr: '+0.2', post: '−7.8', bit: '1', wrong: true },
                  { id: 'v₄', x: 472, llr: '−4.0', post: '−4.0', bit: '1', wrong: false },
                  { id: 'v₅', x: 602, llr: '−4.0', post: '−4.0', bit: '1', wrong: false },
                  { id: 'v₆', x: 732, llr: '+4.0', post: '+4.0', bit: '0', wrong: false },
                ].map((v) => {
                  const isTarget = v.wrong;
                  const rescued = isTarget && showStep2;
                  const stroke = rescued ? 'var(--ok)' : isTarget ? 'var(--danger)' : 'var(--accent)';
                  const fill = rescued ? 'var(--ok-soft)' : isTarget ? 'var(--danger-soft)' : 'var(--bg-subtle)';
                  return (
                    <g key={v.id} className="fec-anim-target">
                      <rect x={v.x - 46} y="44" width="92" height="52" rx="8" fill={fill} stroke={stroke} strokeWidth={isTarget ? 2.2 : 1.4} />
                      <text x={v.x} y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                        {v.id} {rescued ? '→ bit 1' : isTarget ? '(bit 0?)' : `(bit ${v.bit})`}
                      </text>
                      <text x={v.x} y="82" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {rescued ? `post: ${v.post}` : `ch: ${v.llr}`}
                      </text>
                    </g>
                  );
                })}

                {/* 3 Check Nodes */}
                {[
                  { id: 'c₁: v₁⊕v₂⊕v₃', x: 192, initFail: true },
                  { id: 'c₂: v₂⊕v₄⊕v₅', x: 410, initFail: false },
                  { id: 'c₃: v₃⊕v₅⊕v₆', x: 628, initFail: true },
                ].map((c) => {
                  const pass = !c.initFail || showVerdict;
                  const stroke = pass ? 'var(--ok)' : 'var(--danger)';
                  const fill = pass ? 'var(--ok-soft)' : 'var(--danger-soft)';
                  return (
                    <g key={c.id} className="fec-anim-target">
                      <rect x={c.x - 84} y="162" width="168" height="44" rx="7" fill={fill} stroke={stroke} strokeWidth="1.7" />
                      <text x={c.x} y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {c.id}
                      </text>
                      <text x={c.x} y="196" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                        {pass ? 'parity = 0 ✓' : 'parity = 1 ✗'}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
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
                      : `Your prediction ("${chosenOptionLabel}") differed`}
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
