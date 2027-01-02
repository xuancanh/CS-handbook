import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  HelpCircle,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'ecdsa-ps3-reuse' | 'ecdsa-rfc6979' | 'ct-valid-proof' | 'ct-rogue-cert';
type PredictionChoice =
  | 'leak-private-key'
  | 'key-stays-safe'
  | 'merkle-valid'
  | 'merkle-tamper-caught';

// ---------------------------------------------------------------------------
// Real secp256k1 BigInt arithmetic for ECDSA k-reuse key recovery & forgery
// ---------------------------------------------------------------------------
const SECP_P = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
const SECP_N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
const SECP_GX = 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n;
const SECP_GY = 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n;

interface EcPoint {
  x: bigint;
  y: bigint;
  inf: boolean;
}

const EC_INF: EcPoint = { x: 0n, y: 0n, inf: true };
const EC_G: EcPoint = { x: SECP_GX, y: SECP_GY, inf: false };

function mod(a: bigint, m: bigint): bigint {
  const r = a % m;
  return r >= 0n ? r : r + m;
}

function modInv(a: bigint, m: bigint): bigint {
  let t = 0n;
  let newT = 1n;
  let r = m;
  let newR = mod(a, m);
  while (newR !== 0n) {
    const q = r / newR;
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  return mod(t, m);
}

function ecAdd(p: EcPoint, q: EcPoint): EcPoint {
  if (p.inf) return q;
  if (q.inf) return p;
  if (p.x === q.x) {
    if (mod(p.y + q.y, SECP_P) === 0n) return EC_INF;
    const lam = mod(3n * p.x * p.x * modInv(2n * p.y, SECP_P), SECP_P);
    const x3 = mod(lam * lam - 2n * p.x, SECP_P);
    const y3 = mod(lam * (p.x - x3) - p.y, SECP_P);
    return { x: x3, y: y3, inf: false };
  }
  const lam = mod((q.y - p.y) * modInv(q.x - p.x, SECP_P), SECP_P);
  const x3 = mod(lam * lam - p.x - q.x, SECP_P);
  const y3 = mod(lam * (p.x - x3) - p.y, SECP_P);
  return { x: x3, y: y3, inf: false };
}

function ecMul(k: bigint, pt: EcPoint = EC_G): EcPoint {
  let res = EC_INF;
  let addend = pt;
  let scalar = mod(k, SECP_N);
  while (scalar > 0n) {
    if (scalar & 1n) res = ecAdd(res, addend);
    addend = ecAdd(addend, addend);
    scalar >>= 1n;
  }
  return res;
}

function hex64(v: bigint): string {
  return mod(v, 1n << 256n).toString(16).padStart(64, '0');
}

function shortHex(h: string): string {
  return `${h.slice(0, 10)}…${h.slice(-8)}`;
}

// ---------------------------------------------------------------------------
// Synchronous FIPS 180-4 SHA-256 (for real RFC 6962 / 9162 CT Merkle proofs)
// ---------------------------------------------------------------------------
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

function sha256Bytes(input: Uint8Array): Uint8Array {
  const bitLen = input.length * 8;
  const padLen = ((input.length + 8) >> 6) * 64 + 64;
  const msg = new Uint8Array(padLen);
  msg.set(input);
  msg[input.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(padLen - 4, bitLen >>> 0, false);

  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const w = new Uint32Array(64);

  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, h[i], false);
  return out;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function ctLeafHash(entry: string): Uint8Array {
  const payload = new TextEncoder().encode(entry);
  const buf = new Uint8Array(1 + payload.length);
  buf[0] = 0x00;
  buf.set(payload, 1);
  return sha256Bytes(buf);
}

function ctNodeHash(left: Uint8Array, right: Uint8Array): Uint8Array {
  const buf = new Uint8Array(1 + 32 + 32);
  buf[0] = 0x01;
  buf.set(left, 1);
  buf.set(right, 33);
  return sha256Bytes(buf);
}

// Fixed secp256k1 private key & message digests for deterministic simulation
const SIGNER_D = 0x4a7e91c308f5d2b166940e27c18a3f9055d1247b8c9031ea772b09d4c31e6a29n;
const MSG1_TEXT = 'PS3_FW_v3.55_BOOT';
const MSG2_TEXT = 'PS3_FW_v3.56_UPDATE';
const FORGE_TARGETS = {
  homebrew: { label: 'JAILBREAK_ELF_BOOT', text: 'JAILBREAK_ELF_BOOT' },
  drain: { label: 'SWEEP_BTC_WALLET_TX', text: 'SWEEP_BTC_WALLET_TX' },
} as const;
type ForgeTargetId = keyof typeof FORGE_TARGETS;

const CT_LEAVES = [
  'auth.example.com|serial=1001',
  'cdn.example.net|serial=1002',
  'api.bank.example|serial=1003',
  'mail.org.example|serial=1004',
  'docs.dev.example|serial=1005',
  'pay.shop.example|serial=1006',
  'sso.corp.example|serial=1007',
  'vpn.edge.example|serial=1008',
];

interface LabPreset {
  id: PresetId;
  mode: 'ecdsa' | 'ct';
  title: string;
  shortLabel: string;
  modeTag: string;
  truth: PredictionChoice;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'ecdsa-ps3-reuse': {
    id: 'ecdsa-ps3-reuse',
    mode: 'ecdsa',
    title: 'ECDSA Constant/Repeated Nonce (Sony PS3 2010)',
    shortLabel: '1. ECDSA k-Reuse (PS3)',
    modeTag: 'secp256k1 · k1 = k2',
    truth: 'leak-private-key',
    stepLabels: ['Step 0 · Predict', 'Step 1 · Inspect (r, s)', 'Step 2 · Recover k & d', 'Step 3 · Forge & Verify'],
    stepSummaries: [
      'Two different firmware images are signed with the same ECDSA nonce k. Predict whether d stays hidden or leaks.',
      'Observe r1 === r2 across both signatures—a public signal on the wire/blockchain that k was reused.',
      'Linear elimination yields k = (z1 - z2)(s1 - s2)^-1 mod n, then private key d = (s2*z1 - s1*z2)(r*(s1 - s2))^-1 mod n.',
      'With d recovered, the attacker signs arbitrary payloads that pass ECDSA Verify(Q, m*, sigma*) identically to the owner.',
    ],
  },
  'ecdsa-rfc6979': {
    id: 'ecdsa-rfc6979',
    mode: 'ecdsa',
    title: 'ECDSA with RFC 6979 Deterministic HMAC-DRBG Nonces',
    shortLabel: '2. ECDSA RFC 6979 Safe',
    modeTag: 'secp256k1 · k1 ≠ k2',
    truth: 'key-stays-safe',
    stepLabels: ['Step 0 · Predict', 'Step 1 · Inspect (r, s)', 'Step 2 · Linear Check', 'Step 3 · Forge Attempt'],
    stepSummaries: [
      'Same private key d signs both messages using RFC 6979 k = HMAC_DRBG(d, H(m)). Predict whether key recovery works.',
      'Because z1 ≠ z2 feeds into HMAC-DRBG, k1 ≠ k2 and therefore r1 ≠ r2—two independent unknowns remain.',
      'Attempting the k-reuse elimination yields a bogus candidate d_guess != d because k1 - k2 does not cancel.',
      'Any signature created with d_guess fails ECDSA verification against public key Q.',
    ],
  },
  'ct-valid-proof': {
    id: 'ct-valid-proof',
    mode: 'ct',
    title: 'CT Merkle Inclusion Proof (RFC 9162) — Valid SCT',
    shortLabel: '3. CT Valid Audit Proof',
    modeTag: 'SHA-256 · 8-Leaf Tree',
    truth: 'merkle-valid',
    stepLabels: ['Step 0 · Predict', 'Step 1 · Hash Leaf (0x00)', 'Step 2 · Fold Siblings (0x01)', 'Step 3 · Check STH Root'],
    stepSummaries: [
      'Verifier holds an SCT for api.bank.example (leaf #2) and a 3-hash audit path. Predict if the reconstructed root matches the STH.',
      'Prefixing 0x00 prevents interior-node second-preimage ambiguity: H_leaf = SHA256(0x00 || entry).',
      'Climbing 3 levels with domain prefix 0x01 folds H3, H01, and H4..7 in log2(8) = 3 hashes.',
      'Reconstructed root matches the signed Tree Head (STH) exactly: the certificate is provably logged.',
    ],
  },
  'ct-rogue-cert': {
    id: 'ct-rogue-cert',
    mode: 'ct',
    title: 'DigiNotar-Style Rogue / Unlogged Cert vs CT Monitor',
    shortLabel: '4. CT Rogue Cert Rejected',
    modeTag: 'SHA-256 · Leaf Mismatch',
    truth: 'merkle-tamper-caught',
    stepLabels: ['Step 0 · Predict', 'Step 1 · Hash Rogue Leaf', 'Step 2 · Fold Audit Path', 'Step 3 · STH Mismatch'],
    stepSummaries: [
      'A compromised CA issues rogue cert *.google.com|serial=9999 without logging it, replaying leaf #2 audit siblings. Predict the check.',
      'Hashing the rogue certificate with 0x00 produces a completely different 256-bit leaf digest.',
      'Folding the authentic audit path siblings propagates the avalanche difference upward through every parent node.',
      'Computed root diverges from the public STH root—monitors and clients reject the unlogged/split-view certificate.',
    ],
  },
};

const PREDICTIONS: Record<'ecdsa' | 'ct', { id: PredictionChoice; label: string }[]> = {
  ecdsa: [
    { id: 'leak-private-key', label: 'Private key d leaks algebraically & attacker forges' },
    { id: 'key-stays-safe', label: 'Private key d stays unrecoverable; forgery fails' },
  ],
  ct: [
    { id: 'merkle-valid', label: 'Computed root matches STH (inclusion proven)' },
    { id: 'merkle-tamper-caught', label: 'Computed root diverges from STH (rogue cert caught)' },
  ],
};

function digestFromText(text: string): bigint {
  const bytes = sha256Bytes(new TextEncoder().encode(text));
  let val = 0n;
  for (const b of bytes) val = (val << 8n) | BigInt(b);
  return mod(val, SECP_N);
}

export function EcdsaNonceAndPkiLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('ecdsa-ps3-reuse');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [forgeTarget, setForgeTarget] = useState<ForgeTargetId>('homebrew');
  const panelRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (!panelRef.current || reducedMotion) return;
      gsap.fromTo(
        panelRef.current.querySelectorAll('.ecdsa-lab-anim'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, forgeTarget, reducedMotion], scope: panelRef }
  );

  const ecdsaData = useMemo(() => {
    const pubQ = ecMul(SIGNER_D);
    const z1 = digestFromText(MSG1_TEXT);
    const z2 = digestFromText(MSG2_TEXT);

    const kFixed = 0x1337deadbeefcafe00001337deadbeefcafe112233445566778899aabbccddeefn;
    const kDet1 = digestFromText(`RFC6979|${SIGNER_D.toString(16)}|${MSG1_TEXT}`);
    const kDet2 = digestFromText(`RFC6979|${SIGNER_D.toString(16)}|${MSG2_TEXT}`);

    const k1 = presetId === 'ecdsa-ps3-reuse' ? kFixed : kDet1;
    const k2 = presetId === 'ecdsa-ps3-reuse' ? kFixed : kDet2;

    const r1Pt = ecMul(k1);
    const r2Pt = ecMul(k2);
    const r1 = mod(r1Pt.x, SECP_N);
    const r2 = mod(r2Pt.x, SECP_N);

    const s1 = mod(modInv(k1, SECP_N) * (z1 + r1 * SIGNER_D), SECP_N);
    const s2 = mod(modInv(k2, SECP_N) * (z2 + r2 * SIGNER_D), SECP_N);

    // Attempt standard k-reuse algebraic recovery assuming r1 == r2
    const kRec = mod((z1 - z2) * modInv(s1 - s2, SECP_N), SECP_N);
    const dRec = mod((s2 * z1 - s1 * z2) * modInv(r1 * (s1 - s2), SECP_N), SECP_N);
    const keyRecoveredExact = dRec === SIGNER_D;

    // Attacker uses dRec + fresh nonce kAtt to forge signature for forgeTarget
    const zForge = digestFromText(FORGE_TARGETS[forgeTarget].text);
    const kAtt = 0x99887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa1n;
    const rForge = mod(ecMul(kAtt).x, SECP_N);
    const sForge = mod(modInv(kAtt, SECP_N) * (zForge + rForge * dRec), SECP_N);

    // Verify forged signature against real public key Q
    const w = modInv(sForge, SECP_N);
    const u1 = mod(zForge * w, SECP_N);
    const u2 = mod(rForge * w, SECP_N);
    const verifyPt = ecAdd(ecMul(u1, EC_G), ecMul(u2, pubQ));
    const forgeAccepted = !verifyPt.inf && mod(verifyPt.x, SECP_N) === rForge;

    return {
      pubQx: hex64(pubQ.x),
      z1: hex64(z1),
      z2: hex64(z2),
      r1: hex64(r1),
      r2: hex64(r2),
      s1: hex64(s1),
      s2: hex64(s2),
      kRec: hex64(kRec),
      dRec: hex64(dRec),
      dTrue: hex64(SIGNER_D),
      keyRecoveredExact,
      rForge: hex64(rForge),
      sForge: hex64(sForge),
      verifyRx: hex64(mod(verifyPt.x, SECP_N)),
      forgeAccepted,
    };
  }, [presetId, forgeTarget]);

  const ctData = useMemo(() => {
    const leaves = CT_LEAVES.map(ctLeafHash);
    const n01 = ctNodeHash(leaves[0], leaves[1]);
    const n23 = ctNodeHash(leaves[2], leaves[3]);
    const n45 = ctNodeHash(leaves[4], leaves[5]);
    const n67 = ctNodeHash(leaves[6], leaves[7]);
    const n03 = ctNodeHash(n01, n23);
    const n47 = ctNodeHash(n45, n67);
    const sthRoot = ctNodeHash(n03, n47);

    // Target leaf index = 2 (api.bank.example)
    const presentedEntry =
      presetId === 'ct-rogue-cert' ? '*.google.com|serial=9999_ROGUE' : CT_LEAVES[2];
    const hLeaf = ctLeafHash(presentedEntry);
    // Audit path for index 2: [L3, H01, H47]
    const hStep1 = ctNodeHash(hLeaf, leaves[3]); // (L2, L3)
    const hStep2 = ctNodeHash(n01, hStep1); // (H01, H23)
    const computedRoot = ctNodeHash(hStep2, n47); // (H03, H47)

    const sthHex = bytesToHex(sthRoot);
    const computedHex = bytesToHex(computedRoot);

    return {
      presentedEntry,
      hLeafHex: bytesToHex(hLeaf),
      sibL3Hex: bytesToHex(leaves[3]),
      sibH01Hex: bytesToHex(n01),
      sibH47Hex: bytesToHex(n47),
      hStep1Hex: bytesToHex(hStep1),
      hStep2Hex: bytesToHex(hStep2),
      sthHex,
      computedHex,
      matches: sthHex === computedHex,
    };
  }, [presetId]);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
  };

  const predictionMatched = prediction === preset.truth;
  const truthLabel: Record<PredictionChoice, string> = {
    'leak-private-key': 'Private key d leaks & forgery succeeds',
    'key-stays-safe': 'Private key d stays safe',
    'merkle-valid': 'Computed root matches STH',
    'merkle-tamper-caught': 'Computed root diverges (tamper caught)',
  };

  const isFailureState =
    step === 3 &&
    ((preset.mode === 'ecdsa' && ecdsaData.forgeAccepted) ||
      (preset.mode === 'ct' && !ctData.matches));

  const bannerClass =
    step < 3
      ? ''
      : isFailureState
      ? 'lab-banner--danger'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="ECDSA Nonce Collapse & Certificate Transparency Merkle Verifier"
      badge="POE Lab (Predict → Observe → Explain)"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3 || (step === 0 && prediction === null)}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            {step === 0 ? 'Observe' : 'Next'} <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={resetLab}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Preset Selector */}
        <div className="lab-grid-4">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => {
            const p = PRESETS[id];
            const active = presetId === id;
            return (
              <button
                key={id}
                type="button"
                className={`step-btn ${active ? 'primary' : ''}`}
                style={{
                  justifyContent: 'space-between',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.76rem',
                  textAlign: 'left',
                }}
                onClick={() => selectPreset(id)}
              >
                <span style={{ fontWeight: 700 }}>{p.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Stepper Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.45rem',
          }}
        >
          {preset.stepLabels.map((lbl, idx) => {
            const active = idx === step;
            const done = idx < step;
            const locked = idx > 0 && step === 0 && prediction === null;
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
                  opacity: locked ? 0.45 : done || active ? 1 : 0.72,
                }}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        {/* Step 0 Predict Card */}
        {step === 0 && (
          <div className="panel-box ecdsa-lab-anim" style={{ padding: '0.85rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
                <HelpCircle size={16} style={{ color: 'var(--accent)' }} />
                <span>Step 0 (Predict): {preset.title}</span>
              </div>
              <span className="status-pill status-pill--pilot mono">{preset.modeTag}</span>
            </div>

            <p style={{ margin: '0.45rem 0 0.65rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {preset.mode === 'ecdsa'
                ? 'Choose your hypothesis before inspecting the secp256k1 signatures (r, s) and running algebraic elimination:'
                : 'Choose your hypothesis before hashing the leaf with 0x00 and folding the 3-level RFC 9162 audit path:'}
            </p>

            <div className="lab-grid-2">
              {PREDICTIONS[preset.mode].map((opt) => {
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

        {/* ECDSA Mode Stages (Steps 1..3) */}
        {preset.mode === 'ecdsa' && step >= 1 && (
          <div className="lab-grid-2 ecdsa-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0, overflowWrap: 'anywhere' }}>
              <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                Step 1 · Public Signatures Observed (secp256k1)
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>PubKey Q.x:</strong> 0x{shortHex(ecdsaData.pubQx)}</div>
                <div><strong>Sig 1 (m1="{MSG1_TEXT}"):</strong></div>
                <div style={{ paddingLeft: '0.6rem', color: ecdsaData.r1 === ecdsaData.r2 ? 'var(--danger)' : 'var(--ok)' }}>
                  r1 = 0x{shortHex(ecdsaData.r1)}
                </div>
                <div style={{ paddingLeft: '0.6rem' }}>s1 = 0x{shortHex(ecdsaData.s1)}</div>
                <div><strong>Sig 2 (m2="{MSG2_TEXT}"):</strong></div>
                <div style={{ paddingLeft: '0.6rem', color: ecdsaData.r1 === ecdsaData.r2 ? 'var(--danger)' : 'var(--ok)' }}>
                  r2 = 0x{shortHex(ecdsaData.r2)} {ecdsaData.r1 === ecdsaData.r2 ? '(IDENTICAL r!)' : '(DISTINCT r)'}
                </div>
                <div style={{ paddingLeft: '0.6rem' }}>s2 = 0x{shortHex(ecdsaData.s2)}</div>
              </div>
            </div>

            {step >= 2 && (
              <div
                className="panel-box ecdsa-lab-anim"
                style={{
                  padding: '0.7rem 0.85rem',
                  minWidth: 0,
                  overflowWrap: 'anywhere',
                  borderColor: ecdsaData.keyRecoveredExact ? 'var(--danger-border)' : 'var(--ok-border)',
                }}
              >
                <div
                  className="panel-box-title"
                  style={{ color: ecdsaData.keyRecoveredExact ? 'var(--danger)' : 'var(--ok)' }}
                >
                  Step 2 · Algebraic Key Extraction (mod n)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>k = (z1 − z2)(s1 − s2)⁻¹:</strong> 0x{shortHex(ecdsaData.kRec)}</div>
                  <div style={{ color: ecdsaData.keyRecoveredExact ? 'var(--danger)' : 'var(--ok)' }}>
                    <strong>d_rec = (s2·z1 − s1·z2)(r(s1 − s2))⁻¹:</strong> 0x{shortHex(ecdsaData.dRec)}
                  </div>
                  <div><strong>True Secret d:</strong> 0x{shortHex(ecdsaData.dTrue)}</div>
                  <div style={{ fontWeight: 700, color: ecdsaData.keyRecoveredExact ? 'var(--danger)' : 'var(--ok)' }}>
                    {ecdsaData.keyRecoveredExact
                      ? 'EXACT MATCH! Full 256-bit private key extracted.'
                      : 'NO MATCH — distinct k1 ≠ k2 defeats linear elimination.'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {preset.mode === 'ecdsa' && step >= 3 && (
          <div
            className="panel-box ecdsa-lab-anim"
            style={{
              padding: '0.7rem 0.85rem',
              borderColor: ecdsaData.forgeAccepted ? 'var(--danger-border)' : 'var(--ok-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: ecdsaData.forgeAccepted ? 'var(--danger)' : 'var(--ok)' }}>
                Step 3 · Forgery Verification Oracle
              </span>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {(Object.keys(FORGE_TARGETS) as ForgeTargetId[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`step-btn ${forgeTarget === t ? 'primary' : ''}`}
                    style={{ fontSize: '0.72rem' }}
                    onClick={() => setForgeTarget(t)}
                  >
                    {FORGE_TARGETS[t].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
              <div><strong>Forged r*:</strong> 0x{shortHex(ecdsaData.rForge)}</div>
              <div><strong>Forged s*:</strong> 0x{shortHex(ecdsaData.sForge)}</div>
              <div><strong>Verifier (u1·G + u2·Q).x:</strong> 0x{shortHex(ecdsaData.verifyRx)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: ecdsaData.forgeAccepted ? 'var(--danger)' : 'var(--ok)' }}>
                {ecdsaData.forgeAccepted ? (
                  <>
                    <ShieldAlert size={15} /> Verify(Q, "{FORGE_TARGETS[forgeTarget].text}", σ*) === TRUE (ARBITRARY FORGERY)
                  </>
                ) : (
                  <>
                    <ShieldCheck size={15} /> Verify(Q, "{FORGE_TARGETS[forgeTarget].text}", σ*) === FALSE (REJECTED)
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CT Merkle Mode Stages (Steps 1..3) */}
        {preset.mode === 'ct' && step >= 1 && (
          <div className="lab-grid-2 ecdsa-lab-anim" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0, overflowWrap: 'anywhere' }}>
              <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                Step 1 · Leaf Hash with 0x00 Domain Prefix
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                <div><strong>Presented Leaf (#2):</strong> {ctData.presentedEntry}</div>
                <div><strong>SHA256(0x00 ‖ leaf):</strong></div>
                <div style={{ paddingLeft: '0.6rem', color: ctData.matches ? 'var(--ok)' : 'var(--danger)' }}>
                  0x{shortHex(ctData.hLeafHex)}
                </div>
                <div><strong>Audit Path Siblings (O(log₂ 8) = 3):</strong></div>
                <div style={{ paddingLeft: '0.6rem' }}>1. L3: 0x{shortHex(ctData.sibL3Hex)}</div>
                <div style={{ paddingLeft: '0.6rem' }}>2. H01: 0x{shortHex(ctData.sibH01Hex)}</div>
                <div style={{ paddingLeft: '0.6rem' }}>3. H4..7: 0x{shortHex(ctData.sibH47Hex)}</div>
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box ecdsa-lab-anim" style={{ padding: '0.7rem 0.85rem', minWidth: 0, overflowWrap: 'anywhere' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Step 2 · Interior Node Folding (0x01 Prefix)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
                  <div><strong>H23 = SHA256(0x01 ‖ L2 ‖ L3):</strong></div>
                  <div style={{ paddingLeft: '0.6rem' }}>0x{shortHex(ctData.hStep1Hex)}</div>
                  <div><strong>H0..3 = SHA256(0x01 ‖ H01 ‖ H23):</strong></div>
                  <div style={{ paddingLeft: '0.6rem' }}>0x{shortHex(ctData.hStep2Hex)}</div>
                  <div><strong>Root = SHA256(0x01 ‖ H0..3 ‖ H4..7):</strong></div>
                  <div style={{ paddingLeft: '0.6rem', fontWeight: 700, color: ctData.matches ? 'var(--ok)' : 'var(--danger)' }}>
                    0x{shortHex(ctData.computedHex)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {preset.mode === 'ct' && step >= 3 && (
          <div
            className="panel-box ecdsa-lab-anim"
            style={{
              padding: '0.7rem 0.85rem',
              borderColor: ctData.matches ? 'var(--ok-border)' : 'var(--danger-border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span className="panel-box-title" style={{ margin: 0, color: ctData.matches ? 'var(--ok)' : 'var(--danger)' }}>
                Step 3 · Signed Tree Head (STH) Root Comparison
              </span>
              <span className="mono" style={{ fontWeight: 700, fontSize: '0.78rem', color: ctData.matches ? 'var(--ok)' : 'var(--danger)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {ctData.matches ? (
                  <>
                    <GitBranch size={15} /> INCLUSION PROVEN (ROOT MATCH)
                  </>
                ) : (
                  <>
                    <ShieldAlert size={15} /> AUDIT FAILED (ROGUE / UNLOGGED CERT)
                  </>
                )}
              </span>
            </div>
            <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
              <div><strong>Published STH Root:</strong> 0x{shortHex(ctData.sthHex)}</div>
              <div><strong>Reconstructed Root:</strong> 0x{shortHex(ctData.computedHex)}</div>
            </div>
          </div>
        )}

        {/* POE Status Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step < 3 ? (
              <KeyRound size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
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
