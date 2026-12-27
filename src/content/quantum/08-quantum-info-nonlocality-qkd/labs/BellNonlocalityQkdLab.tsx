import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'chsh-tsirelson' | 'bb84-eve' | 'pns-decoy' | 'qber-threshold';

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
  'chsh-tsirelson': {
    id: 'chsh-tsirelson',
    shortLabel: '1. CHSH & Tsirelson',
    title: 'CHSH Bell Test: Local Hidden Variable |S| ≤ 2 vs. Tsirelson Bound 2√2',
    question:
      'Alice measures Z (0°) or X (90°) on |Φ⁺⟩, and Bob sweeps his analyzer angle θ from 0° to 90° (with B₀ = θ, B₁ = −θ). At what angle θ does quantum mechanics hit Tsirelson’s ceiling 2√2?',
    options: [
      { id: '0deg', label: 'θ = 0° (Bob aligns with Z/X: S = 2.00)' },
      { id: '22.5deg', label: 'θ = 22.5° (π/8 rad: S = 2√2 ≈ 2.828)' },
      { id: '45deg', label: 'θ = 45° (S = 4.00 Popescu–Rohrlich box)' },
      { id: '90deg', label: 'θ = 90° (S = 0.00 orthogonal)' },
    ],
    correctId: '22.5deg',
    stepNotes: [
      'Predict Bob’s optimal measurement angle θ (measuring B₀ = cos(2θ)Z + sin(2θ)X and B₁ = cos(2θ)Z − sin(2θ)X) to maximize CHSH S.',
      'For |Φ⁺⟩, ⟨A₀B₀⟩ = cos(2θ), ⟨A₀B₁⟩ = cos(2θ), ⟨A₁B₀⟩ = sin(2θ), ⟨A₁B₁⟩ = −sin(2θ), giving S(θ) = 2[cos(2θ) + sin(2θ)].',
      'Maximizing cos(2θ) + sin(2θ) hits √2 at 2θ = 45° ⇒ θ = 22.5° (π/8): S = 2√2 ≈ 2.828 > 2.00 (violating every Local Hidden Variable model)!',
      'Even at S = 2√2, Bob’s marginal remains strictly 50%/50% random—No-Signaling holds, while Device-Independent QKD certifies true randomness!',
    ],
  },
  'bb84-eve': {
    id: 'bb84-eve',
    shortLabel: '2. BB84 & Eve Spying',
    title: 'BB84 Prepare-and-Measure: Basis Sifting & Eve Intercept-Resend QBER',
    question:
      'Alice sends 1,000 BB84 qubits in random Z/X bases. If Eve runs an intercept-resend attack (measuring in random Z/X and re-sending), what fraction of sifted key bits disagree (QBER)?',
    options: [
      { id: '0pct', label: '0% QBER — Eve hides invisibly' },
      { id: '12.5pct', label: '12.5% QBER' },
      { id: '25pct', label: '25.0% QBER (50% wrong basis × 50% bit flip)' },
      { id: '50pct', label: '50.0% QBER (complete noise)' },
    ],
    correctId: '25pct',
    stepNotes: [
      'Toggle Eve’s intercept fraction f_Eve below (0% = clean channel, 100% = full intercept-resend). Predict Bob’s sifted QBER!',
      'Half of all raw qubits are discarded during classical basis sifting whenever Alice and Bob picked mismatched bases (Z vs X).',
      'On sifted rounds (Alice = Bob basis), Eve guesses the wrong basis 50% of the time—collapsing the photon to |±⟩ or |0/1⟩ and flipping Bob’s result 50% of the time: 0.5 × 0.5 = 25% QBER!',
      '25% QBER towers above the 11% Shor–Preskill threshold, so Alice and Bob immediately detect Eve and abort key generation!',
    ],
  },
  'pns-decoy': {
    id: 'pns-decoy',
    shortLabel: '3. Fiber Loss & Decoy PNS',
    title: 'Photon Attenuation e^(−αL) & Photon-Number-Splitting (PNS) Defense',
    question:
      'Over 100 km of telecom fiber (0.2 dB/km = 20 dB total loss, 1% transmission), why does running a bright weak-coherent laser (μ = 2.0 photons/pulse) leak the key to Eve via PNS?',
    options: [
      { id: 'pns', label: 'Multi-photon pulses (P(n≥2)≈59%) let Eve siphon 1 photon undetected' },
      { id: 'cloning', label: 'Eve uses an Erbium optical amplifier to clone single photons cleanly' },
      { id: 'fock', label: 'Weak coherent pulses have zero vacuum component' },
      { id: 'chsh', label: 'Fiber dispersion flips |0⟩ into |Φ⁺⟩' },
    ],
    correctId: 'pns',
    stepNotes: [
      'Adjust mean photon number μ and fiber distance L (km) below. Watch Poisson multi-photon fraction P(n ≥ 2) vs. channel loss!',
      'At μ = 2.0, Poisson statistics give P(n ≥ 2) = 1 − e⁻²(1 + 2) ≈ 59.4% multi-photon pulses. Eve blocks single-photon pulses inside fiber loss and splits 1 photon off multi-photon pulses!',
      'Enabling Decoy-State QKD mixes signal pulses (μ ≈ 0.5) with weak decoys (ν ≈ 0.1): Eve cannot distinguish μ vs. ν photon-by-photon, exposing selective multi-photon forwarding!',
      'Notice the fiber wall: at 0.2 dB/km, 300 km drops direct transmission to 10⁻⁶ (−60 dB), requiring trusted nodes, Twin-Field QKD, or quantum repeaters!',
    ],
  },
  'qber-threshold': {
    id: 'qber-threshold',
    shortLabel: '4. Shor–Preskill & Finite Key',
    title: 'QBER 11% Shor–Preskill Cliff & Finite-Key Security Penalty',
    question:
      'Asymptotic Shor–Preskill tolerates up to QBER = 11% (where 1 − 2H₂(0.11) = 0). If Alice & Bob only collect N = 10⁴ sifted bits at QBER = 8%, what happens with finite-key security ε_sec = 10⁻¹⁰?',
    options: [
      { id: 'full', label: 'They keep the full asymptotic rate ~0.197 bits/pulse' },
      { id: 'zero', label: 'Statistical fluctuation Δ(N, ε) wipes out the key to 0 bits!' },
      { id: 'double', label: 'Privacy amplification doubles the key length' },
      { id: 'qram', label: 'Error correction removes the 8% QBER for free' },
    ],
    correctId: 'zero',
    stepNotes: [
      'Sweep channel QBER e and sifted sample block size N below. Predict when finite-key security margins kill secret key rate!',
      'At QBER = 8%, asymptotic Shor–Preskill gives r_∞ = 1 − 2H₂(0.08) ≈ 0.197 bits/sifted bit.',
      'With only N = 10⁴ sifted bits and ε_sec = 10⁻¹⁰, finite-sample Hoeffding/Tomamichel uncertainty adds ~5–8% error margin—collapsing extractable secret bits to 0!',
      'Production QKD systems collect N ≥ 10⁶–10⁸ sifted bits per privacy-amplification block and engineer QBER < 2–4% for reliable positive key rate.',
    ],
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Baseline State',
  '2. Attack / Sweep',
  '3. Security Verdict',
] as const;

function binaryEntropy(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}

export function BellNonlocalityQkdLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('chsh-tsirelson');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Interactive parameters
  const [bobAngleDeg, setBobAngleDeg] = useState<number>(22.5);
  const [eveFraction, setEveFraction] = useState<number>(1.0);
  const [mu, setMu] = useState<number>(0.6);
  const [fiberKm, setFiberKm] = useState<number>(100);
  const [decoyOn, setDecoyOn] = useState<boolean>(true);
  const [qberPct, setQberPct] = useState<number>(4.0);
  const [blockLog10, setBlockLog10] = useState<number>(6); // 10^6 sifted bits

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.qkd-anim-target',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, bobAngleDeg, eveFraction, qberPct, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const sim = useMemo(() => {
    // 1. CHSH
    const rad2 = (2 * bobAngleDeg * Math.PI) / 180;
    const chshS = 2 * (Math.cos(rad2) + Math.sin(rad2));
    const violatesLhv = Math.abs(chshS) > 2.0001;

    // 2. BB84 Eve
    const activeEve = step >= 2 ? eveFraction : 0;
    const bb84Qber = 0.015 + 0.25 * activeEve; // 1.5% intrinsic noise + 25% * f_Eve
    const bb84AsymRate = Math.max(0, 1 - 2 * binaryEntropy(bb84Qber));

    // 3. Fiber + PNS
    const lossDb = 0.2 * fiberKm;
    const trans = Math.pow(10, -lossDb / 10);
    const pMulti = 1 - Math.exp(-mu) * (1 + mu);
    const pSingle = mu * Math.exp(-mu);
    const pnsExposed = pMulti > trans && !decoyOn;

    // 4. QBER + Finite key
    const e = qberPct / 100;
    const rAsym = Math.max(0, 1 - 2 * binaryEntropy(e));
    const nBlock = Math.pow(10, blockLog10);
    // Finite-key penalty ~ 6 * sqrt(log2(1/1e-10) / N) approx
    const finitePenalty = 7.5 / Math.sqrt(nBlock);
    const rFinite = Math.max(0, rAsym - finitePenalty);

    return {
      chshS,
      violatesLhv,
      bb84Qber,
      bb84AsymRate,
      lossDb,
      trans,
      pMulti,
      pSingle,
      pnsExposed,
      rAsym,
      rFinite,
      nBlock,
      finitePenalty,
    };
  }, [bobAngleDeg, eveFraction, step, mu, fiberKm, decoyOn, qberPct, blockLog10]);

  const predictionMatched = prediction !== null && prediction === preset.correctId;

  return (
    <CustomLab
      title="Nonlocality & QKD Lab: CHSH Tsirelson, BB84 Sifting, Decoy PNS & Finite-Key QBER"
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
          {/* Left: Interactive Visual */}
          <div className="panel-box" style={{ padding: '0.75rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Lock size={14} /> {preset.title}
            </div>

            {presetId === 'chsh-tsirelson' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <label style={{ fontSize: '0.78rem' }}>
                  Bob Analyzer Offset θ = {bobAngleDeg.toFixed(1)}°:
                  <input
                    type="range"
                    min={0}
                    max={90}
                    step={2.5}
                    value={bobAngleDeg}
                    onChange={(e) => setBobAngleDeg(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
                <svg viewBox="0 0 420 184" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="CHSH parameter S versus Local Hidden Variable limit 2.0 and Tsirelson ceiling 2.828">
                  <rect x="8" y="8" width="404" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.5" fontWeight="700" fill="var(--text)">
                    CHSH Bell Parameter |S| = {Math.abs(sim.chshS).toFixed(3)}
                  </text>
                  {/* Meter track */}
                  <rect x="24" y="54" width="372" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect
                    x="24"
                    y="54"
                    width={Math.min(372, (Math.abs(sim.chshS) / 3.0) * 372)}
                    height="32"
                    rx="6"
                    fill={sim.violatesLhv ? 'var(--ok)' : 'var(--warn)'}
                    fillOpacity="0.82"
                  />
                  {/* LHV 2.0 line */}
                  <line x1={24 + (2.0 / 3.0) * 372} y1="44" x2={24 + (2.0 / 3.0) * 372} y2="98" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
                  <text x={24 + (2.0 / 3.0) * 372} y="112" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    LHV Limit = 2.00
                  </text>
                  {/* Tsirelson 2.828 line */}
                  <line x1={24 + (2.8284 / 3.0) * 372} y1="44" x2={24 + (2.8284 / 3.0) * 372} y2="98" stroke="var(--purple)" strokeWidth="2" />
                  <text x={24 + (2.8284 / 3.0) * 372 - 14} y="130" textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    Tsirelson 2√2 = 2.828
                  </text>
                  <text x="24" y="154" fontSize="8.5" fontFamily="var(--font-mono)" fill={sim.violatesLhv ? 'var(--ok)' : 'var(--text-muted)'}>
                    {sim.violatesLhv ? 'Bell Inequality Violated: Certified Nonlocal!' : 'Inside Classical LHV Bound (|S| ≤ 2)'}
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'bb84-eve' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <label style={{ fontSize: '0.78rem' }}>
                  Eve Intercept-Resend Fraction = {Math.round(eveFraction * 100)}%:
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={eveFraction}
                    onChange={(e) => setEveFraction(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </label>
                <svg viewBox="0 0 420 178" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="BB84 QBER versus 11% Shor-Preskill threshold">
                  <rect x="8" y="8" width="404" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.4" fontWeight="700" fill="var(--text)">
                    Sifted Bit Error Rate (QBER) = {(sim.bb84Qber * 100).toFixed(1)}%
                  </text>
                  <rect x="24" y="50" width="372" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect
                    x="24"
                    y="50"
                    width={Math.min(372, (sim.bb84Qber / 0.35) * 372)}
                    height="30"
                    rx="6"
                    fill={sim.bb84Qber > 0.11 ? 'var(--danger)' : 'var(--ok)'}
                    fillOpacity="0.82"
                  />
                  <line x1={24 + (0.11 / 0.35) * 372} y1="42" x2={24 + (0.11 / 0.35) * 372} y2="92" stroke="var(--warn)" strokeWidth="2.2" />
                  <text x={24 + (0.11 / 0.35) * 372} y="108" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                    11% Threshold
                  </text>
                  <text x="24" y="142" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={sim.bb84Qber > 0.11 ? 'var(--danger)' : 'var(--ok)'}>
                    {sim.bb84Qber > 0.11
                      ? 'ABORT: QBER > 11% (Eve detected — 0 secret bits)'
                      : `SECURE: Secret Rate ≈ ${(sim.bb84AsymRate * 100).toFixed(1)}% of sifted bits`}
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'pns-decoy' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', fontSize: '0.77rem' }}>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Mean Photons μ = {mu.toFixed(1)}:
                    <input type="range" min={0.1} max={2.5} step={0.1} value={mu} onChange={(e) => setMu(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Fiber L = {fiberKm} km ({sim.lossDb.toFixed(0)} dB):
                    <input type="range" min={20} max={250} step={10} value={fiberKm} onChange={(e) => setFiberKm(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <div className="step-pills">
                  <button type="button" className={`step-pill ${!decoyOn ? 'active' : ''}`} onClick={() => setDecoyOn(false)}>
                    No Decoy (Raw WCP)
                  </button>
                  <button type="button" className={`step-pill ${decoyOn ? 'active' : ''}`} onClick={() => setDecoyOn(true)}>
                    Decoy-State (μ + ν) Active
                  </button>
                </div>
                <svg viewBox="0 0 420 148" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Poisson multi-photon fraction vs fiber channel transmission">
                  <rect x="8" y="8" width="404" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="30" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    P(n ≥ 2) = {(sim.pMulti * 100).toFixed(1)}% vs. Fiber Transmittance T = {(sim.trans * 100).toFixed(3)}%
                  </text>
                  <text x="20" y="60" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Single-photon yield P(1) = {(sim.pSingle * 100).toFixed(1)}% · Multi-photon = {(sim.pMulti * 100).toFixed(1)}%
                  </text>
                  <text x="20" y="92" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={sim.pnsExposed ? 'var(--danger)' : 'var(--ok)'}>
                    {sim.pnsExposed
                      ? 'VULNERABLE TO PNS! Multi-photon rate > Channel Loss (Eve hides!)'
                      : decoyOn
                      ? 'DEFENDED: Decoy-state μ/ν catches photon-number-dependent attenuation'
                      : 'Safe regime (P(n≥2) ≤ T)'}
                  </text>
                  <text x="20" y="120" fontSize="8.2" fill="var(--text-muted)">
                    At L = {fiberKm} km (0.2 dB/km), attenuation is e^(−αL) = {sim.trans.toExponential(2)}
                  </text>
                </svg>
              </div>
            )}

            {presetId === 'qber-threshold' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', fontSize: '0.77rem' }}>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Channel QBER = {qberPct.toFixed(1)}%:
                    <input type="range" min={1} max={13} step={0.5} value={qberPct} onChange={(e) => setQberPct(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                  <label style={{ flex: 1, minWidth: 130 }}>
                    Sifted Block N = 10^{blockLog10}:
                    <input type="range" min={4} max={8} step={1} value={blockLog10} onChange={(e) => setBlockLog10(Number(e.target.value))} style={{ width: '100%' }} />
                  </label>
                </div>
                <svg viewBox="0 0 420 166" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Asymptotic vs finite-key secret key fraction">
                  <rect x="8" y="8" width="404" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="20" y="28" fontSize="9.2" fontWeight="700" fill="var(--text)">
                    Secret Key Fraction (ε_sec = 10⁻¹⁰, N = 10^{blockLog10} sifted bits)
                  </text>
                  {[
                    { label: 'Asymptotic 1−2H₂(e)', val: sim.rAsym, y: 48, color: 'var(--accent)' },
                    { label: 'Finite-Key Extractable', val: sim.rFinite, y: 96, color: sim.rFinite > 0 ? 'var(--ok)' : 'var(--danger)' },
                  ].map((row) => (
                    <g key={row.label}>
                      <text x="20" y={row.y + 15} fontSize="8.6" fontWeight="700" fill="var(--text-secondary)">
                        {row.label}
                      </text>
                      <rect x="164" y={row.y + 2} width="232" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                      <rect x="164" y={row.y + 2} width={Math.round(row.val * 232)} height="20" rx="4" fill={row.color} fillOpacity="0.82" />
                      <text x="390" y={row.y + 16} textAnchor="end" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {(row.val * 100).toFixed(1)}%
                      </text>
                    </g>
                  ))}
                  <text x="20" y="144" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Finite-sample fluctuation penalty ≈ {(sim.finitePenalty * 100).toFixed(1)}%
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* Right: Telemetry & Step Notes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="panel-box qkd-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Protocol Telemetry</div>
              <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                <div>
                  <strong>CHSH S(θ={bobAngleDeg.toFixed(1)}°):</strong>{' '}
                  <span className="mono">{Math.abs(sim.chshS).toFixed(3)} ({sim.violatesLhv ? 'Nonlocal > 2' : 'LHV ≤ 2'})</span>
                </div>
                <div>
                  <strong>BB84 QBER / Key Rate:</strong>{' '}
                  <span className="mono">{(sim.bb84Qber * 100).toFixed(1)}% / {(sim.bb84AsymRate * 100).toFixed(1)}%</span>
                </div>
                <div>
                  <strong>Fiber ({fiberKm} km):</strong>{' '}
                  <span className="mono">Loss {sim.lossDb.toFixed(0)} dB · P(n≥2)={(sim.pMulti * 100).toFixed(1)}%</span>
                </div>
                <div>
                  <strong>Finite-Key Rate (QBER={qberPct}%):</strong>{' '}
                  <span className="mono" style={{ color: sim.rFinite > 0 ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {(sim.rFinite * 100).toFixed(1)}% ({Math.round(sim.nBlock * sim.rFinite).toLocaleString()} bits)
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box qkd-anim-target" style={{ padding: '0.65rem 0.75rem' }}>
              <div className="panel-box-title">Step Explanation ({STEP_LABELS[step]})</div>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {preset.stepNotes[step]}
              </p>
            </div>

            {step === 3 && prediction !== null && (
              <div className={`lab-banner qkd-anim-target ${predictionMatched ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
                  {predictionMatched ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  <span>
                    Your Step-0 prediction was{' '}
                    <strong>{predictionMatched ? 'exact!' : 'revised by the protocol equations.'}</strong>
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
