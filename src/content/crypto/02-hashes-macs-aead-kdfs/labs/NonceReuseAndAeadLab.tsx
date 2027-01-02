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

type PresetId = 'gcm-reuse' | 'gcm-unique' | 'etm-hmac-reuse';
type PredictionChoice = 'total-collapse' | 'confidentiality-only' | 'safe';
type ForgedTargetId = 'pay-999999' | 'role-admin';

// NIST SP 800-38D reduction polynomial x^128 + x^7 + x^2 + x + 1 in MSB-first bit reflection
const GF128_R = 0xe1000000000000000000000000000000n;
const MASK_128 = (1n << 128n) - 1n;

function gf128Mul(x: bigint, y: bigint): bigint {
  let z = 0n;
  let v = y & MASK_128;
  for (let i = 0; i < 128; i++) {
    if ((x >> BigInt(127 - i)) & 1n) {
      z ^= v;
    }
    const lsb = v & 1n;
    v >>= 1n;
    if (lsb) {
      v ^= GF128_R;
    }
  }
  return z;
}

function gf128Pow(base: bigint, exp: bigint): bigint {
  let res = 0x80000000000000000000000000000000n; // Polynomial "1" in MSB-first bit representation
  let b = base & MASK_128;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) {
      res = gf128Mul(res, b);
    }
    b = gf128Mul(b, b);
    e >>= 1n;
  }
  return res;
}

function gf128Inv(a: bigint): bigint {
  // Fermat's Little Theorem in GF(2^128): a^(-1) = a^(2^128 - 2)
  return gf128Pow(a, (1n << 128n) - 2n);
}

function gf128Sqrt(a: bigint): bigint {
  // Frobenius automorphism: (a^(2^127))^2 = a^(2^128) = a
  let r = a & MASK_128;
  for (let i = 0; i < 127; i++) {
    r = gf128Mul(r, r);
  }
  return r;
}

function utf8BlockToBigInt(text: string): bigint {
  const bytes = new Uint8Array(16);
  const enc = new TextEncoder().encode(text);
  for (let i = 0; i < Math.min(16, enc.length); i++) {
    bytes[i] = enc[i];
  }
  let val = 0n;
  for (let i = 0; i < 16; i++) {
    val = (val << 8n) | BigInt(bytes[i]);
  }
  return val;
}

function bigIntToAsciiPreview(val: bigint): string {
  const chars: string[] = [];
  for (let i = 15; i >= 0; i--) {
    const byte = Number((val >> BigInt(i * 8)) & 0xffn);
    if (byte >= 0x20 && byte <= 0x7e) {
      chars.push(String.fromCharCode(byte));
    } else if (byte === 0) {
      chars.push('·');
    } else {
      chars.push('.');
    }
  }
  return chars.join('');
}

function toHex128(val: bigint): string {
  return (val & MASK_128).toString(16).padStart(32, '0');
}

function shortHex(hex: string): string {
  return `${hex.slice(0, 8)}…${hex.slice(-8)}`;
}

// GHASH_H(AAD="", C = 1 block of 16 bytes) -> (C * H^2) ^ (L * H)
function ghashSingleBlock(h: bigint, cBlock: bigint): bigint {
  const lenBlock = 128n; // len(AAD)=0 (64b) || len(C)=128 bits (64b)
  const h2 = gf128Mul(h, h);
  return gf128Mul(cBlock, h2) ^ gf128Mul(lenBlock, h);
}

// Deterministic toy PRF for HMAC demonstration (illustrates non-algebraic PRF resistance)
function toyHmacTag(keyHex: string, nonceHex: string, cBlock: bigint): string {
  let acc = 0x9e3779b97f4a7c15123456789abcdef0n;
  const seed = BigInt(`0x${keyHex}`) ^ BigInt(`0x${nonceHex}`);
  acc ^= seed ^ cBlock;
  for (let r = 0; r < 6; r++) {
    acc = ((acc << 19n) | (acc >> 109n)) & MASK_128;
    acc = (acc * 0xbf58476d1ce4e5b994d049bb133111ebn + 0x517cc1b727220a95n) & MASK_128;
    acc ^= acc >> 47n;
  }
  return toHex128(acc);
}

const SECRET_H = 0x66e94bd4ef8a2c3b884cfa59ca342b2en;
const KEYSTREAM_N1 = 0x0388dace60b6a392f328c2b971b2fe78n;
const KEYSTREAM_N2 = 0x9c4e18b072d144a50e73991bc482a011n;
const MASK_J0_N1 = 0x58e2fccefa7e3061367f1d57a4e7455an;
const MASK_J0_N2 = 0xa71904b2d39c518e245a7c01f9321b44n;
const HMAC_SECRET_KEY = '7a91f0c43e8b2d561094c8a37e55d21f';

const P1_TEXT = 'PAY=000010.00USD'; // 16 bytes
const P2_TEXT = 'PAY=000250.00USD'; // 16 bytes
const FORGE_TARGETS: Record<ForgedTargetId, { label: string; text: string }> = {
  'pay-999999': { label: 'PAY=999999.00USD', text: 'PAY=999999.00USD' },
  'role-admin': { label: 'ROLE=ADMIN_ROOT!', text: 'ROLE=ADMIN_ROOT!' },
};

interface LabPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  modeTag: string;
  truth: PredictionChoice;
  nonce1: string;
  nonce2: string;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'gcm-reuse': {
    id: 'gcm-reuse',
    title: 'AES-GCM with Repeated 96-bit Nonce (Forbidden Attack)',
    shortLabel: '1. AES-GCM Nonce Reuse',
    modeTag: 'AES-128-GCM · N1 = N2',
    truth: 'total-collapse',
    nonce1: 'cafebabefacedbaddecaf888',
    nonce2: 'cafebabefacedbaddecaf888',
    stepSummaries: [
      'Two 16-byte payment messages were sealed under the SAME key K and SAME 96-bit nonce N1 = N2. Suppose the attacker knows P1 = "PAY=000010.00USD". Predict the blast radius.',
      'Confidentiality collapses: C1 ⊕ C2 = P1 ⊕ P2 leaks where plaintexts differ. Knowing P1 immediately reveals the exact 128-bit CTR keystream S = C1 ⊕ P1 (and therefore P2)!',
      'Tag integrity collapses: T1 ⊕ T2 cancels E_K(J0), leaving (C1 ⊕ C2)·H² = T1 ⊕ T2 in GF(2¹²⁸). Inverting (C1 ⊕ C2) and computing Y^(2¹²⁷) recovers the exact GHASH subkey H and mask E_K(J0).',
      'Universal Forgery: Using recovered S, H, and E_K(J0), the attacker encrypts an arbitrary payload P* and computes a valid 128-bit Tag* that the receiver accepts!',
    ],
  },
  'gcm-unique': {
    id: 'gcm-unique',
    title: 'AES-GCM with Fresh Unique Nonces (Intended Contract)',
    shortLabel: '2. AES-GCM Unique Nonces',
    modeTag: 'AES-128-GCM · N1 ≠ N2',
    truth: 'safe',
    nonce1: 'cafebabefacedbad00000001',
    nonce2: 'cafebabefacedbad00000002',
    stepSummaries: [
      'Now N1 ≠ N2 (strictly incremented 96-bit counter nonces). Again the attacker knows P1 = "PAY=000010.00USD" and captures (C1, T1) and (C2, T2). Predict the outcome.',
      'No keystream reuse: C1 ⊕ C2 = P1 ⊕ P2 ⊕ (S1 ⊕ S2). Knowing P1 reveals S1 only for nonce N1; S2 under N2 remains indistinguishable from uniform random bits.',
      'GHASH mask stays blinded: T1 ⊕ T2 = GHASH_H(C1) ⊕ GHASH_H(C2) ⊕ E_K(J0_1) ⊕ E_K(J0_2). Because E_K(J0_1) ≠ E_K(J0_2) are independent pseudorandom pads, H cannot be isolated.',
      'Forgery Rejected: Without E_K(J0_2) or H, any modified ciphertext or forged tag fails verification (⊥) with probability 1 − 2⁻¹²⁸.',
    ],
  },
  'etm-hmac-reuse': {
    id: 'etm-hmac-reuse',
    title: 'Encrypt-then-MAC (AES-CTR + HMAC-SHA256) with Nonce Reuse',
    shortLabel: '3. EtM-HMAC Nonce Reuse',
    modeTag: 'AES-CTR + HMAC · N1 = N2',
    truth: 'confidentiality-only',
    nonce1: 'cafebabefacedbaddecaf888',
    nonce2: 'cafebabefacedbaddecaf888',
    stepSummaries: [
      'Compare AES-GCM against Encrypt-then-MAC (AES-CTR + HMAC-SHA256) when the same 96-bit nonce N1 = N2 is accidentally reused. Predict what breaks and what survives.',
      'CTR confidentiality STILL breaks: just like GCM, AES-CTR reuses keystream S = C1 ⊕ P1, leaking P1 ⊕ P2 and exposing P2 when P1 is known.',
      'HMAC integrity SURVIVES: HMAC(K_m, N || C) is a nested hash PRF, NOT a linear/quadratic polynomial over GF(2¹²⁸). Comparing T1 and T2 yields zero algebraic equation for K_m.',
      'Forgery Rejected: Even after recovering S and forging C* = P* ⊕ S, the attacker cannot forge HMAC(K_m, N || C*). Receiver verification returns ⊥!',
    ],
  },
};

const STEP_LABELS = [
  '0. Predict',
  '1. Keystream XOR',
  '2. Recover H',
  '3. Forge Tag',
] as const;

export function NonceReuseAndAeadLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('gcm-reuse');
  const [step, setStep] = useState<number>(0); // Initialize cleanly at Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [forgeTarget, setForgeTarget] = useState<ForgedTargetId>('pay-999999');
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const cryptoState = useMemo(() => {
    const p1 = utf8BlockToBigInt(P1_TEXT);
    const p2 = utf8BlockToBigInt(P2_TEXT);
    const pStar = utf8BlockToBigInt(FORGE_TARGETS[forgeTarget].text);

    const sameNonce = preset.nonce1 === preset.nonce2;
    const s1 = KEYSTREAM_N1;
    const s2 = sameNonce ? KEYSTREAM_N1 : KEYSTREAM_N2;

    const c1 = p1 ^ s1;
    const c2 = p2 ^ s2;
    const xorC = c1 ^ c2;

    const j0Mask1 = MASK_J0_N1;
    const j0Mask2 = sameNonce ? MASK_J0_N1 : MASK_J0_N2;

    const isGcm = presetId !== 'etm-hmac-reuse';
    const t1 = isGcm
      ? toHex128(ghashSingleBlock(SECRET_H, c1) ^ j0Mask1)
      : toyHmacTag(HMAC_SECRET_KEY, preset.nonce1, c1);
    const t2 = isGcm
      ? toHex128(ghashSingleBlock(SECRET_H, c2) ^ j0Mask2)
      : toyHmacTag(HMAC_SECRET_KEY, preset.nonce2, c2);

    const t1Big = BigInt(`0x${t1}`);
    const t2Big = BigInt(`0x${t2}`);
    const xorT = t1Big ^ t2Big;

    // Recover H if AES-GCM and nonce reused
    let recoveredH: bigint | null = null;
    let recoveredMask: bigint | null = null;
    if (isGcm && sameNonce && xorC !== 0n) {
      const hSquared = gf128Mul(xorT, gf128Inv(xorC));
      recoveredH = gf128Sqrt(hSquared);
      recoveredMask = t1Big ^ ghashSingleBlock(recoveredH, c1);
    }

    // Attempt forgery using recovered keystream S1 = C1 ^ P1
    const recoveredS1 = c1 ^ p1;
    const forgedC = pStar ^ recoveredS1;

    let forgedTagHex: string;
    let validExpectedTagHex: string;
    if (isGcm) {
      // Attacker uses recovered H & mask if available, else guesses random tag
      const attackerGuessH = recoveredH ?? 0x11111111111111111111111111111111n;
      const attackerGuessMask = recoveredMask ?? 0x22222222222222222222222222222222n;
      forgedTagHex = toHex128(ghashSingleBlock(attackerGuessH, forgedC) ^ attackerGuessMask);
      validExpectedTagHex = toHex128(ghashSingleBlock(SECRET_H, forgedC) ^ j0Mask2);
    } else {
      forgedTagHex = toHex128(t1Big ^ 0xdeadbeefcafebabe0000000000000001n);
      validExpectedTagHex = toyHmacTag(HMAC_SECRET_KEY, preset.nonce2, forgedC);
    }

    const forgeryAccepted = forgedTagHex === validExpectedTagHex;

    return {
      p1,
      p2,
      pStar,
      c1,
      c2,
      xorC,
      t1,
      t2,
      xorT,
      recoveredH,
      recoveredMask,
      recoveredS1,
      recoveredP2Preview: bigIntToAsciiPreview(c2 ^ recoveredS1),
      forgedC,
      forgedTagHex,
      validExpectedTagHex,
      forgeryAccepted,
      sameNonce,
      isGcm,
    };
  }, [presetId, preset.nonce1, preset.nonce2, forgeTarget]);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.aead-lab-anim',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, forgeTarget, reducedMotion] }
  );

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel: Record<PredictionChoice, string> = {
    'total-collapse': 'Confidentiality + Tag Integrity Both Collapse',
    'confidentiality-only': 'Confidentiality Leaks, Tag Integrity Survives',
    safe: 'Both Confidentiality & Integrity Remain Secure',
  };

  const bannerClass =
    step < 3
      ? ''
      : cryptoState.forgeryAccepted
      ? 'lab-banner--danger'
      : cryptoState.sameNonce
      ? 'lab-banner--warn'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="AEAD Nonce-Reuse Simulator: AES-GCM Forbidden Attack vs. Encrypt-then-MAC"
      badge="Live GF(2¹²⁸) Algebra · Predict → Observe → Explain"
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
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          Notation: H = GHASH subkey · J0 = initial counter block · S1 = CTR keystream for N1 · ⊥ = opaque reject error · AAD = ∅ (empty)
        </div>
        {/* Presets + Forged Payload selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

          <div className="prim-controls">
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Target P*:
            </span>
            {(Object.keys(FORGE_TARGETS) as ForgedTargetId[]).map((tid) => (
              <button
                key={tid}
                type="button"
                className={`step-btn ${forgeTarget === tid ? 'active' : ''}`}
                onClick={() => setForgeTarget(tid)}
              >
                {FORGE_TARGETS[tid].label}
              </button>
            ))}
          </div>
        </div>

        {/* Step Pills & POE Prediction Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <HelpCircle size={13} /> Predict:
            </span>
            {(['total-collapse', 'confidentiality-only', 'safe'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {choice === 'total-collapse'
                  ? 'Total Collapse'
                  : choice === 'confidentiality-only'
                  ? 'XOR Leak Only'
                  : 'Secure'}
              </button>
            ))}
          </div>
        </div>

        {/* Intercepted Wire Packets */}
        <div className="lab-grid-2 aead-lab-anim">
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Packet 1 (Known Plaintext P1)</span>
              <span className="mono" style={{ color: 'var(--accent)' }}>{preset.modeTag}</span>
            </div>
            <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
              <div><strong>Nonce N1:</strong> {preset.nonce1}</div>
              <div><strong>Known P1:</strong> "{P1_TEXT}"</div>
              <div><strong>Cipher C1:</strong> 0x{shortHex(toHex128(cryptoState.c1))}</div>
              <div><strong>Auth Tag T1:</strong> 0x{shortHex(cryptoState.t1)}</div>
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Packet 2 (Victim Plaintext P2)</span>
              <span
                className="mono"
                style={{ color: cryptoState.sameNonce ? 'var(--danger)' : 'var(--ok)' }}
              >
                {cryptoState.sameNonce ? 'NONCE COLLISION!' : 'FRESH NONCE'}
              </span>
            </div>
            <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
              <div><strong>Nonce N2:</strong> {preset.nonce2}</div>
              <div>
                <strong>Secret P2:</strong>{' '}
                {step >= 1
                  ? cryptoState.sameNonce
                    ? `"${cryptoState.recoveredP2Preview}" (LEAKED!)`
                    : `"${cryptoState.recoveredP2Preview}" (GARBAGE — UNREADABLE)`
                  : '•••••••••••••••• (encrypted)'}
              </div>
              <div><strong>Cipher C2:</strong> 0x{shortHex(toHex128(cryptoState.c2))}</div>
              <div><strong>Auth Tag T2:</strong> 0x{shortHex(cryptoState.t2)}</div>
            </div>
          </div>
        </div>

        {/* Step-driven derivation / verification panel */}
        {step >= 1 && (
          <div className="lab-grid-2 aead-lab-anim">
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', borderColor: cryptoState.sameNonce ? 'var(--warn-border)' : 'var(--ok-border)' }}>
              <div className="panel-box-title" style={{ color: cryptoState.sameNonce ? 'var(--warn)' : 'var(--ok)' }}>
                Step 1 · Keystream &amp; XOR Analysis
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div><strong>C1 ⊕ C2:</strong> 0x{shortHex(toHex128(cryptoState.xorC))}</div>
                <div>
                  <strong>S1 = C1 ⊕ P1:</strong> 0x{shortHex(toHex128(cryptoState.recoveredS1))}
                </div>
                <div>
                  <strong>C2 ⊕ S1:</strong>{' '}
                  {cryptoState.sameNonce
                    ? `"${cryptoState.recoveredP2Preview}" (exact P2!)`
                    : 'Random noise (S1 ≠ S2)'}
                </div>
              </div>
            </div>

            {step >= 2 && (
              <div
                className="panel-box"
                style={{
                  padding: '0.7rem 0.85rem',
                  borderColor: cryptoState.recoveredH !== null ? 'var(--danger-border)' : 'var(--ok-border)',
                }}
              >
                <div
                  className="panel-box-title"
                  style={{ color: cryptoState.recoveredH !== null ? 'var(--danger)' : 'var(--ok)' }}
                >
                  Step 2 · {cryptoState.isGcm ? 'GF(2¹²⁸) GHASH Root Recovery' : 'HMAC-SHA256 PRF Resistance'}
                </div>
                {cryptoState.isGcm ? (
                  <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                    <div><strong>T1 ⊕ T2:</strong> 0x{shortHex(toHex128(cryptoState.xorT))}</div>
                    {cryptoState.recoveredH !== null && cryptoState.recoveredMask !== null ? (
                      <>
                        <div style={{ color: 'var(--danger)' }}>
                          <strong>Recovered H:</strong> 0x{shortHex(toHex128(cryptoState.recoveredH))} (EXACT!)
                        </div>
                        <div style={{ color: 'var(--danger)' }}>
                          <strong>True Secret H:</strong> 0x{shortHex(toHex128(SECRET_H))} (MATCH!)
                        </div>
                        <div>
                          <strong>Recovered E(J0):</strong> 0x{shortHex(toHex128(cryptoState.recoveredMask))}
                        </div>
                      </>
                    ) : (
                      <div style={{ color: 'var(--ok)' }}>
                        <strong>Result:</strong> E_K(J0_1) ⊕ E_K(J0_2) ≠ 0 → H stays blinded across 2¹²⁸ states.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                    <div><strong>T1 ⊕ T2:</strong> 0x{shortHex(toHex128(cryptoState.xorT))}</div>
                    <div style={{ color: 'var(--ok)' }}>
                      <strong>Algebraic attack:</strong> N/A — simulated HMAC-SHA256 is a keyed PRF, not a GF(2¹²⁸) polynomial. K_m stays secret!
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step 3 Forgery Oracle Result */}
        {step >= 3 && (
          <div
            className="panel-box aead-lab-anim"
            style={{
              padding: '0.7rem 0.85rem',
              borderColor: cryptoState.forgeryAccepted ? 'var(--danger-border)' : 'var(--ok-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: cryptoState.forgeryAccepted ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Receiver Forgery Oracle — Target "{FORGE_TARGETS[forgeTarget].text}"
              </span>
              <span
                className="mono"
                style={{
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  color: cryptoState.forgeryAccepted ? 'var(--danger)' : 'var(--ok)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                {cryptoState.forgeryAccepted ? (
                  <>
                    <ShieldAlert size={15} /> FORGERY ACCEPTED (TOTAL BREACH)
                  </>
                ) : (
                  <>
                    <ShieldCheck size={15} /> FORGERY REJECTED (⊥)
                  </>
                )}
              </span>
            </div>
            <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
              <div><strong>Forged C* = P* ⊕ S1:</strong> 0x{shortHex(toHex128(cryptoState.forgedC))}</div>
              <div><strong>Attacker Tag T*:</strong> 0x{shortHex(cryptoState.forgedTagHex)}</div>
              <div><strong>Receiver Expected:</strong> 0x{shortHex(cryptoState.validExpectedTagHex)}</div>
            </div>
          </div>
        )}

        {/* POE Status Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step < 3 ? (
              <Lock size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : cryptoState.forgeryAccepted ? (
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
            </div>
          </div>

          {step === 3 && prediction !== null && (
            <div
              className="mono"
              style={{
                fontSize: '0.76rem',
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
                <strong style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)' }}>
                  {predictionMatched ? 'Correct!' : 'Incorrect'} ({truthLabel[prediction]})
                </strong>
              </span>
              <span>Ground truth: {truthLabel[preset.truth]}</span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
