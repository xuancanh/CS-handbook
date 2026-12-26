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

type ModeId =
  | 'phase-interference'
  | 'unitary-vs-erasure'
  | 'kronecker-entanglement'
  | 'statevector-ram-scaling';

interface ComplexNum {
  re: number;
  im: number;
}

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: ModeId;
  shortLabel: string;
  title: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string];
  verdictSummary: string;
}

const SQRT1_2 = Math.SQRT1_2;

const PRESETS: Record<ModeId, LabPreset> = {
  'phase-interference': {
    id: 'phase-interference',
    shortLabel: '1. Phase Interference',
    title: 'Argand Phasors & Hadamard Interference: z₁ + z₂',
    question:
      'Two paths reach |0⟩ with z₁ = 1/√2 and z₂ = (1/√2)·e^(iπ) (each alone has |z|² = 0.5). After Hadamard recombination (z₁ + z₂)/√2, what is P(0)?',
    options: [
      { id: 'a', label: '1.00 (100% constructive)' },
      { id: 'b', label: '0.50 (50% classical sum)' },
      { id: 'c', label: '0.00 (0% destructive cancellation)' },
      { id: 'd', label: '0.25 (25% partial overlap)' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Observe the two input phasors in the Argand plane (r = 0.707 each, so |z₁|² = 0.5 and |z₂|² = 0.5). Predict P(0) at θ = 180° before stepping.',
      'Plotted on the complex plane: z₂ = 0.707·e^(iπ) = −0.707 points directly opposite z₁ = +0.707 along the Real axis.',
      'Summing vectors yields (z₁ + z₂)/√2 = 0 ⇒ P(0) = 0.00, while (z₁ − z₂)/√2 = 1 ⇒ P(1) = 1.00. Total probability |α|² + |β|² = 1.00 is conserved!',
    ],
    verdictSummary:
      'Opposite phase θ = π causes exact destructive cancellation on |0⟩ and constructive reinforcement on |1⟩; adjust θ below to watch continuous interference.',
  },
  'unitary-vs-erasure': {
    id: 'unitary-vs-erasure',
    shortLabel: '2. Unitary Norm Check',
    title: 'Unitary Operators (U†U = I) vs. Irreversible Bit Reset',
    question:
      'Applying the irreversible reset matrix M = [[1, 1], [0, 0]] to |+⟩ = [1/√2, 1/√2]ᵀ yields [√2, 0]ᵀ. Why is M illegal as a closed quantum gate?',
    options: [
      { id: 'a', label: 'Matrix entries are real numbers' },
      { id: 'b', label: 'Output norm² = 2 ≠ 1 (M†M ≠ I)' },
      { id: 'c', label: 'Determinant equals +1' },
      { id: 'd', label: 'It applies a π/2 phase shift' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Compare a valid 2×2 Unitary operator (Hadamard H) against an irreversible classical reset matrix M = [[1,1],[0,0]]. Make your prediction first.',
      'Compute the conjugate-transpose product A†A: for H, H†H = I₂ (orthonormal columns); for M, M†M = [[1,1],[1,1]] ≠ I₂ and det(M) = 0.',
      'H preserves Born norm ||H|+⟩||² = 1.00 and is reversible (H⁻¹ = H†). M inflates norm² to 2.00 and destroys |0⟩ vs. |1⟩ distinguishability (erasure!).',
    ],
    verdictSummary:
      'Only Unitary matrices (U†U = I) preserve total Born probability ∑|cᵢ|² = 1 for every input ket and remain strictly invertible without Landauer erasure.',
  },
  'kronecker-entanglement': {
    id: 'kronecker-entanglement',
    shortLabel: '3. Kronecker Tensor (⊗)',
    title: 'Kronecker Product |ψ⟩ ⊗ |φ⟩ vs. Non-Factorizable Bell State',
    question:
      'Forming |+⟩ ⊗ |1⟩ where |+⟩ = (1/√2)[1, 1]ᵀ and |1⟩ = [0, 1]ᵀ, which 4-element vector in ℂ⁴ results?',
    options: [
      { id: 'a', label: '[1/√2, 0, 1/√2, 0]ᵀ' },
      { id: 'b', label: '[0, 1/√2, 0, 1/√2]ᵀ' },
      { id: 'c', label: '[1/√2, 0, 0, 1/√2]ᵀ' },
      { id: 'd', label: '[1/2, 1/2, 1/2, 1/2]ᵀ' },
    ],
    correctOptionId: 'b',
    stepSummaries: [
      'Each entry of the left ket scales the entire right ket: α·|φ⟩ stacked over β·|φ⟩. Predict the 4-amplitude output for |+⟩ ⊗ |1⟩.',
      'Block expansion: (1/√2)·[0, 1]ᵀ on top and (1/√2)·[0, 1]ᵀ on bottom produces [0, 0.707, 0, 0.707]ᵀ (equal amplitudes on |01⟩ and |11⟩).',
      'Separability determinant Δ = c₀₀c₁₁ − c₀₁c₁₀ = 0 confirms |+⟩⊗|1⟩ factors cleanly. Switch to Bell |Φ⁺⟩ below to see Δ = 0.50 ≠ 0 (entangled!).',
    ],
    verdictSummary:
      'Separable 2-qubit states satisfy c₀₀c₁₁ − c₀₁c₁₀ = 0; any non-zero determinant (such as Bell |Φ⁺⟩ with Δ = 0.5) proves the state cannot factor into |ψ⟩ ⊗ |φ⟩.',
  },
  'statevector-ram-scaling': {
    id: 'statevector-ram-scaling',
    shortLabel: '4. 2ⁿ State-Vector RAM',
    title: 'Exponential 2ⁿ Memory Wall vs. Matrix Product State (MPS)',
    question:
      'A dense state-vector simulator stores 2ⁿ 64-bit Double-Precision Floating Point (FP64) complex128 amplitudes (16 bytes each). Moving from 30 qubits (16 GiB) to 40 qubits multiplies Random-Access Memory (RAM) by what factor?',
    options: [
      { id: 'a', label: '10× (160 GiB)' },
      { id: 'b', label: '100× (1.6 TiB)' },
      { id: 'c', label: '1,024× (16 TiB)' },
      { id: 'd', label: '2× (32 GiB)' },
    ],
    correctOptionId: 'c',
    stepSummaries: [
      'Each extra qubit doubles Hilbert space dimension 2ⁿ. Adding 10 qubits multiplies 2ⁿ by 2¹⁰. Select your prediction before inspecting the scaling table.',
      'At 16 bytes/amplitude (complex128), n = 30 requires 2³⁰ × 16 B = 16 GiB (laptop RAM), while n = 40 requires 2⁴⁰ × 16 B = 16 TiB (1,024× larger!).',
      'Explore the qubit slider and Matrix Product State (MPS) bond dimension χ below: MPS drops memory to O(n·2χ²·16 B) whenever entanglement stays bounded.',
    ],
    verdictSummary:
      'Every +10 qubits multiplies dense state-vector RAM by 2¹⁰ = 1,024× (30→40 qubits jumps from 16 GiB to 16 TiB), motivating cuQuantum distributed nodes and MPS compression.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Compute', '2. Explain'] as const;

type KetId = '0' | '1' | 'plus' | 'minus';
type OperatorId = 'H' | 'S' | 'M_reset';

const KETS: Record<KetId, { label: string; vec: [ComplexNum, ComplexNum] }> = {
  '0': { label: '|0⟩', vec: [{ re: 1, im: 0 }, { re: 0, im: 0 }] },
  '1': { label: '|1⟩', vec: [{ re: 0, im: 0 }, { re: 1, im: 0 }] },
  plus: { label: '|+⟩', vec: [{ re: SQRT1_2, im: 0 }, { re: SQRT1_2, im: 0 }] },
  minus: { label: '|-⟩', vec: [{ re: SQRT1_2, im: 0 }, { re: -SQRT1_2, im: 0 }] },
};

function cMul(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}

function cAdd(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re + b.re, im: a.im + b.im };
}

function cSub(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re - b.re, im: a.im - b.im };
}

function cNormSq(a: ComplexNum): number {
  return a.re * a.re + a.im * a.im;
}

function fmtNum(n: number): string {
  const clean = Math.abs(n) < 1e-4 ? 0 : n;
  if (Math.abs(Math.abs(clean) - SQRT1_2) < 1e-3) return clean < 0 ? '−0.707' : '0.707';
  if (Math.abs(Math.abs(clean) - Math.SQRT2) < 1e-3) return clean < 0 ? '−1.414' : '1.414';
  if (Math.abs(Math.abs(clean) - 1) < 1e-3) return clean < 0 ? '−1' : '1';
  if (Math.abs(Math.abs(clean) - 0.5) < 1e-3) return clean < 0 ? '−0.5' : '0.5';
  if (clean === 0) return '0';
  return clean.toFixed(2).replace(/\.?0+$/, '');
}

function fmtComplex(c: ComplexNum): string {
  const re = Math.abs(c.re) < 1e-4 ? 0 : c.re;
  const im = Math.abs(c.im) < 1e-4 ? 0 : c.im;
  if (re === 0 && im === 0) return '0';
  if (im === 0) return fmtNum(re);
  if (re === 0) {
    if (Math.abs(im - 1) < 1e-3) return 'i';
    if (Math.abs(im + 1) < 1e-3) return '−i';
    return `${fmtNum(im)}i`;
  }
  const sign = im >= 0 ? '+' : '−';
  const absIm = Math.abs(im);
  const imStr = Math.abs(absIm - 1) < 1e-3 ? 'i' : `${fmtNum(absIm)}i`;
  return `${fmtNum(re)} ${sign} ${imStr}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes.toFixed(0)} B`;
  const units = ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB'];
  let val = bytes / 1024;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val >= 100 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}

export function ComplexAmplitudeTensorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [modeId, setModeId] = useState<ModeId>('phase-interference');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive parameters (unlocked / adjustable after Step 0)
  const [phaseDeg, setPhaseDeg] = useState<number>(180);
  const [opId, setOpId] = useState<OperatorId>('M_reset');
  const [leftKet, setLeftKet] = useState<KetId>('plus');
  const [rightKet, setRightKet] = useState<KetId>('1');
  const [showBell, setShowBell] = useState<boolean>(false);
  const [qubitsN, setQubitsN] = useState<number>(40);
  const [mpsChi, setMpsChi] = useState<number>(64);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[modeId];

  const selectMode = (id: ModeId) => {
    setModeId(id);
    setStep(0);
    setPrediction(null);
    setPhaseDeg(180);
    setOpId('M_reset');
    setLeftKet('plus');
    setRightKet('1');
    setShowBell(false);
    setQubitsN(40);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.catl-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, modeId, phaseDeg, opId, leftKet, rightKet, showBell, qubitsN, mpsChi, reducedMotion] }
  );

  // Mode 1 computations: Argand interference
  const thetaRad = (phaseDeg * Math.PI) / 180;
  const z1: ComplexNum = { re: SQRT1_2, im: 0 };
  const z2: ComplexNum = { re: SQRT1_2 * Math.cos(thetaRad), im: SQRT1_2 * Math.sin(thetaRad) };
  const out0: ComplexNum = { re: (z1.re + z2.re) * SQRT1_2, im: (z1.im + z2.im) * SQRT1_2 };
  const out1: ComplexNum = { re: (z1.re - z2.re) * SQRT1_2, im: (z1.im - z2.im) * SQRT1_2 };
  const prob0 = cNormSq(out0);
  const prob1 = cNormSq(out1);

  // Mode 2 computations: Unitary vs Non-Unitary
  const opMeta: Record<
    OperatorId,
    {
      name: string;
      mat: [[ComplexNum, ComplexNum], [ComplexNum, ComplexNum]];
      dagMul: [[string, string], [string, string]];
      isUnitary: boolean;
      detStr: string;
    }
  > = {
    H: {
      name: 'Hadamard Gate H (Unitary)',
      mat: [
        [{ re: SQRT1_2, im: 0 }, { re: SQRT1_2, im: 0 }],
        [{ re: SQRT1_2, im: 0 }, { re: -SQRT1_2, im: 0 }],
      ],
      dagMul: [
        ['1', '0'],
        ['0', '1'],
      ],
      isUnitary: true,
      detStr: '−1 (|det| = 1)',
    },
    S: {
      name: 'Phase Gate S (Unitary)',
      mat: [
        [{ re: 1, im: 0 }, { re: 0, im: 0 }],
        [{ re: 0, im: 0 }, { re: 0, im: 1 }],
      ],
      dagMul: [
        ['1', '0'],
        ['0', '1'],
      ],
      isUnitary: true,
      detStr: 'i (|det| = 1)',
    },
    M_reset: {
      name: 'Classical Reset M = [[1,1],[0,0]] (Non-Unitary)',
      mat: [
        [{ re: 1, im: 0 }, { re: 1, im: 0 }],
        [{ re: 0, im: 0 }, { re: 0, im: 0 }],
      ],
      dagMul: [
        ['1', '1'],
        ['1', '1'],
      ],
      isUnitary: false,
      detStr: '0 (singular!)',
    },
  };
  const activeOp = opMeta[opId];
  const psiIn = KETS.plus.vec;
  const psiOut: [ComplexNum, ComplexNum] = [
    cAdd(cMul(activeOp.mat[0][0], psiIn[0]), cMul(activeOp.mat[0][1], psiIn[1])),
    cAdd(cMul(activeOp.mat[1][0], psiIn[0]), cMul(activeOp.mat[1][1], psiIn[1])),
  ];
  const outNormSq = cNormSq(psiOut[0]) + cNormSq(psiOut[1]);

  // Mode 3 computations: Kronecker product
  const vL = KETS[leftKet].vec;
  const vR = KETS[rightKet].vec;
  const tensorVec: [ComplexNum, ComplexNum, ComplexNum, ComplexNum] = showBell
    ? [
        { re: SQRT1_2, im: 0 },
        { re: 0, im: 0 },
        { re: 0, im: 0 },
        { re: SQRT1_2, im: 0 },
      ]
    : [
        cMul(vL[0], vR[0]),
        cMul(vL[0], vR[1]),
        cMul(vL[1], vR[0]),
        cMul(vL[1], vR[1]),
      ];
  const detSeparable = cSub(cMul(tensorVec[0], tensorVec[3]), cMul(tensorVec[1], tensorVec[2]));
  const isEntangled = Math.sqrt(cNormSq(detSeparable)) > 1e-4;

  // Mode 4 computations: 2^n RAM vs MPS
  const svBytes = Math.pow(2, qubitsN) * 16;
  const mpsBytes = qubitsN * 2 * mpsChi * mpsChi * 16;
  const compressionRatio = svBytes / Math.max(1, mpsBytes);

  const showCompute = step >= 1;
  const showExplain = step >= 2;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;

  // Argand SVG helper coords
  const cx = 130;
  const cy = 112;
  const rScale = 78;
  const pZ1 = { x: cx + z1.re * rScale, y: cy - z1.im * rScale };
  const pZ2 = { x: cx + z2.re * rScale, y: cy - z2.im * rScale };
  const pSum = { x: cx + out0.re * rScale, y: cy - out0.im * rScale };

  return (
    <CustomLab
      title="Complex Amplitudes, Unitaries, Kronecker Tensor & 2ⁿ Scaling Lab"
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
            onClick={() => selectMode(modeId)}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Mode / Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as ModeId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${modeId === id ? 'active' : ''}`}
                onClick={() => selectMode(id)}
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
                {opt.id.toUpperCase()}. {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Stage per Mode */}
        {modeId === 'phase-interference' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title">Argand Complex Plane (z₁, z₂ &amp; Recombined Output)</div>
              <svg
                viewBox="0 0 280 226"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 320, margin: '0 auto' }}
                role="img"
                aria-label="Argand complex plane plotting phasors z1 and z2 with relative angle theta"
              >
                <defs>
                  <marker id="catl-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="catl-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
                  </marker>
                  <marker id="catl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                  </marker>
                </defs>

                {/* Grid & axes */}
                <circle cx={cx} cy={cy} r={rScale} fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />
                <circle cx={cx} cy={cy} r={rScale * SQRT1_2} fill="none" stroke="var(--border)" />
                <line x1={22} y1={cy} x2={244} y2={cy} stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1={cx} y1={18} x2={cx} y2={208} stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x={248} y={cy + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Re
                </text>
                <text x={cx + 6} y={20} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Im
                </text>

                {/* z1 arrow */}
                <line x1={cx} y1={cy} x2={pZ1.x} y2={pZ1.y} stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#catl-arr-acc)" />
                <text x={pZ1.x + 6} y={pZ1.y - 8} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  z₁
                </text>

                {/* z2 arrow */}
                <line
                  className="catl-anim"
                  x1={cx}
                  y1={cy}
                  x2={pZ2.x}
                  y2={pZ2.y}
                  stroke="var(--teal)"
                  strokeWidth="2.4"
                  markerEnd="url(#catl-arr-teal)"
                />
                <text
                  x={pZ2.x + (z2.re >= 0 ? 8 : -22)}
                  y={pZ2.y + (z2.im >= 0 ? -8 : 14)}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--teal)"
                >
                  z₂
                </text>

                {/* Recombined output vector (Step >= 1) */}
                {showCompute && (Math.abs(out0.re) > 0.02 || Math.abs(out0.im) > 0.02) && (
                  <line
                    className="catl-anim"
                    x1={cx}
                    y1={cy}
                    x2={pSum.x}
                    y2={pSum.y}
                    stroke="var(--ok)"
                    strokeWidth="2.4"
                    strokeDasharray="4 2"
                    markerEnd="url(#catl-arr-ok)"
                  />
                )}
                {showCompute && (
                  <text x={14} y={220} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    θ = {phaseDeg}° · |z₁|² = 0.50 · |z₂|² = 0.50
                  </text>
                )}
              </svg>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Amplitude Interference &amp; Born Probabilities</div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                z₁ = {fmtComplex(z1)} &nbsp;|&nbsp; z₂ = {fmtComplex(z2)}
              </div>

              {showCompute ? (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="mono" style={{ fontSize: '0.78rem' }}>
                    <strong>α₀ = (z₁ + z₂)/√2 =</strong> {fmtComplex(out0)} &nbsp;⇒&nbsp;{' '}
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>P(0) = {(prob0 * 100).toFixed(1)}%</span>
                  </div>
                  <div style={{ height: 12, background: 'var(--bg-subtle)', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div style={{ width: `${Math.min(100, prob0 * 100)}%`, height: '100%', background: 'var(--accent)' }} />
                  </div>

                  <div className="mono" style={{ fontSize: '0.78rem' }}>
                    <strong>α₁ = (z₁ − z₂)/√2 =</strong> {fmtComplex(out1)} &nbsp;⇒&nbsp;{' '}
                    <span style={{ color: 'var(--teal)', fontWeight: 700 }}>P(1) = {(prob1 * 100).toFixed(1)}%</span>
                  </div>
                  <div style={{ height: 12, background: 'var(--bg-subtle)', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div style={{ width: `${Math.min(100, prob1 * 100)}%`, height: '100%', background: 'var(--teal)' }} />
                  </div>

                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ok)', fontWeight: 700 }}>
                    Total Born Norm: P(0) + P(1) = {(prob0 + prob1).toFixed(3)}
                  </div>
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Predict P(0) above, then click <strong>Next</strong> to reveal (z₁ ± z₂)/√2 and Born probabilities.
                </div>
              )}

              {showExplain && (
                <div className="catl-anim" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
                  <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Explore Relative Phase θ:</span>
                    <strong>{phaseDeg}°</strong>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    step={15}
                    value={phaseDeg}
                    onChange={(e) => setPhaseDeg(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {modeId === 'unitary-vs-erasure' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Operator Matrix &amp; Adjoint Test (A†A)</div>
              {showExplain && (
                <div className="prim-controls" style={{ marginBottom: '0.5rem' }}>
                  {(['M_reset', 'H', 'S'] as OperatorId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-btn ${opId === id ? 'active' : ''}`}
                      onClick={() => setOpId(id)}
                    >
                      {id === 'M_reset' ? 'Reset M (Irreversible)' : `Gate ${id}`}
                    </button>
                  ))}
                </div>
              )}
              <div className="mono" style={{ fontSize: '0.79rem', marginBottom: '0.4rem' }}>
                <strong>{activeOp.name}</strong>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <div style={{ padding: '0.45rem', background: 'var(--bg-subtle)', borderRadius: 6, border: '1px solid var(--border)' }}>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Matrix A</div>
                  <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                    [{fmtComplex(activeOp.mat[0][0])}, {fmtComplex(activeOp.mat[0][1])}]
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                    [{fmtComplex(activeOp.mat[1][0])}, {fmtComplex(activeOp.mat[1][1])}]
                  </div>
                </div>
                <div
                  className="catl-anim"
                  style={{
                    padding: '0.45rem',
                    background: showCompute ? (activeOp.isUnitary ? 'var(--ok-soft)' : 'var(--danger-soft)') : 'var(--bg-subtle)',
                    borderRadius: 6,
                    border: `1px solid ${showCompute ? (activeOp.isUnitary ? 'var(--ok-border)' : 'var(--danger-border)') : 'var(--border)'}`,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Product A†A</div>
                  {showCompute ? (
                    <>
                      <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                        [{activeOp.dagMul[0][0]}, {activeOp.dagMul[0][1]}]
                      </div>
                      <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                        [{activeOp.dagMul[1][0]}, {activeOp.dagMul[1][1]}]
                      </div>
                    </>
                  ) : (
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Step 1 reveals A†A</div>
                  )}
                </div>
              </div>
              {showCompute && (
                <div className="mono catl-anim" style={{ fontSize: '0.75rem', marginTop: '0.45rem', color: 'var(--text-secondary)' }}>
                  det(A) = {activeOp.detStr} · {activeOp.isUnitary ? 'A†A = I₂ (Invertible)' : 'A†A ≠ I₂ (Singular / Non-Unitary)'}
                </div>
              )}
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Born Norm Check on |+⟩ = [0.707, 0.707]ᵀ</div>
              <div className="mono" style={{ fontSize: '0.78rem', marginBottom: '0.4rem' }}>
                Input norm²: |||+⟩||² = 0.50 + 0.50 = <strong>1.00</strong>
              </div>
              {showCompute ? (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div className="mono" style={{ fontSize: '0.8rem' }}>
                    Output A|+⟩ = [{fmtComplex(psiOut[0])}, {fmtComplex(psiOut[1])}]ᵀ
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', color: Math.abs(outNormSq - 1) < 1e-3 ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    Output norm² = {outNormSq.toFixed(2)} {Math.abs(outNormSq - 1) < 1e-3 ? '= 1.00 ✓ (Conserved)' : '≠ 1.00 ✗ (Violates Born Rule!)'}
                  </div>
                  <div style={{ height: 14, background: 'var(--bg-subtle)', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div
                      style={{
                        width: `${Math.min(100, (outNormSq / 2) * 100)}%`,
                        height: '100%',
                        background: Math.abs(outNormSq - 1) < 1e-3 ? 'var(--ok)' : 'var(--danger)',
                      }}
                    />
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Scale bar out of 2.00 (Unitary gates always stay pinned at 1.00)
                  </div>
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Click <strong>Next</strong> to multiply A·|+⟩ and check total probability norm.
                </div>
              )}
            </div>
          </div>
        )}

        {modeId === 'kronecker-entanglement' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Kronecker Block Expansion (|ψ⟩ ⊗ |φ⟩)</div>
              {showExplain && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Left:</span>
                  {(['0', '1', 'plus', 'minus'] as KetId[]).map((k) => (
                    <button
                      key={`l-${k}`}
                      type="button"
                      className={`step-btn ${!showBell && leftKet === k ? 'active' : ''}`}
                      onClick={() => {
                        setShowBell(false);
                        setLeftKet(k);
                      }}
                    >
                      {KETS[k].label}
                    </button>
                  ))}
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Right:</span>
                  {(['0', '1', 'plus', 'minus'] as KetId[]).map((k) => (
                    <button
                      key={`r-${k}`}
                      type="button"
                      className={`step-btn ${!showBell && rightKet === k ? 'active' : ''}`}
                      onClick={() => {
                        setShowBell(false);
                        setRightKet(k);
                      }}
                    >
                      {KETS[k].label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`step-btn ${showBell ? 'active' : ''}`}
                    onClick={() => setShowBell(true)}
                  >
                    Bell |Φ⁺⟩ (Entangled)
                  </button>
                </div>
              )}

              <div className="mono" style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                {showBell
                  ? 'State: |Φ⁺⟩ = (|00⟩ + |11⟩) / √2 (Cannot be written as |ψ⟩ ⊗ |φ⟩)'
                  : `Product: ${KETS[leftKet].label} ⊗ ${KETS[rightKet].label} = [${fmtComplex(vL[0])}, ${fmtComplex(vL[1])}]ᵀ ⊗ [${fmtComplex(vR[0])}, ${fmtComplex(vR[1])}]ᵀ`}
              </div>

              {showCompute ? (
                <div className="catl-anim" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.35rem', marginTop: '0.45rem' }}>
                  {(['00', '01', '10', '11'] as const).map((basis, i) => (
                    <div
                      key={basis}
                      style={{
                        padding: '0.4rem',
                        borderRadius: 6,
                        background: cNormSq(tensorVec[i]) > 1e-4 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        border: `1px solid ${cNormSq(tensorVec[i]) > 1e-4 ? 'var(--accent-border)' : 'var(--border)'}`,
                        textAlign: 'center',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>|{basis}⟩</div>
                      <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>{fmtComplex(tensorVec[i])}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Predict the 4-element vector in ℂ⁴ above, then click <strong>Next</strong> to compute block products.
                </div>
              )}
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Factorability Invariant: Δ = c₀₀c₁₁ − c₀₁c₁₀</div>
              {showCompute ? (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div className="mono" style={{ fontSize: '0.78rem' }}>
                    c₀₀·c₁₁ = {fmtComplex(cMul(tensorVec[0], tensorVec[3]))} &nbsp;|&nbsp; c₀₁·c₁₀ = {fmtComplex(cMul(tensorVec[1], tensorVec[2]))}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: isEntangled ? 'var(--purple)' : 'var(--ok)',
                    }}
                  >
                    Δ = {fmtComplex(detSeparable)} ⇒ {isEntangled ? 'ENTANGLED (Non-separable!)' : 'SEPARABLE (Product state |ψ⟩⊗|φ⟩)'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {isEntangled
                      ? 'No choice of single-qubit vectors (a,b) and (c,d) can satisfy ac=1/√2, bd=1/√2 with ad=bc=0.'
                      : 'Rank-1 coefficient matrix: every 2-qubit basis amplitude splits cleanly into α_left · β_right.'}
                  </div>
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Step 1 checks whether the 4 amplitudes factor as a single Kronecker product.
                </div>
              )}
            </div>
          </div>
        )}

        {modeId === 'statevector-ram-scaling' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Dense State-Vector RAM (2ⁿ × 16 B FP64 Complex128)</div>
              {showExplain && (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.45rem' }}>
                  <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Qubits (n):</span>
                    <strong>{qubitsN} qubits (2^{qubitsN} amplitudes)</strong>
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={2}
                    value={qubitsN}
                    onChange={(e) => setQubitsN(Number(e.target.value))}
                  />
                  <label className="mono" style={{ fontSize: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>MPS Bond Dimension (χ):</span>
                    <strong>χ = {mpsChi}</strong>
                  </label>
                  <div className="prim-controls">
                    {[16, 64, 256, 1024].map((chi) => (
                      <button
                        key={chi}
                        type="button"
                        className={`step-btn ${mpsChi === chi ? 'active' : ''}`}
                        onClick={() => setMpsChi(chi)}
                      >
                        χ={chi}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {showCompute ? (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                  {[20, 30, 34, 40, 50].map((q) => {
                    const bytes = Math.pow(2, q) * 16;
                    const highlight = q === qubitsN;
                    return (
                      <div
                        key={q}
                        className="mono"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.76rem',
                          padding: '0.25rem 0.45rem',
                          borderRadius: 5,
                          background: highlight ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                          border: `1px solid ${highlight ? 'var(--accent)' : 'var(--border)'}`,
                        }}
                      >
                        <span>n = {q} qubits</span>
                        <strong>{formatBytes(bytes)}</strong>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Predict the 30 → 40 qubit RAM multiplier above, then click <strong>Next</strong>.
                </div>
              )}
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Dense State-Vector vs. Tensor Network (MPS)</div>
              {showCompute ? (
                <div className="catl-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="mono" style={{ fontSize: '0.79rem' }}>
                    <strong>At n = {qubitsN} qubits:</strong>
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--danger)' }}>
                    Dense State-Vector: <strong>{formatBytes(svBytes)}</strong>
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ok)' }}>
                    MPS (χ = {mpsChi}): <strong>{formatBytes(mpsBytes)}</strong>
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)', fontWeight: 700 }}>
                    Memory Reduction: {compressionRatio >= 1000 ? `${compressionRatio.toExponential(2)}×` : `${compressionRatio.toFixed(1)}×`}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    When entanglement across cuts stays bounded by bond dimension χ, NVIDIA cuTensorNet / MPS contracts 40–100+ qubit circuits in megabytes instead of tens of TiB.
                  </div>
                </div>
              ) : (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Step 1 compares exact 2ⁿ state-vector memory against O(n·2χ²) MPS memory.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step Summary & POE Verdict Banner */}
        <div
          className={`lab-banner ${
            showExplain ? (predictionMatched || prediction === null ? 'lab-banner--ok' : 'lab-banner--warn') : ''
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && (predictionMatched || prediction === null) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && prediction !== null && !predictionMatched && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showExplain && (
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
                <span>{preset.verdictSummary}</span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted ${prediction.toUpperCase()} — Answer is ${preset.correctOptionId.toUpperCase()}`}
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
