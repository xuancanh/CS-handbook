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

type PresetId = 'sabre-routing' | 'zx-phase-gadgets' | 'kak-solovay-rs' | 'stim-pbc-compiler';
type TopologyId = 'line' | 'heavy-hex' | 'grid-2x3';
type TargetUnitaryId = 'cnot' | 'swap' | 'random-su4' | 'toffoli';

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
  'sabre-routing': {
    id: 'sabre-routing',
    shortLabel: '1. SABRE SWAP Routing',
    title: 'Topology Constraint: Logical All-to-All vs. Planar SWAP Routing & Fidelity Decay',
    question:
      'When mapping a 5-qubit QAOA/Toffoli workload onto a linear 1D chain instead of a 2D grid, why does circuit fidelity drop sharply even when total logical gate count stays fixed?',
    options: [
      {
        id: 'swap-3cx',
        label: 'Each inserted SWAP expands into 3 native CX/CZ gates, multiplying 2Q error and depth',
      },
      {
        id: 'swap-free',
        label: 'SWAP gates are transversal Clifford operations with zero physical error',
      },
      {
        id: 't-count-up',
        label: 'SWAP routing converts Clifford gates into non-Clifford T gates',
      },
      {
        id: 'tableau-blowup',
        label: 'Linear chains force O(2^n) classical tableau memory inside the fridge',
      },
    ],
    correctId: 'swap-3cx',
    stepNotes: [
      'Inspect the 5-qubit workload on Line vs. Heavy-Hex vs. 2x3 Grid. Predict how physical coupler degree and SABRE lookahead weight W change inserted SWAP count.',
      'On a 1D Line (degree <= 2), routing distant interactions forces multiple SWAPs (3 native 2Q gates each), inflating both 2Q error exposure and circuit depth.',
      'Increase SABRE lookahead weight W from 0.0 (myopic) to 0.5: choosing a SWAP that helps both the front layer F and upcoming gates E cuts total SWAPs!',
      'Staff rule: 2Q gate error (~0.3–1%) dominates NISQ failure. Bidirectional SABRE layout optimization + higher coupler connectivity directly preserves circuit fidelity.',
    ],
  },
  'zx-phase-gadgets': {
    id: 'zx-phase-gadgets',
    shortLabel: '2. ZX Phase Gadgets',
    title: 'ZX-Calculus Rewrite Pipeline: Spider Fusion, π-Copy & Phase-Gadget Merging',
    question:
      'When two QAOA/chemistry Pauli exponentials exp(-i theta1 Z0Z1Z2) and exp(-i theta2 Z0Z1Z2) share identical Pauli support, how does ZX-Calculus simplify the circuit?',
    options: [
      {
        id: 'doubles-cnots',
        label: 'It doubles the CNOT ladder to isolate each rotation on separate ancillas',
      },
      {
        id: 'fuses-gadget',
        label: 'Spider fusion + bialgebra collapses both gadgets into ONE phase node (theta1 + theta2) and cancels inner CNOTs',
      },
      {
        id: 'breaks-unitarity',
        label: 'It removes both phases completely, turning the circuit into Identity',
      },
      {
        id: 'needs-qram',
        label: 'It requires QRAM lookup to evaluate Z0Z1Z2 classically',
      },
    ],
    correctId: 'fuses-gadget',
    stepNotes: [
      'Start at Stage 0: two back-to-back ZZ(theta) parity rotations separated by single-qubit X/Z Cliffords appear as 4 CNOTs + 4 single-qubit gates.',
      'Stage 1 translates every CNOT and Z/X rotation into green (Z) and red (X) ZX spiders connected by wires.',
      'Stage 2 applies Spider Fusion and pi-copy rules, exposing two phase gadgets attached to the exact same qubit parity legs.',
      'Stage 3 merges the colliding phase gadgets into theta1 + theta2 and extracts a gflow-valid circuit with 50% fewer CNOTs!',
    ],
  },
  'kak-solovay-rs': {
    id: 'kak-solovay-rs',
    shortLabel: '3. KAK & Synthesis',
    title: 'Exact SU(4) Cartan/KAK Bounds & Solovay–Kitaev vs. Ross–Selinger T-Count',
    question:
      'To synthesize a single-qubit arbitrary Rz(theta) gate to fault-tolerant precision epsilon = 10^-6 in Clifford+T, how does Ross–Selinger (gridsynth) compare to classic Solovay–Kitaev?',
    options: [
      {
        id: 'sk-optimal',
        label: 'Solovay–Kitaev uses fewer T gates because O(log^3.97(1/eps)) beats log(1/eps)',
      },
      {
        id: 'kak-zero',
        label: 'Cartan KAK eliminates all T gates from arbitrary single-qubit rotations',
      },
      {
        id: 'rs-optimal',
        label: 'Ross–Selinger hits ~3*log2(1/eps) T gates (~60 T at 10^-6), orders of magnitude fewer than Solovay–Kitaev',
      },
      {
        id: 'both-exp',
        label: 'Both require O(1/eps) T gates to converge on the Bloch sphere',
      },
    ],
    correctId: 'rs-optimal',
    stepNotes: [
      'Pick a two-qubit target unitary (CNOT, SWAP, Random SU(4), or Toffoli) and sweep target precision epsilon = 10^-2 down to 10^-8.',
      'Notice the Cartan/KAK theorem: ANY arbitrary 2-qubit SU(4) unitary needs at most 3 CNOTs (SWAP hits the 3-CNOT ceiling; Toffoli 3-qubit decomposes to 6 CNOTs + 7 T).',
      'For continuous Rz(theta) angles, classic Solovay–Kitaev O(log^3.97(1/eps)) explodes past thousands of T gates at eps = 10^-6, whereas Ross–Selinger stays linear in log2(1/eps)!',
      'Production FTQC compilers (Qiskit gridsynth / TKET / Newsynth) always use algebraic number-ring synthesis (Ross–Selinger) to protect magic-state T-factory budgets.',
    ],
  },
  'stim-pbc-compiler': {
    id: 'stim-pbc-compiler',
    shortLabel: '4. Stim & Lattice PBC',
    title: 'Clifford Tableau (O(n^2) in Stim) & Fault-Tolerant Pauli-Based Compilation',
    question:
      'Why can Stim simulate and verify a 1,000-qubit surface-code syndrome extraction circuit in milliseconds while a statevector simulator hits an impossible RAM wall?',
    options: [
      {
        id: 'tableau-poly',
        label: 'Stabilizer tableaus track 2n Pauli generators in O(n^2) bits (~250 KB for n=1000) instead of 2^n complex amplitudes',
      },
      {
        id: 'drops-entanglement',
        label: 'Stim ignores all CNOT entanglement and treats every qubit as a product state',
      },
      {
        id: 'pbc-no-t',
        label: 'Pauli-Based Computation converts all T gates into classical XORs without distillation',
      },
      {
        id: 'uses-gpu-2n',
        label: 'Stim compresses 2^1000 amplitudes inside GPU L1 cache via floating-point truncation',
      },
    ],
    correctId: 'tableau-poly',
    stepNotes: [
      'Sweep logical qubit count n from 4 up to 1,024 and compare 2^n statevector memory against a bit-packed 2n x (2n+1) Clifford tableau.',
      'At n = 64 qubits, a complex statevector already exceeds 256 Exabytes of RAM, whereas the Gottesman–Knill tableau needs barely 1 KB!',
      'In Fault-Tolerant Lattice-Surgery compilation (Litinski PBC), all Clifford gates are commuted out into the tableau/frame, leaving only sequential multi-qubit Pauli measurements M_PP.',
      'Each non-Clifford T gate becomes one pi/8 Pauli rotation consuming one distilled |T> magic state along routed lattice-surgery patch corridors.',
    ],
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Baseline Model',
  '2. Parameter Sweep',
  '3. Compiler Takeaway',
] as const;

export function QuantumCompilerZxLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('sabre-routing');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1: SABRE controls
  const [topology, setTopology] = useState<TopologyId>('line');
  const [lookaheadW, setLookaheadW] = useState<number>(0.5);

  // Preset 2: ZX phase gadget stage
  const [zxStage, setZxStage] = useState<number>(0);

  // Preset 3: KAK & synthesis precision
  const [unitaryId, setUnitaryId] = useState<TargetUnitaryId>('random-su4');
  const [epsExp, setEpsExp] = useState<number>(6);

  // Preset 4: Stim & PBC scaling
  const [numQubits, setNumQubits] = useState<number>(64);
  const [tGateCount, setTGateCount] = useState<number>(12);

  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      const targets = rootRef.current.querySelectorAll('.comp-anim-target');
      gsap.fromTo(
        targets,
        { opacity: 0.35, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { scope: rootRef, dependencies: [presetId, step, topology, zxStage, unitaryId, numQubits] }
  );

  const sabreMetrics = useMemo(() => {
    const baseSwaps = topology === 'line' ? 5 : topology === 'heavy-hex' ? 3 : 1;
    const lookaheadSaved = lookaheadW >= 0.4 ? (topology === 'line' ? 2 : 1) : 0;
    const swaps = Math.max(0, baseSwaps - lookaheadSaved);
    const logical2Q = 6;
    const total2Q = logical2Q + swaps * 3;
    const depth = (topology === 'line' ? 11 : topology === 'heavy-hex' ? 8 : 6) - lookaheadSaved * 2;
    const eps2Q = 0.006; // 0.6% 2Q gate error
    const estFidelity = Math.pow(1 - eps2Q, total2Q) * Math.exp(-depth / 120);
    return { swaps, total2Q, depth, estFidelity };
  }, [topology, lookaheadW]);

  const zxMetrics = useMemo(() => {
    if (zxStage === 0) return { cnots: 4, rot1Q: 4, spiders: 12, label: 'Unoptimized Circuit (2 ZZ Gadgets)' };
    if (zxStage === 1) return { cnots: 4, rot1Q: 4, spiders: 12, label: 'Translated to Z/X ZX-Spiders' };
    if (zxStage === 2) return { cnots: 2, rot1Q: 3, spiders: 7, label: 'Spider Fusion + π-Copy Applied' };
    return { cnots: 2, rot1Q: 1, spiders: 4, label: 'Merged Phase Gadget + gflow Extracted' };
  }, [zxStage]);

  const synthMetrics = useMemo(() => {
    const log2InvEps = epsExp * Math.log2(10);
    const rsT = Math.ceil(3.02 * log2InvEps + 1.5);
    const skClassicT = Math.ceil(1.8 * Math.pow(log2InvEps, 3.1));
    const skFastT = Math.ceil(2.4 * Math.pow(log2InvEps, 1.44));
    const kakCnots =
      unitaryId === 'cnot' ? 1 : unitaryId === 'swap' ? 3 : unitaryId === 'random-su4' ? 3 : 6;
    const kakLabel =
      unitaryId === 'toffoli'
        ? '3-Qubit CCX: 6 CNOTs + 7 T (or 4 T w/ meas)'
        : `SU(4) Weyl Chamber: <= 3 CNOTs (exact: ${kakCnots})`;
    return { rsT, skClassicT, skFastT, kakCnots, kakLabel };
  }, [unitaryId, epsExp]);

  const stimMetrics = useMemo(() => {
    const tableauBits = 2 * numQubits * (2 * numQubits + 1);
    const tableauBytes = Math.ceil(tableauBits / 8);
    const statevecLog10Bytes = numQubits * Math.log10(2) + Math.log10(16);
    const gateBasedCycles = tGateCount * 18;
    const pbcCycles = tGateCount * 6; // Commuted Cliffords leave ~1 M_PP per T
    return { tableauBytes, statevecLog10Bytes, gateBasedCycles, pbcCycles };
  }, [numQubits, tGateCount]);

  const handleSelectPreset = (nextId: PresetId) => {
    setPresetId(nextId);
    setStep(0);
    setPrediction(null);
  };

  const predictionMatched = prediction === preset.correctId;

  return (
    <CustomLab
      title="Interactive Lab: Quantum Compilation, SABRE Routing, ZX-Calculus & Stim Tableaus"
      badge="POE Workbench"
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {/* Preset Selector */}
        <div className="step-pills" style={{ flexWrap: 'wrap' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => handleSelectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Stepper Bar */}
        <div
          className="panel-box"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6rem',
            padding: '0.55rem 0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem', fontWeight: 700 }}>
            <Cpu size={15} style={{ color: 'var(--accent)' }} />
            <span>{preset.title}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              type="button"
              className="step-btn"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="slide-counter">{STEP_LABELS[step]}</span>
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
              title="Reset Lab Step"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* Step 0: Prediction Prompt */}
        {step === 0 && (
          <div className="panel-box comp-anim-target" style={{ padding: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.45rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)' }} />
              <span>Step 0 — Predict Before Running:</span>
            </div>
            <p style={{ margin: '0 0 0.55rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
              {preset.question}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.45rem' }}>
              {preset.options.map((opt) => {
                const chosen = prediction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${chosen ? 'active' : ''}`}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 0.65rem',
                      borderColor: chosen ? 'var(--accent)' : undefined,
                      background: chosen ? 'var(--accent-soft)' : undefined,
                    }}
                    onClick={() => {
                      setPrediction(opt.id);
                      setStep(1);
                    }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Simulation Canvas + Readout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '0.8rem',
            alignItems: 'stretch',
          }}
        >
          {/* Left: Interactive Canvas */}
          <div className="panel-box comp-anim-target" style={{ padding: '0.75rem', minWidth: 0 }}>
            {presetId === 'sabre-routing' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['line', '1D Line (deg ≤ 2)'],
                      ['heavy-hex', 'Heavy-Hex (deg 2–3)'],
                      ['grid-2x3', '2×3 Planar Grid'],
                    ] as const
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-pill ${topology === id ? 'active' : ''}`}
                      onClick={() => setTopology(id)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <label style={{ fontSize: '0.78rem' }}>
                  SABRE Lookahead Weight W = {lookaheadW.toFixed(1)} (0.0 = Myopic, 0.5+ = Extended Set E):
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={lookaheadW}
                    onChange={(e) => setLookaheadW(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>

                <svg viewBox="0 0 420 176" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Coupling graph topology and SABRE SWAP overhead">
                  <rect x="6" y="6" width="408" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="25" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    Physical Coupling Graph &amp; Inserted SWAPs ({sabreMetrics.swaps} SWAP = {sabreMetrics.swaps * 3} extra 2Q gates)
                  </text>

                  {topology === 'line' && (
                    <g>
                      {[0, 1, 2, 3].map((i) => (
                        <line key={i} x1={55 + i * 76} y1={72} x2={55 + (i + 1) * 76} y2={72} stroke="var(--border-strong)" strokeWidth="2.4" />
                      ))}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <g key={i}>
                          <circle cx={55 + i * 76} cy={72} r="17" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                          <text x={55 + i * 76} y={76} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                            q{i}
                          </text>
                        </g>
                      ))}
                      <path d="M 55 50 Q 207 24 359 50" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
                      <text x="207" y="42" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
                        Long-range CX(q0,q4) requires {sabreMetrics.swaps} SWAPs!
                      </text>
                    </g>
                  )}

                  {topology === 'heavy-hex' && (
                    <g>
                      <line x1="90" y1="62" x2="170" y2="62" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="170" y1="62" x2="250" y2="62" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="170" y1="62" x2="170" y2="114" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="250" y1="62" x2="330" y2="62" stroke="var(--border-strong)" strokeWidth="2.4" />
                      {[
                        { x: 90, y: 62, lbl: 'q0' },
                        { x: 170, y: 62, lbl: 'q1' },
                        { x: 250, y: 62, lbl: 'q2' },
                        { x: 330, y: 62, lbl: 'q3' },
                        { x: 170, y: 114, lbl: 'q4' },
                      ].map((n) => (
                        <g key={n.lbl}>
                          <circle cx={n.x} cy={n.y} r="15" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
                          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                            {n.lbl}
                          </text>
                        </g>
                      ))}
                      <text x="290" y="108" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                        T-junction cuts max diameter (deg 2–3)
                      </text>
                    </g>
                  )}

                  {topology === 'grid-2x3' && (
                    <g>
                      <line x1="110" y1="54" x2="210" y2="54" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="210" y1="54" x2="310" y2="54" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="110" y1="108" x2="210" y2="108" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="210" y1="108" x2="310" y2="108" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="110" y1="54" x2="110" y2="108" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="210" y1="54" x2="210" y2="108" stroke="var(--border-strong)" strokeWidth="2.4" />
                      <line x1="310" y1="54" x2="310" y2="108" stroke="var(--border-strong)" strokeWidth="2.4" />
                      {[
                        { x: 110, y: 54, lbl: 'q0' },
                        { x: 210, y: 54, lbl: 'q1' },
                        { x: 310, y: 54, lbl: 'q2' },
                        { x: 110, y: 108, lbl: 'q3' },
                        { x: 210, y: 108, lbl: 'q4' },
                        { x: 310, y: 108, lbl: 'anc', muted: true },
                      ].map((n) => (
                        <g key={n.lbl}>
                          <circle
                            cx={n.x}
                            cy={n.y}
                            r="15"
                            fill={n.muted ? 'var(--bg-elevated)' : 'var(--ok-soft)'}
                            stroke={n.muted ? 'var(--border-strong)' : 'var(--ok)'}
                            strokeWidth="1.8"
                          />
                          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                            {n.lbl}
                          </text>
                        </g>
                      ))}
                    </g>
                  )}

                  {/* Fidelity Bar */}
                  <rect x="20" y="138" width="380" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect
                    x="20"
                    y="138"
                    width={Math.max(16, Math.round(sabreMetrics.estFidelity * 380))}
                    height="18"
                    rx="4"
                    fill={sabreMetrics.estFidelity > 0.85 ? 'var(--ok)' : sabreMetrics.estFidelity > 0.78 ? 'var(--warn)' : 'var(--danger)'}
                    fillOpacity="0.82"
                  />
                  <text x="210" y="150.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Est. Circuit Fidelity: {(sabreMetrics.estFidelity * 100).toFixed(1)}% ({sabreMetrics.total2Q} total 2Q gates)
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'zx-phase-gadgets' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {[0, 1, 2, 3].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`step-pill ${zxStage === st ? 'active' : ''}`}
                      onClick={() => setZxStage(st)}
                    >
                      Stage {st}
                    </button>
                  ))}
                </div>

                <svg viewBox="0 0 420 176" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="ZX-Calculus phase gadget fusion and CNOT cancellation">
                  <rect x="6" y="6" width="408" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="25" fontSize="9.1" fontWeight="700" fill="var(--text)">
                    {zxMetrics.label}
                  </text>

                  {/* 3 horizontal wires */}
                  {[58, 96, 134].map((y, idx) => (
                    <g key={y}>
                      <text x="20" y={y + 3} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        q{idx}
                      </text>
                      <line x1="44" y1={y} x2="394" y2={y} stroke="var(--border-strong)" strokeWidth="1.6" />
                    </g>
                  ))}

                  {zxStage <= 1 && (
                    <g>
                      {/* Gadget 1 */}
                      <line x1="94" y1="58" x2="94" y2="96" stroke="var(--accent)" strokeWidth="2" />
                      <circle cx="94" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                      <circle cx="94" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                      <rect x="122" y="84" width="38" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
                      <text x="141" y="99" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        Rz(θ₁)
                      </text>
                      <line x1="184" y1="58" x2="184" y2="96" stroke="var(--accent)" strokeWidth="2" />
                      <circle cx="184" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                      <circle cx="184" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />

                      {/* Gadget 2 */}
                      <line x1="252" y1="58" x2="252" y2="96" stroke="var(--accent)" strokeWidth="2" />
                      <circle cx="252" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                      <circle cx="252" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                      <rect x="280" y="84" width="38" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
                      <text x="299" y="99" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        Rz(θ₂)
                      </text>
                      <line x1="342" y1="58" x2="342" y2="96" stroke="var(--accent)" strokeWidth="2" />
                      <circle cx="342" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                      <circle cx="342" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                    </g>
                  )}

                  {zxStage === 2 && (
                    <g>
                      <circle cx="148" cy="58" r="8" fill="var(--ok)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="1.8" />
                      <circle cx="148" cy="96" r="8" fill="var(--ok)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="1.8" />
                      <line x1="148" y1="58" x2="176" y2="120" stroke="var(--border-strong)" strokeWidth="1.6" />
                      <line x1="148" y1="96" x2="176" y2="120" stroke="var(--border-strong)" strokeWidth="1.6" />
                      <circle cx="176" cy="120" r="8" fill="var(--danger)" fillOpacity="0.3" stroke="var(--danger)" strokeWidth="1.8" />
                      <line x1="176" y1="120" x2="220" y2="120" stroke="var(--border-strong)" strokeWidth="1.6" />
                      <circle cx="220" cy="120" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                      <text x="220" y="123" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        θ₁+θ₂
                      </text>
                      <text x="260" y="76" fontSize="8.2" fill="var(--ok)" fontWeight="700">
                        Inner CX·CX fused &amp; canceled!
                      </text>
                    </g>
                  )}

                  {zxStage === 3 && (
                    <g>
                      <line x1="130" y1="58" x2="130" y2="96" stroke="var(--accent)" strokeWidth="2.2" />
                      <circle cx="130" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                      <circle cx="130" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
                      <rect x="174" y="83" width="66" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                      <text x="207" y="99" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        Rz(θ₁+θ₂)
                      </text>
                      <line x1="278" y1="58" x2="278" y2="96" stroke="var(--accent)" strokeWidth="2.2" />
                      <circle cx="278" cy="58" r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                      <circle cx="278" cy="96" r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
                      <text x="210" y="156" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
                        Extracted via gflow: 4 → 2 CNOTs (-50% 2Q cost)!
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            )}

            {presetId === 'kak-solovay-rs' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {(
                    [
                      ['cnot', 'CNOT (1 CX)'],
                      ['swap', 'SWAP (3 CX)'],
                      ['random-su4', 'Arbitrary SU(4)'],
                      ['toffoli', 'Toffoli CCX'],
                    ] as const
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      className={`step-pill ${unitaryId === id ? 'active' : ''}`}
                      onClick={() => setUnitaryId(id)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <label style={{ fontSize: '0.78rem' }}>
                  Single-Qubit Synthesis Precision ε = 10⁻{epsExp}:
                  <input
                    type="range"
                    min={2}
                    max={8}
                    value={epsExp}
                    onChange={(e) => setEpsExp(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>

                <svg viewBox="0 0 420 162" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Solovay-Kitaev vs Ross-Selinger T-count comparison">
                  <rect x="6" y="6" width="408" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="25" fontSize="9.1" fontWeight="700" fill="var(--text)">
                    1Q Angle Synthesis T-Count (Log₁₀ Scale) at ε = 10⁻{epsExp}
                  </text>
                  {[
                    { label: 'Ross–Selinger (~3 log₂ 1/ε)', val: synthMetrics.rsT, y: 44, color: 'var(--ok)' },
                    { label: 'Fast SK (c ≈ 1.44)', val: synthMetrics.skFastT, y: 80, color: 'var(--accent)' },
                    { label: 'Classic SK (c ≈ 3.1–3.97)', val: synthMetrics.skClassicT, y: 116, color: 'var(--danger)' },
                  ].map((row) => {
                    const barW = Math.min(1, Math.max(0.08, Math.log10(Math.max(10, row.val)) / 5.5)) * 212;
                    return (
                      <g key={row.label}>
                        <text x="18" y={row.y + 15} fontSize="8" fontWeight="700" fill="var(--text-secondary)">
                          {row.label}
                        </text>
                        <rect x="176" y={row.y + 2} width="224" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                        <rect x="176" y={row.y + 2} width={barW} height="20" rx="4" fill={row.color} fillOpacity="0.82" />
                        <text x="394" y={row.y + 16} textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {row.val.toLocaleString()} T
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {presetId === 'stim-pbc-compiler' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Qubits n = {numQubits}:
                    <input
                      type="range"
                      min={4}
                      max={1024}
                      step={4}
                      value={numQubits}
                      onChange={(e) => setNumQubits(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </label>
                  <label style={{ flex: 1, minWidth: 140 }}>
                    Logical T Gates = {tGateCount}:
                    <input
                      type="range"
                      min={4}
                      max={40}
                      step={2}
                      value={tGateCount}
                      onChange={(e) => setTGateCount(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />
                  </label>
                </div>

                <svg viewBox="0 0 420 162" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Stim O(n^2) Clifford tableau vs 2^n statevector RAM and PBC cycles">
                  <rect x="6" y="6" width="408" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="25" fontSize="9.1" fontWeight="700" fill="var(--text)">
                    Stim Clifford Tableau vs. Statevector RAM &amp; Lattice PBC
                  </text>
                  <rect x="20" y="42" width="380" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
                  <text x="32" y="60" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Stim Tableau [X | Z | r]: {(stimMetrics.tableauBytes / 1024).toFixed(2)} KB (O(n²))
                  </text>
                  <text x="32" y="76" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
                    Statevector ℂ^(2ⁿ): ~10^{stimMetrics.statevecLog10Bytes.toFixed(1)} Bytes (impossible!)
                  </text>
                  <rect x="20" y="98" width="380" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
                  <text x="32" y="116" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Gate-Based Logical Depth: {stimMetrics.gateBasedCycles} QEC cycles
                  </text>
                  <text x="32" y="132" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Litinski PBC (Clifford-eliminated): {stimMetrics.pbcCycles} QEC cycles
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* Right: Live Compiler Readout & Explanation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
            <div className="panel-box comp-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Compiler Telemetry Readout</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                <div>
                  <strong>SABRE ({topology}, W={lookaheadW.toFixed(1)}):</strong>{' '}
                  <span className="mono">
                    {sabreMetrics.swaps} SWAPs · {sabreMetrics.total2Q} 2Q gates · {(sabreMetrics.estFidelity * 100).toFixed(1)}% F
                  </span>
                </div>
                <div>
                  <strong>ZX Phase-Gadget Stage {zxStage}:</strong>{' '}
                  <span className="mono">
                    {zxMetrics.cnots} CNOTs · {zxMetrics.rot1Q} 1Q · {zxMetrics.spiders} spiders
                  </span>
                </div>
                <div>
                  <strong>Synthesis (ε=10⁻{epsExp}):</strong>{' '}
                  <span className="mono">
                    RS={synthMetrics.rsT} T vs. SK={synthMetrics.skClassicT.toLocaleString()} T
                  </span>
                </div>
                <div>
                  <strong>KAK / Unitary Bound:</strong>{' '}
                  <span className="mono">{synthMetrics.kakLabel}</span>
                </div>
              </div>
            </div>

            <div className="panel-box comp-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Step Explanation ({STEP_LABELS[step]})</div>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {preset.stepNotes[step]}
              </p>
            </div>

            {step === 3 && prediction !== null && (
              <div className={`lab-banner comp-anim-target ${predictionMatched ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
                  <CheckCircle2 size={16} />
                  <span>
                    Your Step-0 prediction was{' '}
                    <strong>{predictionMatched ? 'exact!' : 'updated by the compiler trace.'}</strong>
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
