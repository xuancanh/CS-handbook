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
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'shamir-vss' | 'yao-garble' | 'spdz-mac' | 'path-oram';
type LabDomain = 'shamir' | 'yao' | 'spdz' | 'oram';
type PredictionChoice =
  | 'shamir-quorum'
  | 'shamir-leak'
  | 'yao-one-row'
  | 'yao-all-rows'
  | 'spdz-catch'
  | 'spdz-pass'
  | 'oram-hide'
  | 'oram-leak';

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
  'shamir-vss': {
    id: 'shamir-vss',
    domain: 'shamir',
    title: 'Shamir (3, 5) Secret Sharing & Lagrange Interpolation (F_257)',
    badge: '1. Shamir (t,n)',
    prompt: 'Secret s = 42 is encoded in degree-2 polynomial f(X) = 42 + 19X + 7X² mod 257. With only 2 shares selected initially, what happens?',
    stepLabels: ['0. Predict', '1. Select Quorum', '2. Lagrange Weights', '3. Secret Verdict'],
    stepSummaries: [
      'Predict whether 2-of-5 shares leak any bits of s = 42 or leave all 257 secrets equally consistent.',
      'Toggle party shares (x, f(x)) in F_257; threshold t = 3 requires 3 distinct points.',
      'Compute Lagrange basis weights λⱼ = Π (−x_m)/(xⱼ − x_m) mod 257 from public indices alone.',
      'With < 3 shares, ANY candidate s* defines a valid quadratic; with ≥ 3 shares, s = 42 recovers cleanly.',
    ],
  },
  'yao-garble': {
    id: 'yao-garble',
    domain: 'yao',
    title: 'Yao Garbled Gate (Point-and-Permute + Free-XOR)',
    badge: '2. Yao 2PC Gate',
    prompt: 'Alice garbles an AND gate using wire keys (k⁰, k¹ = k⁰ ⊕ Δ) and color bits, while Bob fetches his key via 1-out-of-2 OT. How many garbled rows can Bob decrypt?',
    stepLabels: ['0. Predict', '1. Wire Keys & Δ', '2. OT + Permuted Table', '3. Output Decode'],
    stepSummaries: [
      'Predict how many of the 4 garbled table rows Bob can decrypt with one key per input wire.',
      'Free-XOR pairs k¹ = k⁰ ⊕ Δ globally (so XOR gates cost 0 ciphertexts!); AND gates emit 4 (or 2 Half-Gate) rows.',
      'Point-and-Permute color bits (p_A, p_B) send Bob straight to row [p_A, p_B]—zero trial decryptions!',
      'Bob decrypts ONLY 1 output key k_out^{a∧b} without ever seeing the other 3 truth-table outputs.',
    ],
  },
  'spdz-mac': {
    id: 'spdz-mac',
    domain: 'spdz',
    title: 'SPDZ Authenticated Multiplication & Malicious Tamper Detection',
    badge: '3. SPDZ MAC',
    prompt: 'Parties hold additive shares of x = 6 and y = 5 authenticated by global MAC key α = 19 (mod 97). If Party 2 adds +7 to its share x₂ during online opening, what happens?',
    stepLabels: ['0. Predict', '1. Authenticated Shares', '2. Beaver Mul & Tamper', '3. MAC Check'],
    stepSummaries: [
      'Predict whether an active cheater altering its share during Beaver opening can slip past the SPDZ α-MAC.',
      'Each value v has secret share vᵢ and MAC share γ(v)ᵢ such that Σ γ(v)ᵢ ≡ α · Σ vᵢ (mod 97).',
      'Parties open d = (x − a) and e = (y − b) using Beaver triple (a, b, c=ab); Party 2 injects +7 into d₂!',
      'Before revealing final output, parties verify Σ γ(z)ᵢ − α · z ≡ 0; tampering fails with prob 96/97 (2⁻¹²⁸ in prod)!',
    ],
  },
  'path-oram': {
    id: 'path-oram',
    domain: 'oram',
    title: 'Path ORAM Oblivious Binary Tree & Stash Eviction (N = 4 Blocks)',
    badge: '4. Path ORAM',
    prompt: 'A client repeatedly reads Block #1 from an untrusted cloud storage tree. Why can the server still not tell it is the same logical block every time?',
    stepLabels: ['0. Predict', '1. Position Map', '2. Read & Remap Leaf', '3. Evict to Tree'],
    stepSummaries: [
      'Predict whether reading Block #1 twice hits the same server path or remaps randomly every access.',
      'Client stores compact PositionMap[blockId → leaf ∈ {0..3}] and a small local Stash.',
      'Server returns all buckets along Path(oldLeaf); client extracts Block #1 and assigns it a fresh uniform leaf!',
      'Greedy eviction pushes stash blocks back down as deep as possible along Path(oldLeaf)—every query looks uniformly random.',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  shamir: [
    { id: 'shamir-leak', label: '2 shares expose 66% of the secret bits; 3 shares recover 100%' },
    { id: 'shamir-quorum', label: '2 shares leak 0 bits (all 257 secrets fit); ≥3 shares recover s = 42' },
  ],
  yao: [
    { id: 'yao-one-row', label: 'Bob decrypts exactly 1 row indexed by color bits (p_A, p_B), learning nothing else' },
    { id: 'yao-all-rows', label: 'Bob must decrypt all 4 rows to check which input bits Alice chose' },
  ],
  spdz: [
    { id: 'spdz-catch', label: 'MAC check Σ γᵢ − α·z ≠ 0 catches the +7 tamper and aborts before reveal' },
    { id: 'spdz-pass', label: 'Because α is secret, adding +7 to x₂ updates γ₂ automatically and passes' },
  ],
  oram: [
    { id: 'oram-hide', label: 'Block #1 gets a fresh random leaf after each read, making paths unlinkable' },
    { id: 'oram-leak', label: 'Block #1 stays pinned to its original leaf so repeated reads hit identical buckets' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'shamir-quorum': '2 shares = 0 bits leaked; ≥3 recovers s=42',
  'shamir-leak': 'Partial bits leaked at 2 shares',
  'yao-one-row': 'Decrypts exactly 1 row via color bits',
  'yao-all-rows': 'Decrypts all 4 rows',
  'spdz-catch': 'SPDZ α-MAC catches tamper & aborts',
  'spdz-pass': 'Tamper bypasses MAC',
  'oram-hide': 'Fresh leaf remap hides repeated reads',
  'oram-leak': 'Pinned leaf leaks repeated reads',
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

export function MpcGarbledAndThresholdLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('yao-garble');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Domain 1: Shamir
  const [shareIds, setShareIds] = useState<number[]>([1, 2]);
  const [probeS, setProbeS] = useState<number>(177);

  // Domain 2: Yao
  const [aliceBit, setAliceBit] = useState<0 | 1>(1);
  const [bobBit, setBobBit] = useState<0 | 1>(0);
  const [gateType, setGateType] = useState<'AND' | 'XOR'>('AND');

  // Domain 3: SPDZ
  const [tamperDelta, setTamperDelta] = useState<number>(7);

  // Domain 4: Path ORAM
  const [posMap, setPosMap] = useState<Record<number, number>>({ 1: 2, 2: 0, 3: 3, 4: 1 });
  const [lastAccess, setLastAccess] = useState<{ block: number; oldLeaf: number; newLeaf: number; count: number }>({
    block: 1,
    oldLeaf: 2,
    newLeaf: 1,
    count: 1,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = containerRef.current.querySelectorAll('.mpc-lab-anim');
      if (nodes.length === 0) return;
      gsap.fromTo(nodes, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.05, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'shamir-vss') setShareIds([1, 2]);
    if (id === 'yao-garble') {
      setAliceBit(1);
      setBobBit(0);
      setGateType('AND');
    }
    if (id === 'spdz-mac') setTamperDelta(7);
    if (id === 'path-oram') {
      setPosMap({ 1: 2, 2: 0, 3: 3, 4: 1 });
      setLastAccess({ block: 1, oldLeaf: 2, newLeaf: 1, count: 1 });
    }
  };

  // 1. Shamir computation
  const shamirData = useMemo(() => {
    const P = 257;
    const allShares = [1, 2, 3, 4, 5].map((x) => ({ x, y: mod(42 + 19 * x + 7 * x * x, P) }));
    const active = allShares.filter((s) => shareIds.includes(s.x));
    const terms = active.map((s) => {
      let num = 1;
      let den = 1;
      for (const o of active) {
        if (o.x === s.x) continue;
        num = mod(num * -o.x, P);
        den = mod(den * (s.x - o.x), P);
      }
      const lambda = mod(num * modInv(den, P), P);
      return { ...s, lambda, contrib: mod(s.y * lambda, P) };
    });
    const secretOut = mod(terms.reduce((acc, t) => acc + t.contrib, 0), P);
    return { P, allShares, active, terms, secretOut, quorumMet: active.length >= 3, probeS };
  }, [shareIds, probeS]);

  // 2. Yao computation (toy 16-bit hex labels with Free-XOR Delta = 0xA55A)
  const yaoData = useMemo(() => {
    const DELTA = 0xa55a;
    const kA0 = 0x3c12;
    const kA1 = kA0 ^ DELTA;
    const kB0 = 0x7148;
    const kB1 = kB0 ^ DELTA;
    // Point-and-permute LSB color bit: pA = kA0 & 1 (0), pB = kB0 & 1 (0), flipped for k1 if DELTA&1==1; here use LSB=0 for bit 0, 1 for bit 1
    const pA0 = 0;
    const pA1 = 1;
    const pB0 = 0;
    const pB1 = 1;
    const kOut0 = gateType === 'XOR' ? kA0 ^ kB0 : 0x5290;
    const kOut1 = kOut0 ^ DELTA;

    const kA = aliceBit === 0 ? kA0 : kA1;
    const kB = bobBit === 0 ? kB0 : kB1;
    const outBit = gateType === 'AND' ? ((aliceBit & bobBit) as 0 | 1) : ((aliceBit ^ bobBit) as 0 | 1);
    const outKey = outBit === 0 ? kOut0 : kOut1;

    const rows = [
      { a: 0, b: 0, pA: pA0, pB: pB0, out: gateType === 'AND' ? 0 : 0 },
      { a: 0, b: 1, pA: pA0, pB: pB1, out: gateType === 'AND' ? 0 : 1 },
      { a: 1, b: 0, pA: pA1, pB: pB0, out: gateType === 'AND' ? 0 : 1 },
      { a: 1, b: 1, pA: pA1, pB: pB1, out: gateType === 'AND' ? 1 : 0 },
    ].map((r) => {
      const active = r.a === aliceBit && r.b === bobBit;
      const rowKey = r.out === 0 ? kOut0 : kOut1;
      const mask = ((r.a ? kA1 : kA0) ^ (r.b ? kB1 : kB0)) & 0xffff;
      const cipher = (rowKey ^ mask).toString(16).toUpperCase().padStart(4, '0');
      return { ...r, active, cipher, keyHex: rowKey.toString(16).toUpperCase().padStart(4, '0') };
    });

    return {
      DELTA: DELTA.toString(16).toUpperCase(),
      kA: kA.toString(16).toUpperCase().padStart(4, '0'),
      kB: kB.toString(16).toUpperCase().padStart(4, '0'),
      outKey: outKey.toString(16).toUpperCase().padStart(4, '0'),
      outBit,
      rows,
    };
  }, [aliceBit, bobBit, gateType]);

  // 3. SPDZ computation over F_97 (alpha = 19)
  const spdzData = useMemo(() => {
    const P = 97;
    const ALPHA = 19;
    // x = 6 (x1=2, x2=4), y = 5 (y1=3, y2=2)
    // Beaver triple: a = 3 (a1=1, a2=2), b = 4 (b1=2, b2=2), c = 12 (c1=5, c2=7)
    const x1 = 2;
    const x2 = 4;
    const y1 = 3;
    const y2 = 2;
    const a1 = 1;
    const a2 = 2;
    const b1 = 2;
    const b2 = 2;
    const c1 = 5;
    const c2 = 7;

    // d_opened = (x1 - a1) + (x2 + tamperDelta - a2)
    const dHonest = mod((x1 - a1) + (x2 - a2), P);
    const dUsed = mod(dHonest + tamperDelta, P);
    const eUsed = mod((y1 - b1) + (y2 - b2), P);

    // Parties compute z_i = c_i + d*b_i + e*a_i (+ d*e on P1)
    const z1 = mod(c1 + dUsed * b1 + eUsed * a1 + dUsed * eUsed, P);
    const z2 = mod(c2 + dUsed * b2 + eUsed * a2, P);
    const zSum = mod(z1 + z2, P);

    // Honest MAC shares for [c], [a], [b] satisfy sum(gamma) = ALPHA * value
    const macC = mod(ALPHA * (c1 + c2), P);
    const macB = mod(ALPHA * (b1 + b2), P);
    const macA = mod(ALPHA * (a1 + a2), P);
    const macZ = mod(macC + dUsed * macB + eUsed * macA + ALPHA * dUsed * eUsed, P);

    //Wait: if Party 2 tampered dUsed without changing MAC shares of [x] vs [a]:
    // In SPDZ, parties check MAC on the OPENED d = x - a and e = y - b directly!
    // mac(x - a) = ALPHA * 3, whereas dUsed = 3 + tamperDelta!
    const macOpenedXMinusA = mod(ALPHA * dHonest, P);
    const macCheckDelta = mod(macOpenedXMinusA - ALPHA * dUsed, P);
    const aborted = macCheckDelta !== 0;

    return { P, ALPHA, dHonest, dUsed, eUsed, zSum, macZ, macCheckDelta, aborted };
  }, [tamperDelta]);

  // 4. Path ORAM access
  const accessOramBlock = (block: number) => {
    const oldLeaf = posMap[block] ?? 0;
    const newLeaf = (oldLeaf + 1 + ((block + lastAccess.count) % 3)) % 4;
    setPosMap((prev) => ({ ...prev, [block]: newLeaf }));
    setLastAccess((prev) => ({ block, oldLeaf, newLeaf, count: prev.count + 1 }));
  };

  const toggleShare = (x: number) => {
    setShareIds((prev) => (prev.includes(x) ? (prev.length > 1 ? prev.filter((id) => id !== x) : prev) : [...prev, x].sort((a, b) => a - b)));
  };

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'shamir') return shamirData.quorumMet ? 'shamir-quorum' : 'shamir-quorum';
    if (preset.domain === 'yao') return 'yao-one-row';
    if (preset.domain === 'spdz') return spdzData.aborted ? 'spdz-catch' : 'spdz-pass';
    return 'oram-hide';
  }, [preset.domain, shamirData.quorumMet, spdzData.aborted]);

  const isPredictionMatch = prediction === actualOutcome;
  const canAdvance = step > 0 || prediction !== null;
  const isDangerVerdict = step === 3 && preset.domain === 'spdz' && spdzData.aborted;
  const bannerClass = step < 3 ? '' : isDangerVerdict ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="MPC, Yao Garbled Gates, SPDZ α-MAC & Path ORAM Interactive Lab"
      badge="Step-0 POE · Ch 10"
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
          <div className="panel-box mpc-lab-anim" style={{ padding: '0.8rem 0.95rem' }}>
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

        {/* DOMAIN 1: Shamir */}
        {preset.domain === 'shamir' && step >= 1 && (
          <div className="lab-grid-2 mpc-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                Toggle Party Shares (Threshold t = 3 of 5)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.5rem' }}>
                {shamirData.allShares.map((s) => (
                  <button
                    key={s.x}
                    type="button"
                    className={`step-btn ${shareIds.includes(s.x) ? 'primary' : ''}`}
                    style={{ fontSize: '0.73rem' }}
                    onClick={() => toggleShare(s.x)}
                  >
                    ({s.x}, {s.y})
                  </button>
                ))}
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>Active Shares:</strong> {shamirData.active.length} / 3</div>
                {!shamirData.quorumMet && (
                  <label>
                    Test candidate s* =
                    <input
                      type="number"
                      min={0}
                      max={256}
                      value={probeS}
                      onChange={(e) => setProbeS(mod(Number(e.target.value) || 0, 257))}
                      style={{ width: 52, marginLeft: 5, padding: '2px 4px', borderRadius: 4, border: '1px solid var(--border-strong)', background: 'var(--bg-subtle)', color: 'var(--text)' }}
                    />
                  </label>
                )}
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box mpc-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: shamirData.quorumMet ? 'var(--ok)' : 'var(--warn)' }}>
                  Lagrange Sum at X = 0 (mod 257)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  {shamirData.terms.map((t) => (
                    <div key={t.x}>x={t.x}: λ={t.lambda}, y·λ ≡ {t.contrib}</div>
                  ))}
                  <div style={{ fontWeight: 700, color: shamirData.quorumMet ? 'var(--ok)' : 'var(--danger)' }}>
                    Σ yⱼ·λⱼ ≡ {shamirData.secretOut} {shamirData.quorumMet ? '== TRUE SECRET 42!' : `(under threshold — candidate s*=${shamirData.probeS} equally valid!)`}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 2: Yao */}
        {preset.domain === 'yao' && step >= 1 && (
          <div className="lab-grid-2 mpc-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Alice &amp; Bob Private Wire Inputs (Δ = 0x{yaoData.DELTA})
                </span>
                <div style={{ display: 'flex', gap: '0.3rem' }}>
                  <button type="button" className={`step-btn ${gateType === 'AND' ? 'primary' : ''}`} style={{ fontSize: '0.71rem' }} onClick={() => setGateType('AND')}>AND</button>
                  <button type="button" className={`step-btn ${gateType === 'XOR' ? 'primary' : ''}`} style={{ fontSize: '0.71rem' }} onClick={() => setGateType('XOR')}>Free-XOR</button>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn" style={{ fontSize: '0.72rem' }} onClick={() => setAliceBit((b) => (b === 0 ? 1 : 0))}>
                  Alice x_A = {aliceBit} (key 0x{yaoData.kA})
                </button>
                <button type="button" className="step-btn" style={{ fontSize: '0.72rem' }} onClick={() => setBobBit((b) => (b === 0 ? 1 : 0))}>
                  Bob OT x_B = {bobBit} (key 0x{yaoData.kB})
                </button>
              </div>
              <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                {gateType === 'XOR'
                  ? `Free-XOR requires 0 garbled table rows: k_out = 0x${yaoData.kA} ⊕ 0x${yaoData.kB} = 0x${yaoData.outKey} (bit ${yaoData.outBit})`
                  : `Bob holds 1 key per wire and jumps directly to color row (${aliceBit}, ${bobBit}) via Point-and-Permute.`}
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box mpc-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  {gateType === 'XOR' ? 'Free-XOR Local Evaluation (0 Ciphertexts)' : 'Garbled Table (Bob Decrypts Only Highlighted Row)'}
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.72rem' }}>
                  {yaoData.rows.map((r) => (
                    <div
                      key={`${r.pA}${r.pB}`}
                      style={{
                        padding: '0.25rem 0.45rem',
                        borderRadius: 5,
                        background: r.active ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                        border: `1px solid ${r.active ? 'var(--ok-border)' : 'var(--border)'}`,
                        opacity: r.active ? 1 : 0.65,
                      }}
                    >
                      Row [{r.pA},{r.pB}]: {gateType === 'XOR' ? 'no ciphertext' : `CT=0x${r.cipher}`} →{' '}
                      {r.active ? <strong style={{ color: 'var(--ok)' }}>DECRYPTED k_out = 0x{r.keyHex} (out={r.out})</strong> : 'unreadable noise'}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 3: SPDZ */}
        {preset.domain === 'spdz' && step >= 1 && (
          <div className="lab-grid-2 mpc-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                  Beaver Triple Mul (x=6 · y=5 mod 97, α=19)
                </span>
                <button
                  type="button"
                  className={`step-btn ${tamperDelta !== 0 ? 'active' : ''}`}
                  style={{ fontSize: '0.71rem' }}
                  onClick={() => setTamperDelta((d) => (d === 0 ? 7 : 0))}
                >
                  {tamperDelta !== 0 ? `Cheater Tamper (+${tamperDelta})` : 'Honest Shares (+0)'}
                </button>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>Honest opened d = x − a:</strong> {spdzData.dHonest}</div>
                <div style={{ color: spdzData.aborted ? 'var(--danger)' : 'var(--ok)' }}>
                  <strong>Observed d_opened:</strong> {spdzData.dUsed} (e = {spdzData.eUsed})
                </div>
                <div><strong>Computed product share sum z:</strong> {spdzData.zSum} (true = 30)</div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box mpc-lab-anim" style={{ padding: '0.75rem 0.9rem', borderColor: spdzData.aborted ? 'var(--danger-border)' : 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: spdzData.aborted ? 'var(--danger)' : 'var(--ok)' }}>
                  Information-Theoretic α-MAC Verification
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>MAC check δ = Σ γ(x−a)ᵢ − α·d_opened (mod 97):</strong> {spdzData.macCheckDelta}</div>
                  <div style={{ fontWeight: 700, color: spdzData.aborted ? 'var(--danger)' : 'var(--ok)' }}>
                    {spdzData.aborted
                      ? 'ABORT! δ ≠ 0 caught active share tampering before revealing output.'
                      : 'MAC VALID (δ = 0): Output z = 30 released safely.'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOMAIN 4: Path ORAM */}
        {preset.domain === 'oram' && step >= 1 && (
          <div className="lab-grid-2 mpc-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
              <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                Click Any Logical Block to Run Read + Fresh Leaf Remap
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.5rem' }}>
                {[1, 2, 3, 4].map((blk) => (
                  <button
                    key={blk}
                    type="button"
                    className={`step-btn ${lastAccess.block === blk ? 'primary' : ''}`}
                    style={{ fontSize: '0.73rem' }}
                    onClick={() => accessOramBlock(blk)}
                  >
                    Access Block #{blk} (Leaf {posMap[blk]})
                  </button>
                ))}
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>Client PositionMap:</strong> {Object.entries(posMap).map(([k, v]) => `B${k}→L${v}`).join(' · ')}</div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box mpc-lab-anim" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Server Observed Path vs. Client Stash Remap (Access #{lastAccess.count})
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>Server sees:</strong> fetch &amp; re-encrypt Path(Leaf {lastAccess.oldLeaf}) (root → internal → leaf)</div>
                  <div><strong>Client secret remap:</strong> Block #{lastAccess.block}: Leaf {lastAccess.oldLeaf} → <strong>Leaf {lastAccess.newLeaf}</strong></div>
                  <div style={{ color: 'var(--ok)' }}>
                    <strong>Obliviousness invariant:</strong> Next access to Block #{lastAccess.block} hits independent random Leaf {lastAccess.newLeaf}!
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="panel-box mpc-lab-anim" style={{ padding: '0.65rem 0.9rem', borderColor: isDangerVerdict ? 'var(--danger-border)' : 'var(--ok-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Protocol Security Verdict
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: isDangerVerdict ? 'var(--danger)' : 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {isDangerVerdict ? <ShieldAlert size={15} /> : <ShieldCheck size={15} />}
                {preset.domain === 'shamir' && (shamirData.quorumMet ? 'THRESHOLD QUORUM RECOVERED s=42' : 'BELOW THRESHOLD: 0 BITS LEAKED')}
                {preset.domain === 'yao' && `1-ROW EVALUATED (out=${yaoData.outBit})`}
                {preset.domain === 'spdz' && (spdzData.aborted ? 'MALICIOUS TAMPER CAUGHT BY α-MAC' : 'HONEST MAC VERIFIED (z=30)')}
                {preset.domain === 'oram' && 'O(log N) PATH REMAP HIDES ACCESS PATTERN'}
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
