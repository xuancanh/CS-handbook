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

type PresetId = 'kraft-budget' | 'huffman-dyadic' | 'arith-range' | 'tans-state';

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
  'kraft-budget': {
    id: 'kraft-budget',
    shortLabel: '1. Kraft–McMillan Budget',
    title: 'Prefix-Free Binary Tree & Kraft Bit-Budget',
    subtitle: 'Lengths (ℓ_A, ℓ_B, ℓ_C) = (1, 2, 2) + candidate 4th symbol D with ℓ_D = 3',
    predictionPrompt:
      'Symbols A, B, C are assigned prefix-free codewords of lengths (1, 2, 2), yielding Kraft sum 1/2 + 1/4 + 1/4 = 1.00. Can a 4th symbol D be added at length 3 while keeping the code uniquely decodable?',
    options: [
      { id: 'no-kraft', label: 'No — Kraft sum = 1.125 > 1 (Tree saturated)' },
      { id: 'yes-prefix', label: 'Yes — Prefix-free tree still has open leaves' },
      { id: 'yes-nonprefix', label: 'Yes — Uniquely decodable if non-prefix' },
    ],
    truth: 'no-kraft',
    stepSummaries: [
      'Inspect the depth-3 binary code tree and the unit dyadic interval [0, 1). Assign A = 0 (length 1), B = 10 (length 2), and C = 11 (length 2). Predict whether D (length 3) can still fit.',
      'Placing A at "0" prunes both children 00 and 01 (and all 4 grandchildren 000..011), consuming 2⁻¹ = 0.50 of the unit Kraft interval.',
      'Placing B = 10 and C = 11 consumes the remaining 2⁻² + 2⁻² = 0.50. Every depth-3 leaf (000 through 111) now lies beneath a codeword—zero prefix-free slots remain!',
      'Impossible! The Kraft–McMillan inequality proves Σ 2⁻ˡᵢ ≤ 1 is necessary for ANY uniquely decodable code (even non-prefix!). Adding ℓ_D = 3 pushes Σ 2⁻ˡᵢ to 1.125 > 1, forcing collisions.',
    ],
    verdictSummary:
      'Kraft Sum Exceeded: 2⁻¹ + 2⁻² + 2⁻² + 2⁻³ = 1.125 > 1. No uniquely decodable binary code can have lengths (1, 2, 2, 3).',
    isOkVerdict: false,
  },
  'huffman-dyadic': {
    id: 'huffman-dyadic',
    shortLabel: '2. Huffman Dyadic Gap',
    title: 'Optimal Huffman Tree vs. Shannon Entropy Bound',
    subtitle: 'Source P = (A: 0.70, B: 0.20, C: 0.10), H(X) = 1.157 bits/symbol',
    predictionPrompt:
      'For source P = (0.70, 0.20, 0.10) with Shannon entropy H(X) = 1.157 bits/symbol, Huffman assigns integer lengths (1, 2, 2). What is the expected bit rate L̄ and why does it exceed H(X)?',
    options: [
      { id: 'huff-130', label: '1.30 bits/sym — Integer lengths force Q = (0.50, 0.25, 0.25)' },
      { id: 'huff-116', label: '1.16 bits/sym — Huffman matches H(X) exactly' },
      { id: 'huff-150', label: '1.50 bits/sym — Balanced 3-leaf tree overhead' },
    ],
    truth: 'huff-130',
    stepSummaries: [
      'Compare true probabilities P = (0.70, 0.20, 0.10) against Shannon self-information −log₂ pᵢ = (0.515, 2.322, 3.322) bits. Predict Huffman’s expected length L̄.',
      'Huffman merges the two rarest symbols B (0.20) and C (0.10) into node BC (0.30), then merges BC with A (0.70) at the root—fixing integer codeword lengths (1, 2, 2).',
      'Any prefix-free code of lengths (1, 2, 2) corresponds to the dyadic distribution Q = (2⁻¹, 2⁻², 2⁻²) = (0.50, 0.25, 0.25), mispricing A at 1.0 bit instead of 0.515 bits.',
      'L̄ = 0.70(1) + 0.20(2) + 0.10(2) = 1.30 bits/symbol! The exact redundancy L̄ − H(X) = D_KL(P ‖ Q) = +0.143 bits/symbol (+12.4%) cannot be eliminated by single-symbol Huffman codes.',
    ],
    verdictSummary:
      'Huffman Rate L̄ = 1.30 bits/sym = H(X) + D_KL(P ‖ Q) = 1.157 + 0.143. Integer codeword lengths cannot assign 0.515 bits to A.',
    isOkVerdict: true,
  },
  'arith-range': {
    id: 'arith-range',
    shortLabel: '3. Arithmetic Interval',
    title: 'Arithmetic Coding Recursive Interval Subdivision',
    subtitle: 'Encoding sequence "AAB" under P = (A: 0.70, B: 0.20, C: 0.10)',
    predictionPrompt:
      'Arithmetic coding encodes "AAB" under P = (A: 0.70, B: 0.20, C: 0.10), nesting [0, 1) → [0, 0.7) → [0, 0.49) → [0.343, 0.441). What is the final interval width W₃ and exact information cost −log₂(W₃)?',
    options: [
      { id: 'w-098', label: 'W₃ = 0.098, cost = 3.35 bits (p_A · p_A · p_B)' },
      { id: 'w-196', label: 'W₃ = 0.196, cost = 2.35 bits (half of 0.49)' },
      { id: 'w-063', label: 'W₃ = 0.063, cost = 4.00 bits (matches Huffman)' },
    ],
    truth: 'w-098',
    stepSummaries: [
      'Start with the full unit interval [0.000, 1.000) partitioned by the Cumulative Distribution Function (CDF): A ∈ [0, 0.70), B ∈ [0.70, 0.90), C ∈ [0.90, 1.00). Predict W₃ after "AAB".',
      'Encode symbol 1 ("A"): zoom into the first 70% sub-interval → [0.000, 0.700), width W₁ = 0.700 (−log₂ 0.700 = 0.515 bits accumulated).',
      'Encode symbol 2 ("A") then symbol 3 ("B"): [0, 0.700) × 0.70 = [0.000, 0.490); then B takes [70%, 90%) of [0, 0.490) → [0.343, 0.441).',
      'Final width W₃ = 0.441 − 0.343 = 0.098 = p_A · p_A · p_B! Any binary fraction inside [0.343, 0.441) (e.g., 0.0110₂ = 0.375) uniquely identifies "AAB" in −log₂(0.098) = 3.35 bits (vs. 4 bits for Huffman).',
    ],
    verdictSummary:
      'W₃ = 0.098 ⇒ −log₂(0.098) = 3.351 bits total (1.117 bits/sym vs. Huffman 1.333 bits/sym on "AAB")—achieving fractional-bit precision!',
    isOkVerdict: true,
  },
  'tans-state': {
    id: 'tans-state',
    shortLabel: '4. tANS / FSE State Machine',
    title: 'Tabled Asymmetric Numeral Systems (tANS / zstd FSE)',
    subtitle: '8-state table [8..15], quantized counts (F_A=5, F_B=2, F_C=1), encoding "AB" from x₀ = 8',
    predictionPrompt:
      'In an 8-state Tabled Asymmetric Numeral Systems (tANS) coder (states [8..15], P(A)=5/8, P(B)=2/8), encoding "A" from state x₀ = 8 transitions x₀ → x₁ = 11. How many bits are flushed to the bitstream on this "A" step?',
    options: [
      { id: 'zero-bits', label: '0 bits — State absorbs fractional information (8 → 11)' },
      { id: 'one-bit', label: '1 bit — Every encoded symbol must emit ≥ 1 bit' },
      { id: 'three-bits', label: '3 bits — Table index log₂(8) bits flushed each step' },
    ],
    truth: 'zero-bits',
    stepSummaries: [
      'Inspect the 8-state Finite State Entropy (FSE) window x ∈ [8, 15]. Before encoding symbol s, state x is right-shifted (flushing low bits) until x_pre ∈ [F_s, 2F_s − 1]. Predict bits emitted for "A" at x₀ = 8.',
      'Encode "A" (F_A = 5 ⇒ valid pre-state window [5, 9]): x₀ = 8 ALREADY sits inside [5, 9]! So k = 0 bits are emitted; table lookup maps x_pre = 8 → x₁ = 8 + (8 − 5) = 11.',
      'Encode "B" (F_B = 2 ⇒ valid pre-state window [2, 3]) from x₁ = 11: shift right k = 2 times (flushing LSBs "11"₂) to reach x_pre = 11 ≫ 2 = 2, then transition x₂ = 13.',
      '0 bits flushed on "A"! Encoding "AB" emitted just 2 bits ("11"₂) plus final state x₂ = 13. The decoder reverses Last-In, First-Out (LIFO): x₂=13 → reads "11"₂ → B, x₁=11 → reads 0 bits → A, x₀=8!',
    ],
    verdictSummary:
      '0 bits emitted on "A": state growth 8 → 11 stores ~0.46 bits inside the integer register, letting tANS achieve Arithmetic-level entropy via a single table lookup!',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. First Transition',
  '3. Structure / Bounds',
  '4. Verdict & Proof',
] as const;

export function AnsHuffmanCodingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('kraft-budget');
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
        '.ans-anim-target',
        { opacity: 0.5, scale: 0.98 },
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
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Source Coding Lab: Kraft Budget, Huffman, Arithmetic & tANS"
      badge="Step-0 POE · Compression"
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

        {/* Interactive Visualization Stage */}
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
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* PRESET 1: KRAFT-MCMILLAN BUDGET */}
            {presetId === 'kraft-budget' && (
              <g>
                {/* Left Panel: Binary Prefix Tree */}
                <rect x="12" y="10" width="440" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Binary Prefix Tree (Depth 0..3)
                </text>

                {/* Tree edges */}
                {/* Root (228, 52) -> 0 (128, 102) and 1 (328, 102) */}
                <line x1="228" y1="54" x2="128" y2="100" stroke="var(--accent)" strokeWidth="2" />
                <line x1="228" y1="54" x2="328" y2="100" stroke="var(--border-strong)" strokeWidth="1.8" />
                <text x="166" y="74" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
                <text x="286" y="74" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

                {/* Depth 1 -> Depth 2 */}
                {/* Left subtree (pruned when showStep1) */}
                <line
                  x1="128"
                  y1="108"
                  x2="78"
                  y2="162"
                  stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeDasharray={showStep1 ? '4 3' : undefined}
                  strokeWidth="1.5"
                />
                <line
                  x1="128"
                  y1="108"
                  x2="178"
                  y2="162"
                  stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeDasharray={showStep1 ? '4 3' : undefined}
                  strokeWidth="1.5"
                />
                {/* Right subtree */}
                <line x1="328" y1="108" x2="278" y2="162" stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.8" />
                <line x1="328" y1="108" x2="378" y2="162" stroke={showStep2 ? 'var(--teal)' : 'var(--border-strong)'} strokeWidth="1.8" />
                <text x="292" y="136" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="360" y="136" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

                {/* Depth 2 -> Depth 3 leaves */}
                {[
                  { px: 78, cx: 52, lbl: '000', pruned: showStep1 },
                  { px: 78, cx: 104, lbl: '001', pruned: showStep1 },
                  { px: 178, cx: 152, lbl: '010', pruned: showStep1 },
                  { px: 178, cx: 204, lbl: '011', pruned: showStep1 },
                  { px: 278, cx: 254, lbl: '100', pruned: showStep2 },
                  { px: 278, cx: 302, lbl: '101', pruned: showStep2 },
                  { px: 378, cx: 354, lbl: '110', pruned: showStep2 },
                  { px: 378, cx: 404, lbl: '111', pruned: showStep2 },
                ].map((leaf) => (
                  <g key={leaf.lbl}>
                    <line
                      x1={leaf.px}
                      y1="168"
                      x2={leaf.cx}
                      y2="212"
                      stroke={leaf.pruned ? 'var(--danger)' : 'var(--border-strong)'}
                      strokeDasharray={leaf.pruned ? '3 3' : undefined}
                      strokeWidth="1.2"
                      opacity={leaf.pruned ? 0.55 : 0.9}
                    />
                    <rect
                      x={leaf.cx - 18}
                      y="212"
                      width="36"
                      height="22"
                      rx="4"
                      fill={leaf.pruned ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                      stroke={leaf.pruned ? 'var(--danger-border)' : 'var(--border-strong)'}
                    />
                    <text
                      x={leaf.cx}
                      y="227"
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fill={leaf.pruned ? 'var(--danger)' : 'var(--text-muted)'}
                    >
                      {leaf.pruned ? '✗' : leaf.lbl}
                    </text>
                  </g>
                ))}

                {/* Root node */}
                <circle cx="228" cy="52" r="11" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
                <text x="228" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">ε</text>

                {/* Node 0 -> Symbol A */}
                <rect x="98" y="92" width="60" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                <text x="128" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  A: 0
                </text>

                {/* Node 1 */}
                <circle cx="328" cy="104" r="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
                <text x="328" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

                {/* Pruned depth-2 nodes under A */}
                {[78, 178].map((nx, idx) => (
                  <g key={nx}>
                    <circle
                      cx={nx}
                      cy="165"
                      r="10"
                      fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                      stroke={showStep1 ? 'var(--danger-border)' : 'var(--border-strong)'}
                    />
                    <text x={nx} y="169" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                      {idx === 0 ? '00' : '01'}
                    </text>
                  </g>
                ))}

                {/* Nodes B=10 and C=11 */}
                <rect
                  x="248"
                  y="153"
                  width="60"
                  height="24"
                  rx="6"
                  className={showStep2 ? 'ans-anim-target' : undefined}
                  fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth={showStep2 ? 2 : 1.5}
                />
                <text x="278" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text)'}>
                  B: 10
                </text>

                <rect
                  x="348"
                  y="153"
                  width="60"
                  height="24"
                  rx="6"
                  className={showStep2 ? 'ans-anim-target' : undefined}
                  fill={showStep2 ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--teal)' : 'var(--border-strong)'}
                  strokeWidth={showStep2 ? 2 : 1.5}
                />
                <text x="378" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--teal)' : 'var(--text)'}>
                  C: 11
                </text>

                {/* Right Panel: Dyadic Kraft Interval [0, 1) */}
                <rect x="468" y="10" width="340" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="484" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Kraft Dyadic Unit Budget [0, 1)
                </text>
                <text x="484" y="47" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Each codeword of length ℓ claims 2⁻ˡ width
                </text>

                {/* Unit bar frame: x=484..764 (width 280 = 1.0) */}
                <rect x="484" y="68" width="280" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
                <text x="484" y="120" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
                <text x="624" y="120" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
                <text x="764" y="120" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>

                {/* Segment A = 0.50 (140px) */}
                <rect x="484" y="68" width="140" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="554" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  A (2⁻¹ = 0.50)
                </text>

                {/* Segment B = 0.25 (70px) & C = 0.25 (70px) */}
                {showStep2 && (
                  <g className="ans-anim-target">
                    <rect x="624" y="68" width="70" height="36" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                    <text x="659" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      B (0.25)
                    </text>
                    <rect x="694" y="68" width="70" height="36" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
                    <text x="729" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      C (0.25)
                    </text>
                  </g>
                )}

                {/* Overflow D = 0.125 (35px) in Step 3 */}
                {showVerdict && (
                  <g className="ans-anim-target">
                    <rect x="766" y="68" width="32" height="36" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" />
                    <text x="782" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      +D
                    </text>
                    <text x="782" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      1.125!
                    </text>
                  </g>
                )}

                {/* Summary Box inside right panel */}
                <rect x="484" y="142" width="308" height="94" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--danger-border)' : 'var(--border)'} />
                <text x="498" y="164" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Σ 2⁻ˡᵢ Status:
                </text>
                <text x="498" y="184" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
                  A (ℓ=1): 0.500
                </text>
                <text x="498" y="201" fontSize="10" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--text-muted)'}>
                  B, C (ℓ=2): 0.250 + 0.250 = 0.500
                </text>
                <text x="498" y="220" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'Candidate D (ℓ=3): +0.125 ⇒ Total 1.125 > 1 ✗'
                    : showStep2
                    ? 'Remaining free budget = 1.000 − 1.000 = 0.000'
                    : 'Remaining free budget = 0.500'}
                </text>
              </g>
            )}

            {/* PRESET 2: HUFFMAN DYADIC GAP */}
            {presetId === 'huffman-dyadic' && (
              <g>
                {/* Left Panel: Huffman Merge Tree */}
                <rect x="12" y="10" width="376" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="26" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Huffman Greedy Merge Tree
                </text>

                {/* Leaves */}
                <rect x="30" y="192" width="90" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="75" y="211" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A (0.70)</text>
                <text x="75" y="227" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'code: 0 (1b)' : '−log₂ p = 0.52b'}
                </text>

                <rect x="150" y="192" width="90" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                <text x="195" y="211" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B (0.20)</text>
                <text x="195" y="227" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'code: 10 (2b)' : '−log₂ p = 2.32b'}
                </text>

                <rect x="270" y="192" width="98" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
                <text x="319" y="211" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C (0.10)</text>
                <text x="319" y="227" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'code: 11 (2b)' : '−log₂ p = 3.32b'}
                </text>

                {showStep1 && (
                  <g className="ans-anim-target">
                    {/* Merge BC = 0.30 */}
                    <line x1="257" y1="138" x2="195" y2="192" stroke="var(--ok)" strokeWidth="1.8" />
                    <line x1="257" y1="138" x2="319" y2="192" stroke="var(--teal)" strokeWidth="1.8" />
                    <text x="214" y="164" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                    <text x="296" y="164" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
                    <rect x="210" y="114" width="94" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
                    <text x="257" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      BC (0.30)
                    </text>

                    {/* Root 1.00 */}
                    <line x1="166" y1="68" x2="75" y2="192" stroke="var(--accent)" strokeWidth="2" />
                    <line x1="166" y1="68" x2="257" y2="114" stroke="var(--border-strong)" strokeWidth="2" />
                    <text x="108" y="124" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
                    <text x="220" y="88" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
                    <rect x="120" y="46" width="92" height="26" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
                    <text x="166" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                      Root (1.00)
                    </text>
                  </g>
                )}

                {/* Right Panel: Source P vs Dyadic Q and Entropy Gap */}
                <rect x="404" y="10" width="404" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="420" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Dyadic Rounding: True P vs. Implied Q = 2⁻ˡ
                </text>

                {[
                  { sym: 'A', p: 0.70, q: 0.50, y: 54, tone: 'var(--accent)' },
                  { sym: 'B', p: 0.20, q: 0.25, y: 102, tone: 'var(--ok)' },
                  { sym: 'C', p: 0.10, q: 0.25, y: 150, tone: 'var(--teal)' },
                ].map((row) => {
                  const maxW = 240;
                  return (
                    <g key={row.sym}>
                      <text x="420" y={row.y + 13} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
                        {row.sym}
                      </text>
                      {/* True P bar */}
                      <rect x="444" y={row.y} width={row.p * maxW} height="13" rx="3" fill={row.tone} opacity="0.85" />
                      <text x={450 + row.p * maxW} y={row.y + 10} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
                        P={row.p.toFixed(2)}
                      </text>
                      {/* Implied Q bar (step >= 2) */}
                      {showStep2 && (
                        <g className="ans-anim-target">
                          <rect x="444" y={row.y + 16} width={row.q * maxW} height="13" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
                          <text x={450 + row.q * maxW} y={row.y + 26} fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
                            Q=2⁻ˡ={row.q.toFixed(2)}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                <rect x="420" y="192" width="372" height="48" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="434" y="212" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict
                    ? 'L̄_Huff = 1.300 b/sym | H(X) = 1.157 b/sym'
                    : 'Shannon Entropy H(X) = 1.157 bits/symbol'}
                </text>
                <text x="434" y="229" fontSize="9.5" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--warn)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'Kullback–Leibler Gap: D_KL(P ‖ Q) = +0.143 b/sym (+12.4%)'
                    : 'Integer lengths round Q to powers of 1/2'}
                </text>
              </g>
            )}

            {/* PRESET 3: ARITHMETIC RANGE CODING */}
            {presetId === 'arith-range' && (
              <g>
                <rect x="12" y="10" width="796" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  Recursive Interval Nesting for Sequence "AAB" (CDF: A [0, 0.7), B [0.7, 0.9), C [0.9, 1.0))
                </text>

                {/* Row 0: [0.000, 1.000) */}
                <text x="28" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Init [0, 1)
                </text>
                <rect x="136" y="46" width="448" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="360" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A (0.70)</text>
                <rect x="584" y="46" width="128" height="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="648" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B (0.20)</text>
                <rect x="712" y="46" width="64" height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
                <text x="744" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C</text>

                {/* Row 1: Encode 'A' -> [0, 0.700) */}
                {showStep1 && (
                  <g className="ans-anim-target">
                    <line x1="136" y1="72" x2="136" y2="96" stroke="var(--accent)" strokeDasharray="3 2" />
                    <line x1="584" y1="72" x2="776" y2="96" stroke="var(--accent)" strokeDasharray="3 2" />
                    <text x="28" y="114" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      1. 'A' [0, 0.7)
                    </text>
                    <rect x="136" y="96" width="448" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                    <text x="360" y="113" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A → [0.000, 0.490)</text>
                    <rect x="584" y="96" width="128" height="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                    <text x="648" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">B</text>
                    <rect x="712" y="96" width="64" height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                    <text x="744" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">C</text>
                  </g>
                )}

                {/* Row 2: Encode 'A' -> [0, 0.490) */}
                {showStep2 && (
                  <g className="ans-anim-target">
                    <line x1="136" y1="122" x2="136" y2="146" stroke="var(--accent)" strokeDasharray="3 2" />
                    <line x1="584" y1="122" x2="776" y2="146" stroke="var(--accent)" strokeDasharray="3 2" />
                    <text x="28" y="164" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      2. 'A' [0, 0.49)
                    </text>
                    <rect x="136" y="146" width="448" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                    <text x="360" y="163" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">A → [0.000, 0.343)</text>
                    <rect x="584" y="146" width="128" height="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
                    <text x="648" y="163" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B → [0.343, 0.441)</text>
                    <rect x="712" y="146" width="64" height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                    <text x="744" y="163" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">C</text>
                  </g>
                )}

                {/* Row 3: Final Interval & Binary Tag */}
                {showVerdict && (
                  <g className="ans-anim-target">
                    <rect x="28" y="188" width="760" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
                    <text x="44" y="209" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      3. 'B' Final Interval: [0.343, 0.441) · Width W₃ = 0.70 × 0.70 × 0.20 = 0.098
                    </text>
                    <text x="44" y="228" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      Binary Tag 0.0110₂ = 0.375 ∈ [0.343, 0.441) · Info cost −log₂(0.098) = 3.351 bits (Huffman: 4 bits)
                    </text>
                  </g>
                )}
              </g>
            )}

            {/* PRESET 4: tANS / FSE STATE MACHINE */}
            {presetId === 'tans-state' && (
              <g>
                {/* Top: 8-State Register Window [8..15] */}
                <rect x="12" y="10" width="796" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
                  8-State tANS Register Window x ∈ [8, 15] (A: states 8..12, B: states 13..14, C: state 15)
                </text>

                {[8, 9, 10, 11, 12, 13, 14, 15].map((st, idx) => {
                  const bx = 28 + idx * 96;
                  const sym = st <= 12 ? 'A' : st <= 14 ? 'B' : 'C';
                  const isX0 = st === 8;
                  const isX1 = showStep1 && st === 11;
                  const isX2 = showStep2 && st === 13;
                  const active = isX0 || isX1 || isX2;
                  const stroke = isX2
                    ? 'var(--ok)'
                    : isX1
                    ? 'var(--purple)'
                    : isX0
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                  const fill = isX2
                    ? 'var(--ok-soft)'
                    : isX1
                    ? 'var(--purple-soft)'
                    : isX0
                    ? 'var(--accent-soft)'
                    : 'var(--bg-elevated)';
                  return (
                    <g key={st}>
                      <rect x={bx} y="48" width="84" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth={active ? 2.2 : 1.4} />
                      <text x={bx + 42} y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        x = {st}
                      </text>
                      <text x={bx + 42} y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        sym: {sym}
                      </text>
                    </g>
                  );
                })}

                {/* Step 1 Card: Encode A */}
                <rect
                  x="28"
                  y="110"
                  width="370"
                  height="64"
                  rx="6"
                  fill={showStep1 ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep1 ? 'var(--purple)' : 'var(--border)'}
                  strokeWidth={showStep1 ? 1.8 : 1.2}
                />
                <text x="42" y="131" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  Step 1: Encode 'A' (F_A = 5, pre-window [5, 9])
                </text>
                <text x="42" y="149" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1
                    ? 'x₀ = 8 ∈ [5, 9] ⇒ Flush k = 0 bits!'
                    : 'Check if x₀ = 8 already lies in [5, 9]...'}
                </text>
                <text x="42" y="165" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep1
                    ? 'Table C(8, A) = 8 + (8 − 5) ⇒ x₁ = 11'
                    : 'Output bits: ? | New state x₁: ?'}
                </text>

                {/* Step 2 Card: Encode B */}
                <rect
                  x="418"
                  y="110"
                  width="370"
                  height="64"
                  rx="6"
                  fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--ok)' : 'var(--border)'}
                  strokeWidth={showStep2 ? 1.8 : 1.2}
                />
                <text x="432" y="131" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Step 2: Encode 'B' (F_B = 2, pre-window [2, 3])
                </text>
                <text x="432" y="149" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep2
                    ? 'x₁ = 11 ≫ 2 = 2 ∈ [2, 3] ⇒ Flush 2 bits: "11"₂'
                    : 'Wait for Step 1 state x₁...'}
                </text>
                <text x="432" y="165" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2
                    ? 'Table C(11, B) = 8 + 5 + (2 − 2) ⇒ x₂ = 13'
                    : 'Output bits: ? | Final state x₂: ?'}
                </text>

                {/* Bottom Verdict Strip */}
                <rect x="28" y="188" width="760" height="52" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok-border)' : 'var(--border)'} />
                <text x="44" y="209" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text)'}>
                  {showVerdict
                    ? 'Encoded Stream: bits = "11"₂ (only 2 bits flushed!), final state x₂ = 13'
                    : 'Entropy target for "AB": −log₂(5/8 · 2/8) = 0.678 + 2.000 = 2.678 bits'}
                </text>
                <text x="44" y="227" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict
                    ? 'LIFO Decode: x₂=13 → B (read "11"₂ → x₁=11) → A (read 0 bits → x₀=8). Zero divisions, 1 LUT per symbol!'
                    : 'Notice how x = 8 → 11 stored fractional information inside the integer state.'}
                </text>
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
