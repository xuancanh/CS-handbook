import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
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

type PresetId = 'qaoa-plateau' | 'zne-extrapolation' | 'modality-routing' | 'cryo-backlog';
type ModalityId = 'transmon' | 'trapped-ion' | 'neutral-atom' | 'photonic';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepNotes: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'qaoa-plateau': {
    id: 'qaoa-plateau',
    shortLabel: '1. QAOA & Barren Plateau',
    title: 'Variational Landscape: Trainable Shallow QAOA vs. Exponential Barren Plateau',
    question:
      'As we scale a deep unstructured ansatz from n = 4 to n = 20 qubits with S = 10,000 measurement shots per step, what happens to the parameter gradient relative to the shot-noise floor?',
    options: [
      { id: 'steeper', label: 'Gradients grow steeper with n, easing optimization' },
      { id: 'vanish', label: 'Gradient variance shrinks as O(2⁻ⁿ), drowning in 1/√S shot noise' },
      { id: 'constant', label: 'Gradient stays constant; only classical CPU time grows' },
      { id: 'zne-fixes', label: 'Zero-Noise Extrapolation removes barren plateaus completely' },
    ],
    correctOptionId: 'vanish',
    stepNotes: [
      'Inspect the variational cost curve E(γ) at n = 4 vs. n = 20 qubits. Toggle qubit count n below and predict whether gradient descent can still locate the minimum.',
      'Measuring landscape slopes: at n = 4, peak |∂E/∂γ| ≈ 0.42 is strong. At n = 20 (approximate 2-design), Var[∂E/∂γ] collapses by ~2⁻¹⁶ toward 10⁻⁶!',
      'Compare against the S = 10,000 shot-noise floor σ_shot ≈ 1/√S = 0.01: the true n = 20 signal lies 100× below sampling jitter, turning optimizer steps into a random walk.',
      'Barren Plateau Confirmed: avoiding exponential flatness requires shallow problem-inspired structure (e.g., low-depth QAOA, local cost functions, or warm starts) rather than blind deep circuits.',
    ],
  },
  'zne-extrapolation': {
    id: 'zne-extrapolation',
    shortLabel: '2. Zero-Noise Extrapolation',
    title: 'Quantum Error Mitigation (QEM): Zero-Noise Extrapolation (ZNE) Bias vs. Variance',
    question:
      'Unitary gate folding scales circuit noise to λ ∈ {1, 3, 5}, yielding ⟨Z₀Z₁⟩ = {0.68, 0.39, 0.22} (ideal = 0.90). What trade-off occurs when extrapolating back to λ = 0?',
    options: [
      { id: 'free-lunch', label: 'Exponential fit recovers 0.90 with zero extra shot variance' },
      { id: 'bias-var', label: 'Bias drops toward 0.90, but extrapolated shot variance amplifies strongly' },
      { id: 'linear-exact', label: 'Linear extrapolation through λ=1,3 is always exact' },
      { id: 'worse-bias', label: 'Folding makes the λ=0 estimate worse than raw λ=1' },
    ],
    correctOptionId: 'bias-var',
    stepNotes: [
      'Examine the raw unmitigated measurement at λ = 1 (0.680 vs. ideal 0.900) and the deliberately noise-amplified points at λ = 3 and λ = 5. Predict the bias-variance trade-off!',
      'Folding gates G → G(G†G)ᵏ amplifies depolarizing decay exponentially: E(λ) = 0.90 · e^(−0.28λ). Each point carries ±0.015 statistical shot error.',
      'Extrapolating to λ = 0: a straight line through (1, 3) under-shoots at 0.826, while Richardson / exponential fit recovers ~0.900—but multiplies variance by Σ cⱼ² ≈ 4.8×!',
      'Fundamental QEM Law: Zero-Noise Extrapolation (and Probabilistic Error Cancellation) trades classical sampling shots (higher variance) for lower noise bias—without correcting single-shot errors.',
    ],
  },
  'modality-routing': {
    id: 'modality-routing',
    shortLabel: '3. Modality Trade-Offs',
    title: 'Hardware Architecture Matrix: Speed vs. Fidelity vs. Connectivity (40-Qubit Dense QAOA)',
    question:
      'Running a dense 40-qubit all-to-all Max-Cut layer (780 two-qubit couplings), why can a 50 μs Trapped-Ion QCCD or Neutral-Atom array beat a 30 ns Superconducting Transmon chip in circuit fidelity?',
    options: [
      { id: 'swap-tax', label: '2D nearest-neighbor transmons pay a massive SWAP routing gate tax' },
      { id: 'faster-ions', label: 'Trapped ions actually have faster physical gates than transmons' },
      { id: 'no-decohere', label: 'Trapped ions have infinite T₂ coherence and zero readout error' },
      { id: 'photon-cryo', label: 'Only photonic chips require 15 mK dilution refrigerators' },
    ],
    correctOptionId: 'swap-tax',
    stepNotes: [
      'Compare the 4 physical hardware modalities on a dense 40-qubit Max-Cut graph requiring 780 logical two-qubit interactions. Predict which architectural bottleneck dominates.',
      'Connectivity Compilation: a 2D planar transmon grid (degree ≤ 4) must insert ~3,900 SWAP decompositions (~11,700 physical CNOTs!), whereas QCCD ions and Optical Tweezers route directly.',
      'Cumulative Error vs. Wall-Clock Time: Transmons finish 1 shot in ~45 μs but suffer ~99%+ circuit error; Trapped Ions take ~39 ms per shot yet retain >45% overall circuit fidelity!',
      'Staff Architect Takeaway: Never compare gate times in isolation! Match modality to workload: transmons excel at planar Surface Codes & high shot rates; ions/atoms win on dense non-local circuits & qLDPC.',
    ],
  },
  'cryo-backlog': {
    id: 'cryo-backlog',
    shortLabel: '4. <1 μs Syndrome Backlog',
    title: 'Real-Time Classical Control Plane: Surface Code Cycle Time vs. Decoder Latency',
    question:
      'A superconducting Surface Code runs syndrome rounds every 1.0 μs. If a CPU software MWPM decoder takes 2.4 μs per round during a 6-round T-gate block, what happens?',
    options: [
      { id: 'stays-flat', label: 'Qubit stays idle at zero error until the CPU finishes' },
      { id: 'backlog', label: 'Unprocessed syndrome data piles up exponentially (decoding backlog)' },
      { id: 'cpu-faster', label: 'Adding distance d makes CPU decoding faster than 1.0 μs' },
      { id: 'no-feedfwd', label: 'Non-Clifford T gates never need classical feedforward results' },
    ],
    correctOptionId: 'backlog',
    stepNotes: [
      'Inspect the 1.0 μs Surface Code cycle budget (measurement + ADC + decoder + conditional pulse). Predict what occurs when decoder latency exceeds 1.0 μs.',
      'Toggle below between Software CPU (2.4 μs/round) and FPGA Hardware Decoder (0.35 μs/round). Watch the syndrome backlog queue across 6 consecutive extraction rounds!',
      'On CPU, each 1.0 μs round leaves +1.7 μs of pending decode work; by the time T-gate magic-state feedforward is needed, logical qubits wait and decohere exponentially (Terhal backlog)!',
      'FPGA Cryocontrol Invariant: Real-time fault tolerance requires t_readout + t_decode + t_pulse < t_cycle (< 1 μs for transmons), achieved via pipelined FPGA Union-Find / Sparse Blossom.',
    ],
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Physical Signal',
  '2. Bottleneck Analysis',
  '3. Architecture Verdict',
] as const;

interface ModalitySpec {
  id: ModalityId;
  name: string;
  twoQNs: number;
  twoQLabel: string;
  fidelityPct: number;
  connectivity: string;
  routingOverhead: number; // multiplier on physical 2Q gates for dense 40q graph
  shotLatencyUs: number;
  cooling: string;
  tone: string;
}

const MODALITIES: Record<ModalityId, ModalitySpec> = {
  transmon: {
    id: 'transmon',
    name: 'Superconducting Transmon',
    twoQNs: 35,
    twoQLabel: '~35 ns',
    fidelityPct: 99.6,
    connectivity: '2D Grid / Heavy-Hex (Nearest-Neighbor)',
    routingOverhead: 5.2,
    shotLatencyUs: 48,
    cooling: '15 mK Dilution Fridge',
    tone: 'var(--accent)',
  },
  'trapped-ion': {
    id: 'trapped-ion',
    name: 'Trapped Ion (QCCD)',
    twoQNs: 50000,
    twoQLabel: '~50 μs',
    fidelityPct: 99.92,
    connectivity: 'All-to-All (RF Ion Shuttling)',
    routingOverhead: 1.0,
    shotLatencyUs: 39000,
    cooling: '4–10 K Cryo-Vacuum Trap',
    tone: 'var(--ok)',
  },
  'neutral-atom': {
    id: 'neutral-atom',
    name: 'Neutral Atom (Rydberg)',
    twoQNs: 400,
    twoQLabel: '~400 ns',
    fidelityPct: 99.5,
    connectivity: 'Reconfigurable (AOD Optical Tweezers)',
    routingOverhead: 1.15,
    shotLatencyUs: 2400,
    cooling: 'Room-Temp UHV + Laser Cooling',
    tone: 'var(--purple)',
  },
  photonic: {
    id: 'photonic',
    name: 'Photonic (FBQC)',
    twoQNs: 1,
    twoQLabel: '~1 ns clock',
    fidelityPct: 99.0,
    connectivity: 'Fiber Delay + Optical Switches',
    routingOverhead: 2.8,
    shotLatencyUs: 12,
    cooling: 'Room-Temp Optics + 1 K SNSPD',
    tone: 'var(--teal)',
  },
};

export function NisqHardwareModalitiesLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('qaoa-plateau');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive parameters per preset
  const [qubitCount, setQubitCount] = useState<4 | 12 | 20>(20);
  const [extrapMode, setExtrapolMode] = useState<'linear' | 'exponential'>('exponential');
  const [selectedModality, setSelectedModality] = useState<ModalityId>('trapped-ion');
  const [decoderEngine, setDecoderEngine] = useState<'cpu' | 'fpga'>('cpu');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.nhm-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [
        step,
        presetId,
        qubitCount,
        extrapMode,
        selectedModality,
        decoderEngine,
        reducedMotion,
      ],
    }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  // QAOA / Barren Plateau curves
  const plateauData = useMemo(() => {
    const pts: Array<{ gamma: number; e4: number; e12: number; e20: number }> = [];
    for (let i = 0; i <= 40; i++) {
      const g = (i / 40) * Math.PI;
      // n=4: strong periodic valley; n=12: damped; n=20: exponentially flattened 2^-n
      const e4 = -0.45 * Math.sin(2 * g) + 0.12 * Math.cos(4 * g);
      const e12 = -0.06 * Math.sin(2 * g) + 0.018 * Math.cos(5 * g);
      const e20 = -0.004 * Math.sin(2 * g) + 0.0015 * Math.cos(7 * g);
      pts.push({ gamma: g, e4, e12, e20 });
    }
    return pts;
  }, []);

  // ZNE points: E(lambda) = 0.90 * exp(-0.28 * lambda)
  const znePoints = useMemo(
    () => [
      { lambda: 1, val: 0.68, err: 0.015 },
      { lambda: 3, val: 0.388, err: 0.015 },
      { lambda: 5, val: 0.222, err: 0.015 },
    ],
    []
  );

  const zneEstimate = extrapMode === 'linear' ? 0.826 : 0.9;
  const zneVarMult = extrapMode === 'linear' ? '2.5×' : '4.8×';

  // Backlog trace over 6 surface code rounds (1.0 us per round)
  const backlogRounds = useMemo(() => {
    const tReadout = 0.25;
    const tDecode = decoderEngine === 'cpu' ? 2.4 : 0.35;
    const tPulse = 0.1;
    const cycleWork = tReadout + tDecode + tPulse;
    const cycleBudget = 1.0;
    const rows: Array<{ round: number; arrivalUs: number; finishUs: number; queueDepthUs: number }> = [];
    let workerFreeAt = 0;
    for (let r = 1; r <= 6; r++) {
      const arrivalUs = r * cycleBudget;
      const startUs = Math.max(arrivalUs, workerFreeAt);
      const finishUs = startUs + cycleWork;
      workerFreeAt = finishUs;
      rows.push({
        round: r,
        arrivalUs,
        finishUs,
        queueDepthUs: Math.max(0, finishUs - arrivalUs - cycleWork),
      });
    }
    return { cycleWork, rows };
  }, [decoderEngine]);

  const showSignal = step >= 1;
  const showAnalysis = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;

  return (
    <CustomLab
      title="NISQ Variational Landscapes, ZNE & Hardware Control Lab"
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

        {/* Step Pills + Contextual Control */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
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

          {presetId === 'qaoa-plateau' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Qubits n:
              </span>
              {([4, 12, 20] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`step-btn ${qubitCount === n ? 'active' : ''}`}
                  onClick={() => setQubitCount(n)}
                >
                  n = {n}
                </button>
              ))}
            </div>
          )}

          {presetId === 'zne-extrapolation' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Fit Model:
              </span>
              {(['linear', 'exponential'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${extrapMode === m ? 'active' : ''}`}
                  onClick={() => setExtrapolMode(m)}
                >
                  {m === 'linear' ? 'Linear (λ=1,3)' : 'Richardson / Exp'}
                </button>
              ))}
            </div>
          )}

          {presetId === 'modality-routing' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Focus:
              </span>
              {(Object.keys(MODALITIES) as ModalityId[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${selectedModality === m ? 'active' : ''}`}
                  onClick={() => setSelectedModality(m)}
                >
                  {MODALITIES[m].name.split(' ')[0]}
                </button>
              ))}
            </div>
          )}

          {presetId === 'cryo-backlog' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Decoder:
              </span>
              <button
                type="button"
                className={`step-btn ${decoderEngine === 'cpu' ? 'active' : ''}`}
                onClick={() => setDecoderEngine('cpu')}
              >
                CPU MWPM (2.4 μs)
              </button>
              <button
                type="button"
                className={`step-btn ${decoderEngine === 'fpga' ? 'active' : ''}`}
                onClick={() => setDecoderEngine('fpga')}
              >
                FPGA Union-Find (0.35 μs)
              </button>
            </div>
          )}
        </div>

        {/* Prediction Stem directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.45rem',
              marginBottom: '0.45rem',
              fontSize: '0.82rem',
            }}
          >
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

        {/* Interactive Stage */}
        {presetId === 'qaoa-plateau' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Activity size={14} /> Energy Landscape E(γ) Slice — Qubits n = {qubitCount}
              </div>
              <svg
                viewBox="0 0 420 220"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 420, margin: '0 auto' }}
                role="img"
                aria-label="Variational Quantum Eigensolver and QAOA cost landscape showing exponential flattening as qubit count increases from 4 to 20"
              >
                <rect x="44" y="18" width="356" height="162" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Zero baseline */}
                <line x1="44" y1="99" x2="400" y2="99" stroke="var(--border-strong)" strokeDasharray="3 3" />
                <text x="38" y="103" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0.0
                </text>
                <text x="38" y="34" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  +0.5
                </text>
                <text x="38" y="172" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  −0.5
                </text>

                {/* Shot-noise band (±0.015 scaled visibly when step >= 2) */}
                {showAnalysis && (
                  <g className="nhm-anim">
                    <rect x="44" y="92" width="356" height="14" fill="var(--danger-soft)" opacity="0.75" />
                    <text x="394" y="88" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      Shot-Noise Floor ±1/√S (S=10⁴)
                    </text>
                  </g>
                )}

                {/* Curve path */}
                <path
                  d={plateauData
                    .map((pt, idx) => {
                      const x = 44 + (pt.gamma / Math.PI) * 356;
                      const val = qubitCount === 4 ? pt.e4 : qubitCount === 12 ? pt.e12 : pt.e20;
                      const y = 99 - val * 145;
                      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke={qubitCount === 4 ? 'var(--ok)' : qubitCount === 12 ? 'var(--warn)' : 'var(--danger)'}
                  strokeWidth="2.6"
                />

                {/* Gradient tangent indicator at Step >= 1 */}
                {showSignal && (
                  <g className="nhm-anim">
                    <circle
                      cx={133}
                      cy={99 - (qubitCount === 4 ? -0.45 : qubitCount === 12 ? -0.06 : -0.004) * 145}
                      r="5"
                      fill="var(--accent)"
                    />
                    <text x="222" y="202" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                      Parameter γ ∈ [0, π] · Peak |∂E/∂γ| ≈{' '}
                      {qubitCount === 4 ? '0.42' : qubitCount === 12 ? '0.055' : '0.0038'}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Gradient Variance &amp; Shot-Budget Readout</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                <div>
                  <span className="kv-key">Ansatz Qubits (n)</span>
                  <span className="kv-val mono">{qubitCount} qubits (2-design depth)</span>
                </div>
                <div>
                  <span className="kv-key">Var[∂_γ ⟨H⟩] Scaling</span>
                  <span className="kv-val mono">
                    {showSignal
                      ? qubitCount === 4
                        ? '~1.8 × 10⁻¹ (Trainable)'
                        : qubitCount === 12
                        ? '~3.0 × 10⁻³ (Borderline)'
                        : '~1.4 × 10⁻⁵ (Barren Plateau)'
                      : 'Reveal at Step 1'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Shot-Noise Floor (S=10⁴)</span>
                  <span className="kv-val mono">
                    {showAnalysis ? 'σ_shot = 1/√S = 0.010' : 'Reveal at Step 2'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Shots Needed for SNR ≥ 3</span>
                  <span className="kv-val mono" style={{ color: qubitCount === 20 && showAnalysis ? 'var(--danger)' : 'var(--text)' }}>
                    {showAnalysis
                      ? qubitCount === 4
                        ? '~50 shots / eval'
                        : qubitCount === 12
                        ? '~3,000 shots / eval'
                        : '> 620,000 shots / eval!'
                      : 'Reveal at Step 2'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {presetId === 'zne-extrapolation' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title">Zero-Noise Extrapolation (ZNE) Fit to λ = 0</div>
              <svg
                viewBox="0 0 420 220"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 420, margin: '0 auto' }}
                role="img"
                aria-label="Zero-Noise Extrapolation plot of expectation value versus noise scale factor lambda 1, 3, 5 extrapolated back to zero noise"
              >
                <rect x="48" y="18" width="352" height="162" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Axis labels */}
                {[0, 1, 2, 3, 4, 5].map((lam) => {
                  const x = 62 + lam * 62;
                  return (
                    <g key={lam}>
                      <line x1={x} y1="18" x2={x} y2="180" stroke="var(--border)" strokeDasharray="2 3" />
                      <text x={x} y="196" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        λ={lam}
                      </text>
                    </g>
                  );
                })}
                {/* Ideal target line at 0.90 */}
                <line x1="48" y1="36" x2="400" y2="36" stroke="var(--ok)" strokeDasharray="4 3" strokeWidth="1.4" />
                <text x="394" y="31" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Ideal E(0) = 0.90
                </text>

                {/* Extrapolation curve at Step >= 2 */}
                {showAnalysis && (
                  <g className="nhm-anim">
                    {extrapMode === 'linear' ? (
                      <line x1="62" y1="48" x2="248" y2="118" stroke="var(--warn)" strokeWidth="2.4" strokeDasharray="5 3" />
                    ) : (
                      <path
                        d="M 62 36 Q 180 78, 372 144"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.5"
                      />
                    )}
                    <circle
                      cx="62"
                      cy={extrapMode === 'linear' ? 48 : 36}
                      r="6"
                      fill={extrapMode === 'linear' ? 'var(--warn)' : 'var(--ok)'}
                    />
                    <text
                      x="74"
                      y={extrapMode === 'linear' ? 54 : 33}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={extrapMode === 'linear' ? 'var(--warn)' : 'var(--ok)'}
                    >
                      Ê(0) = {zneEstimate.toFixed(3)}
                    </text>
                  </g>
                )}

                {/* Measured folded points */}
                {znePoints.map((pt) => {
                  const cx = 62 + pt.lambda * 62;
                  const cy = 180 - pt.val * 160;
                  return (
                    <g key={pt.lambda}>
                      {showSignal && (
                        <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} stroke="var(--text)" strokeWidth="1.5" />
                      )}
                      <circle cx={cx} cy={cy} r="5.5" fill="var(--purple)" />
                      <text x={cx + 8} y={cy - 6} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {pt.val.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Unitary Folding &amp; Bias–Variance Readout</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                <div>
                  <span className="kv-key">Unmitigated (λ = 1)</span>
                  <span className="kv-val mono">0.680 (Bias = −0.220)</span>
                </div>
                <div>
                  <span className="kv-key">Noise Folding Circuit</span>
                  <span className="kv-val mono">
                    {showSignal ? 'λ=1: G | λ=3: G·G†G | λ=5: G(G†G)²' : 'Reveal at Step 1'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Extrapolated Ê(0)</span>
                  <span className="kv-val mono" style={{ color: showAnalysis ? 'var(--ok)' : 'var(--text)' }}>
                    {showAnalysis ? `${zneEstimate.toFixed(3)} (${extrapMode} fit)` : 'Reveal at Step 2'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Shot-Noise Variance Tax</span>
                  <span className="kv-val mono" style={{ color: showAnalysis ? 'var(--warn)' : 'var(--text)' }}>
                    {showAnalysis ? `${zneVarMult} variance amplification` : 'Reveal at Step 2'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {presetId === 'modality-routing' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title">40-Qubit Dense QAOA (780 2Q Gates): Modality Comparison</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.35rem' }}>
                {(Object.keys(MODALITIES) as ModalityId[]).map((id) => {
                  const m = MODALITIES[id];
                  const isSel = selectedModality === id;
                  const physGates = Math.round(780 * m.routingOverhead);
                  const fid = Math.pow(m.fidelityPct / 100, physGates) * 100;
                  return (
                    <div
                      key={id}
                      onClick={() => setSelectedModality(id)}
                      style={{
                        cursor: 'pointer',
                        padding: '0.45rem 0.6rem',
                        borderRadius: 7,
                        border: `1.5px solid ${isSel ? m.tone : 'var(--border)'}`,
                        background: isSel ? 'var(--bg-subtle)' : 'transparent',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}>
                        <span style={{ color: m.tone }}>{m.name}</span>
                        <span className="mono">{m.twoQLabel} / 2Q gate</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        <span>{m.connectivity}</span>
                        <span className="mono">
                          {showAnalysis ? `F_circ ≈ ${fid.toFixed(1)}% · ${(m.shotLatencyUs / 1000).toFixed(2)} ms/shot` : showSignal ? `${physGates} phys 2Q gates` : m.cooling}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Cpu size={14} /> Selected: {MODALITIES[selectedModality].name}
              </div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.42rem' }}>
                <div>
                  <span className="kv-key">Physical 2Q Fidelity</span>
                  <span className="kv-val mono">{MODALITIES[selectedModality].fidelityPct}%</span>
                </div>
                <div>
                  <span className="kv-key">SWAP Routing Multiplier</span>
                  <span className="kv-val mono">
                    {showSignal ? `${MODALITIES[selectedModality].routingOverhead}× physical gates` : 'Reveal at Step 1'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Cumulative Circuit Fidelity</span>
                  <span className="kv-val mono">
                    {showAnalysis
                      ? `${(
                          Math.pow(
                            MODALITIES[selectedModality].fidelityPct / 100,
                            Math.round(780 * MODALITIES[selectedModality].routingOverhead)
                          ) * 100
                        ).toFixed(1)}%`
                      : 'Reveal at Step 2'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Cryogenic / Vacuum Env</span>
                  <span className="kv-val mono">{MODALITIES[selectedModality].cooling}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {presetId === 'cryo-backlog' && (
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
              <div className="panel-box-title">
                Surface Code 1.0 μs Cycle Pipeline ({decoderEngine === 'cpu' ? 'CPU Overload' : 'FPGA Real-Time'})
              </div>
              <svg
                viewBox="0 0 440 212"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 440, margin: '0 auto' }}
                role="img"
                aria-label="Timeline of 6 surface code syndrome extraction rounds showing decoder latency accumulation on CPU versus real-time completion on FPGA"
              >
                <line x1="54" y1="20" x2="54" y2="184" stroke="var(--border-strong)" />
                {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((us) => {
                  const x = 54 + (us / 17) * 336;
                  return (
                    <g key={us}>
                      <line x1={x} y1="20" x2={x} y2="184" stroke="var(--border)" strokeDasharray="2 3" />
                      <text x={x} y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {us}μs
                      </text>
                    </g>
                  );
                })}
                {backlogRounds.rows.map((row, idx) => {
                  const y = 26 + idx * 26;
                  const xStart = 54 + (row.arrivalUs / 17) * 336;
                  const xFinish = 54 + (Math.min(17, row.finishUs) / 17) * 336;
                  const isOver = backlogRounds.cycleWork > 1.0;
                  return (
                    <g key={row.round} className="nhm-anim">
                      <text x="48" y={y + 13} textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        R{row.round}
                      </text>
                      <circle cx={xStart} cy={y + 9} r="3.5" fill="var(--accent)" />
                      {showSignal && (
                        <rect
                          x={xStart}
                          y={y + 1}
                          width={Math.max(8, xFinish - xStart)}
                          height="16"
                          rx="4"
                          fill={isOver ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                          stroke={isOver ? 'var(--danger)' : 'var(--ok)'}
                          strokeWidth="1.4"
                        />
                      )}
                      {showAnalysis && (
                        <text
                          x={Math.min(396, xFinish + 5)}
                          y={y + 12}
                          fontSize="8.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={isOver ? 'var(--danger)' : 'var(--ok)'}
                        >
                          {row.finishUs.toFixed(1)}μs
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
              <div className="panel-box-title">Classical Control Plane Latency Budget</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                <div>
                  <span className="kv-key">Surface Code Cycle Period</span>
                  <span className="kv-val mono">t_cycle = 1.00 μs (1 MHz)</span>
                </div>
                <div>
                  <span className="kv-key">Readout + Decode + Feedfwd</span>
                  <span className="kv-val mono">
                    {showSignal ? `${backlogRounds.cycleWork.toFixed(2)} μs / round` : 'Reveal at Step 1'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Round 6 Finish Timestamp</span>
                  <span
                    className="kv-val mono"
                    style={{ color: showAnalysis && backlogRounds.cycleWork > 1 ? 'var(--danger)' : 'var(--ok)' }}
                  >
                    {showAnalysis
                      ? `${backlogRounds.rows[5].finishUs.toFixed(2)} μs (Queue: +${backlogRounds.rows[5].queueDepthUs.toFixed(2)} μs)`
                      : 'Reveal at Step 2'}
                  </span>
                </div>
                <div>
                  <span className="kv-key">Backlog Stability</span>
                  <span className="kv-val mono">
                    {showAnalysis
                      ? backlogRounds.cycleWork < 1.0
                        ? 'Stable (t_work < 1.0 μs)'
                        : 'UNSTABLE (Exponential Backlog)'
                      : 'Reveal at Step 2'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step Note + Verdict Banner */}
        <div
          className={`lab-banner ${
            showVerdict ? (presetId === 'cryo-backlog' && decoderEngine === 'cpu' ? 'lab-banner--warn' : 'lab-banner--ok') : ''
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                presetId === 'cryo-backlog' && decoderEngine === 'cpu' ? (
                  <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )
              ) : null}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepNotes[step]}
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
                  <strong>Key Principle:</strong>{' '}
                  {preset.options.find((o) => o.id === preset.correctOptionId)?.label}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 2–3'}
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
