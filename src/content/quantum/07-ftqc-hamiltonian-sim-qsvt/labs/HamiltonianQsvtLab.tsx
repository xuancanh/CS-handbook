import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'trotter-vs-qubitization' | 'qsvt-poly' | 'qae-heisenberg' | 'ftqc-factory';
type PolyMode = 'chebyshev' | 'hamiltonian' | 'inversion';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  question: string;
  options: Array<{ id: string; label: string }>;
  correctId: string;
  stepNotes: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'trotter-vs-qubitization': {
    id: 'trotter-vs-qubitization',
    shortLabel: '1. Trotter vs Qubitization',
    title: 'Query Complexity Cliff: Lie–Trotter O(t²/ε) vs. Qubitization O(αt + log(1/ε))',
    question:
      'For evolution time t = 20 and tightening precision ε from 10⁻¹ down to 10⁻⁶, which method keeps query overhead almost flat while the other blows up by 100,000×?',
    options: [
      { id: 'trotter-wins', label: '1st-order Trotter stays flat; Qubitization blows up' },
      { id: 'qubitization-wins', label: 'Qubitization adds ~log(1/ε); 1st-order Trotter scales as 1/ε' },
      { id: 'both-exp', label: 'Both scale exponentially in 1/ε' },
      { id: 'commute-only', label: 'Only classical Monte Carlo scales as log(1/ε)' },
    ],
    correctId: 'qubitization-wins',
    stepNotes: [
      'Inspect the commutator error bound r_1st ≈ ||[H₁,H₂]||·t²/(2ε) versus Qubitization’s additive bound αt + log(1/ε)/loglog(1/ε). Predict what happens as ε shrinks!',
      'At ε = 10⁻¹ (loose), 1st-order Trotter is compact and needs zero block-encoding ancillas. Now sweep ε → 10⁻⁶ below!',
      'Notice the stark divergence: shrinking ε by 10⁵× multiplies 1st-order Trotter steps by 10⁵× (multiplicative t²/ε), whereas Qubitization adds only a tiny logarithmic tail!',
      'Takeaway: NISQ uses shallow Trotter steps; Fault-Tolerant Quantum Computing (FTQC) switches to LCU/Qubitization whenever chemical accuracy (ε ~ 10⁻³–10⁻⁶) meets deep time t.',
    ],
  },
  'qsvt-poly': {
    id: 'qsvt-poly',
    shortLabel: '2. QSVT Polynomials',
    title: 'QSVT Grand Unification: Designing Polynomial P(σ) via Signal Phases φₖ',
    question:
      'In Quantum Signal Processing / QSVT, what controls the maximum polynomial degree d of P(A) (and therefore total block-encoding queries U_A)?',
    options: [
      { id: 'qubits', label: 'Number of data qubits n in register |ψ⟩' },
      { id: 'phases', label: 'Number of interleaved signal-rotation phases φ₀..φ_d' },
      { id: 'shots', label: 'Number of Z-basis measurement shots S' },
      { id: 't-count', label: 'Only the number of Hadamard gates in PREPARE' },
    ],
    correctId: 'phases',
    stepNotes: [
      'Select a target QSVT polynomial family (Chebyshev Amplification, Jacobi–Anger cos(xt), or Matrix Inversion κ/x) and predict how degree d sets query depth.',
      'Each interleaved phase rotation e^(i φ_k Z) raises the polynomial degree by 1—bounded strictly by |P(x)| ≤ 1 on [-1, 1] by unitarity.',
      'Observe the target curve vs. degree-d QSVT approximation: low degree rounds off sharp inversion peaks near 1/κ; higher degree d = O(κ log(1/ε)) locks onto 1/(κx)!',
      'One unified circuit template (alternating U_A and single-qubit Z(φ_k)) implements Grover, Hamiltonian Simulation, and Matrix Inversion simply by swapping classical angles φ!',
    ],
  },
  'qae-heisenberg': {
    id: 'qae-heisenberg',
    shortLabel: '3. QAE Heisenberg Limit',
    title: 'Amplitude Estimation: Classical Monte Carlo O(1/ε²) vs. QAE O(1/ε)',
    question:
      'To tighten expectation precision by 100× (ε: 10⁻² → 10⁻⁴) for derivative pricing or VQE observables, how much fewer oracle samples does QAE need vs. classical Monte Carlo?',
    options: [
      { id: '100x', label: '100× fewer calls (10⁴ vs. 10⁸)' },
      { id: '10x', label: '10× fewer calls' },
      { id: 'exp', label: 'Exponentially fewer: log(1/ε) calls' },
      { id: 'same', label: 'Identical O(1/ε²) scaling' },
    ],
    correctId: '100x',
    stepNotes: [
      'Compare Bernoulli shot noise σ/√S (requiring S = O(1/ε²) samples) against coherent Grover-iterator phase estimation in QAE (O(1/ε) queries).',
      'At ε = 10⁻², classical Monte Carlo needs ~10⁴ samples while QAE needs ~10² Grover reflections—modest gap so far.',
      'Push ε down to 10⁻⁴: Monte Carlo surges to 10⁸ samples, whereas QAE sits at ~10⁴ coherent calls—a 10,000× query compression (Heisenberg limit)!',
      'Caveat: QAE requires coherent circuit depth O(1/ε), so it belongs in the Fault-Tolerant era—NISQ cannot sustain 10⁴ sequential Grover operators before T₂ decoherence.',
    ],
  },
  'ftqc-factory': {
    id: 'ftqc-factory',
    shortLabel: '4. FTQC T-Factory Budget',
    title: 'Staff FTQC Sizing: T-Count, Surface Code Distance d & Magic-State Factories',
    question:
      'If a FeMoco QSVT/Qubitization chemistry circuit requires N_T ≈ 5 × 10⁹ T/Toffoli gates, what dominates both total physical qubit count and wall-clock runtime?',
    options: [
      { id: 'clifford', label: 'Clifford CNOT routing gates inside memory patches' },
      { id: 't-factories', label: 'Code distance d (p_L < 1/N_T) + Magic-State T-factories' },
      { id: 'readout-shots', label: 'Sampling 10⁸ VQE shots for Pauli expectations' },
      { id: 'qram-bits', label: 'Only classical RAM storing the output bitstring' },
    ],
    correctId: 't-factories',
    stepNotes: [
      'Adjust total T/Toffoli budget N_T and physical gate error p below. Predict how N_T drives Surface Code distance d and parallel magic-state T-factory allocation.',
      'To keep total algorithm failure P_fail = N_logical · N_cycles · ε_L(d) < 1%, distance d must grow logarithmically with N_T (e.g., d = 23–29).',
      'Each non-Clifford T/CCZ gate consumes distilled magic states from 15-to-1 (or CCZ) factories; allocating too few factories stalls the entire QPU waiting for |A⟩ states!',
      'Staff rule: budget spacetime volume (qubits × cycles) and balance T-factory production rate against logical T-consumption rate.',
    ],
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Baseline Regime',
  '2. Scaling Sweep',
  '3. Staff Takeaway',
] as const;

function chebyshevT(deg: number, x: number): number {
  if (deg === 0) return 1;
  if (deg === 1) return x;
  let t0 = 1;
  let t1 = x;
  for (let k = 2; k <= deg; k++) {
    const t2 = 2 * x * t1 - t0;
    t0 = t1;
    t1 = t2;
  }
  return t1;
}

function approxInversionPoly(x: number, kappa: number, degree: number): number {
  // Smooth odd bounded approximation to (1/(kappa*x)) * tanh-like cutoff using Chebyshev-smoothed sigmoid
  const scale = Math.max(2, degree / 2);
  const absX = Math.abs(x);
  const cutoff = 1 - Math.exp(-Math.pow(absX * kappa * 0.65, 2) * (scale / 6));
  if (absX < 1e-4) return 0;
  const raw = (1 / (kappa * x)) * cutoff;
  return Math.max(-1, Math.min(1, raw));
}

export function HamiltonianQsvtLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('trotter-vs-qubitization');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive sliders
  const [epsExp, setEpsExp] = useState<number>(4); // 10^-epsExp
  const [evoTime, setEvoTime] = useState<number>(20);
  const [polyMode, setPolyMode] = useState<PolyMode>('inversion');
  const [polyDeg, setPolyDeg] = useState<number>(15);
  const [kappa, setKappa] = useState<number>(4);
  const [physErrExp, setPhysErrExp] = useState<number>(3); // p = 10^-3
  const [numFactories, setNumFactories] = useState<number>(8);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.qsvt-anim-target',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, epsExp, polyMode, polyDeg, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const metrics = useMemo(() => {
    const eps = Math.pow(10, -epsExp);
    const alpha = 12; // illustrative 1-norm
    const commNorm = 4.0;
    const trotter1 = Math.ceil((commNorm * evoTime * evoTime) / (2 * eps));
    const trotter2 = Math.ceil(Math.pow((commNorm * Math.pow(evoTime, 3)) / eps, 0.5));
    const logTerm = Math.log(1 / eps) / Math.max(1, Math.log(Math.log(1 / eps) + 2));
    const qubitization = Math.ceil(alpha * evoTime + 3.5 * logTerm);

    const mcSamples = Math.ceil(1 / (eps * eps));
    const qaeQueries = Math.ceil(Math.PI / eps);

    // FTQC Sizing for FeMoco-scale workload N_T = 5e9
    const nT = 5e9;
    const pPhys = Math.pow(10, -physErrExp);
    const pTh = 0.01;
    const lambda = pTh / pPhys;
    const targetLogicalErr = 0.01 / nT; // ~2e-12
    const rawD = Math.ceil((2 * Math.log(0.1 / targetLogicalErr)) / Math.max(0.2, Math.log(lambda)) - 1);
    const d = Math.max(7, rawD % 2 === 0 ? rawD + 1 : rawD);
    const dataPatches = 120; // ~120 logical qubits for active-space chemistry
    const qubitsPerPatch = 2 * d * d - 1;
    const factoryQubitsEach = Math.round(14 * (2 * 13 * 13 - 1)); // ~4.7k phys qubits per 2-level factory
    const memQubits = dataPatches * qubitsPerPatch;
    const factoryQubits = numFactories * factoryQubitsEach;
    const totalPhysQubits = memQubits + factoryQubits;
    const cycleUs = 1.0;
    const tRatePerSec = (numFactories * 1e6) / (6 * d);
    const wallHours = nT / Math.max(1, tRatePerSec) / 3600;

    return {
      eps,
      trotter1,
      trotter2,
      qubitization,
      mcSamples,
      qaeQueries,
      d,
      memQubits,
      factoryQubits,
      totalPhysQubits,
      wallHours,
      cycleUs,
      lambda,
    };
  }, [epsExp, evoTime, physErrExp, numFactories]);

  // SVG plot curve for QSVT Polynomial mode
  const qsvtCurvePath = useMemo(() => {
    const pts: string[] = [];
    const nPts = 80;
    for (let i = 0; i <= nPts; i++) {
      const x = -1 + (2 * i) / nPts;
      let y = 0;
      if (polyMode === 'chebyshev') {
        y = chebyshevT(Math.min(21, polyDeg), x);
      } else if (polyMode === 'hamiltonian') {
        // cos(x * t_scaled) approx via Jacobi-Anger truncation
        const tVal = Math.max(2, polyDeg * 0.45);
        y = Math.cos(x * tVal);
      } else {
        y = approxInversionPoly(x, kappa, polyDeg);
      }
      const px = 44 + ((x + 1) / 2) * 332;
      const py = 104 - y * 68;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [polyMode, polyDeg, kappa]);

  const predictionMatched = prediction !== null && prediction === preset.correctId;

  return (
    <CustomLab
      title="Fault-Tolerant Algorithms Lab: Trotter, Qubitization, QSVT & T-Factories"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        {/* Prediction Prompt */}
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

        {/* Main 2-column Lab Body */}
        <div className="lab-grid-2">
          {/* Left: Interactive Visual & Controls */}
          <div className="panel-box" style={{ padding: '0.75rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={14} /> {preset.title}
            </div>

            {presetId === 'trotter-vs-qubitization' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Target ε = 10⁻{epsExp}:{' '}
                    <input
                      type="range"
                      min={1}
                      max={7}
                      value={epsExp}
                      onChange={(e) => setEpsExp(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </label>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Evolution time t = {evoTime}:{' '}
                    <input
                      type="range"
                      min={5}
                      max={50}
                      step={5}
                      value={evoTime}
                      onChange={(e) => setEvoTime(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </label>
                </div>

                <svg viewBox="0 0 420 184" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Log-scale query count comparison between 1st-order Trotter, 2nd-order Suzuki, and Qubitization">
                  <rect x="8" y="8" width="404" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.5" fontWeight="700" fill="var(--text)">
                    Oracle / Step Count (Log₁₀ Scale) at t = {evoTime}, ε = 10⁻{epsExp}
                  </text>
                  {[
                    { label: '1st-Order Trotter', val: metrics.trotter1, y: 46, color: 'var(--danger)' },
                    { label: '2nd-Order Suzuki', val: metrics.trotter2, y: 88, color: 'var(--warn)' },
                    { label: 'LCU / Qubitization', val: metrics.qubitization, y: 130, color: 'var(--ok)' },
                  ].map((row) => {
                    const logW = Math.min(1, Math.max(0.08, Math.log10(Math.max(10, row.val)) / 9)) * 230;
                    return (
                      <g key={row.label}>
                        <text x="20" y={row.y + 15} fontSize="8.8" fontWeight="700" fill="var(--text-secondary)">
                          {row.label}
                        </text>
                        <rect x="148" y={row.y + 2} width="246" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                        <rect x="148" y={row.y + 2} width={logW} height="20" rx="4" fill={row.color} fillOpacity="0.82" />
                        <text x="386" y={row.y + 16} textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {row.val.toLocaleString()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {presetId === 'qsvt-poly' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="step-pills">
                  <button type="button" className={`step-pill ${polyMode === 'inversion' ? 'active' : ''}`} onClick={() => setPolyMode('inversion')}>
                    Matrix Inv (1/κx)
                  </button>
                  <button type="button" className={`step-pill ${polyMode === 'hamiltonian' ? 'active' : ''}`} onClick={() => setPolyMode('hamiltonian')}>
                    Ham Sim cos(xt)
                  </button>
                  <button type="button" className={`step-pill ${polyMode === 'chebyshev' ? 'active' : ''}`} onClick={() => setPolyMode('chebyshev')}>
                    Chebyshev T_d(x)
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.78rem' }}>
                  <label style={{ flex: 1 }}>
                    Polynomial Degree d = {polyDeg}:
                    <input type="range" min={3} max={25} step={2} value={polyDeg} onChange={(e) => setPolyDeg(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  {polyMode === 'inversion' && (
                    <label style={{ flex: 1 }}>
                      Condition κ = {kappa}:
                      <input type="range" min={2} max={10} step={1} value={kappa} onChange={(e) => setKappa(Number(e.target.value))} style={{ width: '100%' }} />
                    </label>
                  )}
                </div>

                <svg viewBox="0 0 420 192" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="QSVT polynomial response P(x) on normalized singular values [-1, 1]">
                  <rect x="8" y="8" width="404" height="176" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <line x1="44" y1="104" x2="376" y2="104" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <line x1="210" y1="30" x2="210" y2="174" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <rect x="44" y="36" width="332" height="136" fill="none" stroke="var(--border)" />
                  <path d={qsvtCurvePath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
                  <text x="20" y="25" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    P(σ) bounded inside [-1, +1] · Query Cost = d = {polyDeg} calls to U_A
                  </text>
                  <text x="48" y="50" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">+1.0</text>
                  <text x="48" y="166" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">-1.0</text>
                  <text x="372" y="116" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">σ ∈ [-1, 1]</text>
                </svg>
              </div>
            )}

            {presetId === 'qae-heisenberg' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <label style={{ fontSize: '0.78rem' }}>
                  Target Estimation Error ε = 10⁻{epsExp}:
                  <input type="range" min={1} max={6} value={epsExp} onChange={(e) => setEpsExp(Number(e.target.value))} style={{ width: '100%' }} />
                </label>
                <svg viewBox="0 0 420 178" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Classical Monte Carlo O(1/eps^2) vs QAE O(1/eps) sample counts">
                  <rect x="8" y="8" width="404" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.5" fontWeight="700" fill="var(--text)">
                    Total Oracle Samples (Log₁₀ Scale) at ε = 10⁻{epsExp}
                  </text>
                  {[
                    { label: 'Classical MC O(1/ε²)', val: metrics.mcSamples, y: 54, color: 'var(--danger)' },
                    { label: 'Quantum QAE O(1/ε)', val: metrics.qaeQueries, y: 106, color: 'var(--ok)' },
                  ].map((row) => {
                    const logW = Math.min(1, Math.max(0.08, Math.log10(Math.max(10, row.val)) / 12)) * 228;
                    return (
                      <g key={row.label}>
                        <text x="20" y={row.y + 15} fontSize="8.8" fontWeight="700" fill="var(--text-secondary)">
                          {row.label}
                        </text>
                        <rect x="156" y={row.y + 2} width="240" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                        <rect x="156" y={row.y + 2} width={logW} height="22" rx="4" fill={row.color} fillOpacity="0.82" />
                        <text x="390" y={row.y + 17} textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {row.val.toLocaleString()}
                        </text>
                      </g>
                    );
                  })}
                  <text x="20" y="156" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Speedup factor: {(metrics.mcSamples / Math.max(1, metrics.qaeQueries)).toLocaleString(undefined, { maximumFractionDigits: 0 })}× fewer oracle calls
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'ftqc-factory' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Physical Error p = 10⁻{physErrExp} (Λ = {metrics.lambda}):
                    <input type="range" min={3} max={4} step={0.5} value={physErrExp} onChange={(e) => setPhysErrExp(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Parallel T-Factories = {numFactories}:
                    <input type="range" min={2} max={24} step={2} value={numFactories} onChange={(e) => setNumFactories(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <svg viewBox="0 0 420 176" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Physical qubit split between logical memory patches and T-gate distillation factories">
                  <rect x="8" y="8" width="404" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.3" fontWeight="700" fill="var(--text)">
                    FeMoco Budget (N_T = 5×10⁹, Code Distance d = {metrics.d})
                  </text>
                  {(() => {
                    const memFrac = metrics.memQubits / Math.max(1, metrics.totalPhysQubits);
                    const memW = Math.round(memFrac * 368);
                    const facW = 368 - memW;
                    return (
                      <g>
                        <rect x="26" y="48" width={memW} height="34" rx="4" fill="var(--accent)" fillOpacity="0.85" />
                        <rect x={26 + memW} y="48" width={facW} height="34" rx="4" fill="var(--purple)" fillOpacity="0.85" />
                        <text x="26" y="102" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                          Memory (120 patches): {metrics.memQubits.toLocaleString()} phys qubits
                        </text>
                        <text x="26" y="120" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
                          {numFactories} T-Factories: {metrics.factoryQubits.toLocaleString()} phys qubits
                        </text>
                        <text x="26" y="144" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          Total: {(metrics.totalPhysQubits / 1e6).toFixed(2)}M qubits · Est Runtime: {metrics.wallHours.toFixed(1)} hrs
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </div>
            )}
          </div>

          {/* Right: Diagnostic Readout & Step Explanation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box qsvt-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Quantitative Scaling Readout</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                <div>
                  <strong>Trotter 1st / 2nd Steps:</strong>{' '}
                  <span className="mono">{metrics.trotter1.toLocaleString()} / {metrics.trotter2.toLocaleString()}</span>
                </div>
                <div>
                  <strong>Qubitization Queries:</strong>{' '}
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>{metrics.qubitization.toLocaleString()}</span>
                </div>
                <div>
                  <strong>QAE vs. Monte Carlo (ε=10⁻{epsExp}):</strong>{' '}
                  <span className="mono">{metrics.qaeQueries.toLocaleString()} vs {metrics.mcSamples.toLocaleString()}</span>
                </div>
                <div>
                  <strong>FTQC Budget (d={metrics.d}):</strong>{' '}
                  <span className="mono">{(metrics.totalPhysQubits / 1e6).toFixed(2)}M phys · {metrics.wallHours.toFixed(1)} hr</span>
                </div>
              </div>
            </div>

            <div className="panel-box qsvt-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Step Explanation ({STEP_LABELS[step]})</div>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {preset.stepNotes[step]}
              </p>
            </div>

            {step === 3 && prediction !== null && (
              <div className={`lab-banner qsvt-anim-target ${predictionMatched ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
                  <CheckCircle2 size={16} />
                  <span>
                    Your Step-0 prediction was{' '}
                    <strong>{predictionMatched ? 'exact!' : 'revised by the asymptotic scaling trace.'}</strong>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
