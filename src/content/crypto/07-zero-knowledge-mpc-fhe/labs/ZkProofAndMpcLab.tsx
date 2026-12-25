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

type PresetId = 'r1cs-tamper' | 'r1cs-valid' | 'shamir-under' | 'shamir-quorum' | 'fhe-overflow' | 'fhe-bootstrap';
type LabDomain = 'r1cs' | 'shamir' | 'fhe';
type PredictionChoice =
  | 'r1cs-pass'
  | 'r1cs-catch'
  | 'shamir-recover'
  | 'shamir-ambiguous'
  | 'fhe-decrypt-ok'
  | 'fhe-noise-fail';

interface PresetConfig {
  id: PresetId;
  domain: LabDomain;
  title: string;
  badge: string;
  prompt: string;
  truth: PredictionChoice;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, PresetConfig> = {
  'r1cs-valid': {
    id: 'r1cs-valid',
    domain: 'r1cs',
    title: 'R1CS Witness Satisfaction (x³ + x + 5 mod 97)',
    badge: 'ZKP · R1CS Valid',
    prompt: 'Prover supplies x = 3 and flattened wires (t₁=9, t₂=27, y=35) mod 97. What happens across Gates 1–3?',
    truth: 'r1cs-pass',
    stepLabels: ['0. Predict', '1. Flatten Witness', '2. Evaluate Gates', '3. Verifier Result'],
    stepSummaries: [
      'Choose a hypothesis for whether the witness vector z satisfies every R1CS inner-product constraint mod 97.',
      'Witness vector z = (1, x=3, y=35, t₁=9, t₂=27) maps all private and public wires over F_97.',
      'Each gate computes (aᵢ·z) · (bᵢ·z) − (cᵢ·z) mod 97 across the 3 constraints.',
      'All 3 R1CS constraints vanish mod 97: the prover holds a valid witness for y = 35.',
    ],
  },
  'r1cs-tamper': {
    id: 'r1cs-tamper',
    domain: 'r1cs',
    title: 'R1CS Cheating Prover (Claimed y = 40 with x = 3)',
    badge: 'ZKP · Soundness Trap',
    prompt: 'Prover claims false output y = 40 while keeping x = 3 (or forging t₂ = 32 to pass Gate 3). Can they pass all 3 gates?',
    truth: 'r1cs-catch',
    stepLabels: ['0. Predict', '1. Tampered Witness', '2. Evaluate Gates', '3. Soundness Rejection'],
    stepSummaries: [
      'Predict whether tweaking an intermediate wire t₂ = 32 lets a cheating prover fake y = 40.',
      'Prover sets t₂ = 32 to make Gate 3 (t₂ + x + 5 = 40) balance—hoping earlier gates go unchecked.',
      'Gate 1 passes (3·3 = 9), Gate 3 passes (32+3+5 = 40), but Gate 2 catches t₁·x = 27 ≠ 32 mod 97!',
      'Soundness holds: a verifier checks random linear combinations of ALL constraints at once, catching the discrepancy.',
    ],
  },
  'shamir-under': {
    id: 'shamir-under',
    domain: 'shamir',
    title: 'Shamir (3, 5) Secret Sharing with Only 2 Shares',
    badge: 'MPC · Below Threshold',
    prompt: 'Secret s = 42 is split using a degree-2 polynomial mod 257 (threshold t = 3). You hold 2 shares (x=1, x=2). What can you deduce?',
    truth: 'shamir-ambiguous',
    stepLabels: ['0. Predict', '1. Collect Shares', '2. Interpolate at 0', '3. Secrecy Analysis'],
    stepSummaries: [
      'Predict whether 2 shares leak partial bits of s = 42 or leave every candidate secret in F_257 equally likely.',
      'Only 2 points {(1, 68), (2, 108)} are available—one short of the degree-2 polynomial threshold t = 3.',
      'A linear fit gives f_lin(0) = 28 ≠ 42; worse, ANY guess s* ∈ [0, 256] uniquely defines a valid quadratic through these 2 points!',
      'Information-theoretic secrecy: 2 shares carry zero bits of Shannon information about s.',
    ],
  },
  'shamir-quorum': {
    id: 'shamir-quorum',
    domain: 'shamir',
    title: 'Shamir (3, 5) Reconstruction with 3-of-5 Quorum',
    badge: 'MPC · Quorum Met',
    prompt: 'Three parties pool shares {(1, 68), (2, 108), (4, 230)} over F_257 without revealing the polynomial coefficients a₁, a₂. Does f(0) recover s?',
    truth: 'shamir-recover',
    stepLabels: ['0. Predict', '1. Pool 3 Shares', '2. Lagrange Basis λⱼ', '3. Reconstruct s = f(0)'],
    stepSummaries: [
      'Predict whether 3 distinct points uniquely pin down the degree-2 polynomial at X = 0 mod 257.',
      'Quorum size k = 3 meets threshold t = 3: shares at x = {1, 2, 4} enter Lagrange interpolation.',
      'Compute Lagrange basis weights λ₁, λ₂, λ₄ at X = 0 using modular inverses in F_257.',
      'Exact recovery: Σ yⱼ·λⱼ ≡ 42 (mod 257), matching the original dealer secret!',
    ],
  },
  'fhe-overflow': {
    id: 'fhe-overflow',
    domain: 'fhe',
    title: 'Leveled FHE Depth-4 Circuit Without Bootstrapping',
    badge: 'FHE · Noise Overflow',
    prompt: 'Fresh LWE ciphertext has noise |e₀| = 16 vs ceiling q/4 = 65,536 (16-bit budget). We run 4 consecutive homomorphic squarings/multiplications. What happens?',
    truth: 'fhe-noise-fail',
    stepLabels: ['0. Predict', '1. Fresh Enc(m)', '2. Mul Chain Growth', '3. Decryption Ceiling'],
    stepSummaries: [
      'Predict whether 4 multiplicative levels stay under the 65,536 LWE noise threshold.',
      'Fresh ciphertext Enc(m) starts at |e₀| = 16 (4 bits used, 12 bits of noise budget remaining).',
      'Each homomorphic Mul compounds error quadratically/multiplicatively: 16 → 272 → 4,368 → 69,904!',
      'Noise 69,904 ≥ 65,536 overflows into the plaintext MSB—Dec(ct) returns corrupted garbage!',
    ],
  },
  'fhe-bootstrap': {
    id: 'fhe-bootstrap',
    domain: 'fhe',
    title: 'Deep FHE Circuit + Gentry Bootstrapping Refresh',
    badge: 'FHE · Bootstrapped',
    prompt: 'Same depth-4 multiplicative circuit, but we insert Gentry Bootstrapping after Mul #2 to homomorphically evaluate Dec(Enc(sk), ct). What happens?',
    truth: 'fhe-decrypt-ok',
    stepLabels: ['0. Predict', '1. Fresh Enc(m)', '2. Mul + Bootstrap', '3. Clean Decryption'],
    stepSummaries: [
      'Predict whether bootstrapping after Mul #2 keeps the final depth-4 output below 65,536.',
      'Fresh ciphertext starts at |e₀| = 16 and runs two multiplications up to |e| = 4,368.',
      'Bootstrap homomorphically runs Dec using Enc(sk), dropping noise from 4,368 back to a fresh floor |e| = 32!',
      'Remaining two multiplications finish at |e| = 8,224 ≪ 65,536—exact plaintext recovers cleanly!',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  r1cs: [
    { id: 'r1cs-pass', label: 'All 3 R1CS constraints vanish mod 97 (proof accepted)' },
    { id: 'r1cs-catch', label: 'At least one R1CS gate fails mod 97 (cheating caught)' },
  ],
  shamir: [
    { id: 'shamir-recover', label: 'Lagrange interpolation uniquely recovers s = 42 mod 257' },
    { id: 'shamir-ambiguous', label: 'Every secret s* ∈ F_257 remains equally consistent (0 bits leaked)' },
  ],
  fhe: [
    { id: 'fhe-decrypt-ok', label: 'Final noise stays below q/4 = 65,536 (clean decryption)' },
    { id: 'fhe-noise-fail', label: 'Noise exceeds q/4 = 65,536 and corrupts plaintext MSB' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'r1cs-pass': 'All 3 R1CS gates satisfied',
  'r1cs-catch': 'R1CS soundness catches mismatch',
  'shamir-recover': 'Exact secret s = 42 recovered',
  'shamir-ambiguous': 'Ambiguous (0 bits leaked)',
  'fhe-decrypt-ok': 'Noise < q/4 (decrypts cleanly)',
  'fhe-noise-fail': 'Noise ≥ q/4 (decryption corrupted)',
};

// ---------------------------------------------------------------------------
// Finite-field helpers for R1CS (F_97) & Shamir (F_257)
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export function ZkProofAndMpcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('r1cs-tamper');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Interactive overrides for deeper exploration once revealed
  const [xInput, setXInput] = useState<number>(3);
  const [tamperT2, setTamperT2] = useState<boolean>(true);
  const [selectedShareIds, setSelectedShareIds] = useState<number[]>([1, 2]);
  const [probeCandidate, setProbeCandidate] = useState<number>(177);
  const [bootAfterMul2, setBootAfterMul2] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const cards = containerRef.current.querySelectorAll('.zkp-lab-anim');
      if (cards.length === 0) return;
      gsap.fromTo(cards, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.05, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'r1cs-valid') {
      setXInput(3);
      setTamperT2(false);
    } else if (id === 'r1cs-tamper') {
      setXInput(3);
      setTamperT2(true);
    } else if (id === 'shamir-under') {
      setSelectedShareIds([1, 2]);
    } else if (id === 'shamir-quorum') {
      setSelectedShareIds([1, 2, 4]);
    } else if (id === 'fhe-overflow') {
      setBootAfterMul2(false);
    } else if (id === 'fhe-bootstrap') {
      setBootAfterMul2(true);
    }
  };

  const resetLab = () => {
    selectPreset(presetId);
  };

  // 1. R1CS computation over F_97 for y = x^3 + x + 5
  const r1csData = useMemo(() => {
    const P = 97;
    const x = mod(xInput, P);
    const t1 = mod(x * x, P);
    const honestT2 = mod(t1 * x, P);
    const honestY = mod(honestT2 + x + 5, P);
    const claimedY = tamperT2 ? mod(honestY + 5, P) : honestY;
    const t2 = tamperT2 ? mod(claimedY - x - 5, P) : honestT2;
    // z = [1, x, y, t1, t2]
    const z = [1, x, claimedY, t1, t2];

    const gates = [
      {
        name: 'Gate 1: t₁ = x · x',
        a: [0, 1, 0, 0, 0],
        b: [0, 1, 0, 0, 0],
        c: [0, 0, 0, 1, 0],
      },
      {
        name: 'Gate 2: t₂ = t₁ · x',
        a: [0, 0, 0, 1, 0],
        b: [0, 1, 0, 0, 0],
        c: [0, 0, 0, 0, 1],
      },
      {
        name: 'Gate 3: (t₂ + x + 5) · 1 = y',
        a: [5, 1, 0, 0, 1],
        b: [1, 0, 0, 0, 0],
        c: [0, 0, 1, 0, 0],
      },
    ].map((g) => {
      const az = mod(g.a.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const bz = mod(g.b.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const cz = mod(g.c.reduce((acc, v, i) => acc + v * z[i], 0), P);
      const lhs = mod(az * bz, P);
      return { ...g, az, bz, cz, lhs, ok: lhs === cz };
    });

    const allOk = gates.every((g) => g.ok);
    return { P, z, honestY, claimedY, gates, allOk };
  }, [xInput, tamperT2]);

  // 2. Shamir (3, 5) over F_257: f(X) = 42 + 19X + 7X^2 mod 257
  const shamirData = useMemo(() => {
    const P = 257;
    const trueSecret = 42;
    const allShares = [1, 2, 3, 4, 5].map((xi) => ({
      x: xi,
      y: mod(trueSecret + 19 * xi + 7 * xi * xi, P),
    }));
    const active = allShares.filter((sh) => selectedShareIds.includes(sh.x));

    const terms = active.map((sh) => {
      let num = 1;
      let den = 1;
      for (const other of active) {
        if (other.x === sh.x) continue;
        num = mod(num * -other.x, P);
        den = mod(den * (sh.x - other.x), P);
      }
      const lambda = mod(num * modInv(den, P), P);
      const contrib = mod(sh.y * lambda, P);
      return { x: sh.x, y: sh.y, lambda, contrib };
    });

    const reconstructed = mod(
      terms.reduce((acc, t) => acc + t.contrib, 0),
      P
    );

    // If exactly 2 shares are held, compute the unique quadratic passing through (0, probeCandidate) and those 2 shares
    let forgedPoly: { c0: number; c1: number; c2: number } | null = null;
    if (active.length === 2) {
      const pts = [{ x: 0, y: mod(probeCandidate, P) }, ...active];
      // Evaluate Lagrange polynomial coefficients via direct 3-point interpolation
      let c0 = 0;
      let c1 = 0;
      let c2 = 0;
      for (let i = 0; i < 3; i++) {
        const xi = pts[i].x;
        const yi = pts[i].y;
        const others = pts.filter((_, j) => j !== i);
        const xj = others[0].x;
        const xk = others[1].x;
        const denInv = modInv((xi - xj) * (xi - xk), P);
        const scale = mod(yi * denInv, P);
        c2 = mod(c2 + scale, P);
        c1 = mod(c1 + scale * -(xj + xk), P);
        c0 = mod(c0 + scale * (xj * xk), P);
      }
      forgedPoly = { c0, c1, c2 };
    }

    return {
      P,
      trueSecret,
      allShares,
      active,
      terms,
      reconstructed,
      quorumMet: active.length >= 3,
      forgedPoly,
    };
  }, [selectedShareIds, probeCandidate]);

  // 3. FHE LWE noise budget trace (ceiling q/4 = 65536)
  const fheData = useMemo(() => {
    const CEILING = 65536;
    const FRESH_NOISE = 16;
    const REL_CONST = 16;
    const BOOT_FLOOR = 32;

    const ops: { label: string; kind: 'fresh' | 'mul' | 'boot'; noise: number; budgetBits: number; overflow: boolean }[] = [];
    let noise = FRESH_NOISE;
    const calcBits = (n: number) => Math.max(0, Number((Math.log2(CEILING) - Math.log2(Math.max(1, n))).toFixed(1)));

    ops.push({ label: 'Fresh Enc(m)', kind: 'fresh', noise, budgetBits: calcBits(noise), overflow: noise >= CEILING });

    // 4 multiplicative levels (multiplying against fresh noise factor 16 + relinearization error 16)
    for (let level = 1; level <= 4; level++) {
      noise = noise * 16 + REL_CONST;
      ops.push({
        label: `Mul Level ${level} (× ct_fresh)`,
        kind: 'mul',
        noise,
        budgetBits: calcBits(noise),
        overflow: noise >= CEILING,
      });
      if (level === 2 && bootAfterMul2) {
        noise = BOOT_FLOOR;
        ops.push({
          label: 'Bootstrap(Enc(sk), ct)',
          kind: 'boot',
          noise,
          budgetBits: calcBits(noise),
          overflow: noise >= CEILING,
        });
      }
    }

    const finalOverflow = ops[ops.length - 1].noise >= CEILING;
    return { CEILING, ops, finalOverflow };
  }, [bootAfterMul2]);

  const toggleShare = (x: number) => {
    setSelectedShareIds((prev) => {
      if (prev.includes(x)) {
        return prev.length > 1 ? prev.filter((id) => id !== x) : prev;
      }
      return [...prev, x].sort((a, b) => a - b);
    });
  };

  const canAdvance = step > 0 || prediction !== null;

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'r1cs') return r1csData.allOk ? 'r1cs-pass' : 'r1cs-catch';
    if (preset.domain === 'shamir') return shamirData.quorumMet ? 'shamir-recover' : 'shamir-ambiguous';
    return fheData.finalOverflow ? 'fhe-noise-fail' : 'fhe-decrypt-ok';
  }, [preset.domain, r1csData.allOk, shamirData.quorumMet, fheData.finalOverflow]);

  const isPredictionMatch = prediction === actualOutcome;
  const isFailureState =
    step === 3 &&
    ((preset.domain === 'r1cs' && !r1csData.allOk) ||
      (preset.domain === 'shamir' && !shamirData.quorumMet) ||
      (preset.domain === 'fhe' && fheData.finalOverflow));

  const bannerClass =
    step < 3 ? '' : isFailureState ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="ZKP (R1CS), Shamir (t, n) & FHE Noise Budget Lab"
      badge="POE Multi-Domain Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <button type="button" className="step-btn" onClick={resetLab}>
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Scenario Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => {
            const p = PRESETS[id];
            const active = id === presetId;
            return (
              <button
                key={id}
                type="button"
                className={`step-btn ${active ? 'active' : ''}`}
                style={{ fontSize: '0.74rem' }}
                onClick={() => selectPreset(id)}
              >
                {p.badge}
              </button>
            );
          })}
        </div>

        {/* Step Progress Strip */}
        <div className="lab-grid-4">
          {preset.stepLabels.map((lbl, idx) => {
            const active = idx === step;
            const locked = idx > 0 && prediction === null;
            return (
              <button
                key={lbl}
                type="button"
                disabled={locked}
                onClick={() => setStep(idx)}
                className={`step-btn ${active ? 'primary' : ''}`}
                style={{
                  justifyContent: 'center',
                  fontSize: '0.74rem',
                  opacity: locked ? 0.45 : idx <= step ? 1 : 0.72,
                }}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        {/* Step 0: Predict */}
        {step === 0 && (
          <div className="panel-box zkp-lab-anim" style={{ padding: '0.85rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
                <HelpCircle size={16} style={{ color: 'var(--accent)' }} />
                <span>Step 0 (Predict): {preset.title}</span>
              </div>
              <span className="status-pill status-pill--pilot mono">{preset.badge}</span>
            </div>

            <p style={{ margin: '0.45rem 0 0.65rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {preset.prompt}
            </p>

            <div className="lab-grid-2">
              {PREDICTIONS[preset.domain].map((opt) => {
                const chosen = prediction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${chosen ? 'correct' : ''}`}
                    style={{ textAlign: 'left', padding: '0.6rem 0.75rem' }}
                    onClick={() => setPrediction(opt.id)}
                  >
                    <div style={{ fontWeight: 650, fontSize: '0.82rem' }}>{opt.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* DOMAIN 1: R1CS Witness Checker */}
        {preset.domain === 'r1cs' && step >= 1 && (
          <div className="lab-grid-2 zkp-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Step 1 · Witness Vector z over F_97
                </span>
                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                  <label className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    x =
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={xInput}
                      onChange={(e) => setXInput(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                      style={{
                        width: 48,
                        marginLeft: 4,
                        padding: '2px 5px',
                        borderRadius: 4,
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-subtle)',
                        color: 'var(--text)',
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className={`step-btn ${tamperT2 ? 'active' : ''}`}
                    style={{ fontSize: '0.71rem' }}
                    onClick={() => setTamperT2((v) => !v)}
                  >
                    {tamperT2 ? 'Tampered y+5' : 'Honest Witness'}
                  </button>
                </div>
              </div>

              <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
                <div><strong>Circuit:</strong> y ≡ x³ + x + 5 (mod 97)</div>
                <div><strong>z[0] (const):</strong> 1</div>
                <div><strong>z[1] (secret x):</strong> {r1csData.z[1]}</div>
                <div style={{ color: tamperT2 ? 'var(--danger)' : 'var(--ok)' }}>
                  <strong>z[2] (public y):</strong> {r1csData.z[2]} (honest = {r1csData.honestY})
                </div>
                <div><strong>z[3] (wire t₁ = x²):</strong> {r1csData.z[3]}</div>
                <div style={{ color: tamperT2 ? 'var(--warn)' : 'var(--text)' }}>
                  <strong>z[4] (wire t₂):</strong> {r1csData.z[4]}
                </div>
              </div>
            </div>

            {step >= 2 && (
              <div
                className="panel-box zkp-lab-anim"
                style={{
                  padding: '0.75rem 0.9rem',
                  borderColor: r1csData.allOk ? 'var(--ok-border)' : 'var(--danger-border)',
                }}
              >
                <div className="panel-box-title" style={{ color: r1csData.allOk ? 'var(--ok)' : 'var(--danger)' }}>
                  Step 2 · Gate Inner Products (aᵢ·z)(bᵢ·z) ≡ cᵢ·z (mod 97)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                  {r1csData.gates.map((g) => (
                    <div
                      key={g.name}
                      style={{
                        padding: '0.35rem 0.5rem',
                        borderRadius: 6,
                        background: g.ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
                        border: `1px solid ${g.ok ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                      }}
                    >
                      <div style={{ fontWeight: 700, color: g.ok ? 'var(--ok)' : 'var(--danger)' }}>
                        {g.name} — {g.ok ? 'PASS' : 'FAIL'}
                      </div>
                      <div style={{ color: 'var(--text-secondary)' }}>
                        ({g.az}) · ({g.bz}) ≡ {g.lhs} vs c·z = {g.cz} (mod 97)
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {preset.domain === 'r1cs' && step >= 3 && (
          <div
            className="panel-box zkp-lab-anim"
            style={{
              padding: '0.7rem 0.9rem',
              borderColor: r1csData.allOk ? 'var(--ok-border)' : 'var(--danger-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="panel-box-title" style={{ margin: 0, color: r1csData.allOk ? 'var(--ok)' : 'var(--danger)' }}>
                Step 3 · Knowledge Soundness Verdict
              </span>
              <span className="mono" style={{ fontWeight: 700, fontSize: '0.78rem', color: r1csData.allOk ? 'var(--ok)' : 'var(--danger)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {r1csData.allOk ? (
                  <>
                    <ShieldCheck size={15} /> ALL 3 CONSTRAINTS SATISFIED (PROOF VALID)
                  </>
                ) : (
                  <>
                    <ShieldAlert size={15} /> CONSTRAINT VIOLATION (CHEATING REJECTED)
                  </>
                )}
              </span>
            </div>
          </div>
        )}

        {/* DOMAIN 2: Shamir (3, 5) Secret Sharing */}
        {preset.domain === 'shamir' && step >= 1 && (
          <div className="lab-grid-2 zkp-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                Step 1 · Select Shares from f(X) = 42 + 19X + 7X² mod 257 (t = 3)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.55rem' }}>
                {shamirData.allShares.map((sh) => {
                  const chosen = selectedShareIds.includes(sh.x);
                  return (
                    <button
                      key={sh.x}
                      type="button"
                      className={`step-btn ${chosen ? 'primary' : ''}`}
                      style={{ fontSize: '0.74rem' }}
                      onClick={() => toggleShare(sh.x)}
                    >
                      ({sh.x}, {sh.y})
                    </button>
                  );
                })}
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div>
                  <strong>Selected Quorum:</strong> {shamirData.active.length} / 3 required
                </div>
                <div style={{ color: shamirData.quorumMet ? 'var(--ok)' : 'var(--warn)' }}>
                  <strong>Status:</strong>{' '}
                  {shamirData.quorumMet
                    ? 'Threshold t = 3 met — degree-2 polynomial uniquely determined.'
                    : 'Under threshold (< 3) — infinitely many (257) valid secrets fit!'}
                </div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box zkp-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Step 2 · Lagrange Basis Coefficients λⱼ at X = 0 (mod 257)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  {shamirData.terms.map((t) => (
                    <div key={t.x} className="kv-row">
                      <span>
                        Share x={t.x}, y={t.y}: λ_{t.x} = {t.lambda}
                      </span>
                      <span>
                        y·λ ≡ {t.contrib}
                      </span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.35rem', fontWeight: 700, color: shamirData.quorumMet ? 'var(--ok)' : 'var(--danger)' }}>
                    Σ yⱼ·λⱼ ≡ {shamirData.reconstructed} (mod 257){' '}
                    {shamirData.quorumMet ? '== TRUE SECRET 42!' : '≠ 42 (INCOMPLETE)'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {preset.domain === 'shamir' && step >= 3 && (
          <div
            className="panel-box zkp-lab-anim"
            style={{
              padding: '0.75rem 0.9rem',
              borderColor: shamirData.quorumMet ? 'var(--ok-border)' : 'var(--danger-border)',
            }}
          >
            {shamirData.quorumMet ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--ok)' }}>
                  Step 3 · Quorum Reconstructed Secret: s = {shamirData.reconstructed}
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Lock size={14} /> Any 3-of-5 shares suffice; 2 shares reveal 0 bits.
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, color: 'var(--danger)' }}>
                    Step 3 · Information-Theoretic Ambiguity Simulator (2 Shares Only)
                  </span>
                  <label className="mono" style={{ fontSize: '0.74rem' }}>
                    Guess s* =
                    <input
                      type="number"
                      min={0}
                      max={256}
                      value={probeCandidate}
                      onChange={(e) => setProbeCandidate(mod(Number(e.target.value) || 0, 257))}
                      style={{
                        width: 54,
                        marginLeft: 5,
                        padding: '2px 5px',
                        borderRadius: 4,
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-subtle)',
                        color: 'var(--text)',
                      }}
                    />
                  </label>
                </div>
                {shamirData.forgedPoly && (
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Unique quadratic matching your 2 shares AND f*(0) = {probeCandidate}:{' '}
                    <strong>
                      f*(X) = {shamirData.forgedPoly.c0} + {shamirData.forgedPoly.c1}X + {shamirData.forgedPoly.c2}X² (mod 257)
                    </strong>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 3: FHE Noise Budget Simulator */}
        {preset.domain === 'fhe' && step >= 1 && (
          <div className="panel-box zkp-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                Step 1–2 · LWE Noise Magnitude vs Decryption Ceiling (q/4 = 65,536)
              </span>
              <button
                type="button"
                className={`step-btn ${bootAfterMul2 ? 'primary' : ''}`}
                style={{ fontSize: '0.73rem' }}
                onClick={() => setBootAfterMul2((v) => !v)}
              >
                <Sparkles size={13} /> {bootAfterMul2 ? 'Bootstrapping ON (after Mul 2)' : 'Bootstrapping OFF (Leveled)'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {fheData.ops.slice(0, step === 1 ? 1 : fheData.ops.length).map((op) => {
                const pct = Math.min(100, (Math.log2(Math.max(2, op.noise)) / Math.log2(fheData.CEILING * 2)) * 100);
                const barColor = op.overflow
                  ? 'var(--danger)'
                  : op.kind === 'boot'
                  ? 'var(--teal)'
                  : op.noise > fheData.CEILING * 0.25
                  ? 'var(--warn)'
                  : 'var(--ok)';
                return (
                  <div key={op.label} style={{ display: 'grid', gridTemplateColumns: 'minmax(160px, 220px) 1fr 125px', alignItems: 'center', gap: '0.6rem', fontSize: '0.75rem' }}>
                    <span className="mono" style={{ fontWeight: op.kind === 'boot' ? 700 : 500, color: op.kind === 'boot' ? 'var(--teal)' : 'var(--text)' }}>
                      {op.label}
                    </span>
                    <div className="metric-track" style={{ height: 18 }}>
                      <div className="metric-fill" style={{ width: `${pct}%`, background: barColor }} />
                    </div>
                    <span className="mono" style={{ textAlign: 'right', color: op.overflow ? 'var(--danger)' : 'var(--text)' }}>
                      |e|={op.noise.toLocaleString()} ({op.budgetBits}b)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {preset.domain === 'fhe' && step >= 3 && (
          <div
            className="panel-box zkp-lab-anim"
            style={{
              padding: '0.7rem 0.9rem',
              borderColor: fheData.finalOverflow ? 'var(--danger-border)' : 'var(--ok-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: fheData.finalOverflow ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Homomorphic Decryption Outcome
              </span>
              <span className="mono" style={{ fontWeight: 700, fontSize: '0.78rem', color: fheData.finalOverflow ? 'var(--danger)' : 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {fheData.finalOverflow ? (
                  <>
                    <AlertTriangle size={15} /> NOISE OVERFLOW (|e| ≥ 65,536 → CORRUPTED)
                  </>
                ) : (
                  <>
                    <Cpu size={15} /> NOISE WITHIN BUDGET (EXACT DECRYPTION)
                  </>
                )}
              </span>
            </div>
          </div>
        )}

        {/* POE Status Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step < 3 ? (
              <HelpCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : isFailureState ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>{preset.stepLabels[step]}:</strong> {preset.stepSummaries[step]}
            </div>
          </div>

          {step === 3 && prediction !== null && (
            <div
              className="mono"
              style={{
                fontSize: '0.75rem',
                paddingTop: '0.25rem',
                borderTop: '1px solid var(--border)',
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <span>
                Your prediction:{' '}
                <strong style={{ color: isPredictionMatch ? 'var(--ok)' : 'var(--danger)' }}>
                  {isPredictionMatch ? 'Correct!' : 'Incorrect'} ({TRUTH_LABELS[prediction]})
                </strong>
              </span>
              <span>Observed truth: {TRUTH_LABELS[actualOutcome]}</span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
