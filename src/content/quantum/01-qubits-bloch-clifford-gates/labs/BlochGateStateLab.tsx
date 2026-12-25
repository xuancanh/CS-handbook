import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dices,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type GateId = 'X' | 'Y' | 'Z' | 'H' | 'S' | 'T';
type PresetId =
  | 'hzh-interference'
  | 't-vs-s-phase'
  | 'clifford-octahedron'
  | 'global-vs-relative'
  | 'custom';

interface Complex {
  re: number;
  im: number;
}

interface QubitState {
  alpha: Complex;
  beta: Complex;
}

interface PredictionOption {
  id: string;
  label: string;
}

interface GatePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  initLabel: string;
  initState: QubitState;
  gates: GateId[];
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  verdictSummary: string;
}

const SQRT1_2 = Math.SQRT1_2;

const STATE_ZERO: QubitState = {
  alpha: { re: 1, im: 0 },
  beta: { re: 0, im: 0 },
};

const STATE_PLUS: QubitState = {
  alpha: { re: SQRT1_2, im: 0 },
  beta: { re: SQRT1_2, im: 0 },
};

const PRESETS: Record<PresetId, GatePreset> = {
  'hzh-interference': {
    id: 'hzh-interference',
    shortLabel: '1. H → Z → H Interference',
    title: 'Conjugating Pauli-Z by Hadamard: H·Z·H = X',
    initLabel: '|0⟩',
    initState: STATE_ZERO,
    gates: ['H', 'Z', 'H'],
    question:
      'Starting from |0⟩, we apply Hadamard (H), then Pauli-Z, then Hadamard (H). Before stepping through, what final state does H·Z·H|0⟩ produce?',
    options: [
      { id: '0', label: '|0⟩ (North Pole)' },
      { id: '1', label: '|1⟩ (South Pole)' },
      { id: 'plus', label: '|+⟩ (+X Axis)' },
      { id: 'minus', label: '|-⟩ (-X Axis)' },
    ],
    correctOptionId: '1',
    verdictSummary:
      'H creates superposition |+⟩, Z flips the relative phase to |-⟩, and the second H interferes amplitudes destructively on |0⟩ to yield |1⟩ (proving H·Z·H = X).',
  },
  't-vs-s-phase': {
    id: 't-vs-s-phase',
    shortLabel: '2. H → T → T → H (S = T²)',
    title: 'Two Non-Clifford T Gates Compose Into Clifford Phase Gate S',
    initLabel: '|0⟩',
    initState: STATE_ZERO,
    gates: ['H', 'T', 'T', 'H'],
    question:
      'Starting from |0⟩, we apply H, then two T gates (each a 45° Z-rotation), then H. What is P(1) when measured in the computational {|0⟩, |1⟩} basis?',
    options: [
      { id: 'p0', label: 'P(1) = 0% (returns |0⟩)' },
      { id: 'p50', label: 'P(1) = 50% (lands on equator)' },
      { id: 'p100', label: 'P(1) = 100% (flips to |1⟩)' },
      { id: 'p14', label: 'P(1) ≈ 14.6% (off-axis tilt)' },
    ],
    correctOptionId: 'p50',
    verdictSummary:
      'T² = S rotates |+⟩ by 90° around Z to |+i⟩ on +Y; the final H maps |+i⟩ to |-i⟩ on -Y (a 50/50 equatorial state), staying inside the Clifford stabilizer octahedron.',
  },
  'clifford-octahedron': {
    id: 'clifford-octahedron',
    shortLabel: '3. H → T → H (Magic Tilt)',
    title: 'Breaking Out of the Clifford Octahedron with a Single T Gate',
    initLabel: '|0⟩',
    initState: STATE_ZERO,
    gates: ['H', 'T', 'H'],
    question:
      'Starting from |0⟩, we apply H → T → H (one T gate). Where does the Bloch vector land relative to the 6 stabilizer poles (±X, ±Y, ±Z)?',
    options: [
      { id: 'x', label: 'Lands on +X axis (|+⟩)' },
      { id: 'y', label: 'Lands on -Y axis (|-i⟩)' },
      { id: 'tilt', label: 'Tilts 45° off axes (non-Clifford)' },
      { id: 'z', label: 'Returns to |0⟩ (global phase only)' },
    ],
    correctOptionId: 'tilt',
    verdictSummary:
      'H·T·H implements a 45° X-axis rotation R_x(π/4), tilting the Bloch vector to (0, -0.707, +0.707) with P(0) = cos²(π/8) ≈ 85.4%. This non-stabilizer angle unlocks universal SU(2) approximation.',
  },
  'global-vs-relative': {
    id: 'global-vs-relative',
    shortLabel: '4. Global vs. Relative Phase',
    title: 'Relative Phase Rotates the Bloch Vector; Global Phase Leaves It Fixed',
    initLabel: '|+⟩',
    initState: STATE_PLUS,
    gates: ['Z', 'S', 'Y'],
    question:
      'Starting from |+⟩, we apply Pauli-Z, then Phase gate S, then Pauli-Y. What happens to the Bloch vector on the final Pauli-Y step?',
    options: [
      { id: 'flip', label: 'Flips from -Y to +Y (|+i⟩)' },
      { id: 'fixed', label: 'Stays fixed at -Y (global phase -1 only)' },
      { id: 'collapse', label: 'Moves to |0⟩ (North Pole)' },
      { id: 'plusx', label: 'Rotates to +X (|+⟩)' },
    ],
    correctOptionId: 'fixed',
    verdictSummary:
      'Z and S change the relative phase (|+⟩ → |-⟩ → |-i⟩ on -Y). Because |-i⟩ is an eigenstate of Y with eigenvalue -1, Y|-i⟩ = -|-i⟩ adds only an unobservable global phase e^{iπ} and leaves the Bloch vector at -Y.',
  },
  custom: {
    id: 'custom',
    shortLabel: '5. Custom Gate Sandbox',
    title: 'Interactive Single-Qubit Circuit Builder (From |0⟩)',
    initLabel: '|0⟩',
    initState: STATE_ZERO,
    gates: ['H', 'S'],
    question:
      'Build any gate sequence up to 6 gates (starting from |0⟩) and watch whether the Bloch vector stays on the 6 Clifford stabilizer poles or enters dense SU(2) rotations.',
    options: [
      { id: 'stab', label: 'Stays on 6 stabilizer poles' },
      { id: 'nonstab', label: 'Leaves stabilizer poles (uses T)' },
    ],
    correctOptionId: 'stab',
    verdictSummary:
      'Clifford gates (H, S, X, Y, Z) permute only the 6 stabilizer axes (±X, ±Y, ±Z) and are efficiently classically simulable; adding T reaches dense irrational angles.',
  },
};

function cMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

function cConj(a: Complex): Complex {
  return { re: a.re, im: -a.im };
}

function cNormSq(a: Complex): number {
  return a.re * a.re + a.im * a.im;
}

const GATE_MATRICES: Record<GateId, [[Complex, Complex], [Complex, Complex]]> = {
  X: [
    [{ re: 0, im: 0 }, { re: 1, im: 0 }],
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
  ],
  Y: [
    [{ re: 0, im: 0 }, { re: 0, im: -1 }],
    [{ re: 0, im: 1 }, { re: 0, im: 0 }],
  ],
  Z: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: -1, im: 0 }],
  ],
  H: [
    [{ re: SQRT1_2, im: 0 }, { re: SQRT1_2, im: 0 }],
    [{ re: SQRT1_2, im: 0 }, { re: -SQRT1_2, im: 0 }],
  ],
  S: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 0, im: 1 }],
  ],
  T: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: SQRT1_2, im: SQRT1_2 }],
  ],
};

const GATE_DESC: Record<GateId, string> = {
  X: 'Pauli-X (180° around X)',
  Y: 'Pauli-Y (180° around Y)',
  Z: 'Pauli-Z (180° around Z)',
  H: 'Hadamard (180° around X+Z)',
  S: 'Phase S (90° around Z)',
  T: 'T / π/8 (45° around Z)',
};

function applyGate(state: QubitState, gate: GateId): QubitState {
  const [[u00, u01], [u10, u11]] = GATE_MATRICES[gate];
  return {
    alpha: cAdd(cMul(u00, state.alpha), cMul(u01, state.beta)),
    beta: cAdd(cMul(u10, state.alpha), cMul(u11, state.beta)),
  };
}

function blochCoords(state: QubitState): { x: number; y: number; z: number } {
  // x = 2 Re(conj(alpha)*beta), y = 2 Im(conj(alpha)*beta), z = |alpha|^2 - |beta|^2
  const prod = cMul(cConj(state.alpha), state.beta);
  const clamp = (v: number) => (Math.abs(v) < 1e-6 ? 0 : Math.max(-1, Math.min(1, v)));
  return {
    x: clamp(2 * prod.re),
    y: clamp(2 * prod.im),
    z: clamp(cNormSq(state.alpha) - cNormSq(state.beta)),
  };
}

function formatComplex(c: Complex): string {
  const re = Math.abs(c.re) < 1e-4 ? 0 : c.re;
  const im = Math.abs(c.im) < 1e-4 ? 0 : c.im;
  if (re === 0 && im === 0) return '0';
  const fmtNum = (n: number) => {
    const abs = Math.abs(n);
    if (Math.abs(abs - 1) < 1e-3) return n < 0 ? '-1' : '1';
    if (Math.abs(abs - SQRT1_2) < 1e-3) return n < 0 ? '-0.707' : '0.707';
    if (Math.abs(abs - 0.5) < 1e-3) return n < 0 ? '-0.5' : '0.5';
    return n.toFixed(3).replace(/\.?0+$/, '');
  };
  if (im === 0) return fmtNum(re);
  if (re === 0) {
    if (Math.abs(im - 1) < 1e-3) return 'i';
    if (Math.abs(im + 1) < 1e-3) return '-i';
    return `${fmtNum(im)}i`;
  }
  const sign = im >= 0 ? '+' : '-';
  const imAbs = Math.abs(im);
  const imPart = Math.abs(imAbs - 1) < 1e-3 ? 'i' : `${fmtNum(imAbs)}i`;
  return `${fmtNum(re)} ${sign} ${imPart}`;
}

function isStabilizerPole(x: number, y: number, z: number): { isPole: boolean; label: string } {
  const eps = 0.02;
  if (Math.abs(z - 1) < eps) return { isPole: true, label: '|0⟩ (+Z pole)' };
  if (Math.abs(z + 1) < eps) return { isPole: true, label: '|1⟩ (-Z pole)' };
  if (Math.abs(x - 1) < eps) return { isPole: true, label: '|+⟩ (+X pole)' };
  if (Math.abs(x + 1) < eps) return { isPole: true, label: '|-⟩ (-X pole)' };
  if (Math.abs(y - 1) < eps) return { isPole: true, label: '|+i⟩ (+Y pole)' };
  if (Math.abs(y + 1) < eps) return { isPole: true, label: '|-i⟩ (-Y pole)' };
  return { isPole: false, label: 'Non-stabilizer (off-axis SU(2) state)' };
}

function getRelativePhaseDeg(state: QubitState): string {
  const nA = Math.sqrt(cNormSq(state.alpha));
  const nB = Math.sqrt(cNormSq(state.beta));
  if (nA < 1e-3 || nB < 1e-3) return 'Undefined at pole (|0⟩ or |1⟩)';
  const argA = Math.atan2(state.alpha.im, state.alpha.re);
  const argB = Math.atan2(state.beta.im, state.beta.re);
  let deg = ((argB - argA) * 180) / Math.PI;
  while (deg <= -180) deg += 360;
  while (deg > 180) deg -= 360;
  const rounded = Math.round(deg * 10) / 10;
  return `${rounded}°`;
}

// 3D orthographic projection (azimuth 30 deg, elevation 20 deg)
const AZ = Math.PI / 6;
const EL = Math.PI / 9;
const UX = -Math.sin(AZ);
const UY = Math.cos(AZ);
const VX = -Math.sin(EL) * Math.cos(AZ);
const VY = -Math.sin(EL) * Math.sin(AZ);
const VZ = Math.cos(EL);

const CX = 185;
const CY = 154;
const RADIUS = 100;

function project3D(x: number, y: number, z: number): { px: number; py: number; depth: number } {
  return {
    px: CX + RADIUS * (x * UX + y * UY),
    py: CY - RADIUS * (x * VX + y * VY + z * VZ),
    depth: x * Math.cos(EL) * Math.cos(AZ) + y * Math.cos(EL) * Math.sin(AZ) + z * Math.sin(EL),
  };
}

function buildEquatorPath(front: boolean): string {
  const segments: string[] = [];
  let penDown = false;
  for (let deg = 0; deg <= 360; deg += 4) {
    const rad = (deg * Math.PI) / 180;
    const x = Math.cos(rad);
    const y = Math.sin(rad);
    const p = project3D(x, y, 0);
    const isFront = p.depth >= 0;
    if (isFront === front) {
      segments.push(`${penDown ? 'L' : 'M'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`);
      penDown = true;
    } else {
      penDown = false;
    }
  }
  return segments.join(' ');
}

const EQUATOR_FRONT = buildEquatorPath(true);
const EQUATOR_BACK = buildEquatorPath(false);

export function BlochGateStateLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('hzh-interference');
  const [customGates, setCustomGates] = useState<GateId[]>(['H', 'S']);
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [shotSample, setShotSample] = useState<{ zeros: number; ones: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const activeGates = presetId === 'custom' ? customGates : preset.gates;

  const states: QubitState[] = [preset.initState];
  for (const g of activeGates) {
    states.push(applyGate(states[states.length - 1], g));
  }

  const clampedStep = Math.min(step, activeGates.length);
  const currentState = states[clampedStep];
  const currentBloch = blochCoords(currentState);
  const projCurrent = project3D(currentBloch.x, currentBloch.y, currentBloch.z);

  const p0 = cNormSq(currentState.alpha);
  const p1 = cNormSq(currentState.beta);
  const poleInfo = isStabilizerPole(currentBloch.x, currentBloch.y, currentBloch.z);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setShotSample(null);
  };

  const appendCustomGate = (g: GateId) => {
    if (customGates.length >= 6) return;
    const next = [...customGates, g];
    setCustomGates(next);
    setStep(next.length);
    setShotSample(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
    setShotSample(null);
  };

  const sampleMeasurements = () => {
    let zeros = 0;
    const shots = 1000;
    for (let i = 0; i < shots; i++) {
      if (Math.random() < p0) zeros++;
    }
    setShotSample({ zeros, ones: shots - zeros });
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.bloch-anim-target',
        { opacity: 0.5, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [clampedStep, presetId, customGates.length, reducedMotion] }
  );

  const isDone = clampedStep === activeGates.length;
  const effectiveTruth =
    presetId === 'custom' ? (poleInfo.isPole ? 'stab' : 'nonstab') : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const poleXPlus = project3D(1, 0, 0);
  const poleXMinus = project3D(-1, 0, 0);
  const poleYPlus = project3D(0, 1, 0);
  const poleYMinus = project3D(0, -1, 0);
  const poleZPlus = project3D(0, 0, 1);
  const poleZMinus = project3D(0, 0, -1);

  return (
    <CustomLab
      title="Bloch Sphere & Single-Qubit Unitary Evolution Lab"
      badge="Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={clampedStep === 0}
            onClick={() => {
              setStep((s) => Math.max(0, s - 1));
              setShotSample(null);
            }}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            Step {clampedStep} / {activeGates.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedStep >= activeGates.length}
            onClick={() => {
              setStep((s) => Math.min(activeGates.length, s + 1));
              setShotSample(null);
            }}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={resetLab} title="Reset to Step 0">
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

        {/* Custom Gate Builder Controls (Preset 5) */}
        {presetId === 'custom' && (
          <div
            className="panel-box"
            style={{
              padding: '0.5rem 0.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Append gate ({customGates.length}/6):
              </span>
              {(['X', 'Y', 'Z', 'H', 'S', 'T'] as GateId[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  className="step-btn"
                  disabled={customGates.length >= 6}
                  onClick={() => appendCustomGate(g)}
                  title={GATE_DESC[g]}
                >
                  + {g}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                setCustomGates([]);
                setStep(0);
                setShotSample(null);
              }}
            >
              Clear Circuit
            </button>
          </div>
        )}

        {/* Prediction Stem directly ABOVE Predict buttons (Step-0 POE) */}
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

        {/* Circuit Tape */}
        <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-pill ${clampedStep === 0 ? 'active' : ''}`}
              onClick={() => {
                setStep(0);
                setShotSample(null);
              }}
            >
              Init: {preset.initLabel}
            </button>
            {activeGates.map((g, idx) => {
              const stepNum = idx + 1;
              const isApplied = clampedStep >= stepNum;
              const isCurrent = clampedStep === stepNum;
              const isNonClifford = g === 'T';
              return (
                <div key={`${g}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span className="mono" style={{ color: 'var(--text-faint)', fontSize: '0.75rem' }}>
                    →
                  </span>
                  <button
                    type="button"
                    className={`step-btn ${isCurrent ? 'active' : ''}`}
                    style={{
                      opacity: isApplied ? 1 : 0.55,
                      borderColor: isNonClifford ? 'var(--purple)' : undefined,
                      color: isNonClifford && !isCurrent ? 'var(--purple)' : undefined,
                    }}
                    onClick={() => {
                      setStep(stepNum);
                      setShotSample(null);
                    }}
                    title={GATE_DESC[g]}
                  >
                    {g}
                    {isNonClifford ? ' (non-Clifford)' : ''}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Interactive Stage: Left Bloch Sphere SVG + Right Statevector & Born Readout */}
        <div className="lab-grid-2">
          {/* Left: 3D Projected Bloch Sphere */}
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <span className="panel-box-title" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Compass size={14} /> Bloch Sphere Geometry
              </span>
              <span className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                r = ({currentBloch.x.toFixed(2)}, {currentBloch.y.toFixed(2)}, {currentBloch.z.toFixed(2)})
              </span>
            </div>

            <svg
              viewBox="0 0 370 308"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 370, margin: '0 auto' }}
              role="img"
              aria-label={`Bloch Sphere showing qubit state at step ${clampedStep} with Bloch coordinates (${currentBloch.x.toFixed(2)}, ${currentBloch.y.toFixed(2)}, ${currentBloch.z.toFixed(2)})`}
            >
              <defs>
                <marker id="bloch-vec-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Outer sphere boundary */}
              <circle
                cx={CX}
                cy={CY}
                r={RADIUS}
                fill="var(--bg-subtle)"
                fillOpacity="0.45"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />

              {/* Equator back (dashed) & front (solid) */}
              <path d={EQUATOR_BACK} fill="none" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
              <path d={EQUATOR_FRONT} fill="none" stroke="var(--text-faint)" strokeWidth="1.3" />

              {/* Cardinal Axes */}
              <line x1={poleXMinus.px} y1={poleXMinus.py} x2={poleXPlus.px} y2={poleXPlus.py} stroke="var(--border-strong)" strokeWidth="1.1" />
              <line x1={poleYMinus.px} y1={poleYMinus.py} x2={poleYPlus.px} y2={poleYPlus.py} stroke="var(--border-strong)" strokeWidth="1.1" />
              <line x1={poleZMinus.px} y1={poleZMinus.py} x2={poleZPlus.px} y2={poleZPlus.py} stroke="var(--border-strong)" strokeWidth="1.1" />

              {/* Stabilizer octahedron edges (subtle diamond guide) */}
              {[poleXPlus, poleXMinus, poleYPlus, poleYMinus].map((eq, idx) => (
                <g key={`oct-${idx}`}>
                  <line x1={poleZPlus.px} y1={poleZPlus.py} x2={eq.px} y2={eq.py} stroke="var(--teal)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 3" />
                  <line x1={poleZMinus.px} y1={poleZMinus.py} x2={eq.px} y2={eq.py} stroke="var(--teal)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 3" />
                </g>
              ))}

              {/* 6 Pole Markers */}
              {[
                { p: poleZPlus, label: '|0⟩ (+Z)', dx: 0, dy: -16, anchor: 'middle' as const },
                { p: poleZMinus, label: '|1⟩ (-Z)', dx: 0, dy: 21, anchor: 'middle' as const },
                { p: poleXPlus, label: '|+⟩ (+X)', dx: -16, dy: 14, anchor: 'end' as const },
                { p: poleXMinus, label: '|-⟩ (-X)', dx: 14, dy: -10, anchor: 'start' as const },
                { p: poleYPlus, label: '|+i⟩ (+Y)', dx: 14, dy: 6, anchor: 'start' as const },
                { p: poleYMinus, label: '|-i⟩ (-Y)', dx: -14, dy: -4, anchor: 'end' as const },
              ].map((item) => (
                <g key={item.label}>
                  <circle cx={item.p.px} cy={item.p.py} r="3" fill="var(--text-faint)" />
                  <text
                    x={item.p.px + item.dx}
                    y={item.p.py + item.dy}
                    textAnchor={item.anchor}
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {item.label}
                  </text>
                </g>
              ))}

              {/* Trajectory trail across previous steps */}
              {clampedStep > 0 &&
                states.slice(0, clampedStep).map((st, idx) => {
                  const b0 = blochCoords(st);
                  const b1 = blochCoords(states[idx + 1]);
                  const q0 = project3D(b0.x, b0.y, b0.z);
                  const q1 = project3D(b1.x, b1.y, b1.z);
                  return (
                    <g key={`trail-${idx}`}>
                      <line
                        x1={q0.px}
                        y1={q0.py}
                        x2={q1.px}
                        y2={q1.py}
                        stroke="var(--purple)"
                        strokeWidth="1.6"
                        strokeDasharray="3 2"
                        strokeOpacity="0.7"
                      />
                      <circle cx={q0.px} cy={q0.py} r="3.5" fill="var(--purple)" fillOpacity="0.7" />
                    </g>
                  );
                })}

              {/* Active Bloch Vector */}
              <g className="bloch-anim-target">
                <line
                  x1={CX}
                  y1={CY}
                  x2={projCurrent.px}
                  y2={projCurrent.py}
                  stroke="var(--accent)"
                  strokeWidth="2.8"
                  markerEnd="url(#bloch-vec-arr)"
                />
                <circle cx={CX} cy={CY} r="3.5" fill="var(--text)" />
                <circle
                  cx={projCurrent.px}
                  cy={projCurrent.py}
                  r="6"
                  fill={poleInfo.isPole ? 'var(--ok)' : 'var(--purple)'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>

          {/* Right: Exact Complex Statevector, Phases & Born Measurement */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div className="panel-box bloch-anim-target" style={{ padding: '0.7rem 0.85rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
                Dirac Statevector &amp; Phase Decomposition
              </div>
              <div
                className="mono"
                style={{
                  padding: '0.5rem 0.65rem',
                  borderRadius: 6,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--text)',
                  marginBottom: '0.5rem',
                }}
              >
                |ψ_{clampedStep}⟩ = ({formatComplex(currentState.alpha)})|0⟩ + ({formatComplex(currentState.beta)})|1⟩
              </div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.32rem' }}>
                <div>
                  <strong>Last Applied Gate:</strong>{' '}
                  <span className="mono">
                    {clampedStep === 0 ? 'None (Initial State)' : GATE_DESC[activeGates[clampedStep - 1]]}
                  </span>
                </div>
                <div>
                  <strong>Relative Phase (arg β − arg α):</strong>{' '}
                  <span className="mono">{getRelativePhaseDeg(currentState)}</span>
                </div>
                <div>
                  <strong>Clifford Orbit Status:</strong>{' '}
                  <span
                    className="mono"
                    style={{
                      color: poleInfo.isPole ? 'var(--ok)' : 'var(--purple)',
                      fontWeight: 700,
                    }}
                  >
                    {poleInfo.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                <span className="panel-box-title" style={{ margin: 0 }}>
                  Born Rule Measurement (Z-Basis)
                </span>
                <button type="button" className="step-btn" onClick={sampleMeasurements}>
                  <Dices size={13} /> Sample 1000 Shots
                </button>
              </div>

              {/* Probability Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {[
                  { lbl: 'P(|0⟩) = |α|²', val: p0, color: 'var(--accent)' },
                  { lbl: 'P(|1⟩) = |β|²', val: p1, color: 'var(--teal)' },
                ].map((bar) => (
                  <div key={bar.lbl} style={{ display: 'grid', gridTemplateColumns: '105px 1fr 54px', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                      {bar.lbl}
                    </span>
                    <div style={{ height: 12, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${(bar.val * 100).toFixed(1)}%`,
                          height: '100%',
                          background: bar.color,
                          transition: reducedMotion ? 'none' : 'width 220ms ease-out',
                        }}
                      />
                    </div>
                    <span className="mono" style={{ fontSize: '0.76rem', textAlign: 'right', fontWeight: 700 }}>
                      {(bar.val * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>

              {shotSample && (
                <div
                  className="mono"
                  style={{
                    marginTop: '0.5rem',
                    paddingTop: '0.4rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Simulated 1000 shots: <strong>{shotSample.zeros}</strong> × |0⟩ ({((shotSample.zeros / 1000) * 100).toFixed(1)}%),{' '}
                  <strong>{shotSample.ones}</strong> × |1⟩ ({((shotSample.ones / 1000) * 100).toFixed(1)}%)
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Verdict & POE Feedback Banner */}
        <div className={`lab-banner ${isDone ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
              {isDone && <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />}
              <div>
                {isDone ? (
                  <>
                    <strong>Final Observation:</strong> {preset.verdictSummary}
                  </>
                ) : (
                  <>
                    <strong>Step {clampedStep} of {activeGates.length}:</strong>{' '}
                    {clampedStep === 0
                      ? 'Make your prediction above, then click Next to step through each unitary gate on the Bloch Sphere.'
                      : `Applied ${GATE_DESC[activeGates[clampedStep - 1]]}. Click Next to continue the circuit.`}
                  </>
                )}
              </div>
            </div>
            {isDone && prediction !== null && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                  fontWeight: 700,
                }}
              >
                {predictionMatched
                  ? 'Prediction matched ✓'
                  : `Your prediction (${preset.options.find((o) => o.id === prediction)?.label ?? prediction}) differed from the observed quantum evolution.`}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
