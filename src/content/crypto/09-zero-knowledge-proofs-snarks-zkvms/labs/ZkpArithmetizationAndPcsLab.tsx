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
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'r1cs-valid' | 'r1cs-underconstrained' | 'frozen-heart' | 'pcs-tradeoff';
type LabDomain = 'r1cs' | 'underconstrained' | 'frozen' | 'pcs';
type PredictionChoice =
  | 'r1cs-pass'
  | 'r1cs-fail'
  | 'uc-exploit'
  | 'uc-blocked'
  | 'fh-forge'
  | 'fh-safe'
  | 'pcs-kzg-small'
  | 'pcs-fri-small';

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
  'r1cs-valid': {
    id: 'r1cs-valid',
    domain: 'r1cs',
    title: 'R1CS Witness & Gate Satisfaction (y = x³ + x + 5 mod 97)',
    badge: '1. R1CS Witness',
    prompt: 'Prover flattens y = x³ + x + 5 over F_97 into 3 quadratic gates. Predict whether tampering intermediate wire t₂ can fake y + 5.',
    stepLabels: ['0. Predict', '1. Flatten Witness', '2. Evaluate Gates', '3. Soundness Verdict'],
    stepSummaries: [
      'Lock a Step-0 prediction on whether honest witnesses pass all 3 R1CS gates and tampered wires are caught.',
      'Witness vector z = [1, x, y, t₁, t₂] maps public inputs and intermediate multiplication wires over F_97.',
      'Each R1CS row computes (aᵢ·z)(bᵢ·z) − (cᵢ·z) mod 97; additions fold into linear vectors at zero extra gate cost.',
      'All 3 gates must vanish simultaneously—faking y via t₂ passes Gate 3 but immediately fails Gate 2.',
    ],
  },
  'r1cs-underconstrained': {
    id: 'r1cs-underconstrained',
    domain: 'underconstrained',
    title: 'Under-Constrained Circom Bug: Missing b·(b − 1) === 0',
    badge: '2. Under-Constrained',
    prompt: 'A multiplexer computes out = b·10 + (1 − b)·1 over F_97, intending b ∈ {0, 1}. The author used <-- instead of enforcing b·(b − 1) === 0. Can a prover set b = 2 to mint out = 19?',
    stepLabels: ['0. Predict', '1. Circuit & Inputs', '2. Check Constraints', '3. Exploit Outcome'],
    stepSummaries: [
      'Predict whether omitting the Boolean constraint lets a cheating prover satisfy the circuit with non-binary b = 2.',
      'Prover feeds b = 2 into out = 9·b + 1 = 19 mod 97 instead of valid binary outputs {1, 10}.',
      'Only the linear output constraint runs if b·(b − 1) == 0 is toggled OFF, so Gate 1 passes with b = 2!',
      'Adding the single quadratic constraint b·(b − 1) ≡ 0 (mod 97) immediately rejects b = 2 (2·1 = 2 ≠ 0).',
    ],
  },
  'frozen-heart': {
    id: 'frozen-heart',
    domain: 'frozen',
    title: 'Frozen Heart: Weak Fiat–Shamir Transcript Omission',
    badge: '3. Frozen Heart',
    prompt: 'In Schnorr NIZK over Z_97, the verifier checks z·G ≡ R + c·Y (mod 97). If the transcript computes c = H(R) and omits public key Y, can an attacker forge a proof without knowing w?',
    stepLabels: ['0. Predict', '1. Transcript Hash', '2. Forgery Algebra', '3. Verifier Check'],
    stepSummaries: [
      'Predict whether omitting public statement Y from challenge hash H(...) allows signature/proof forgery.',
      'Weak Fiat–Shamir absorbs only commitment R; strong Fiat–Shamir absorbs domain ‖ Y ‖ R before squeezing c.',
      'With weak Fiat–Shamir, attacker picks any (z, R), computes c = H(R), and solves for a valid matching statement Y* = (z·G − R)·c⁻¹!',
      'Strong Fiat–Shamir binds Y into c before R can adapt, collapsing adaptive forgery.',
    ],
  },
  'pcs-tradeoff': {
    id: 'pcs-tradeoff',
    domain: 'pcs',
    title: 'Polynomial Commitment Scaling: KZG vs. IPA vs. FRI (2^k Gates)',
    badge: '4. PCS Scaling',
    prompt: 'At 2²⁰ (~1M) polynomial degree on BLS12-381 / Goldilocks, which PCS delivers constant ~48 B openings (requiring a trusted setup) vs. transparent O(log² N) post-quantum hashes?',
    stepLabels: ['0. Predict', '1. Degree 2^k', '2. Compare PCS', '3. Deployment Pick'],
    stepSummaries: [
      'Predict which PCS maintains constant O(1) opening size regardless of degree N = 2^k.',
      'Adjust circuit size N = 2^k from 2¹² (4K) up to 2²⁴ (16M) gates to inspect scaling curves.',
      'KZG stays 48 B + 2 pairings; IPA grows O(log N) proof + O(N) MSM verifier; FRI grows O(log² N) hashes (post-quantum).',
      'Production zkVMs run fast FRI STARKs on GPU clusters, then wrap the final proof in KZG/Groth16 for O(1) on-chain gas.',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  r1cs: [
    { id: 'r1cs-pass', label: 'Honest witness passes all 3 gates; tampered wire fails Gate 2' },
    { id: 'r1cs-fail', label: 'Tampering t₂ passes all 3 gates because Gate 3 only checks y' },
  ],
  underconstrained: [
    { id: 'uc-exploit', label: 'Without b·(b−1)=0, b=2 satisfies the circuit and forges out=19' },
    { id: 'uc-blocked', label: 'Finite field arithmetic mod 97 automatically forces b ∈ {0, 1}' },
  ],
  frozen: [
    { id: 'fh-forge', label: 'Omitting Y lets an attacker forge a valid-looking proof for a derived Y*' },
    { id: 'fh-safe', label: 'Hashing commitment R alone still binds public key Y via discrete log' },
  ],
  pcs: [
    { id: 'pcs-kzg-small', label: 'KZG gives O(1) ~48 B openings (trusted SRS); FRI gives ~60–150 KB (PQ)' },
    { id: 'pcs-fri-small', label: 'FRI gives 48 B openings with zero setup; KZG scales as O(N) bytes' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'r1cs-pass': 'Honest passes; tamper caught at Gate 2',
  'r1cs-fail': 'Tamper bypasses all gates',
  'uc-exploit': 'b=2 passes without Boolean constraint',
  'uc-blocked': 'F_97 rejects b=2 automatically',
  'fh-forge': 'Weak Fiat–Shamir allows forgery',
  'fh-safe': 'Weak Fiat–Shamir remains sound',
  'pcs-kzg-small': 'KZG O(1) ~48 B; FRI ~60–150 KB PQ',
  'pcs-fri-small': 'FRI 48 B; KZG O(N)',
};

function mod(a: number, p: number): number {
  return ((a % p) + p) % p;
}

function modInv(a: number, p: number): number {
  let t = 0;
  let newT = 1;
  let r = p;
  let newR = mod(a, p);
  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  return mod(t, p);
}

// Toy deterministic hash into Z_97 (avoiding 0 so c is invertible)
function toyHash(parts: number[]): number {
  let acc = 17;
  for (const v of parts) {
    acc = mod(acc * 31 + v + 7, 96);
  }
  return acc + 1;
}

export function ZkpArithmetizationAndPcsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('r1cs-underconstrained');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Domain 1: R1CS
  const [xInput, setXInput] = useState<number>(3);
  const [tamperR1cs, setTamperR1cs] = useState<boolean>(false);

  // Domain 2: Under-constrained
  const [bVal, setBVal] = useState<number>(2);
  const [enforceBool, setEnforceBool] = useState<boolean>(false);

  // Domain 3: Frozen Heart
  const [strongFs, setStrongFs] = useState<boolean>(false);
  const [forgedR, setForgedR] = useState<number>(25);
  const [forgedZ, setForgedZ] = useState<number>(41);

  // Domain 4: PCS
  const [logDegree, setLogDegree] = useState<number>(20);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = containerRef.current.querySelectorAll('.zkp2-lab-anim');
      if (nodes.length === 0) return;
      gsap.fromTo(nodes, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.05, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'r1cs-valid') {
      setXInput(3);
      setTamperR1cs(false);
    } else if (id === 'r1cs-underconstrained') {
      setBVal(2);
      setEnforceBool(false);
    } else if (id === 'frozen-heart') {
      setStrongFs(false);
      setForgedR(25);
      setForgedZ(41);
    } else if (id === 'pcs-tradeoff') {
      setLogDegree(20);
    }
  };

  // 1. R1CS data
  const r1csData = useMemo(() => {
    const P = 97;
    const x = mod(xInput, P);
    const t1 = mod(x * x, P);
    const honestT2 = mod(t1 * x, P);
    const honestY = mod(honestT2 + x + 5, P);
    const claimedY = tamperR1cs ? mod(honestY + 5, P) : honestY;
    const t2 = tamperR1cs ? mod(claimedY - x - 5, P) : honestT2;
    const z = [1, x, claimedY, t1, t2];

    const gates = [
      { name: 'Gate 1: t₁ = x · x', a: [0, 1, 0, 0, 0], b: [0, 1, 0, 0, 0], c: [0, 0, 0, 1, 0] },
      { name: 'Gate 2: t₂ = t₁ · x', a: [0, 0, 0, 1, 0], b: [0, 1, 0, 0, 0], c: [0, 0, 0, 0, 1] },
      { name: 'Gate 3: (t₂ + x + 5)·1 = y', a: [5, 1, 0, 0, 1], b: [1, 0, 0, 0, 0], c: [0, 0, 1, 0, 0] },
    ].map((g) => {
      const az = mod(g.a.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const bz = mod(g.b.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const cz = mod(g.c.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const lhs = mod(az * bz, P);
      return { ...g, az, bz, cz, lhs, ok: lhs === cz };
    });

    return { P, z, honestY, claimedY, gates, allOk: gates.every((g) => g.ok) };
  }, [xInput, tamperR1cs]);

  // 2. Under-constrained data
  const ucData = useMemo(() => {
    const P = 97;
    const b = mod(bVal, P);
    const out = mod(9 * b + 1, P);
    const muxGateOk = mod((9 * b + 1) * 1, P) === out;
    const boolCheckVal = mod(b * (b - 1), P);
    const boolGateOk = !enforceBool || boolCheckVal === 0;
    const accepted = muxGateOk && boolGateOk;
    const isValidBinary = b === 0 || b === 1;
    const exploitSucceeded = accepted && !isValidBinary;
    return { P, b, out, muxGateOk, boolCheckVal, boolGateOk, accepted, isValidBinary, exploitSucceeded };
  }, [bVal, enforceBool]);

  // 3. Frozen Heart data (toy additive Schnorr group Z_97 with generator G = 5)
  const fhData = useMemo(() => {
    const P = 97;
    const G = 5;
    const R = mod(forgedR, P);
    const z = mod(forgedZ, P);
    // Weak FS: c = H(R), attacker solves Y* = (z*G - R) * c^-1 mod 97
    const cWeak = toyHash([R]);
    const yStar = mod((z * G - R) * modInv(cWeak, P), P);

    // If strong FS is enabled, challenge uses H(domain=1, Y*, R) -> circularly invalidates Y*!
    const cUsed = strongFs ? toyHash([1, yStar, R]) : cWeak;
    const lhs = mod(z * G, P);
    const rhs = mod(R + cUsed * yStar, P);
    const verifies = lhs === rhs;
    return { P, G, R, z, cWeak, cUsed, yStar, lhs, rhs, verifies };
  }, [forgedR, forgedZ, strongFs]);

  // 4. PCS scaling data
  const pcsData = useMemo(() => {
    const n = 2 ** logDegree;
    const ipaBytes = (2 * logDegree + 2) * 32;
    const friBytes = Math.round((logDegree * logDegree * 190) / 1); // illustrative ~40-150 KB FRI blowup=8
    return {
      n,
      rows: [
        {
          name: 'KZG (BLS12-381)',
          proofBytes: 48,
          setup: 'Universal Trusted SRS',
          verifier: '2 Pairings · O(1)',
          pq: 'No (EC Pairing)',
          tone: 'var(--accent)',
        },
        {
          name: 'IPA / Bulletproofs (Pasta)',
          proofBytes: ipaBytes,
          setup: 'Transparent',
          verifier: `O(N) MSM (${(n / 1000).toFixed(0)}k pts)`,
          pq: 'No (ECC DL)',
          tone: 'var(--purple)',
        },
        {
          name: 'FRI (STARK / BabyBear)',
          proofBytes: friBytes,
          setup: 'Transparent',
          verifier: `O(log² N) ~${logDegree * logDegree} hashes`,
          pq: 'Yes (Hash-only)',
          tone: 'var(--ok)',
        },
      ],
    };
  }, [logDegree]);

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'r1cs') return !tamperR1cs || !r1csData.allOk ? 'r1cs-pass' : 'r1cs-fail';
    if (preset.domain === 'underconstrained') return ucData.exploitSucceeded ? 'uc-exploit' : 'uc-blocked';
    if (preset.domain === 'frozen') return fhData.verifies ? 'fh-forge' : 'fh-safe';
    return 'pcs-kzg-small';
  }, [preset.domain, tamperR1cs, r1csData.allOk, ucData.exploitSucceeded, fhData.verifies]);

  const isPredictionMatch = prediction === actualOutcome;
  const canAdvance = step > 0 || prediction !== null;

  const isDangerVerdict =
    step === 3 &&
    ((preset.domain === 'r1cs' && !r1csData.allOk) ||
      (preset.domain === 'underconstrained' && ucData.exploitSucceeded) ||
      (preset.domain === 'frozen' && fhData.verifies));

  const bannerClass = step < 3 ? '' : isDangerVerdict ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="ZKP Arithmetization, Under-Constrained Circuits, Frozen Heart & PCS Lab"
      badge="Step-0 POE · Ch 9"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <button type="button" className="step-btn" onClick={() => selectPreset(presetId)}>
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3 || !canAdvance}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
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
          <div className="panel-box zkp2-lab-anim" style={{ padding: '0.8rem 0.95rem' }}>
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

        {/* DOMAIN 1: R1CS */}
        {preset.domain === 'r1cs' && step >= 1 && (
          <div className="lab-grid-2 zkp2-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Witness Vector z over F_97
                </span>
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <label className="mono" style={{ fontSize: '0.73rem' }}>
                    x =
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={xInput}
                      onChange={(e) => setXInput(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                      style={{ width: 46, marginLeft: 4, padding: '2px 4px', borderRadius: 4, border: '1px solid var(--border-strong)', background: 'var(--bg-subtle)', color: 'var(--text)' }}
                    />
                  </label>
                  <button
                    type="button"
                    className={`step-btn ${tamperR1cs ? 'active' : ''}`}
                    style={{ fontSize: '0.71rem' }}
                    onClick={() => setTamperR1cs((v) => !v)}
                  >
                    {tamperR1cs ? 'Tamper y+5 (t₂ faked)' : 'Honest Witness'}
                  </button>
                </div>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
                <div><strong>z = [1, x, y, t₁, t₂]:</strong> [{r1csData.z.join(', ')}]</div>
                <div style={{ color: tamperR1cs ? 'var(--danger)' : 'var(--ok)' }}>
                  <strong>Claimed y:</strong> {r1csData.claimedY} (honest = {r1csData.honestY})
                </div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box zkp2-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: r1csData.allOk ? 'var(--ok)' : 'var(--danger)' }}>
                  Gate Evaluation (a·z)(b·z) ≡ c·z (mod 97)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  {r1csData.gates.map((g) => (
                    <div
                      key={g.name}
                      style={{
                        padding: '0.3rem 0.5rem',
                        borderRadius: 6,
                        background: g.ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
                        border: `1px solid ${g.ok ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                      }}
                    >
                      <strong style={{ color: g.ok ? 'var(--ok)' : 'var(--danger)' }}>{g.name}: {g.ok ? 'PASS' : 'FAIL'}</strong>{' '}
                      ({g.az}·{g.bz} ≡ {g.lhs} vs {g.cz})
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 2: Under-Constrained */}
        {preset.domain === 'underconstrained' && step >= 1 && (
          <div className="lab-grid-2 zkp2-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Circom Witness Assignment (b &lt;-- input)
                </span>
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <label className="mono" style={{ fontSize: '0.73rem' }}>
                    b =
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={bVal}
                      onChange={(e) => setBVal(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
                      style={{ width: 46, marginLeft: 4, padding: '2px 4px', borderRadius: 4, border: '1px solid var(--border-strong)', background: 'var(--bg-subtle)', color: 'var(--text)' }}
                    />
                  </label>
                  <button
                    type="button"
                    className={`step-btn ${enforceBool ? 'primary' : ''}`}
                    style={{ fontSize: '0.71rem' }}
                    onClick={() => setEnforceBool((v) => !v)}
                  >
                    {enforceBool ? 'b·(b−1) === 0 ON' : 'b·(b−1) === 0 OFF'}
                  </button>
                </div>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div><strong>Intended outputs:</strong> b=0 → out=1, b=1 → out=10</div>
                <div style={{ color: ucData.isValidBinary ? 'var(--ok)' : 'var(--danger)' }}>
                  <strong>Injected b = {ucData.b}</strong> → computed out = 9·{ucData.b} + 1 = <strong>{ucData.out}</strong>
                </div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box zkp2-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: ucData.accepted ? (ucData.exploitSucceeded ? 'var(--danger)' : 'var(--ok)') : 'var(--ok)' }}>
                  Verifier Constraint Checks
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div>Gate 1 (out === 9·b + 1): <strong>PASS</strong> ({ucData.out} ≡ {ucData.out})</div>
                  <div>
                    Gate 2 (b·(b − 1) === 0):{' '}
                    {enforceBool ? (
                      <strong style={{ color: ucData.boolGateOk ? 'var(--ok)' : 'var(--danger)' }}>
                        {ucData.boolGateOk ? 'PASS (0 ≡ 0)' : `FAIL (${ucData.boolCheckVal} ≠ 0)`}
                      </strong>
                    ) : (
                      <span style={{ color: 'var(--warn)' }}>OMITTED (not constrained!)</span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, color: ucData.exploitSucceeded ? 'var(--danger)' : 'var(--ok)' }}>
                    {ucData.exploitSucceeded
                      ? `EXPLOIT: Non-binary b=${ucData.b} passed proof & forged out=${ucData.out}!`
                      : ucData.accepted
                      ? 'VALID: Binary input accepted cleanly.'
                      : 'SAFE: Boolean constraint blocked forged witness!'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 3: Frozen Heart */}
        {preset.domain === 'frozen' && step >= 1 && (
          <div className="lab-grid-2 zkp2-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Fiat–Shamir Transcript Mode
                </span>
                <button
                  type="button"
                  className={`step-btn ${strongFs ? 'primary' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setStrongFs((v) => !v)}
                >
                  {strongFs ? 'Strong FS: H(domain ‖ Y ‖ R)' : 'Weak FS: H(R) (Frozen Heart)'}
                </button>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>Attacker picks arbitrary (R, z):</strong> R = {fhData.R}, z = {fhData.z} (G = 5 mod 97)</div>
                <div><strong>Step 1 (weak challenge):</strong> c_weak = H(R) = {fhData.cWeak}</div>
                <div><strong>Derived forged key Y*:</strong> (z·G − R)·c_weak⁻¹ ≡ <strong>{fhData.yStar}</strong> (no secret w known!)</div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box zkp2-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: fhData.verifies ? 'var(--danger)' : 'var(--ok)' }}>
                  Verifier Equation: z·G ≡ R + c·Y* (mod 97)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div>Challenge computed by verifier: <strong>c = {fhData.cUsed}</strong></div>
                  <div>LHS (z·G mod 97) = <strong>{fhData.lhs}</strong></div>
                  <div>RHS (R + c·Y* mod 97) = <strong>{fhData.rhs}</strong></div>
                  <div style={{ fontWeight: 700, color: fhData.verifies ? 'var(--danger)' : 'var(--ok)' }}>
                    {fhData.verifies
                      ? 'FORGERY ACCEPTED! Attacker created valid proof for Y* without witness w.'
                      : 'FORGERY REJECTED! Binding Y* into H(domain ‖ Y* ‖ R) broke the match.'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 4: PCS Scaling */}
        {preset.domain === 'pcs' && step >= 1 && (
          <div className="panel-box zkp2-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                Circuit / Polynomial Degree: N = 2^{logDegree} ({pcsData.n.toLocaleString()} constraints)
              </span>
              <label className="mono" style={{ fontSize: '0.74rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                log₂(N) = {logDegree}
                <input
                  type="range"
                  min={12}
                  max={24}
                  step={2}
                  value={logDegree}
                  onChange={(e) => setLogDegree(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="lab-grid-3">
              {pcsData.rows.map((r) => (
                <div key={r.name} className="panel-box" style={{ borderTop: `3px solid ${r.tone}`, padding: '0.55rem 0.7rem' }}>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.78rem', color: r.tone }}>{r.name}</div>
                  <div className="kv-list mono" style={{ fontSize: '0.73rem', marginTop: '0.3rem' }}>
                    <div><strong>1-pt Opening:</strong> {r.proofBytes >= 1024 ? `${(r.proofBytes / 1024).toFixed(1)} KB` : `${r.proofBytes} B`}</div>
                    <div><strong>Verify:</strong> {r.verifier}</div>
                    <div><strong>Setup:</strong> {r.setup}</div>
                    <div><strong>Post-Quantum:</strong> {r.pq}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="panel-box zkp2-lab-anim" style={{ padding: '0.65rem 0.9rem', borderColor: isDangerVerdict ? 'var(--danger-border)' : 'var(--ok-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Observed Cryptographic Verdict
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {isDangerVerdict ? <ShieldAlert size={15} /> : preset.domain === 'pcs' ? <Cpu size={15} /> : <ShieldCheck size={15} />}
                {preset.domain === 'r1cs' && (r1csData.allOk ? 'ALL GATES SATISFIED' : 'TAMPER CAUGHT AT GATE 2')}
                {preset.domain === 'underconstrained' && (ucData.exploitSucceeded ? 'UNDER-CONSTRAINED EXPLOIT SUCCEEDED' : 'SOUNDNESS PROTECTED')}
                {preset.domain === 'frozen' && (fhData.verifies ? 'FROZEN HEART FORGERY SUCCEEDED' : 'STRONG FIAT–SHAMIR BLOCKED FORGERY')}
                {preset.domain === 'pcs' && 'KZG O(1) vs FRI TRANSPARENT PQ TRADE-OFF VERIFIED'}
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
