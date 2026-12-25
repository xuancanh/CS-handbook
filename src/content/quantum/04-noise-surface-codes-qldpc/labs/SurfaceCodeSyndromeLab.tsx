import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Grid,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PauliErr = 'I' | 'X' | 'Z' | 'Y';
type PresetId =
  | 'single-x-center'
  | 'single-y-css'
  | 'equiv-stabilizer'
  | 'weight2-logical-fail'
  | 'sandbox';

interface PredictionOption {
  id: string;
  label: string;
}

interface SurfacePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  errors: PauliErr[]; // length 9 for D0..D8
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepNotes: [string, string, string, string];
}

// 3x3 rotated surface code [[9, 1, 3]] data qubit coordinates
// Grid indices:
// 0 1 2
// 3 4 5
// 6 7 8
const DATA_COORDS: Array<{ id: number; x: number; y: number }> = [
  { id: 0, x: 115, y: 75 },
  { id: 1, x: 215, y: 75 },
  { id: 2, x: 315, y: 75 },
  { id: 3, x: 115, y: 165 },
  { id: 4, x: 215, y: 165 },
  { id: 5, x: 315, y: 165 },
  { id: 6, x: 115, y: 255 },
  { id: 7, x: 215, y: 255 },
  { id: 8, x: 315, y: 255 },
];

interface StabilizerDef {
  id: string;
  type: 'Z' | 'X';
  qubits: number[];
  cx: number;
  cy: number;
  shape: 'rect' | 'arch-top' | 'arch-bottom' | 'arch-left' | 'arch-right';
  rect?: { x: number; y: number; w: number; h: number };
  archPath?: string;
}

// 4 Z-stabilizers (detect X errors) + 4 X-stabilizers (detect Z errors)
const STABILIZERS: StabilizerDef[] = [
  {
    id: 'ZA',
    type: 'Z',
    qubits: [0, 1, 3, 4],
    cx: 165,
    cy: 120,
    shape: 'rect',
    rect: { x: 115, y: 75, w: 100, h: 90 },
  },
  {
    id: 'ZB',
    type: 'Z',
    qubits: [4, 5, 7, 8],
    cx: 265,
    cy: 210,
    shape: 'rect',
    rect: { x: 215, y: 165, w: 100, h: 90 },
  },
  {
    id: 'ZC',
    type: 'Z',
    qubits: [3, 6],
    cx: 93,
    cy: 210,
    shape: 'arch-left',
    archPath: 'M 115 165 A 45 45 0 0 0 115 255 Z',
  },
  {
    id: 'ZD',
    type: 'Z',
    qubits: [2, 5],
    cx: 337,
    cy: 120,
    shape: 'arch-right',
    archPath: 'M 315 75 A 45 45 0 0 1 315 165 Z',
  },
  {
    id: 'XA',
    type: 'X',
    qubits: [1, 2, 4, 5],
    cx: 265,
    cy: 120,
    shape: 'rect',
    rect: { x: 215, y: 75, w: 100, h: 90 },
  },
  {
    id: 'XB',
    type: 'X',
    qubits: [3, 4, 6, 7],
    cx: 165,
    cy: 210,
    shape: 'rect',
    rect: { x: 115, y: 165, w: 100, h: 90 },
  },
  {
    id: 'XC',
    type: 'X',
    qubits: [0, 1],
    cx: 165,
    cy: 53,
    shape: 'arch-top',
    archPath: 'M 115 75 A 50 40 0 0 1 215 75 Z',
  },
  {
    id: 'XD',
    type: 'X',
    qubits: [7, 8],
    cx: 265,
    cy: 277,
    shape: 'arch-bottom',
    archPath: 'M 215 255 A 50 40 0 0 0 315 255 Z',
  },
];

const Z_STABS = STABILIZERS.filter((s) => s.type === 'Z');
const X_STABS = STABILIZERS.filter((s) => s.type === 'X');

function emptyErrors(): PauliErr[] {
  return ['I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I'];
}

function withErrors(pairs: Array<[number, PauliErr]>): PauliErr[] {
  const arr = emptyErrors();
  for (const [idx, err] of pairs) arr[idx] = err;
  return arr;
}

const PRESETS: Record<PresetId, SurfacePreset> = {
  'single-x-center': {
    id: 'single-x-center',
    shortLabel: '1. Single X₄ Error',
    title: 'Single Bit-Flip (X₄) on Center Data Qubit D4',
    errors: withErrors([[4, 'X']]),
    question:
      'Data qubit D4 suffers an X (bit-flip) error. Before measuring stabilizers, how many syndrome defects light up and what happens after decoding?',
    options: [
      { id: 'one-fix', label: '1 Z-defect; corrected cleanly' },
      { id: 'two-fix', label: '2 Z-defects (ZA, ZB); corrected cleanly' },
      { id: 'two-x', label: '2 X-defects (XA, XB); corrected cleanly' },
      { id: 'logical', label: 'Triggers a logical X̄ bit-flip' },
    ],
    correctOptionId: 'two-fix',
    stepNotes: [
      'Inspect D4 carrying an X error. Notice D4 touches two Z-plaquettes (ZA and ZB) and two X-plaquettes (XA and XB). Predict the syndrome and recovery!',
      'Syndrome extraction: Z-stabilizers detect X errors! Both ZA and ZB measure -1 (2 red defects). All X-stabilizers commute with X₄ and stay +1.',
      'MWPM (Minimum-Weight Perfect Matching) pairs the two adjacent defects ZA ↔ ZB across D4 (weight 1) rather than walking separately to the Left/Right boundaries (weight 2).',
      'Applying recovery X₄ yields residual X₄ · X₄ = I across all 9 data qubits—the encoded logical state |ψ⟩_L is 100% preserved!',
    ],
  },
  'single-y-css': {
    id: 'single-y-css',
    shortLabel: '2. Single Y₄ (CSS)',
    title: 'Combined Pauli-Y₄ = i X₄ Z₄ Error in a CSS Code',
    errors: withErrors([[4, 'Y']]),
    question:
      'Data qubit D4 suffers a Pauli-Y error (both bit-flip X and phase-flip Z). Can independent X and Z stabilizer decoders still recover the logical state?',
    options: [
      { id: 'fail-y', label: 'No — Y is weight 2 and breaks distance-3' },
      { id: 'decoupled', label: 'Yes — ZA,ZB catch X and XA,XB catch Z' },
      { id: 'cancel', label: 'Defects cancel out mod 2 to 0' },
      { id: 'phase-only', label: 'Only the Z component is detected' },
    ],
    correctOptionId: 'decoupled',
    stepNotes: [
      'Pauli-Y₄ = i X₄ Z₄ flips both bit and phase on qubit D4. Predict whether separate Calderbank–Shor–Steane (CSS) X and Z checks can fix it.',
      'Four defects fire simultaneously: ZA and ZB detect the X₄ component, while XA and XB detect the Z₄ component!',
      'The CSS decoder runs MWPM independently on the Z-syndrome (proposing X₄) and on the X-syndrome (proposing Z₄).',
      'Applying X₄ and Z₄ gives residual Z₄ X₄ Y₄ ∝ I! Any single-qubit Pauli (or continuous analog rotation projected onto {I,X,Z,Y}) is corrected at distance d = 3.',
    ],
  },
  'equiv-stabilizer': {
    id: 'equiv-stabilizer',
    shortLabel: '3. Degenerate X₁ vs X₀',
    title: 'Code Degeneracy: Recovery X₀ Fixes Physical Error X₁',
    errors: withErrors([[1, 'X']]),
    question:
      'Qubit D1 suffers an X₁ error. If the decoder applies X₀ instead of X₁, does that mismatch corrupt the logical qubit?',
    options: [
      { id: 'corrupt', label: 'Yes — residual X₀X₁ causes a logical error' },
      { id: 'stab', label: 'No — X₀X₁ = XC is a harmless stabilizer' },
      { id: 'boundary', label: 'No defects fire because D1 is on top edge' },
      { id: 'z-fail', label: 'Causes a logical Z̄ phase-flip' },
    ],
    correctOptionId: 'stab',
    stepNotes: [
      'D1 has an X₁ error. Notice D1 sits inside only one Z-plaquette (ZA), and shares the top X-plaquette XC = X₀X₁ with D0. Predict the outcome if recovery picks X₀!',
      'Syndrome measurement yields a single Z-defect {ZA}. Both X₀ and X₁ produce this exact same syndrome!',
      'MWPM pairs the lone defect ZA to the Left Z-boundary via minimum-weight qubit D0 (recovery X₀).',
      'Residual operator is X₀ X₁ = XC, which is a stabilizer generator of the code! Since XC|ψ⟩_L = +|ψ⟩_L, the logical qubit is completely unharmed—this is quantum degeneracy.',
    ],
  },
  'weight2-logical-fail': {
    id: 'weight2-logical-fail',
    shortLabel: '4. Weight-2 Z₁Z₂ Fail',
    title: 'Distance-3 Failure Mode: Weight-2 Chain Z₁Z₂ → Logical Z̄',
    errors: withErrors([
      [1, 'Z'],
      [2, 'Z'],
    ]),
    question:
      'Two Z errors strike D1 and D2 (weight t+1 = 2 > ⌊(d-1)/2⌋ = 1). What syndrome appears, and what does the minimum-weight decoder accidentally do?',
    options: [
      { id: 'three', label: '3 X-defects; decoder fixes both errors' },
      { id: 'zero', label: '0 defects; Z₁Z₂ is already logical Z̄' },
      { id: 'one-fail', label: '1 defect (XC); decoder applies Z₀ → logical Z̄' },
      { id: 'z-def', label: 'Triggers ZA and ZD; causes logical X̄' },
    ],
    correctOptionId: 'one-fail',
    stepNotes: [
      'Two phase-flips (Z₁ and Z₂) occur along the top row. Notice they exceed the d = 3 correction radius t = ⌊(3-1)/2⌋ = 1. Predict what MWPM does!',
      'Both Z₁ and Z₂ trigger XA, so XA flips twice and cancels mod 2! Only the top arch XC = X₀X₁ measures -1.',
      'Seeing a single defect at XC, MWPM picks the cheapest explanation: weight-1 Z₀ to the Top X-boundary (instead of weight-2 Z₁Z₂).',
      'Logical Fault! Combining physical error Z₁Z₂ with decoder recovery Z₀ produces Z₀Z₁Z₂ = Z̄, silently flipping the logical phase without any remaining syndrome!',
    ],
  },
  sandbox: {
    id: 'sandbox',
    shortLabel: '5. Fault Sandbox',
    title: 'Interactive Fault-Injection Sandbox (Click Any Data Qubit D0–D8)',
    errors: withErrors([[3, 'X']]),
    question:
      'Click data qubits below to cycle errors (I → X → Z → Y → I), then predict whether the [[9,1,3]] Surface Code corrects your error pattern or suffers a logical fault.',
    options: [
      { id: 'ok', label: 'Corrected (I or Stabilizer)' },
      { id: 'fail', label: 'Logical Fault (X̄, Z̄, or Ȳ)' },
    ],
    correctOptionId: 'ok',
    stepNotes: [
      'Click any D0–D8 qubit to inject physical Pauli errors (X, Z, Y), pick your prediction above, then step forward to extract syndromes.',
      'Z-plaquettes (blue/red) detect X-components; X-plaquettes (purple/amber) detect Z-components. Adjacent errors cancel shared plaquettes mod 2!',
      'Independent CSS minimum-weight decoders propose minimum-weight recoveries c_X and c_Z matching the observed syndromes.',
      'Check the residual R = Recovery · Error: if R commutes with both Z̄ and X̄, it lies in the stabilizer group (safe); otherwise a logical fault occurred!',
    ],
  },
};

const STEP_LABELS = [
  '0. Inject & Predict',
  '1. Measure Syndromes',
  '2. MWPM Decode',
  '3. Residual Verdict',
] as const;

// Precompute exact minimum-weight Pauli recovery for any 4-bit syndrome using brute-force over 2^9 = 512 masks
function buildMinWeightDecoder(stabs: StabilizerDef[]): number[] {
  const bestMask = new Array<number>(16).fill(0);
  const bestWeight = new Array<number>(16).fill(99);
  for (let mask = 0; mask < 512; mask++) {
    let syn = 0;
    for (let sIdx = 0; sIdx < stabs.length; sIdx++) {
      let parity = 0;
      for (const q of stabs[sIdx].qubits) {
        if ((mask >> q) & 1) parity ^= 1;
      }
      if (parity) syn |= 1 << sIdx;
    }
    let w = 0;
    for (let q = 0; q < 9; q++) {
      if ((mask >> q) & 1) w++;
    }
    if (w < bestWeight[syn]) {
      bestWeight[syn] = w;
      bestMask[syn] = mask;
    }
  }
  return bestMask;
}

const DECODER_X_FROM_Z_SYN = buildMinWeightDecoder(Z_STABS);
const DECODER_Z_FROM_X_SYN = buildMinWeightDecoder(X_STABS);

function nextPauli(p: PauliErr): PauliErr {
  if (p === 'I') return 'X';
  if (p === 'X') return 'Z';
  if (p === 'Z') return 'Y';
  return 'I';
}

function formatPauliChain(mask: number, op: 'X' | 'Z'): string {
  const terms: string[] = [];
  for (let q = 0; q < 9; q++) {
    if ((mask >> q) & 1) terms.push(`${op}${q}`);
  }
  return terms.length > 0 ? terms.join('·') : 'I';
}

export function SurfaceCodeSyndromeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('single-x-center');
  const [sandboxErrors, setSandboxErrors] = useState<PauliErr[]>(PRESETS.sandbox.errors);
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const activeErrors = presetId === 'sandbox' ? sandboxErrors : preset.errors;

  const analysis = useMemo(() => {
    let errXMask = 0;
    let errZMask = 0;
    for (let q = 0; q < 9; q++) {
      const e = activeErrors[q];
      if (e === 'X' || e === 'Y') errXMask |= 1 << q;
      if (e === 'Z' || e === 'Y') errZMask |= 1 << q;
    }

    let zSynMask = 0;
    const firedZ: string[] = [];
    Z_STABS.forEach((s, idx) => {
      let parity = 0;
      for (const q of s.qubits) {
        if ((errXMask >> q) & 1) parity ^= 1;
      }
      if (parity) {
        zSynMask |= 1 << idx;
        firedZ.push(s.id);
      }
    });

    let xSynMask = 0;
    const firedX: string[] = [];
    X_STABS.forEach((s, idx) => {
      let parity = 0;
      for (const q of s.qubits) {
        if ((errZMask >> q) & 1) parity ^= 1;
      }
      if (parity) {
        xSynMask |= 1 << idx;
        firedX.push(s.id);
      }
    });

    const corrXMask = DECODER_X_FROM_Z_SYN[zSynMask];
    const corrZMask = DECODER_Z_FROM_X_SYN[xSynMask];

    const resXMask = errXMask ^ corrXMask;
    const resZMask = errZMask ^ corrZMask;

    // Logical Zbar = Z0 Z1 Z2 -> anticommutes with X-residual iff odd parity on {0,1,2}
    const logicalXFault =
      (((resXMask >> 0) & 1) ^ ((resXMask >> 1) & 1) ^ ((resXMask >> 2) & 1)) === 1;
    // Logical Xbar = X0 X3 X6 -> anticommutes with Z-residual iff odd parity on {0,3,6}
    const logicalZFault =
      (((resZMask >> 0) & 1) ^ ((resZMask >> 3) & 1) ^ ((resZMask >> 6) & 1)) === 1;

    const isExactIdentity = resXMask === 0 && resZMask === 0;
    const isLogicalFault = logicalXFault || logicalZFault;
    const logicalLabel =
      logicalXFault && logicalZFault
        ? 'Logical Ȳ Fault'
        : logicalXFault
        ? 'Logical X̄ Bit-Flip'
        : logicalZFault
        ? 'Logical Z̄ Phase-Flip'
        : isExactIdentity
        ? 'Exact Identity (I)'
        : 'Stabilizer-Equivalent (∈ S)';

    return {
      errXMask,
      errZMask,
      firedZ,
      firedX,
      corrXMask,
      corrZMask,
      resXMask,
      resZMask,
      isExactIdentity,
      isLogicalFault,
      logicalLabel,
    };
  }, [activeErrors]);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sc-anim-target',
        { opacity: 0.55, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, activeErrors, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const toggleQubitError = (qIdx: number) => {
    if (presetId !== 'sandbox') return;
    setSandboxErrors((prev) => {
      const next = [...prev];
      next[qIdx] = nextPauli(next[qIdx]);
      return next;
    });
    setStep(0);
    setPrediction(null);
  };

  const showSyndrome = step >= 1;
  const showDecode = step >= 2;
  const showVerdict = step >= 3;

  const effectiveTruth =
    presetId === 'sandbox'
      ? analysis.isLogicalFault
        ? 'fail'
        : 'ok'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  return (
    <CustomLab
      title="Rotated Surface Code [[9, 1, 3]]: Stabilizer Syndromes & MWPM Decoding"
      badge="Predict–Observe–Explain (POE)"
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
              if (presetId === 'sandbox') {
                setSandboxErrors(emptyErrors());
              }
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

        {/* Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem' }}>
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

          {presetId === 'sandbox' && (
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setSandboxErrors(emptyErrors());
                setStep(0);
                setPrediction(null);
              }}
            >
              Clear All Errors
            </button>
          )}
        </div>

        {/* Prediction Stem directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Predict before stepping:</strong> {preset.question}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Predict:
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

        {/* Main 2-Column Stage: Left Lattice SVG + Right Algebraic Readout */}
        <div className="lab-grid-2">
          {/* Left: Rotated d=3 Surface Code Lattice */}
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span className="panel-box-title" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Grid size={14} /> {preset.title}
              </span>
            </div>

            <svg
              viewBox="0 0 430 330"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 430, margin: '0 auto' }}
              role="img"
              aria-label="Rotated distance-3 Surface Code lattice with 9 data qubits, 4 Z-stabilizer plaquettes, and 4 X-stabilizer plaquettes"
            >
              {/* Boundary Labels (well clear of arches and borders) */}
              <text x="215" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                Top X-Boundary (Z̄ runs Left–Right)
              </text>
              <text x="215" y="318" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                Bottom X-Boundary
              </text>
              <text
                x="22"
                y="165"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--accent)"
                transform="rotate(-90 22 165)"
              >
                Left Z-Boundary
              </text>
              <text
                x="408"
                y="165"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--accent)"
                transform="rotate(90 408 165)"
              >
                Right Z-Boundary
              </text>

              {/* Stabilizer Plaquettes */}
              {STABILIZERS.map((s) => {
                const isZ = s.type === 'Z';
                const isFired = showSyndrome && (isZ ? analysis.firedZ.includes(s.id) : analysis.firedX.includes(s.id));
                const baseFill = isZ ? 'var(--accent-soft)' : 'var(--purple-soft)';
                const firedFill = isZ ? 'var(--danger-soft)' : 'var(--warn-soft)';
                const baseStroke = isZ ? 'var(--accent-border)' : 'var(--purple-border)';
                const firedStroke = isZ ? 'var(--danger)' : 'var(--warn)';

                return (
                  <g key={s.id} className="sc-anim-target">
                    {s.shape === 'rect' && s.rect ? (
                      <rect
                        x={s.rect.x}
                        y={s.rect.y}
                        width={s.rect.w}
                        height={s.rect.h}
                        fill={isFired ? firedFill : baseFill}
                        stroke={isFired ? firedStroke : baseStroke}
                        strokeWidth={isFired ? 2.2 : 1.2}
                      />
                    ) : (
                      <path
                        d={s.archPath}
                        fill={isFired ? firedFill : baseFill}
                        stroke={isFired ? firedStroke : baseStroke}
                        strokeWidth={isFired ? 2.2 : 1.2}
                      />
                    )}
                    <text
                      x={s.cx}
                      y={s.cy - (isFired ? 3 : -4)}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isFired ? firedStroke : isZ ? 'var(--accent)' : 'var(--purple)'}
                    >
                      {s.id}
                    </text>
                    {isFired && (
                      <text
                        x={s.cx}
                        y={s.cy + 12}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={firedStroke}
                      >
                        -1
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Data Qubits D0..D8 */}
              {DATA_COORDS.map((d) => {
                const err = activeErrors[d.id];
                const hasCorrX = showDecode && ((analysis.corrXMask >> d.id) & 1) === 1;
                const hasCorrZ = showDecode && ((analysis.corrZMask >> d.id) & 1) === 1;
                const corrLabel =
                  hasCorrX && hasCorrZ ? 'c:Y' : hasCorrX ? 'c:X' : hasCorrZ ? 'c:Z' : null;

                const errFill =
                  err === 'I'
                    ? 'var(--bg-elevated)'
                    : err === 'X'
                    ? 'var(--danger-soft)'
                    : err === 'Z'
                    ? 'var(--warn-soft)'
                    : 'var(--purple-soft)';
                const errStroke =
                  err === 'I'
                    ? 'var(--border-strong)'
                    : err === 'X'
                    ? 'var(--danger)'
                    : err === 'Z'
                    ? 'var(--warn)'
                    : 'var(--purple)';

                return (
                  <g
                    key={d.id}
                    style={{ cursor: presetId === 'sandbox' ? 'pointer' : 'default' }}
                    onClick={() => toggleQubitError(d.id)}
                  >
                    {corrLabel && (
                      <circle
                        cx={d.x}
                        cy={d.y}
                        r={25}
                        fill="none"
                        stroke="var(--ok)"
                        strokeWidth="2.2"
                        strokeDasharray="4 2"
                      />
                    )}
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={19}
                      fill={errFill}
                      stroke={errStroke}
                      strokeWidth={err === 'I' ? 1.5 : 2.2}
                    />
                    <text
                      x={d.x}
                      y={err === 'I' ? d.y + 4 : d.y - 2}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      D{d.id}
                    </text>
                    {err !== 'I' && (
                      <text
                        x={d.x}
                        y={d.y + 11}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={errStroke}
                      >
                        {err}
                      </text>
                    )}
                    {corrLabel && (
                      <g>
                        <rect
                          x={d.x + 12}
                          y={d.y - 26}
                          width="28"
                          height="15"
                          rx="4"
                          fill="var(--ok)"
                        />
                        <text
                          x={d.x + 26}
                          y={d.y - 15}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="#fff"
                        >
                          {corrLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.2rem' }}>
              {presetId === 'sandbox'
                ? 'Click any data qubit D0–D8 to cycle physical error: I → X → Z → Y → I'
                : 'Blue plaquettes = Z-checks (catch X); Purple plaquettes = X-checks (catch Z)'}
            </div>
          </div>

          {/* Right: Step-by-Step Algebraic State & Decoder Readout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={14} /> Stabilizer &amp; Decoder Pipeline
              </div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.4rem' }}>
                <div>
                  <strong>Injected Error E:</strong>{' '}
                  <span className="mono">
                    X: {formatPauliChain(analysis.errXMask, 'X')} · Z: {formatPauliChain(analysis.errZMask, 'Z')}
                  </span>
                </div>
                <div>
                  <strong>Z-Syndrome (catches X):</strong>{' '}
                  <span className="mono" style={{ color: showSyndrome && analysis.firedZ.length > 0 ? 'var(--danger)' : 'var(--text-secondary)' }}>
                    {showSyndrome
                      ? analysis.firedZ.length > 0
                        ? `Defects at ${analysis.firedZ.join(', ')}`
                        : 'All +1 (no X defects)'
                      : 'Hidden until Step 1 (Measure)'}
                  </span>
                </div>
                <div>
                  <strong>X-Syndrome (catches Z):</strong>{' '}
                  <span className="mono" style={{ color: showSyndrome && analysis.firedX.length > 0 ? 'var(--warn)' : 'var(--text-secondary)' }}>
                    {showSyndrome
                      ? analysis.firedX.length > 0
                        ? `Defects at ${analysis.firedX.join(', ')}`
                        : 'All +1 (no Z defects)'
                      : 'Hidden until Step 1 (Measure)'}
                  </span>
                </div>
                <div>
                  <strong>MWPM Recovery C:</strong>{' '}
                  <span className="mono" style={{ color: showDecode ? 'var(--ok)' : 'var(--text-muted)' }}>
                    {showDecode
                      ? `c_X = ${formatPauliChain(analysis.corrXMask, 'X')} · c_Z = ${formatPauliChain(analysis.corrZMask, 'Z')}`
                      : 'Hidden until Step 2 (Decode)'}
                  </span>
                </div>
                <div>
                  <strong>Residual R = C · E:</strong>{' '}
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: !showVerdict
                        ? 'var(--text-muted)'
                        : analysis.isLogicalFault
                        ? 'var(--danger)'
                        : 'var(--ok)',
                    }}
                  >
                    {showVerdict
                      ? `${formatPauliChain(analysis.resXMask, 'X')} / ${formatPauliChain(analysis.resZMask, 'Z')} → ${analysis.logicalLabel}`
                      : 'Hidden until Step 3 (Verify)'}
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title">Step Explanation</div>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {preset.stepNotes[step]}
              </p>
            </div>

            {showVerdict && (
              <div
                className={`lab-banner sc-anim-target ${
                  analysis.isLogicalFault ? 'lab-banner--danger' : 'lab-banner--ok'
                }`}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  {analysis.isLogicalFault ? (
                    <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div style={{ fontSize: '0.82rem' }}>
                    <strong>
                      {analysis.isLogicalFault
                        ? `Logical Error (${analysis.logicalLabel})`
                        : `Logical State Preserved (${analysis.logicalLabel})`}
                    </strong>
                    {prediction !== null && (
                      <div style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                        Your Step-0 prediction was{' '}
                        <strong>{predictionMatched ? 'spot-on!' : 'different from the decoder outcome.'}</strong>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
