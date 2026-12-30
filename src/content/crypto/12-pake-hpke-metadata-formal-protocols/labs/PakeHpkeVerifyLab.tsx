import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  HelpCircle,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'opaque-oprf' | 'hpke-modes' | 'ohttp-metadata' | 'uks-reflection';
type LabDomain = 'opaque' | 'hpke' | 'ohttp' | 'formal';
type PredictionChoice =
  | 'oprf-blind'
  | 'oprf-leaks-pw'
  | 'hpke-binds-context'
  | 'hpke-no-auth'
  | 'ohttp-splits-trust'
  | 'ohttp-beats-gpa'
  | 'audit-catches-uks'
  | 'audit-uks-safe';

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
  'opaque-oprf': {
    id: 'opaque-oprf',
    domain: 'opaque',
    title: 'OPAQUE (RFC 9807) 2HashDH OPRF Blinding & Envelope Recovery',
    badge: '1. OPAQUE OPRF',
    prompt:
      'Client blinds password hash H(pw) over Z_47* (order q=23 subgroup) with secret r and sends A = H(pw)^r to the server. Does the server learn pw during authentication, and what happens if the server DB leaks without k_s?',
    stepLabels: ['0. Predict', '1. Blind & Evaluate', '2. Unblind & Envelope', '3. Threat Verdict'],
    stepSummaries: [
      'Commit a Step-0 prediction on what the OPAQUE server observes and what a leaked DB resists.',
      'Adjust client blind r ∈ Z_23* and server OPRF key k_s (or simulate a leaked credential envelope).',
      'Watch exact modular unblinding: B^(r⁻¹) mod 47 = H(pw)^k_s mod 47 regardless of client blind r!',
      'Server never sees pw or H(pw); with per-user OPRF salts, offline precomputation against a leaked envelope requires breaking the OPRF key first.',
    ],
  },
  'hpke-modes': {
    id: 'hpke-modes',
    domain: 'hpke',
    title: 'HPKE (RFC 9180) Key Schedule, Modes & Context Binding',
    badge: '2. HPKE RFC 9180',
    prompt:
      'Comparing HPKE Base, Auth, and AuthPSK modes: if an application omits domain context inside `info` when sealing messages for two endpoints, can an attacker replay a ciphertext across contexts?',
    stepLabels: ['0. Predict', '1. Mode & Context', '2. Key Schedule', '3. Binding Verdict'],
    stepSummaries: [
      'Predict whether HPKE Base mode authenticates sender identity and whether omitting `info` allows cross-context replay.',
      'Toggle HPKE Mode (Base / PSK / Auth / AuthPSK) and toggle whether `info` context separation is bound.',
      'Inspect DHKEM shared secret zz, PSK/info hashes, and per-sequence deterministic nonce = base_nonce XOR seq.',
      'Base mode provides NO sender authentication; only Auth/AuthPSK binds sender sk_S, and explicit `info` prevents cross-protocol replay.',
    ],
  },
  'ohttp-metadata': {
    id: 'ohttp-metadata',
    domain: 'ohttp',
    title: 'OHTTP (RFC 9458) vs. Onion Routing vs. Mixnets (Metadata Visibility)',
    badge: '3. OHTTP & Mixnets',
    prompt:
      'A client sends an HPKE-encrypted BHTTP request through an Oblivious Relay to a Target Gateway. Which adversary still breaks unlinkability via packet timing/size if no batching or cover traffic is added?',
    stepLabels: ['0. Predict', '1. Architecture & View', '2. Metadata Matrix', '3. Anonymity Verdict'],
    stepSummaries: [
      'Predict what each observer (Relay, Gateway, or Global Passive Adversary) sees in OHTTP vs. Sphinx Mixnets.',
      'Switch between Direct TLS, OHTTP (RFC 9458), 3-Hop Onion (Tor), and Sphinx Mixnet with Poisson delays.',
      'Inspect exact visibility per party: Client IP, Destination/SNI, Payload, and Cross-Hop Timing Correlation.',
      'OHTTP cleanly separates IP (Relay) from Payload (Gateway) with 0 extra RTT overhead, but only padded Mixnets resist a Global Passive Adversary.',
    ],
  },
  'uks-reflection': {
    id: 'uks-reflection',
    domain: 'formal',
    title: 'Formal Protocol Audit: Reflection & Unknown Key-Share (UKS) Attacks',
    badge: '4. ProVerif / Tamarin Audit',
    prompt:
      'A naive 2-message AKE omits peer identities and roles from its signed transcript (signing only g^x || g^y). Can a Dolev–Yao adversary reflect Alice’s message or mount an Unknown Key-Share attack?',
    stepLabels: ['0. Predict', '1. Protocol Transcript', '2. Dolev–Yao Trace', '3. Formal Verdict'],
    stepSummaries: [
      'Predict whether signing raw ephemeral shares g^x || g^y without identities allows reflection or UKS.',
      'Toggle between Flawed Naive AKE and Verified Transcript-Bound AKE (as modeled in ProVerif / Tamarin).',
      'Step through the Dolev–Yao attacker trace: Eve intercepts Alice’s g^x, registers pk_A or reflects g^x, and breaks key-entity binding.',
      'Tamarin/ProVerif injective agreement requires domain tag, both identities (A, B), roles, and full ephemeral transcript inside the MAC/signature.',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  opaque: [
    { id: 'oprf-blind', label: 'Server learns nothing about pw; unblinding recovers exact H(pw)^k_s' },
    { id: 'oprf-leaks-pw', label: 'Server recovers pw from A = H(pw)^r because it knows k_s' },
  ],
  hpke: [
    { id: 'hpke-binds-context', label: 'Base has no sender auth; omitting `info` enables cross-context replay' },
    { id: 'hpke-no-auth', label: 'HPKE Base mode automatically authenticates the sender via DHKEM' },
  ],
  ohttp: [
    { id: 'ohttp-splits-trust', label: 'OHTTP hides IP from Gateway & body from Relay, but GPA correlates timing' },
    { id: 'ohttp-beats-gpa', label: 'Single-hop OHTTP defeats Global Passive Adversary timing correlation' },
  ],
  formal: [
    { id: 'audit-catches-uks', label: 'Omitting identities/roles lets Dolev–Yao mount reflection / UKS' },
    { id: 'audit-uks-safe', label: 'Diffie–Hellman ephemerals g^x || g^y alone prevent UKS and reflection' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'oprf-blind': 'Blind r hides pw; unblinding yields H(pw)^k_s',
  'oprf-leaks-pw': 'Server learns pw from A',
  'hpke-binds-context': 'Base is unauthenticated; `info` prevents cross-context replay',
  'hpke-no-auth': 'Base authenticates sender',
  'ohttp-splits-trust': 'OHTTP splits IP vs payload; only delayed/padded Mixnets resist GPA',
  'ohttp-beats-gpa': 'OHTTP resists GPA timing attacks',
  'audit-catches-uks': 'Missing IDs/roles enables reflection & UKS in Dolev–Yao',
  'audit-uks-safe': 'g^x || g^y prevents UKS alone',
};

function modPow(base: number, exp: number, mod: number): number {
  let res = 1;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1;
  }
  return res;
}

function modInv(a: number, m: number): number {
  let t = 0;
  let newT = 1;
  let r = m;
  let newR = ((a % m) + m) % m;
  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  return ((t % m) + m) % m;
}

export function PakeHpkeVerifyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('opaque-oprf');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // 1. OPAQUE OPRF (group Z_47*, prime order subgroup q=23, generator g=2 since 2^23 mod 47 = 1)
  const [blindR, setBlindR] = useState<number>(7);
  const [serverKs, setServerKs] = useState<number>(11);

  // 2. HPKE
  const [hpkeMode, setHpkeMode] = useState<'Base' | 'PSK' | 'Auth' | 'AuthPSK'>('Base');
  const [bindInfo, setBindInfo] = useState<boolean>(false);

  // 3. OHTTP
  const [anonProto, setAnonProto] = useState<'Direct TLS' | 'OHTTP (RFC 9458)' | 'Tor (3-Hop Onion)' | 'Sphinx Mixnet'>('OHTTP (RFC 9458)');

  // 4. Formal
  const [boundTranscript, setBoundTranscript] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = containerRef.current.querySelectorAll('.ph-lab-anim');
      if (nodes.length === 0) return;
      gsap.fromTo(nodes, { opacity: 0, y: 7 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'opaque-oprf') {
      setBlindR(7);
      setServerKs(11);
    } else if (id === 'hpke-modes') {
      setHpkeMode('Base');
      setBindInfo(false);
    } else if (id === 'ohttp-metadata') {
      setAnonProto('OHTTP (RFC 9458)');
    } else if (id === 'uks-reflection') {
      setBoundTranscript(false);
    }
  };

  // 1. OPRF exact math in order-23 subgroup of Z_47* (g = 2, 2^23 mod 47 = 1)
  const oprfData = useMemo(() => {
    const P = 47;
    const Q = 23;
    // H("hunter2") mapped into order-23 subgroup: 2^5 mod 47 = 32
    const hPw = 32;
    const r = ((blindR % Q) + Q) % Q || 1;
    const rInv = modInv(r, Q);
    const blindA = modPow(hPw, r, P);
    const evalB = modPow(blindA, serverKs, P);
    const unblindN = modPow(evalB, rInv, P);
    const directIdeal = modPow(hPw, serverKs, P);
    return { P, Q, hPw, r, rInv, blindA, evalB, unblindN, directIdeal, exactMatch: unblindN === directIdeal };
  }, [blindR, serverKs]);

  // 2. HPKE schedule
  const hpkeData = useMemo(() => {
    const modeCode = hpkeMode === 'Base' ? '0x00' : hpkeMode === 'PSK' ? '0x01' : hpkeMode === 'Auth' ? '0x02' : '0x03';
    const hasSenderAuth = hpkeMode === 'Auth' || hpkeMode === 'AuthPSK';
    const hasPsk = hpkeMode === 'PSK' || hpkeMode === 'AuthPSK';
    const kemSecret = hasSenderAuth ? 'HKDF(DH(e, pk_R) || DH(sk_S, pk_R))' : 'HKDF(DH(e, pk_R))';
    const contextStr = bindInfo
      ? `${modeCode} || suite || H("") || H("app=telemetry-v2;dst=gw-east")`
      : `${modeCode} || suite || H("") || H("")  <-- EMPTY info!`;
    return { modeCode, hasSenderAuth, hasPsk, kemSecret, contextStr };
  }, [hpkeMode, bindInfo]);

  // 3. OHTTP / Anonymity matrix
  const anonMatrix = useMemo(() => {
    const table = {
      'Direct TLS': {
        ispOrRelay: 'Sees Client IP + Target SNI/IP + Exact Size/Timing',
        targetServer: 'Sees Client IP + Full Request Body',
        gpaResilience: 'None',
        latency: '1-RTT (baseline)',
        tone: 'var(--danger)',
      },
      'OHTTP (RFC 9458)': {
        ispOrRelay: 'Sees Client IP + Gateway URL, but ZERO BHTTP Payload (HPKE sealed)',
        targetServer: 'Sees Request Body, but ZERO Client IP (sees only Relay IP)',
        gpaResilience: 'Vulnerable to GPA ingress/egress timing correlation (single hop, no mixing)',
        latency: '~1 extra proxy hop (~5–20 ms), 0 extra crypto RTT',
        tone: 'var(--accent)',
      },
      'Tor (3-Hop Onion)': {
        ispOrRelay: 'Guard sees Client IP; Middle sees neighbors; Exit sees Target + TLS',
        targetServer: 'Sees Exit IP + Request (unlinked from Client IP)',
        gpaResilience: 'Vulnerable to end-to-end GPA traffic correlation (low-latency circuit)',
        latency: '+150–400 ms (3-hop telescoping)',
        tone: 'var(--teal)',
      },
      'Sphinx Mixnet': {
        ispOrRelay: 'Each mix peels 1 Sphinx layer; sees only prev/next hop & uniform packet size',
        targetServer: 'Sees Request Body (or pseudonym), unlinked from Client IP',
        gpaResilience: 'STRONG — Uniform Sphinx padding + Poisson delays + cover traffic defeat GPA',
        latency: 'High (+500 ms to seconds)',
        tone: 'var(--ok)',
      },
    };
    return table[anonProto];
  }, [anonProto]);

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'opaque') return 'oprf-blind';
    if (preset.domain === 'hpke') return 'hpke-binds-context';
    if (preset.domain === 'ohttp') return 'ohttp-splits-trust';
    return 'audit-catches-uks';
  }, [preset.domain]);

  const isPredictionMatch = prediction === actualOutcome;
  const canAdvance = step > 0 || prediction !== null;

  const isDangerVerdict =
    step === 3 &&
    ((preset.domain === 'hpke' && !bindInfo) ||
      (preset.domain === 'formal' && !boundTranscript));

  const bannerClass = step < 3 ? '' : isDangerVerdict ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="OPAQUE OPRF, HPKE RFC 9180, OHTTP Metadata & Formal Protocol Audit Lab"
      badge="Step-0 POE · Ch 7"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="step-pills" role="tablist" aria-label="Protocol audit presets">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={presetId === id}
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].badge}
            </button>
          ))}
        </div>

        <div className="step-pills" aria-label="Lab step progress">
          {preset.stepLabels.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              disabled={idx > 0 && !canAdvance}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className={`lab-banner ${bannerClass}`}>
          {step === 3 && isDangerVerdict ? (
            <ShieldAlert size={16} />
          ) : step === 3 ? (
            <ShieldCheck size={16} />
          ) : (
            <KeyRound size={16} />
          )}
          <span>{preset.stepSummaries[step]}</span>
        </div>

        {step === 0 && (
          <div className="panel-box ph-lab-anim" style={{ borderLeft: '3px solid var(--accent)' }}>
            <div className="panel-box-title" style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HelpCircle size={15} /> Step-0 Prediction — {preset.title}
            </div>
            <p style={{ fontSize: '0.84rem', margin: '0.35rem 0 0.65rem', color: 'var(--text-secondary)' }}>
              {preset.prompt}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
              {PREDICTIONS[preset.domain].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'primary' : ''}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '0.55rem 0.7rem', height: 'auto' }}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {prediction && (
              <div style={{ marginTop: '0.55rem', fontSize: '0.8rem', color: 'var(--ok)' }}>
                Prediction locked. Click <strong>Run Trace</strong> to observe the protocol state.
              </div>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'opaque' && (
          <div className="ph-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Client Blind Exponent r ∈ Z_23* (r = {oprfData.r})</div>
                <input
                  type="range"
                  min={2}
                  max={22}
                  value={blindR}
                  onChange={(e) => setBlindR(Number(e.target.value))}
                  style={{ width: '100%', marginTop: '0.35rem' }}
                />
                <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  r⁻¹ mod 23 = {oprfData.rInv} (since {oprfData.r}·{oprfData.rInv} ≡ 1 mod 23)
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Server OPRF Secret Key k_s ∈ Z_23* (k_s = {serverKs})</div>
                <input
                  type="range"
                  min={2}
                  max={22}
                  value={serverKs}
                  onChange={(e) => setServerKs(Number(e.target.value))}
                  style={{ width: '100%', marginTop: '0.35rem' }}
                />
                <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Group Z_47* · order q = 23 · H(pw) = {oprfData.hPw}
                </div>
              </div>
            </div>

            {step >= 2 && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Actor</th>
                    <th>Exact Modular Calculation (mod 47)</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">1. Blind</td>
                    <td>Client</td>
                    <td className="mono">A = {oprfData.hPw}^{oprfData.r} mod 47</td>
                    <td className="mono">{oprfData.blindA} (random-looking to Server)</td>
                  </tr>
                  <tr>
                    <td className="mono">2. Evaluate</td>
                    <td>Server</td>
                    <td className="mono">B = A^{serverKs} mod 47</td>
                    <td className="mono">{oprfData.evalB}</td>
                  </tr>
                  <tr>
                    <td className="mono">3. Unblind</td>
                    <td>Client</td>
                    <td className="mono">N = B^{oprfData.rInv} mod 47</td>
                    <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      {oprfData.unblindN} === H(pw)^{serverKs} mod 47 ({oprfData.directIdeal})
                    </td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'hpke' && (
          <div className="ph-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>HPKE Mode:</span>
                {(['Base', 'PSK', 'Auth', 'AuthPSK'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${hpkeMode === m ? 'primary' : ''}`}
                    onClick={() => setHpkeMode(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button type="button" className={`step-btn ${bindInfo ? 'primary' : ''}`} onClick={() => setBindInfo((v) => !v)}>
                {bindInfo ? 'Context `info` Bound: ON' : 'Context `info` Bound: OFF'}
              </button>
            </div>

            {step >= 2 && (
              <div className="panel-box" style={{ borderLeft: `3px solid ${bindInfo ? 'var(--ok)' : 'var(--danger)'}` }}>
                <div className="panel-box-title">RFC 9180 KeySchedule Derivation ({hpkeMode})</div>
                <div className="mono" style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', marginTop: '0.35rem' }}>
                  <div>DHKEM Shared Secret zz = {hpkeData.kemSecret}</div>
                  <div>key_schedule_context = {hpkeData.contextStr}</div>
                  <div>Sender Authenticated? <strong style={{ color: hpkeData.hasSenderAuth ? 'var(--ok)' : 'var(--warn)' }}>{hpkeData.hasSenderAuth ? 'YES (Auth via sk_S)' : 'NO (anyone knowing pk_R can seal!)'}</strong></div>
                  <div>AEAD Nonce(seq) = base_nonce XOR I2OSP(seq, N_n) (strict monotonic seq!)</div>
                </div>
              </div>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'ohttp' && (
          <div className="ph-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <EyeOff size={15} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, marginRight: '0.25rem' }}>Protocol:</span>
              {(['Direct TLS', 'OHTTP (RFC 9458)', 'Tor (3-Hop Onion)', 'Sphinx Mixnet'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`step-btn ${anonProto === p ? 'primary' : ''}`}
                  onClick={() => setAnonProto(p)}
                >
                  {p}
                </button>
              ))}
            </div>

            {step >= 2 && (
              <div className="panel-box" style={{ borderLeft: `3px solid ${anonMatrix.tone}` }}>
                <div className="panel-box-title">{anonProto} — Observer Visibility &amp; Latency</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem', fontSize: '0.81rem' }}>
                  <div><strong>ISP / Relay / Guard:</strong> {anonMatrix.ispOrRelay}</div>
                  <div><strong>Target Gateway / Server:</strong> {anonMatrix.targetServer}</div>
                  <div><strong>Global Passive Adversary (GPA):</strong> {anonMatrix.gpaResilience}</div>
                  <div><strong>Added Latency:</strong> <span className="mono">{anonMatrix.latency}</span></div>
                </div>
              </div>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'formal' && (
          <div className="ph-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                Signature Transcript Binding Mode:
              </span>
              <button
                type="button"
                className={`step-btn ${boundTranscript ? 'primary' : ''}`}
                onClick={() => setBoundTranscript((v) => !v)}
              >
                {boundTranscript
                  ? 'Fixed: Sig(sk, "AKE-v1" || role || A || B || g^x || g^y)'
                  : 'Flawed: Sig(sk, g^x || g^y)  [Omits IDs & Roles]'}
              </button>
            </div>

            {step >= 2 && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dolev–Yao Step</th>
                    <th>Adversary Action</th>
                    <th>Protocol Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">1. Intercept</td>
                    <td>Alice sends <MathFormula tex="(g^x, \text{Sig}_A(\dots))" /> intended for Bob.</td>
                    <td>Eve intercepts message on untrusted network.</td>
                  </tr>
                  <tr>
                    <td className="mono">2. UKS / Reflect</td>
                    <td>
                      Eve registers Alice&apos;s <MathFormula tex="pk_A" /> as Eve&apos;s own key (UKS) or reflects{' '}
                      <MathFormula tex="g^x" /> back to Alice as &ldquo;Bob&apos;s share.&rdquo;
                    </td>
                    <td style={{ color: boundTranscript ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                      {boundTranscript
                        ? 'BLOCKED — ProVerif/Tamarin proves injective agreement: IDs (A, B) & role tag mismatch!'
                        : 'ATTACK SUCCEEDS — Bob computes key with Alice thinking it belongs to Eve (UKS), or Alice accepts own share!'}
                    </td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        )}

        {step === 3 && prediction && (
          <div
            className="panel-box ph-lab-anim"
            style={{ borderLeft: `3px solid ${isPredictionMatch ? 'var(--ok)' : 'var(--warn)'}` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.85rem' }}>
              {isPredictionMatch ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--warn)' }} />
              )}
              <span>
                {isPredictionMatch ? 'Step-0 Prediction Confirmed' : 'Step-0 Prediction Reconciled'} — Observed:{' '}
                {TRUTH_LABELS[actualOutcome]}
              </span>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
