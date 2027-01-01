import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, Play, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type GateId = 'H0' | 'X0' | 'Z0' | 'H1' | 'X1' | 'CNOT';

type StateVector = [number, number, number, number]; // |00>, |01>, |10>, |11> (|q0 q1>)

interface PresetCircuit {
  id: string;
  label: string;
  gates: GateId[];
  summary: string;
}

const SQRT2 = Math.SQRT2;
const BASIS_LABELS = ['|00⟩', '|01⟩', '|10⟩', '|11⟩'] as const;
const MAX_GATES = 8;

const PRESETS: PresetCircuit[] = [
  {
    id: 'superposition',
    label: '1. Superposition (H q0)',
    gates: ['H0'],
    summary:
      'H on q0 maps |00⟩ → (|00⟩ + |10⟩)/√2: equal 50%/50% probability amplitudes on q0 while q1 stays deterministically 0.',
  },
  {
    id: 'interference',
    label: '2. Destructive Interference (H·H q0)',
    gates: ['H0', 'H0'],
    summary:
      'Applying H twice does NOT act like two coin flips! The |10⟩ paths carry opposite signs (+½ and −½) and cancel to 0%, returning |00⟩ with 100% certainty.',
  },
  {
    id: 'bell',
    label: '3. Bell Entanglement (H → CNOT)',
    gates: ['H0', 'CNOT'],
    summary:
      'H on q0 followed by CNOT(q0→q1) builds (|00⟩ + |11⟩)/√2: q0 and q1 are maximally entangled — outcomes are strictly 00 or 11, NEVER 01 or 10 (at 0% noise).',
  },
  {
    id: 'phase-kickback',
    label: '4. CNOT Phase Kickback (H0·X1·H1·CNOT·H0)',
    gates: ['H0', 'X1', 'H1', 'CNOT', 'H0'],
    summary:
      'Preparing target q1 in |−⟩ = (|0⟩−|1⟩)/√2 makes CNOT(q0→q1) kick a −1 phase back onto control q0’s |1⟩ branch; the final H0 turns that kicked phase into q0 = 1 (50% |10⟩, 50% |11⟩)!',
  },
];

function applyGate(sv: StateVector, gate: GateId): StateVector {
  const [a00, a01, a10, a11] = sv;
  switch (gate) {
    case 'H0':
      return [
        (a00 + a10) / SQRT2,
        (a01 + a11) / SQRT2,
        (a00 - a10) / SQRT2,
        (a01 - a11) / SQRT2,
      ];
    case 'X0':
      return [a10, a11, a00, a01];
    case 'Z0':
      return [a00, a01, -a10, -a11];
    case 'H1':
      return [
        (a00 + a01) / SQRT2,
        (a00 - a01) / SQRT2,
        (a10 + a11) / SQRT2,
        (a10 - a11) / SQRT2,
      ];
    case 'X1':
      return [a01, a00, a11, a10];
    case 'CNOT':
      return [a00, a01, a11, a10];
  }
}

function simulateCircuit(gates: GateId[]): StateVector {
  let state: StateVector = [1, 0, 0, 0];
  for (const g of gates) {
    state = applyGate(state, g);
  }
  return state.map((v) => (Math.abs(v) < 1e-9 ? 0 : v)) as StateVector;
}

function formatExactAmp(v: number): string {
  const abs = Math.abs(v);
  if (abs < 1e-6) return '0';
  const sign = v < 0 ? '−' : '+';
  if (Math.abs(abs - 1) < 1e-4) return `${sign}1`;
  if (Math.abs(abs - Math.SQRT1_2) < 1e-4) return `${sign}1/√2`;
  if (Math.abs(abs - 0.5) < 1e-4) return `${sign}1/2`;
  return `${sign}${abs.toFixed(3)}`;
}

function formatKetString(sv: StateVector): string {
  const terms: string[] = [];
  sv.forEach((amp, idx) => {
    if (Math.abs(amp) < 1e-5) return;
    const exact = formatExactAmp(amp);
    const label = BASIS_LABELS[idx];
    if (terms.length === 0) {
      if (exact === '+1') terms.push(label);
      else if (exact === '−1') terms.push(`−${label}`);
      else terms.push(`${exact.replace(/^\+/, '')}·${label}`);
    } else {
      if (exact === '+1') terms.push(` + ${label}`);
      else if (exact === '−1') terms.push(` − ${label}`);
      else if (exact.startsWith('−')) terms.push(` − ${exact.slice(1)}·${label}`);
      else terms.push(` + ${exact.slice(1)}·${label}`);
    }
  });
  return terms.length > 0 ? terms.join('') : '|00⟩';
}

function sampleShots(probs: number[], count: number): [number, number, number, number] {
  const counts: [number, number, number, number] = [0, 0, 0, 0];
  const c0 = probs[0];
  const c1 = c0 + probs[1];
  const c2 = c1 + probs[2];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    if (r < c0) counts[0]++;
    else if (r < c1) counts[1]++;
    else if (r < c2) counts[2]++;
    else counts[3]++;
  }
  return counts;
}

export function QuantumQubitCircuitLab() {
  const { reducedMotion } = useSlidePlayback();
  const [gates, setGates] = useState<GateId[]>(['H0', 'CNOT']);
  const [activePresetId, setActivePresetId] = useState<string | null>('bell');
  const [noisePct, setNoisePct] = useState<number>(0);
  const [shots, setShots] = useState<[number, number, number, number] | null>(null);
  const [shotRunId, setShotRunId] = useState<number>(0);

  const circuitRef = useRef<SVGSVGElement>(null);
  const shotsContainerRef = useRef<HTMLDivElement>(null);

  const stateVector = useMemo(() => simulateCircuit(gates), [gates]);
  const idealProbs = useMemo(
    () => stateVector.map((a) => a * a),
    [stateVector]
  );

  // Depolarizing + T1/T2 decoherence model scaling with gate depth
  const effectiveDepol = useMemo(() => {
    if (noisePct === 0) return 0;
    const perStep = (noisePct / 100) * 2.0;
    const steps = Math.max(1, gates.length);
    return Math.min(0.96, 1 - Math.pow(1 - perStep, steps));
  }, [noisePct, gates.length]);

  const noisyProbs = useMemo(
    () => idealProbs.map((p) => (1 - effectiveDepol) * p + effectiveDepol * 0.25),
    [idealProbs, effectiveDepol]
  );

  // Concurrence C = 2 |a00*a11 - a01*a10| (0 = separable, 1 = maximally entangled)
  const concurrence = useMemo(() => {
    const [a00, a01, a10, a11] = stateVector;
    return Math.min(1, 2 * Math.abs(a00 * a11 - a01 * a10));
  }, [stateVector]);

  const activePreset = PRESETS.find((p) => p.id === activePresetId) ?? null;
  const ketString = useMemo(() => formatKetString(stateVector), [stateVector]);

  const addGate = (gate: GateId) => {
    if (gates.length >= MAX_GATES) return;
    setGates((prev) => [...prev, gate]);
    setActivePresetId(null);
    setShots(null);
  };

  const applyPreset = (preset: PresetCircuit) => {
    setGates([...preset.gates]);
    setActivePresetId(preset.id);
    setShots(null);
  };

  const resetCircuit = () => {
    setGates([]);
    setActivePresetId(null);
    setShots(null);
  };

  const runMeasurements = () => {
    const sampled = sampleShots(noisyProbs, 1000);
    setShots(sampled);
    setShotRunId((n) => n + 1);
  };

  // GSAP animation when gates change
  useGSAP(
    () => {
      if (!circuitRef.current || reducedMotion) return;
      const nodes = circuitRef.current.querySelectorAll('.qgate-node');
      if (nodes.length === 0) return;
      const last = nodes[nodes.length - 1];
      gsap.fromTo(
        last,
        { scale: 0.72, opacity: 0.2, transformOrigin: '50% 50%' },
        { scale: 1, opacity: 1, duration: 0.26, ease: 'back.out(1.7)' }
      );
    },
    { dependencies: [gates.length, activePresetId, reducedMotion] }
  );

  // GSAP animation for measurement histogram bars
  useGSAP(
    () => {
      if (!shotsContainerRef.current || !shots || reducedMotion) return;
      const bars = shotsContainerRef.current.querySelectorAll('.shot-bar-fill');
      gsap.fromTo(
        bars,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.38, stagger: 0.05, ease: 'power2.out' }
      );
    },
    { dependencies: [shotRunId, reducedMotion] }
  );

  const isEntangled = concurrence > 0.05;
  const hasNegativePhase = stateVector.some((a) => a < -1e-5);

  return (
    <CustomLab
      title="2-Qubit Quantum Circuit & Statevector Simulator"
      badge="Interactive QPU Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            onClick={runMeasurements}
          >
            <Play size={13} /> Measure 1,000 Shots
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={resetCircuit}
          >
            <RotateCcw size={13} /> Reset |00⟩
          </button>
        </>
      }
    >
      {/* Preset Circuits */}
      <div className="step-pills">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`step-pill ${activePresetId === preset.id ? 'active' : ''}`}
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Interactive Gate Palette */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.45rem 0.65rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
          background: 'var(--bg-subtle)',
        }}
      >
        <span style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '0.2rem' }}>
          APPEND GATE ({gates.length}/{MAX_GATES}):
        </span>
        {(
          [
            { id: 'H0', label: 'H q0', hint: 'Superposition on q0' },
            { id: 'X0', label: 'X q0', hint: 'Bit flip q0' },
            { id: 'Z0', label: 'Z q0', hint: 'Phase flip q0' },
            { id: 'H1', label: 'H q1', hint: 'Superposition on q1' },
            { id: 'X1', label: 'X q1', hint: 'Bit flip q1' },
            { id: 'CNOT', label: 'CNOT q0→q1', hint: 'Entangle q0 control → q1 target' },
          ] as const
        ).map((btn) => (
          <button
            key={btn.id}
            type="button"
            className="step-btn mono"
            title={btn.hint}
            disabled={gates.length >= MAX_GATES}
            onClick={() => addGate(btn.id)}
          >
            + {btn.label}
          </button>
        ))}
      </div>

      {/* Live 2-Qubit Circuit Wire Diagram + Ket State */}
      <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.4rem',
          }}
        >
          <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
            |ψ⟩ = <span style={{ color: 'var(--accent)' }}>{ketString}</span>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.71rem',
                fontWeight: 650,
                padding: '0.12rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                background: isEntangled ? 'var(--purple-soft)' : 'var(--bg-subtle)',
                border: `1px solid ${isEntangled ? 'var(--purple-border)' : 'var(--border)'}`,
                color: isEntangled ? 'var(--purple)' : 'var(--text-muted)',
              }}
            >
              {isEntangled
                ? `ENTANGLED (C = ${concurrence.toFixed(2)})`
                : 'SEPARABLE (Product State)'}
            </span>
            {hasNegativePhase && (
              <span
                className="mono"
                style={{
                  fontSize: '0.71rem',
                  fontWeight: 650,
                  padding: '0.12rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--warn-soft)',
                  border: '1px solid var(--warn-border)',
                  color: 'var(--warn)',
                }}
              >
                NEGATIVE PHASE (−) ACTIVE
              </span>
            )}
          </div>
        </div>

        <svg
          ref={circuitRef}
          viewBox="0 0 780 106"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label={`Two-qubit quantum circuit with gates: ${gates.length ? gates.join(', ') : 'empty'}`}
        >
          {/* Qubit initial labels */}
          <text x="10" y="34" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            q0 |0⟩
          </text>
          <text x="10" y="80" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            q1 |0⟩
          </text>

          {/* Horizontal quantum wires */}
          <line x1="66" y1="30" x2="704" y2="30" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="66" y1="76" x2="704" y2="76" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Measurement meter blocks on right */}
          {[30, 76].map((y, idx) => (
            <g key={y}>
              <rect
                x="706"
                y={y - 14}
                width="62"
                height="28"
                rx="5"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <path
                d={`M 718 ${y + 6} A 10 10 0 0 1 738 ${y + 6}`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
              <line x1="728" y1={y + 6} x2="735" y2={y - 5} stroke="var(--accent)" strokeWidth="1.6" />
              <text x="745" y={y + 4} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                M{idx}
              </text>
            </g>
          ))}

          {/* Gate Nodes */}
          {gates.map((g, i) => {
            const cx = 112 + i * 74;
            if (g === 'CNOT') {
              return (
                <g key={`${g}-${i}`} className="qgate-node">
                  <line x1={cx} y1="30" x2={cx} y2="76" stroke="var(--purple)" strokeWidth="2.4" />
                  <circle cx={cx} cy="30" r="6" fill="var(--purple)" />
                  <circle cx={cx} cy="76" r="13" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
                  <line x1={cx - 7} y1="76" x2={cx + 7} y2="76" stroke="var(--purple)" strokeWidth="2" />
                  <line x1={cx} y1="69" x2={cx} y2="83" stroke="var(--purple)" strokeWidth="2" />
                </g>
              );
            }
            const isQ0 = g.endsWith('0');
            const y = isQ0 ? 30 : 76;
            const sym = g[0];
            const color =
              sym === 'H' ? 'var(--accent)' : sym === 'Z' ? 'var(--warn)' : 'var(--teal)';
            const bg =
              sym === 'H' ? 'var(--accent-soft)' : sym === 'Z' ? 'var(--warn-soft)' : 'var(--teal-soft)';
            return (
              <g key={`${g}-${i}`} className="qgate-node">
                <rect
                  x={cx - 16}
                  y={y - 15}
                  width="32"
                  height="30"
                  rx="6"
                  fill={bg}
                  stroke={color}
                  strokeWidth="1.8"
                />
                <text
                  x={cx}
                  y={y + 4.5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="750"
                  fontFamily="var(--font-mono)"
                  fill={color}
                >
                  {sym}
                </text>
              </g>
            );
          })}

          {gates.length === 0 && (
            <text x="385" y="56" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
              Identity circuit — select a preset or click a gate button above to evolve |00⟩
            </text>
          )}
        </svg>

        {activePreset && (
          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.45 }}>
            <Sparkles size={12} style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--accent)', marginRight: '0.3rem' }} />
            {activePreset.summary}
          </div>
        )}
      </div>

      {/* Lower 2-Column Panel: Amplitudes vs Decoherence + Shot Histogram */}
      <div className="lab-grid-2">
        {/* Left: Signed Amplitudes & Ideal Probabilities */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            Ideal Statevector Amplitudes (<span style={{ textTransform: 'none' }}>αᵢ</span>) &amp; Probabilities (|<span style={{ textTransform: 'none' }}>αᵢ</span>|²)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {BASIS_LABELS.map((basis, idx) => {
              const amp = stateVector[idx];
              const prob = idealProbs[idx];
              const isNeg = amp < -1e-5;
              const widthPct = Math.abs(amp) * 50; // half of signed track
              return (
                <div
                  key={basis}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '44px 1fr 62px 52px',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.77rem',
                  }}
                >
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                    {basis}
                  </span>
                  {/* Signed amplitude bar centered at 0 */}
                  <div
                    style={{
                      position: 'relative',
                      height: '18px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      overflow: 'hidden',
                    }}
                    title={`Amplitude α = ${amp.toFixed(3)}`}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: 0,
                        bottom: 0,
                        width: '1px',
                        background: 'var(--border-strong)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '2px',
                        bottom: '2px',
                        left: isNeg ? `${50 - widthPct}%` : '50%',
                        width: `${widthPct}%`,
                        borderRadius: '2px',
                        background: isNeg ? 'var(--warn)' : 'var(--accent)',
                        transition: reducedMotion ? 'none' : 'all 0.22s ease',
                      }}
                    />
                  </div>
                  <span
                    className="mono"
                    style={{
                      textAlign: 'right',
                      fontWeight: 650,
                      color: isNeg ? 'var(--warn)' : Math.abs(amp) > 1e-5 ? 'var(--accent)' : 'var(--text-faint)',
                    }}
                  >
                    {formatExactAmp(amp)}
                  </span>
                  <span
                    className="mono"
                    style={{
                      textAlign: 'right',
                      fontWeight: 700,
                      color: prob > 0.001 ? 'var(--text)' : 'var(--text-faint)',
                    }}
                  >
                    {(prob * 100).toFixed(0)}%
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 'auto', lineHeight: 1.4 }}>
            Blue = positive amplitude (+); Amber = negative phase (−). Notice probabilities{' '}
            <code className="mono">|α|²</code> erase signs, but quantum gates add/subtract signed amplitudes before measurement!
          </div>
        </div>

        {/* Right: Decoherence Noise Slider + 1,000-Shot Histogram */}
        <div
          ref={shotsContainerRef}
          className="panel-box"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.4rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Activity size={13} /> Symmetric Depolarizing Noise &amp; 1,000-Shot Readout
            </div>
            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                color: noisePct === 0 ? 'var(--ok)' : noisePct <= 5 ? 'var(--warn)' : 'var(--danger)',
              }}
            >
              {noisePct === 0 ? '0% Ideal' : noisePct <= 5 ? `${noisePct}% NISQ` : `${noisePct}% Noisy`}
            </span>
          </div>

          <div className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <span>Gate Noise ε (0% Ideal → 5% NISQ → 15% Noisy)</span>
              <span className="mono">
                Depol η = {(effectiveDepol * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={15}
              step={1}
              value={noisePct}
              aria-label="Decoherence noise percentage"
              onChange={(e) => {
                setNoisePct(Number(e.target.value));
                setShots(null);
              }}
            />
          </div>

          {/* Expected noisy probabilities & animated 1000-shot histogram */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
            {BASIS_LABELS.map((basis, idx) => {
              const expPct = noisyProbs[idx] * 100;
              const shotCount = shots ? shots[idx] : null;
              const displayPct = shotCount !== null ? (shotCount / 1000) * 100 : expPct;
              const isLeakage = idealProbs[idx] < 1e-5 && displayPct > 0.4;
              return (
                <div
                  key={basis}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '44px 1fr 94px',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.76rem',
                  }}
                >
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                    {basis}
                  </span>
                  <div
                    style={{
                      height: '18px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      className="shot-bar-fill"
                      style={{
                        width: `${Math.max(displayPct > 0.2 ? 2 : 0, displayPct)}%`,
                        height: '100%',
                        background: isLeakage
                          ? 'var(--danger)'
                          : shots
                          ? 'var(--ok)'
                          : 'var(--purple)',
                        transition: reducedMotion ? 'none' : 'width 0.22s ease',
                      }}
                    />
                  </div>
                  <span
                    className="mono"
                    style={{
                      textAlign: 'right',
                      fontSize: '0.73rem',
                      fontWeight: 650,
                      color: isLeakage ? 'var(--danger)' : 'var(--text-secondary)',
                    }}
                  >
                    {shotCount !== null
                      ? `${shotCount}/1000`
                      : `E[p]=${expPct.toFixed(1)}%`}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 'auto', lineHeight: 1.4 }}>
            {shots
              ? 'Green = expected outcomes; Red = decoherence leakage into forbidden basis states.'
              : 'Click "Measure 1,000 Shots" to sample the Born-rule histogram (this slider models symmetric depolarizing noise toward 25% uniform; real T₁ relaxation decays asymmetrically toward |00⟩).'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
