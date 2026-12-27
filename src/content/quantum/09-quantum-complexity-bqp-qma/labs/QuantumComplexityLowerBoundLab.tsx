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
  Scale,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'poly-method' | 'forrelation-query' | 'xeb-spoofing' | 'quadratic-breakeven';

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
  'poly-method': {
    id: 'poly-method',
    shortLabel: '1. Polynomial Method Ω(√N)',
    title: 'Beals et al. Polynomial Method: Degree 2T vs. Unstructured Search N',
    question:
      'For N = 64 unstructured database items, a quantum algorithm makes T queries (so its symmetrized acceptance polynomial p(k) has degree ≤ 2T) with p(0) ≤ 1/3 and p(1) ≥ 2/3. Why can’t T = 2 solve OR?',
    options: [
      { id: 'deg', label: 'Degree 2T = 4 cannot climb from 0 to ≥ 2/3 over [0,1] while staying in [0,1] on 1..64' },
      { id: 'shor', label: 'T = 2 is too small for the Quantum Fourier Transform to factor 64' },
      { id: 'holevo', label: 'Holevo’s bound caps 6 qubits at 6 queries' },
      { id: 'qma', label: 'Unstructured search is QMA-complete' },
    ],
    correctId: 'deg',
    stepNotes: [
      'Adjust database size N and quantum query count T below. Watch the Grover/Chebyshev polynomial amplitude curve on Hamming weight k ∈ [0, N]!',
      'At T = 2 (degree 2T = 4), Markov Brothers’ Inequality caps max slope |p′(x)| ≤ 2·(2T)²/N, preventing p(k) from jumping from p(0) ≤ 1/3 to p(1) ≥ 2/3 without blowing past 1 elsewhere!',
      'As T approaches (π/4)√N (e.g., T ≈ 6 for N = 64), degree 2T = 12 becomes steep enough to spike at k = 1 while oscillating gently inside [0, 1] across k = 2..N!',
      'Beals et al. (2001) proved this rigorously for ANY quantum circuit: T = Ω(√N) queries is an unbreakable mathematical lower bound.',
    ],
  },
  'forrelation-query': {
    id: 'forrelation-query',
    shortLabel: '2. Forrelation BQP ⊄ PH',
    title: 'Raz–Tal (2019) Forrelation: 1 Quantum Query vs. Exponential PH / AC⁰',
    question:
      'For Boolean functions f, g : {0,1}ⁿ → {±1}, the quantum circuit H⊗ⁿ · O_g · H⊗ⁿ · O_f · H⊗ⁿ|0ⁿ⟩ estimates Forrelation Φ_{f,g} in ONE query pair. Why can’t constant-depth PH circuits match it?',
    options: [
      { id: 'ac0', label: 'Constant-depth AC⁰ / PH circuits have exponentially low correlation with Fourier-Hadamard sums' },
      { id: 't-gate', label: 'Classical CPUs cannot multiply {+1, −1} signs' },
      { id: 'pspace', label: 'Forrelation lies outside PSPACE' },
      { id: 'no-cloning', label: 'AC⁰ gates violate No-Cloning' },
    ],
    correctId: 'ac0',
    stepNotes: [
      'Toggle whether (f, g) is a Fourier-correlated Forrelation pair vs. uniform random functions below. Predict the |0ⁿ⟩ interference peak!',
      'The first H⊗ⁿ prepares uniform superposition over x; O_f writes (−1)^f(x); the middle H⊗ⁿ computes the Walsh–Hadamard transform f̂(y) into the amplitudes!',
      'Applying O_g multiplies each amplitude by (−1)^g(y), and the final H⊗ⁿ sums Σ_y f̂(y)(−1)^g(y) directly onto |0ⁿ⟩—giving P(0ⁿ) = Φ²_{f,g} in 1 query!',
      'Raz & Tal (STOC 2019) proved every constant-depth polynomial-size AC⁰ circuit fails to distinguish Φ ≥ 1/√n from random—proving BQP^O ⊄ PH^O!',
    ],
  },
  'xeb-spoofing': {
    id: 'xeb-spoofing',
    shortLabel: '3. RCS & XEB Cliff',
    title: 'Random Circuit Sampling (RCS): Linear XEB Decay vs. Tensor-Network Spoofing',
    question:
      'On an n = 53–105 qubit Random Circuit Sampling experiment with 2-qubit gate error p = 0.5% and depth d = 20 cycles, what happens to Linear Cross-Entropy Benchmarking fidelity F_XEB ≈ (1 − p)^(2 n d / 2)?',
    options: [
      { id: 'stays1', label: 'F_XEB stays at 1.0 regardless of depth d' },
      { id: 'exp-decay', label: 'F_XEB decays exponentially as (1 − p)^{n·d}, risking classical spoofing if too low' },
      { id: 'poly-verify', label: 'XEB verifies output quality in O(n) time without knowing ideal probabilities' },
      { id: 'grover', label: 'XEB gives a √N speedup over tensor networks' },
    ],
    correctId: 'exp-decay',
    stepNotes: [
      'Adjust qubit count n, cycle depth d, and 2-qubit gate error p below. Watch F_XEB decay versus the classical tensor-network simulation wall!',
      'In shallow circuits (small d), tensor-network contraction (Pan–Zhang / GPU clusters) solves exact amplitudes classically; in noisy deep circuits, F_XEB drops toward 0.',
      'Between those walls sits the narrow RCS window: e.g. Google Willow (105q, p ≈ 0.14%, d = 32) holds measurable F_XEB where brute-force contraction is intractable, yet shallow spoofing cliffs demand strict gate-error discipline!',
      'Notice the catch: computing XEB itself requires exponential classical simulation on small/benchmark slices—motivating 2024–2026 Peaked Quantum Circuits with O(poly(n)) verification!',
    ],
  },
  'quadratic-breakeven': {
    id: 'quadratic-breakeven',
    shortLabel: '4. Babbush Quadratic Cliff',
    title: 'Staff Triage (Babbush et al. 2021): Why Quadratic Speedups Rarely Win Early FTQC',
    question:
      'Suppose a classical GPU evaluates 10¹⁰ oracle checks/sec, while an early FTQC Surface Code evaluates 10⁴ Toffoli oracle checks/sec (10⁶× slower clock). Roughly how large must N be before O(√N) beats O(N)?',
    options: [
      { id: 'n1e4', label: 'N ≈ 10⁴ items' },
      { id: 'n1e8', label: 'N ≈ 10⁸ items' },
      { id: 'n1e12', label: 'N > 10¹² items (days–months of runtime just to break even!)' },
      { id: 'always', label: 'Grover beats GPUs at every N ≥ 4' },
    ],
    correctId: 'n1e12',
    stepNotes: [
      'Tune classical throughput vs. FTQC logical Toffoli clock speed and problem size log₁₀(N) below. Predict the breakeven N!',
      'Because classical time is N / f_class and quantum Grover time is (π/4)√N / f_quant, breakeven occurs at √N ≈ f_class / f_quant ⇒ N ≈ (f_class / f_quant)²!',
      'With a 10⁶× clock penalty from QEC surface-code decoding and magic-state distillation, breakeven jumps to N ≈ 10¹²–10¹⁴—at which point both take weeks/months!',
      'Staff rule: prioritize superpolynomial/exponential quantum speedups (Shor, QSVT Hamiltonian simulation) for early FTQC; treat quadratic speedups skeptically unless oracle cost is huge and problem runs can tolerate days.',
    ],
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Baseline Regime',
  '2. Parameter Sweep',
  '3. Triage Verdict',
] as const;

export function QuantumComplexityLowerBoundLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('poly-method');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive sliders
  const [dbSizeN, setDbSizeN] = useState<number>(64);
  const [queriesT, setQueriesT] = useState<number>(3);
  const [forrCorrelated, setForrCorrelated] = useState<boolean>(true);
  const [rcsQubits, setRcsQubits] = useState<number>(70);
  const [rcsDepth, setRcsDepth] = useState<number>(20);
  const [rcsErrPct, setRcsErrPct] = useState<number>(0.3);
  const [logN, setLogN] = useState<number>(12);
  const [ftqcRateExp, setFtqcRateExp] = useState<number>(4); // 10^4 checks/s

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.cmp-anim-target',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, queriesT, forrCorrelated, rcsQubits, logN, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const sim = useMemo(() => {
    // 1. Grover / Polynomial method exact success prob at T queries
    const theta = Math.asin(1 / Math.sqrt(dbSizeN));
    const groverSuccess = Math.pow(Math.sin((2 * queriesT + 1) * theta), 2);
    const minGroverT = Math.round((Math.PI / 4) * Math.sqrt(dbSizeN));
    const polyDegree = 2 * queriesT;
    const maxMarkovSlope = (2 * polyDegree * polyDegree) / dbSizeN;

    // 2. Forrelation
    const forrProb0 = forrCorrelated ? 0.56 : 0.0625; // n=4 random 1/16 vs correlated

    // 3. XEB
    const pGate = rcsErrPct / 100;
    const total2QGates = (rcsQubits * rcsDepth) / 2;
    const xebFidelity = Math.exp(-pGate * total2QGates);
    const tnCostLog10 = Math.min(30, rcsQubits * 0.31 + rcsDepth * 0.25); // illustrative exponential cliff

    // 4. Babbush Breakeven
    const fClass = 1e10; // 10^10 checks/sec classical GPU
    const fQuant = Math.pow(10, ftqcRateExp);
    const N = Math.pow(10, logN);
    const tClassSec = N / fClass;
    const tQuantSec = ((Math.PI / 4) * Math.sqrt(N)) / fQuant;
    const breakevenN = Math.pow(fClass / fQuant, 2);

    return {
      groverSuccess,
      minGroverT,
      polyDegree,
      maxMarkovSlope,
      forrProb0,
      xebFidelity,
      tnCostLog10,
      tClassSec,
      tQuantSec,
      breakevenN,
    };
  }, [dbSizeN, queriesT, forrCorrelated, rcsQubits, rcsDepth, rcsErrPct, logN, ftqcRateExp]);

  // SVG polynomial visualization for Preset 1
  const polyCurvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const kFrac = i / steps; // 0 to 1 representing k/N
      const theta = Math.asin(Math.sqrt(Math.max(0, kFrac)));
      const y = Math.pow(Math.sin((2 * queriesT + 1) * theta), 2);
      const px = 38 + kFrac * 344;
      const py = 148 - y * 102;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [queriesT]);

  const predictionMatched = prediction !== null && prediction === preset.correctId;

  return (
    <CustomLab
      title="Quantum Complexity Lab: Polynomial Method, Forrelation, XEB & Breakeven Triage"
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

        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.75rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Scale size={14} /> {preset.title}
            </div>

            {presetId === 'poly-method' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.77rem' }}>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Database N = {dbSizeN}:
                    <input type="range" min={16} max={256} step={16} value={dbSizeN} onChange={(e) => setDbSizeN(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Queries T = {queriesT} (deg ≤ {sim.polyDegree}):
                    <input type="range" min={1} max={14} step={1} value={queriesT} onChange={(e) => setQueriesT(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <svg viewBox="0 0 420 176" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Degree-2T acceptance polynomial versus k/N">
                  <rect x="8" y="8" width="404" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="26" fontSize="9.1" fontWeight="700" fill="var(--text)">
                    P_accept(k=1) = {(sim.groverSuccess * 100).toFixed(1)}% (Need ≥ 66.7% · Opt T ≈ {sim.minGroverT})
                  </text>
                  <rect x="38" y="44" width="344" height="104" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <line x1="38" y1={148 - 0.667 * 102} x2="382" y2={148 - 0.667 * 102} stroke="var(--ok)" strokeDasharray="4 3" strokeWidth="1.3" />
                  <path d={polyCurvePath} fill="none" stroke="var(--accent)" strokeWidth="2.3" />
                  <circle cx={38 + (1 / dbSizeN) * 344} cy={148 - sim.groverSuccess * 102} r="4.5" fill={sim.groverSuccess >= 0.667 ? 'var(--ok)' : 'var(--danger)'} />
                  <text x="42" y="162" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    k = 1 / {dbSizeN} · Max Markov Slope ≈ {sim.maxMarkovSlope.toFixed(2)}
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'forrelation-query' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="step-pills">
                  <button type="button" className={`step-pill ${forrCorrelated ? 'active' : ''}`} onClick={() => setForrCorrelated(true)}>
                    Forrelated Pair (f ≈ ĝ)
                  </button>
                  <button type="button" className={`step-pill ${!forrCorrelated ? 'active' : ''}`} onClick={() => setForrCorrelated(false)}>
                    Independent Random Pair
                  </button>
                </div>
                <svg viewBox="0 0 420 172" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="1-query Forrelation interference amplitude on |0^n> versus random AC0 ceiling">
                  <rect x="8" y="8" width="404" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    1-Query Circuit: H⊗ⁿ · O_g · H⊗ⁿ · O_f · H⊗ⁿ |0ⁿ⟩
                  </text>
                  {[
                    { label: 'BQP P(|0ⁿ⟩) [1 query]', val: sim.forrProb0, y: 48, color: forrCorrelated ? 'var(--ok)' : 'var(--warn)' },
                    { label: 'AC⁰ / PH (depth d) advantage', val: 0.04, y: 94, color: 'var(--danger)' },
                  ].map((r) => (
                    <g key={r.label}>
                      <text x="20" y={r.y + 15} fontSize="8.5" fontWeight="700" fill="var(--text-secondary)">{r.label}</text>
                      <rect x="178" y={r.y + 2} width="216" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect x="178" y={r.y + 2} width={Math.max(8, Math.round(r.val * 216))} height="20" rx="4" fill={r.color} fillOpacity="0.82" />
                      <text x="388" y={r.y + 16} textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(r.val * 100).toFixed(1)}%
                      </text>
                    </g>
                  ))}
                  <text x="20" y="146" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
                    Raz–Tal (2019): 1 quantum query separates BQP^O from all of PH^O!
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'xeb-spoofing' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', fontSize: '0.76rem' }}>
                  <label style={{ flex: 1, minWidth: 110 }}>
                    Qubits n = {rcsQubits}:
                    <input type="range" min={30} max={105} step={5} value={rcsQubits} onChange={(e) => setRcsQubits(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 110 }}>
                    Depth d = {rcsDepth}:
                    <input type="range" min={8} max={32} step={2} value={rcsDepth} onChange={(e) => setRcsDepth(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 110 }}>
                    2Q Error = {rcsErrPct.toFixed(2)}%:
                    <input type="range" min={0.1} max={1.0} step={0.1} value={rcsErrPct} onChange={(e) => setRcsErrPct(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <svg viewBox="0 0 420 156" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="XEB fidelity vs tensor network classical difficulty">
                  <rect x="8" y="8" width="404" height="140" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    F_XEB ≈ {(sim.xebFidelity * 100).toFixed(3)}% · Tensor-Net FLOPs ~ 10^{sim.tnCostLog10.toFixed(1)}
                  </text>
                  <rect x="20" y="46" width="380" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect x="20" y="46" width={Math.max(4, Math.round(sim.xebFidelity * 380))} height="24" rx="4" fill={sim.xebFidelity > 0.002 ? 'var(--ok)' : 'var(--danger)'} fillOpacity="0.82" />
                  <text x="20" y="92" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={sim.xebFidelity > 0.002 && sim.tnCostLog10 > 18 ? 'var(--ok)' : 'var(--warn)'}>
                    {sim.tnCostLog10 <= 18
                      ? 'SPOOFABLE: Too small/shallow — classical GPU tensor network catches up!'
                      : sim.xebFidelity <= 0.002
                      ? 'NOISE CLIFF: F_XEB < 0.2% — signal buried in uniform noise / XEB spoofing!'
                      : 'RCS WINDOW: Hard for classical TN (>10¹⁸ FLOPs) & F_XEB detectable!'}
                  </text>
                  <text x="20" y="122" fontSize="8.2" fill="var(--text-muted)">
                    Warning: XEB verification still needs classical simulation on test slices; Peaked Circuits fix this!
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'quadratic-breakeven' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', fontSize: '0.77rem' }}>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Search Space N = 10^{logN}:
                    <input type="range" min={6} max={18} step={1} value={logN} onChange={(e) => setLogN(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    FTQC Rate = 10^{ftqcRateExp} oracle/s:
                    <input type="range" min={3} max={6} step={1} value={ftqcRateExp} onChange={(e) => setFtqcRateExp(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <svg viewBox="0 0 420 162" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Classical GPU vs FTQC Grover wall-clock runtime">
                  <rect x="8" y="8" width="404" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    Wall-Clock Time at N = 10^{logN} (Breakeven N ≈ {sim.breakevenN.toExponential(0)})
                  </text>
                  <text x="20" y="60" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Classical GPU (10¹⁰/s): {sim.tClassSec < 3600 ? `${sim.tClassSec.toFixed(1)} s` : `${(sim.tClassSec / 86400).toFixed(1)} days`}
                  </text>
                  <text x="20" y="86" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
                    FTQC Grover (10^{ftqcRateExp}/s): {sim.tQuantSec < 3600 ? `${sim.tQuantSec.toFixed(1)} s` : `${(sim.tQuantSec / 86400).toFixed(1)} days`}
                  </text>
                  <text x="20" y="122" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={sim.tQuantSec < sim.tClassSec ? 'var(--ok)' : 'var(--danger)'}>
                    {sim.tQuantSec < sim.tClassSec
                      ? `FTQC WINS (${(sim.tClassSec / sim.tQuantSec).toFixed(1)}× faster, but check days!)`
                      : `CLASSICAL WINS (${(sim.tQuantSec / sim.tClassSec).toFixed(1)}× faster — QEC clock too slow!)`}
                  </text>
                </svg>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box cmp-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Complexity Diagnostics</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                <div>
                  <strong>Poly Method (N={dbSizeN}, T={queriesT}):</strong>{' '}
                  <span className="mono">deg ≤ {sim.polyDegree} · P_max = {(sim.groverSuccess * 100).toFixed(1)}%</span>
                </div>
                <div>
                  <strong>Forrelation P(|0ⁿ⟩):</strong>{' '}
                  <span className="mono">{(sim.forrProb0 * 100).toFixed(1)}% (1 query vs exp AC⁰)</span>
                </div>
                <div>
                  <strong>RCS ({rcsQubits}q, d={rcsDepth}):</strong>{' '}
                  <span className="mono">F_XEB = {(sim.xebFidelity * 100).toFixed(2)}% · TN 10^{sim.tnCostLog10.toFixed(1)}</span>
                </div>
                <div>
                  <strong>Quadratic Breakeven:</strong>{' '}
                  <span className="mono">N_cross ≈ {sim.breakevenN.toExponential(0)}</span>
                </div>
              </div>
            </div>

            <div className="panel-box cmp-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Step Explanation ({STEP_LABELS[step]})</div>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {preset.stepNotes[step]}
              </p>
            </div>

            {step === 3 && prediction !== null && (
              <div className={`lab-banner cmp-anim-target ${predictionMatched ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
                  {predictionMatched ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  <span>
                    Your Step-0 prediction was{' '}
                    <strong>{predictionMatched ? 'spot-on!' : 'corrected by the complexity bounds.'}</strong>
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
