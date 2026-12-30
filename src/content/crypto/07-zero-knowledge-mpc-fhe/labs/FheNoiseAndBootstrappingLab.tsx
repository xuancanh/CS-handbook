import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'bfv-leveled' | 'bgv-modswitch' | 'ckks-indcpad' | 'tfhe-pbs';
type LabDomain = 'bfv' | 'modswitch' | 'ckks' | 'tfhe';
type PredictionChoice =
  | 'bfv-fail'
  | 'bfv-ok'
  | 'ms-bounded'
  | 'ms-overflow'
  | 'ckks-leak'
  | 'ckks-safe'
  | 'tfhe-lut-reset'
  | 'tfhe-grow';

interface PresetConfig {
  id: PresetId;
  domain: LabDomain;
  title: string;
  badge: string;
  prompt: string;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, PresetConfig> = {
  'bfv-leveled': {
    id: 'bfv-leveled',
    domain: 'bfv',
    title: 'Leveled BFV Noise Growth Without Modulus Switching or Bootstrapping',
    badge: '1. BFV Overflow',
    prompt: 'Fresh BFV RLWE ciphertext has |e₀| = 16 vs. ceiling q/2t = 65,536. Running 4 consecutive homomorphic multiplications without noise management causes what outcome?',
    stepLabels: ['0. Predict', '1. Fresh RLWE', '2. Mul Chain Growth', '3. Decryption Check'],
    stepSummaries: [
      'Predict whether 4 leveled multiplications remain under the 65,536 decryption noise ceiling.',
      'BFV encodes message in MSBs (Δ·m + e mod q) using 16 bits of initial error budget.',
      'Each multiplication amplifies noise by factor ~16 + key-switch error: 16 → 272 → 4,368 → 69,904!',
      'Noise 69,904 ≥ 65,536 crosses q/2t into plaintext MSBs—Dec(ct) returns corrupted bits!',
    ],
  },
  'bgv-modswitch': {
    id: 'bgv-modswitch',
    domain: 'modswitch',
    title: 'RNS Modulus Switching (BGV/BFV): Taming Exponential Noise into Linear Levels',
    badge: '2. RNS ModSwitch',
    prompt: 'Same depth-4 circuit, but ciphertext starts with a 4-limb RNS modulus chain (q₃ → q₂ → q₁ → q₀) and divides away one limb after each multiplication. What happens?',
    stepLabels: ['0. Predict', '1. 4-Limb RNS Setup', '2. Scale-Down Trace', '3. Level-0 Decrypt'],
    stepSummaries: [
      'Predict whether RNS modulus switching keeps noise bounded across all 4 multiplications.',
      'Modulus q = p₀·p₁·p₂·p₃ decomposes via CRT into 64-bit RNS limbs for native 64-bit NTTs.',
      'After Mul, dividing ciphertext & modulus by limb p_l scales both signal and accumulated noise down by p_l!',
      'Noise stays tightly bounded below the active q_l/2t threshold—exact integer decryption succeeds.',
    ],
  },
  'ckks-indcpad': {
    id: 'ckks-indcpad',
    domain: 'ckks',
    title: 'CKKS Fixed-Point Rescaling & Li–Micciancio IND-CPA^D Attack',
    badge: '3. CKKS IND-CPA^D',
    prompt: 'CKKS returns approximate m̃ = m + e directly on decryption. If a server observes raw decrypted m̃ without differential noise flooding, what leaks?',
    stepLabels: ['0. Predict', '1. Scale Δ Rescaling', '2. Decrypt Output m̃', '3. IND-CPA^D Verdict'],
    stepSummaries: [
      'Predict whether releasing raw approximate CKKS decryptions m̃ = m + e leaks secret key equations.',
      'CKKS encodes real vectors as round(Δ·z) and rescales Δ² → Δ after each multiplication.',
      'Because CKKS does not strip error e, exact e = m̃ − m gives a linear equation b − ⟨a, s⟩ = Δ·m + e!',
      'Adding fresh flooding noise (σ_flood ≫ |e|) wipes out linear sk recovery and restores IND-CPA^D security.',
    ],
  },
  'tfhe-pbs': {
    id: 'tfhe-pbs',
    domain: 'tfhe',
    title: 'TFHE CMUX Blind Rotation & Programmable Bootstrapping (PBS)',
    badge: '4. TFHE PBS',
    prompt: 'A noisy 3-bit LWE ciphertext (|e| = 480) enters TFHE Blind Rotation with test polynomial T(X) encoding a ReLU/Sign LUT. What does PBS output?',
    stepLabels: ['0. Predict', '1. Encode Phase', '2. CMUX Blind Rotate', '3. Extract & Reset'],
    stepSummaries: [
      'Predict whether TFHE PBS both evaluates a non-linear LUT AND resets ciphertext noise to a fresh floor.',
      'LWE sample (a, b) has noisy phase φ ≈ (b − ⟨a, s⟩) encoding message m ∈ {0..7}.',
      'RGSW bootstrapping keys BK[i] = RGSW(sᵢ) drive CMUX gates to rotate T(X) by X^{−φ} homomorphically.',
      'SampleExtract pulls constant coeff X⁰ = LUT(m) with fresh noise |e| = 32—both refreshed AND non-linearly transformed!',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  bfv: [
    { id: 'bfv-fail', label: 'Noise exceeds q/2t = 65,536 by Mul #4 and corrupts plaintext' },
    { id: 'bfv-ok', label: 'Homomorphic multiplication reduces noise via relinearization' },
  ],
  modswitch: [
    { id: 'ms-bounded', label: 'Dropping 1 RNS limb per Mul scales noise down, keeping circuit valid' },
    { id: 'ms-overflow', label: 'Dropping limbs shrinks q faster than noise, causing instant overflow' },
  ],
  ckks: [
    { id: 'ckks-leak', label: 'Raw approximate m̃ exposes e = ⟨a, s⟩ − b + Δm, breaking IND-CPA^D' },
    { id: 'ckks-safe', label: 'CKKS rounding error e is purely uniform and hides sk unconditionally' },
  ],
  tfhe: [
    { id: 'tfhe-lut-reset', label: 'PBS outputs Enc(LUT(m)) with noise reset down to fresh floor' },
    { id: 'tfhe-grow', label: 'PBS evaluates LUT(m) but doubles LWE noise, requiring another boot' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'bfv-fail': 'Overflow at Mul #4 (69,904 ≥ 65,536)',
  'bfv-ok': 'No overflow',
  'ms-bounded': 'RNS limb drop keeps noise < q_l/2t',
  'ms-overflow': 'Instant overflow',
  'ckks-leak': 'Raw m̃ leaks sk without flooding',
  'ckks-safe': 'Unconditionally safe',
  'tfhe-lut-reset': 'Evaluates LUT(m) AND resets noise',
  'tfhe-grow': 'Noise doubles',
};

export function FheNoiseAndBootstrappingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('tfhe-pbs');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Controls
  const [enableFlooding, setEnableFlooding] = useState<boolean>(false);
  const [tfheMsg, setTfheMsg] = useState<number>(5);
  const [lutKind, setLutKind] = useState<'relu' | 'sign' | 'sq'>('relu');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = containerRef.current.querySelectorAll('.fhe-lab-anim');
      if (nodes.length === 0) return;
      gsap.fromTo(nodes, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.05, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'ckks-indcpad') setEnableFlooding(false);
    if (id === 'tfhe-pbs') {
      setTfheMsg(5);
      setLutKind('relu');
    }
  };

  // BFV leveled chain
  const bfvOps = [
    { label: 'Fresh Enc(m)', noise: 16, ceiling: 65536, overflow: false },
    { label: 'Mul #1 + Relin', noise: 272, ceiling: 65536, overflow: false },
    { label: 'Mul #2 + Relin', noise: 4368, ceiling: 65536, overflow: false },
    { label: 'Mul #3 + Relin', noise: 18940, ceiling: 65536, overflow: false },
    { label: 'Mul #4 (No refresh)', noise: 69904, ceiling: 65536, overflow: true },
  ];

  // ModSwitch chain
  const msOps = [
    { label: 'Level 3 (240-bit q)', noise: 16, ceilingBits: '240b' },
    { label: 'Mul #1 → Drop p₃', noise: 28, ceilingBits: '180b' },
    { label: 'Mul #2 → Drop p₂', noise: 34, ceilingBits: '120b' },
    { label: 'Mul #3 → Drop p₁', noise: 39, ceilingBits: '60b' },
    { label: 'Mul #4 (Decrypt L0)', noise: 44, ceilingBits: '60b (clean!)' },
  ];

  // TFHE PBS LUT evaluation (3-bit signed/unsigned toy: inputs 0..7 represent signed -4..+3 if >=4 -> negative)
  const tfheData = useMemo(() => {
    const signedVal = tfheMsg >= 4 ? tfheMsg - 8 : tfheMsg;
    let lutOut = 0;
    let lutLabel = '';
    if (lutKind === 'relu') {
      lutOut = Math.max(0, signedVal);
      lutLabel = `ReLU(${signedVal}) = ${lutOut}`;
    } else if (lutKind === 'sign') {
      lutOut = signedVal >= 0 ? 1 : 0;
      lutLabel = `isNonNeg(${signedVal}) = ${lutOut}`;
    } else {
      lutOut = (signedVal * signedVal) % 8;
      lutLabel = `(${signedVal})² mod 8 = ${lutOut}`;
    }
    return { signedVal, lutOut, lutLabel, inputNoise: 480, outputNoise: 32 };
  }, [tfheMsg, lutKind]);

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'bfv') return 'bfv-fail';
    if (preset.domain === 'modswitch') return 'ms-bounded';
    if (preset.domain === 'ckks') return enableFlooding ? 'ckks-safe' : 'ckks-leak';
    return 'tfhe-lut-reset';
  }, [preset.domain, enableFlooding]);

  const isPredictionMatch = prediction === actualOutcome;
  const canAdvance = step > 0 || prediction !== null;
  const isDangerVerdict =
    step === 3 && (preset.domain === 'bfv' || (preset.domain === 'ckks' && !enableFlooding));
  const bannerClass = step < 3 ? '' : isDangerVerdict ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="FHE Noise Budget, RNS ModSwitch, CKKS IND-CPA^D & TFHE PBS Lab"
      badge="Step-0 POE · Ch 11"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <button type="button" className="step-btn" onClick={() => selectPreset(presetId)}>
            <RotateCcw size={13} /> Reset
          </button>
          <button type="button" className="step-btn" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
            <ChevronLeft size={14} /> Prev
          </button>
          <button type="button" className="step-btn primary" disabled={step === 3 || !canAdvance} onClick={() => setStep((s) => Math.min(3, s + 1))}>
            {step === 0 ? 'Run Trace' : 'Next'} <ChevronRight size={14} />
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${id === presetId ? 'active' : ''}`}
              style={{ fontSize: '0.74rem' }}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].badge}
            </button>
          ))}
        </div>

        <div className="lab-grid-4">
          {preset.stepLabels.map((lbl, idx) => {
            const locked = idx > 0 && prediction === null;
            return (
              <button
                key={lbl}
                type="button"
                disabled={locked}
                onClick={() => setStep(idx)}
                className={`step-btn ${idx === step ? 'primary' : ''}`}
                style={{ justifyContent: 'center', fontSize: '0.74rem', opacity: locked ? 0.45 : 1 }}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        {step === 0 && (
          <div className="panel-box fhe-lab-anim" style={{ padding: '0.8rem 0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.88rem' }}>
                <HelpCircle size={16} style={{ color: 'var(--accent)' }} />
                <span>Step 0 (Predict): {preset.title}</span>
              </div>
              <span className="status-pill status-pill--pilot mono">{preset.badge}</span>
            </div>
            <p style={{ margin: '0.45rem 0 0.65rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{preset.prompt}</p>
            <div className="lab-grid-2">
              {PREDICTIONS[preset.domain].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${prediction === opt.id ? 'correct' : ''}`}
                  style={{ textAlign: 'left', padding: '0.55rem 0.75rem' }}
                  onClick={() => setPrediction(opt.id)}
                >
                  <div style={{ fontWeight: 650, fontSize: '0.81rem' }}>{opt.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* DOMAIN 1: BFV */}
        {preset.domain === 'bfv' && step >= 1 && (
          <div className="panel-box fhe-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
            <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
              BFV Leveled Noise vs. Ceiling (q/2t = 65,536)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
              {bfvOps.slice(0, step === 1 ? 1 : bfvOps.length).map((op) => {
                const pct = Math.min(100, (Math.log2(op.noise) / 17) * 100);
                return (
                  <div key={op.label} style={{ display: 'grid', gridTemplateColumns: '175px 1fr 115px', alignItems: 'center', gap: '0.55rem', fontSize: '0.74rem' }}>
                    <span className="mono">{op.label}</span>
                    <div className="metric-track" style={{ height: 16 }}>
                      <div className="metric-fill" style={{ width: `${pct}%`, background: op.overflow ? 'var(--danger)' : op.noise > 10000 ? 'var(--warn)' : 'var(--ok)' }} />
                    </div>
                    <span className="mono" style={{ textAlign: 'right', color: op.overflow ? 'var(--danger)' : 'var(--text)' }}>
                      |e|={op.noise.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DOMAIN 2: RNS ModSwitch */}
        {preset.domain === 'modswitch' && step >= 1 && (
          <div className="panel-box fhe-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
            <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
              RNS Modulus Switching Chain (Dividing by 60-bit Limb p_l Each Mul)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
              {msOps.slice(0, step === 1 ? 1 : msOps.length).map((op) => (
                <div key={op.label} style={{ display: 'grid', gridTemplateColumns: '190px 1fr 130px', alignItems: 'center', gap: '0.55rem', fontSize: '0.74rem' }}>
                  <span className="mono">{op.label}</span>
                  <div className="metric-track" style={{ height: 16 }}>
                    <div className="metric-fill" style={{ width: `${(op.noise / 64) * 100}%`, background: 'var(--ok)' }} />
                  </div>
                  <span className="mono" style={{ textAlign: 'right', color: 'var(--ok)' }}>
                    |e|≈{op.noise} · {op.ceilingBits}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DOMAIN 3: CKKS IND-CPA^D */}
        {preset.domain === 'ckks' && step >= 1 && (
          <div className="lab-grid-2 fhe-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  CKKS Shared Decryption Guard
                </span>
                <button
                  type="button"
                  className={`step-btn ${enableFlooding ? 'primary' : ''}`}
                  style={{ fontSize: '0.71rem' }}
                  onClick={() => setEnableFlooding((v) => !v)}
                >
                  {enableFlooding ? 'Noise Flooding ON (+40b)' : 'Noise Flooding OFF (Raw m̃)'}
                </button>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>True plaintext m:</strong> 3.141590</div>
                <div><strong>Accumulated RLWE error e:</strong> +0.000412</div>
                <div><strong>Flooding noise η:</strong> {enableFlooding ? '+0.019840 (masks e!)' : '0.000000 (none)'}</div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box fhe-lab-anim" style={{ padding: '0.75rem 0.9rem', borderColor: enableFlooding ? 'var(--ok-border)' : 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: enableFlooding ? 'var(--ok)' : 'var(--danger)' }}>
                  Returned Value m̃ &amp; Key Recovery Risk
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>Decrypted m̃ = m + e + η:</strong> {enableFlooding ? '3.161842' : '3.142002'}</div>
                  <div style={{ fontWeight: 700, color: enableFlooding ? 'var(--ok)' : 'var(--danger)' }}>
                    {enableFlooding
                      ? 'SAFE (IND-CPA^D): 2⁴⁰× flooding noise destroys linear equations in sk!'
                      : 'LEAK! Attacker solves e = b − ⟨a, s⟩ − Δm across ~N outputs to recover secret key s!'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 4: TFHE PBS */}
        {preset.domain === 'tfhe' && step >= 1 && (
          <div className="lab-grid-2 fhe-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  3-Bit Signed LWE Input &amp; Test-Poly LUT
                </span>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  {(['relu', 'sign', 'sq'] as const).map((k) => (
                    <button key={k} type="button" className={`step-btn ${lutKind === k ? 'primary' : ''}`} style={{ fontSize: '0.7rem' }} onClick={() => setLutKind(k)}>
                      {k.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.45rem' }}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((v) => {
                  const sv = v >= 4 ? v - 8 : v;
                  return (
                    <button key={v} type="button" className={`step-btn ${tfheMsg === v ? 'primary' : ''}`} style={{ fontSize: '0.71rem' }} onClick={() => setTfheMsg(v)}>
                      {sv}
                    </button>
                  );
                })}
              </div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Input noisy LWE(m={tfheData.signedVal}) has error |e_in| = {tfheData.inputNoise} (near ceiling 512).
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box fhe-lab-anim" style={{ padding: '0.75rem 0.9rem', borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  CMUX Blind Rotation &amp; SampleExtract Output
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>Rotated T(X) → X⁰ coeff:</strong> <Sparkles size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {tfheData.lutLabel}</div>
                  <div><strong>Input error |e_in|:</strong> {tfheData.inputNoise} → <strong>Output error |e_out|: {tfheData.outputNoise}</strong></div>
                  <div style={{ color: 'var(--ok)', fontWeight: 700 }}>
                    Programmable Bootstrap completed: non-linear LUT evaluated AND noise refreshed!
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="panel-box fhe-lab-anim" style={{ padding: '0.65rem 0.9rem', borderColor: isDangerVerdict ? 'var(--danger-border)' : 'var(--ok-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Homomorphic Outcome
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {isDangerVerdict ? <ShieldAlert size={15} /> : preset.domain === 'tfhe' ? <Cpu size={15} /> : <ShieldCheck size={15} />}
                {preset.domain === 'bfv' && 'NOISE OVERFLOW AT MUL #4'}
                {preset.domain === 'modswitch' && 'RNS LIMB DROP KEPT NOISE BOUNDED'}
                {preset.domain === 'ckks' && (enableFlooding ? 'IND-CPA^D PROTECTED BY FLOODING' : 'RAW m̃ LEAKED SECRET KEY')}
                {preset.domain === 'tfhe' && `PBS OUTPUT: ${tfheData.lutLabel} (|e|=32)`}
              </span>
            </div>
          </div>
        )}

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step < 3 ? (
              <HelpCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : isDangerVerdict ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>{preset.stepLabels[step]}:</strong> {preset.stepSummaries[step]}
            </div>
          </div>
          {step === 3 && prediction !== null && (
            <div className="mono" style={{ fontSize: '0.74rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', width: '100%', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span>
                Your prediction:{' '}
                <strong style={{ color: isPredictionMatch ? 'var(--ok)' : 'var(--danger)' }}>
                  {isPredictionMatch ? 'Correct!' : 'Incorrect'} ({TRUTH_LABELS[prediction]})
                </strong>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Lock size={12} /> Observed: {TRUTH_LABELS[actualOutcome]}
              </span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
