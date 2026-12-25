import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'normal-pingpong'
  | 'fs-symmetric-leak'
  | 'pcs-dh-healing'
  | 'skipped-max-skip';

type PredictionId =
  | 'all-unique-rotated'
  | 'past-safe-future-exposed'
  | 'dh-pingpong-heals'
  | 'bounded-dict-protects';

// ---------------------------------------------------------------------------
// Real FIPS 180-4 SHA-256 & RFC 2104 HMAC-SHA256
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

function rotr32(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

function sha256(input: Uint8Array): Uint8Array {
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
      const s0 = rotr32(w[i - 15], 7) ^ rotr32(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr32(w[i - 2], 17) ^ rotr32(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr32(e, 6) ^ rotr32(e, 11) ^ rotr32(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr32(a, 2) ^ rotr32(a, 13) ^ rotr32(a, 22);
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

function hmacSha256(key: Uint8Array, data: Uint8Array): Uint8Array {
  const k = key.length > 64 ? sha256(key) : key;
  const ipad = new Uint8Array(64);
  const opad = new Uint8Array(64);
  ipad.fill(0x36);
  opad.fill(0x5c);
  for (let i = 0; i < k.length; i++) {
    ipad[i] ^= k[i];
    opad[i] ^= k[i];
  }
  const inner = new Uint8Array(64 + data.length);
  inner.set(ipad);
  inner.set(data, 64);
  const innerHash = sha256(inner);

  const outer = new Uint8Array(64 + 32);
  outer.set(opad);
  outer.set(innerHash, 64);
  return sha256(outer);
}

function kdfRk(rk: Uint8Array, dhOut: Uint8Array): { nextRk: Uint8Array; ck: Uint8Array } {
  // RFC 5869 HKDF Extract + Expand(info="DoubleRatchetRK")
  const prk = hmacSha256(rk, dhOut);
  const info = new TextEncoder().encode('Signal-DoubleRatchet-RK');
  const t1Input = new Uint8Array(info.length + 1);
  t1Input.set(info);
  t1Input[info.length] = 0x01;
  const nextRk = hmacSha256(prk, t1Input);

  const t2Input = new Uint8Array(32 + info.length + 1);
  t2Input.set(nextRk);
  t2Input.set(info, 32);
  t2Input[32 + info.length] = 0x02;
  const ck = hmacSha256(prk, t2Input);
  return { nextRk, ck };
}

function kdfCk(ck: Uint8Array): { nextCk: Uint8Array; mk: Uint8Array } {
  // Signal symmetric ratchet constants: 0x01 -> Message Key, 0x02 -> Next Chain Key
  const mk = hmacSha256(ck, new Uint8Array([0x01]));
  const nextCk = hmacSha256(ck, new Uint8Array([0x02]));
  return { nextCk, mk };
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function shortHex(bytes: Uint8Array): string {
  const h = toHex(bytes);
  return `${h.slice(0, 8)}…${h.slice(-6)}`;
}

// ---------------------------------------------------------------------------
// Real RFC 7748 Curve25519 X25519 Montgomery Ladder (BigInt)
// ---------------------------------------------------------------------------
const P25519 = (1n << 255n) - 19n;
const A24 = 121665n;

function modP(a: bigint): bigint {
  const r = a % P25519;
  return r >= 0n ? r : r + P25519;
}

function powModP(base: bigint, exp: bigint): bigint {
  let res = 1n;
  let b = modP(base);
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % P25519;
    b = (b * b) % P25519;
    e >>= 1n;
  }
  return res;
}

function clampScalarFromSeed(seedStr: string): bigint {
  const h = sha256(new TextEncoder().encode(seedStr));
  h[0] &= 248;
  h[31] &= 127;
  h[31] |= 64;
  let s = 0n;
  for (let i = 31; i >= 0; i--) s = (s << 8n) | BigInt(h[i]);
  return s;
}

function x25519ScalarMult(k: bigint, u: bigint): bigint {
  const x1 = modP(u);
  let x2 = 1n;
  let z2 = 0n;
  let x3 = x1;
  let z3 = 1n;
  let swap = 0n;

  for (let t = 254; t >= 0; t--) {
    const kt = (k >> BigInt(t)) & 1n;
    swap ^= kt;
    if (swap === 1n) {
      [x2, x3] = [x3, x2];
      [z2, z3] = [z3, z2];
    }
    swap = kt;

    const A = (x2 + z2) % P25519;
    const AA = (A * A) % P25519;
    const B = modP(x2 - z2);
    const BB = (B * B) % P25519;
    const E = modP(AA - BB);
    const C = (x3 + z3) % P25519;
    const D = modP(x3 - z3);
    const DA = (D * A) % P25519;
    const CB = (C * B) % P25519;

    const daPlusCb = (DA + CB) % P25519;
    const daMinusCb = modP(DA - CB);
    x3 = (daPlusCb * daPlusCb) % P25519;
    z3 = (x1 * ((daMinusCb * daMinusCb) % P25519)) % P25519;
    x2 = (AA * BB) % P25519;
    z2 = (E * ((AA + ((A24 * E) % P25519)) % P25519)) % P25519;
  }

  if (swap === 1n) {
    [x2, x3] = [x3, x2];
    [z2, z3] = [z3, z2];
  }
  return (x2 * powModP(z2, P25519 - 2n)) % P25519;
}

function uToBytes(u: bigint): Uint8Array {
  const out = new Uint8Array(32);
  let v = u;
  for (let i = 0; i < 32; i++) {
    out[i] = Number(v & 0xffn);
    v >>= 8n;
  }
  return out;
}

function mkKeypair(label: string) {
  const priv = clampScalarFromSeed(label);
  const pubU = x25519ScalarMult(priv, 9n);
  return { label, priv, pubU, pubBytes: uToBytes(pubU) };
}

function dhCompute(priv: bigint, peerPubU: bigint): Uint8Array {
  return uToBytes(x25519ScalarMult(priv, peerPubU));
}

// ---------------------------------------------------------------------------
// Lab Presets & Step State Engine
// ---------------------------------------------------------------------------
interface RatchetTraceRow {
  stepTitle: string;
  actor: string;
  action: string;
  dhPub: string;
  rkHex: string;
  ckHex: string;
  mkHex: string;
  skippedDict: string[];
  attackerKnows: string;
  securityStatus: 'safe' | 'exposed' | 'healed' | 'blocked';
  detail: string;
}

interface PresetSpec {
  shortLabel: string;
  title: string;
  modeTag: string;
  truth: PredictionId;
  promptQuestion: string;
  stepLabels: string[];
  stepSummaries: string[];
}

const PRESETS: Record<PresetId, PresetSpec> = {
  'normal-pingpong': {
    shortLabel: '1. Normal Ping-Pong',
    title: 'Symmetric Chain vs. DH Ping-Pong Ratchet',
    modeTag: 'FS + PCS Baseline',
    truth: 'all-unique-rotated',
    promptQuestion:
      'Alice sends two messages in a row, then Bob replies, then Alice replies. How do Root Key (RK), Chain Keys (CK), and Message Keys (MK) evolve?',
    stepLabels: [
      '0. Predict',
      '1. Alice -> Bob (n=0,1)',
      '2. Bob DH Ratchet Reply',
      '3. Alice DH Ratchet Reply',
    ],
    stepSummaries: [
      'Predict how consecutive messages vs. alternating speaker turns advance the symmetric KDF and Curve25519 DH chains.',
      'Consecutive Alice messages advance only CKs -> (CKs_next, MK_n) via HMAC-SHA256; RK and DHa stay unchanged.',
      'Bob replies with a fresh Curve25519 keypair DHb1: KDF_RK mixes DH(DHb1, DHa0) into RK and starts a fresh sending chain.',
      'Alice verifies Bob’s DHb1 header, generates fresh DHa1, and performs two KDF_RK steps (receive + send) to rotate RK again.',
    ],
  },
  'fs-symmetric-leak': {
    shortLabel: '2. Chain Leak (FS)',
    title: 'Compromising Chain Key CKs_2: Past vs. Future Messages',
    modeTag: 'Forward Secrecy',
    truth: 'past-safe-future-exposed',
    promptQuestion:
      'Alice sends n=0, n=1, deletes MK_0/CKs_0/CKs_1, and an attacker dumps her RAM holding CKs_2. Which messages can the attacker decrypt?',
    stepLabels: [
      '0. Predict',
      '1. Send n=0,1 & Zeroize',
      '2. RAM Compromise (CKs_2)',
      '3. Next Msg n=2 vs. Past',
    ],
    stepSummaries: [
      'Predict whether an attacker holding CKs_2 can invert HMAC-SHA256 to recover MK_0 or only step forward to MK_2.',
      'Alice derived MK_0 and MK_1, then immediately overwrote CKs_0 and CKs_1 with CKs_2.',
      'Attacker steals CKs_2 from Alice’s RAM. Inverting CKs_2 = HMAC(CKs_1, 0x02) to recover CKs_1 or MK_0 is infeasible (PRF preimage).',
      'Forward Secrecy protects n=0,1! However, CKs_2 deterministically yields MK_2 until Bob triggers a DH ratchet reply.',
    ],
  },
  'pcs-dh-healing': {
    shortLabel: '3. Full Compromise -> PCS',
    title: 'Full State Theft (RK + DHa0 + CKs) & DH Healing',
    modeTag: 'Post-Compromise Security',
    truth: 'dh-pingpong-heals',
    promptQuestion:
      'At t=1 an attacker steals Alice’s ENTIRE ratchet state (RK_0, DHa0_priv, CKs_0). Bob then sends a reply with fresh DHb1, and Alice replies with DHa1. What happens?',
    stepLabels: [
      '0. Predict',
      '1. Full State Compromise',
      '2. Bob Injects Fresh DHb1',
      '3. Alice Replies DHa1 (Healed)',
    ],
    stepSummaries: [
      'Predict whether passive eavesdropping can still follow RK after Bob and Alice exchange fresh Curve25519 keys.',
      'Attacker mirrors Alice’s full state (RK_0, DHa0_priv, CKs_0) and reads Alice’s msg n=0.',
      'Bob generates an uncompromised keypair DHb1. Passive attacker knows DHa0_priv? Wait—attacker CAN compute DH(DHa0_priv, DHb1) for Bob’s chain, because DHa0_priv was stolen!',
      'CRITICAL INSIGHT: Full PCS completes when Alice generates fresh DHa1 (unknown to attacker) and mixes DH(DHa1, DHb1) into RK—now attacker cannot compute DH(DHa1, DHb1)!',
    ],
  },
  'skipped-max-skip': {
    shortLabel: '4. Skipped & MAX_SKIP',
    title: 'Out-of-Order Packet Delivery & MAX_SKIP DoS Defense',
    modeTag: 'Async Network Resilience',
    truth: 'bounded-dict-protects',
    promptQuestion:
      'Packets n=0 and n=1 are delayed while n=2 arrives first, followed by a spoofed packet claiming n=5000. How does Bob handle both?',
    stepLabels: [
      '0. Predict',
      '1. n=2 Arrives Early',
      '2. Delayed n=0 Arrives',
      '3. Spoofed n=5000 Blocked',
    ],
    stepSummaries: [
      'Predict how Bob decrypts n=2 without losing n=0,1 while refusing an attacker-forged header n=5000.',
      'Bob fast-forwards CKr 3 steps, storing MK_0 and MK_1 in MKSKIPPED[(DHa0, 0..1)] and decrypting n=2.',
      'When delayed n=0 finally arrives, Bob looks up MKSKIPPED[(DHa0, 0)], decrypts it, and immediately deletes MK_0 to preserve FS.',
      'Bob enforces MAX_SKIP (e.g. 1000 keys per chain): n=5000 exceeds the gap budget BEFORE mutating CKr or exhausting RAM.',
    ],
  },
};

const PREDICTIONS: { id: PredictionId; label: string }[] = [
  {
    id: 'all-unique-rotated',
    label: 'Each msg gets a fresh MK; only speaker turns mix DH into RK',
  },
  {
    id: 'past-safe-future-exposed',
    label: 'Past MK_0/MK_1 stay safe (FS); MK_2 is exposed until DH ratchet',
  },
  {
    id: 'dh-pingpong-heals',
    label: 'One DH round-trip with fresh DHa1/DHb1 heals RK from passive theft (PCS)',
  },
  {
    id: 'bounded-dict-protects',
    label: 'MKSKIPPED caches & deletes MK_0/1; MAX_SKIP rejects n=5000 pre-KDF',
  },
];

const PREDICTION_LABELS: Record<PredictionId, string> = {
  'all-unique-rotated': 'Fresh MK per msg; DH rotates RK on speaker turn',
  'past-safe-future-exposed': 'Past MKs safe (FS); same-chain future exposed until DH',
  'dh-pingpong-heals': 'Fresh DHa1+DHb1 ping-pong heals RK (PCS)',
  'bounded-dict-protects': 'Bounded MKSKIPPED + MAX_SKIP rejects DoS',
};

export function DoubleRatchetKeyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('normal-pingpong');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !panelRef.current) return;
      const cards = panelRef.current.querySelectorAll('.dr-lab-anim');
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.05, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, reducedMotion] }
  );

  // Real X25519 + HKDF-SHA256 / HMAC-SHA256 cryptographic trace per preset
  const traces = useMemo<Record<PresetId, RatchetTraceRow[]>>(() => {
    const rkInit = sha256(new TextEncoder().encode('X3DH-Shared-Secret-SK-2026'));
    const dhb0 = mkKeypair('Bob-DHb0-SignedPreKey');
    const dha0 = mkKeypair('Alice-DHa0-Initial');
    const dhb1 = mkKeypair('Bob-DHb1-FreshReply');
    const dha1 = mkKeypair('Alice-DHa1-FreshReply');

    // Initial Alice DH ratchet against Bob's DHb0
    const dhA0B0 = dhCompute(dha0.priv, dhb0.pubU);
    const stepA0 = kdfRk(rkInit, dhA0B0);
    const aMsg0 = kdfCk(stepA0.ck);
    const aMsg1 = kdfCk(aMsg0.nextCk);
    const aMsg2 = kdfCk(aMsg1.nextCk);

    // Bob receives Alice's DHa0 -> derives receive chain, then steps DHb1 -> send chain
    const dhB1A0 = dhCompute(dhb1.priv, dha0.pubU);
    const stepB1 = kdfRk(stepA0.nextRk, dhB1A0);
    const bMsg0 = kdfCk(stepB1.ck);

    // Alice receives Bob's DHb1 -> steps DHa1 -> new send chain
    const dhA1B1 = dhCompute(dha1.priv, dhb1.pubU);
    const stepA1 = kdfRk(stepB1.nextRk, dhA1B1);
    const aReply0 = kdfCk(stepA1.ck);

    return {
      'normal-pingpong': [
        {
          stepTitle: 'X3DH Root State',
          actor: 'Alice & Bob',
          action: 'Initialize RK0 from X3DH; Alice steps DH(DHa0, DHb0)',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: shortHex(stepA0.ck),
          mkHex: '— (no msg yet)',
          skippedDict: [],
          attackerKnows: 'Public DH headers only (no secrets)',
          securityStatus: 'safe',
          detail: 'RK0 mixed with real Curve25519 X25519(DHa0, DHb0) via HKDF-SHA256.',
        },
        {
          stepTitle: 'Alice sends n=0, n=1',
          actor: 'Alice -> Bob',
          action: 'Two symmetric KDF_CK steps on CKs (no DH change)',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKs_2: ${shortHex(aMsg1.nextCk)}`,
          mkHex: `MK_0: ${shortHex(aMsg0.mk)} | MK_1: ${shortHex(aMsg1.mk)}`,
          skippedDict: [],
          attackerKnows: 'Ciphertexts C0, C1 only',
          securityStatus: 'safe',
          detail: 'CKs_0 and MK_0 are erased immediately after encrypting n=0.',
        },
        {
          stepTitle: 'Bob DH Ratchet Reply',
          actor: 'Bob -> Alice',
          action: 'Bob generates DHb1, mixes DH(DHb1, DHa0) into RK',
          dhPub: `DHb1: ${shortHex(dhb1.pubBytes)}`,
          rkHex: shortHex(stepB1.nextRk),
          ckHex: `CKs_B1: ${shortHex(bMsg0.nextCk)}`,
          mkHex: `MK_B0: ${shortHex(bMsg0.mk)}`,
          skippedDict: [],
          attackerKnows: 'Ciphertext + public DHb1 header',
          securityStatus: 'safe',
          detail: 'New Curve25519 entropy from DHb1 rotates RK -> RK_1.',
        },
        {
          stepTitle: 'Alice DH Ratchet Reply',
          actor: 'Alice -> Bob',
          action: 'Alice generates DHa1, mixes DH(DHa1, DHb1) into RK',
          dhPub: `DHa1: ${shortHex(dha1.pubBytes)}`,
          rkHex: shortHex(stepA1.nextRk),
          ckHex: `CKs_A2: ${shortHex(aReply0.nextCk)}`,
          mkHex: `MK_A2: ${shortHex(aReply0.mk)}`,
          skippedDict: [],
          attackerKnows: 'Zero key material',
          securityStatus: 'safe',
          detail: 'Full DH ping-pong complete; every speaker turn injects fresh ECDH entropy.',
        },
      ],
      'fs-symmetric-leak': [
        {
          stepTitle: 'Initial Chain CKs_0',
          actor: 'Alice',
          action: 'Alice starts sending chain CKs_0 under DHa0',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKs_0: ${shortHex(stepA0.ck)}`,
          mkHex: '—',
          skippedDict: [],
          attackerKnows: 'Nothing (session secure)',
          securityStatus: 'safe',
          detail: 'Alice holds CKs_0 before sending her batch.',
        },
        {
          stepTitle: 'Send n=0,1 & Zeroize',
          actor: 'Alice -> Bob',
          action: 'Derive MK_0, MK_1; zeroize CKs_0, CKs_1, MK_0, MK_1',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKs_2: ${shortHex(aMsg1.nextCk)}`,
          mkHex: `MK_0: ${shortHex(aMsg0.mk)} (ERASED)`,
          skippedDict: [],
          attackerKnows: 'Captured ciphertexts C0, C1',
          securityStatus: 'safe',
          detail: 'Zeroizing old chain/message keys breaks backward links.',
        },
        {
          stepTitle: 'RAM Leak of CKs_2',
          actor: 'Attacker',
          action: 'Exploit dumps Alice’s current CKs_2 from memory',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `LEAKED CKs_2: ${shortHex(aMsg1.nextCk)}`,
          mkHex: `Past MK_0/1: UNRECOVERABLE`,
          skippedDict: [],
          attackerKnows: 'CKs_2 (cannot invert HMAC-SHA256 to CKs_1 or MK_0)',
          securityStatus: 'safe',
          detail: 'Forward Secrecy holds: one-way PRF prevents rolling CKs_2 backward.',
        },
        {
          stepTitle: 'Next Msg n=2 Exposed',
          actor: 'Alice -> Bob',
          action: 'Alice derives MK_2 = HMAC(CKs_2, 0x01) before DH ratchet',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKs_3: ${shortHex(aMsg2.nextCk)}`,
          mkHex: `COMPROMISED MK_2: ${shortHex(aMsg2.mk)}`,
          skippedDict: [],
          attackerKnows: 'MK_2 computed forward from leaked CKs_2!',
          securityStatus: 'exposed',
          detail: 'Symmetric ratchet gives FS (past safe), NOT PCS (future exposed until DH ratchet).',
        },
      ],
      'pcs-dh-healing': [
        {
          stepTitle: 'Pre-Compromise State',
          actor: 'Alice & Bob',
          action: 'Session initialized cleanly with RK_A0',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKs_0: ${shortHex(stepA0.ck)}`,
          mkHex: `MK_0: ${shortHex(aMsg0.mk)}`,
          skippedDict: [],
          attackerKnows: 'Nothing yet',
          securityStatus: 'safe',
          detail: 'Baseline prior to endpoint memory compromise.',
        },
        {
          stepTitle: 'Full State Theft',
          actor: 'Attacker',
          action: 'Steals Alice’s full state: (RK_A0, DHa0_priv, CKs_0)',
          dhPub: `STOLEN DHa0_priv`,
          rkHex: `LEAKED: ${shortHex(stepA0.nextRk)}`,
          ckHex: `LEAKED: ${shortHex(stepA0.ck)}`,
          mkHex: `LEAKED MK_0: ${shortHex(aMsg0.mk)}`,
          skippedDict: [],
          attackerKnows: 'Full clone of Alice state (can also follow DH(DHa0_priv, DHb1)!)',
          securityStatus: 'exposed',
          detail: 'Notice why one half-turn is not enough if attacker holds DHa0_priv!',
        },
        {
          stepTitle: 'Bob Injects DHb1',
          actor: 'Bob -> Alice',
          action: 'Bob generates fresh DHb1; computes DH(DHb1, DHa0)',
          dhPub: `DHb1: ${shortHex(dhb1.pubBytes)}`,
          rkHex: `STILL TRACEABLE: ${shortHex(stepB1.nextRk)}`,
          ckHex: `TRACEABLE: ${shortHex(bMsg0.nextCk)}`,
          mkHex: `TRACEABLE MK_B0: ${shortHex(bMsg0.mk)}`,
          skippedDict: [],
          attackerKnows: 'Passive attacker uses stolen DHa0_priv + public DHb1 -> knows RK_1!',
          securityStatus: 'exposed',
          detail: 'Because DHa0_priv was stolen, Bob’s reply alone still shares a secret with DHa0_priv.',
        },
        {
          stepTitle: 'Alice Fresh DHa1 Heals!',
          actor: 'Alice -> Bob',
          action: 'Alice generates fresh DHa1 (unknown to attacker) -> DH(DHa1, DHb1)',
          dhPub: `DHa1: ${shortHex(dha1.pubBytes)}`,
          rkHex: `HEALED: ${shortHex(stepA1.nextRk)}`,
          ckHex: `HEALED: ${shortHex(aReply0.nextCk)}`,
          mkHex: `HEALED MK_A2: ${shortHex(aReply0.mk)}`,
          skippedDict: [],
          attackerKnows: 'LOCKED OUT: attacker lacks both DHa1_priv and DHb1_priv!',
          securityStatus: 'healed',
          detail: 'PCS achieved: passive attacker cannot solve CDH(DHa1, DHb1); RK_2 is fresh & secret.',
        },
      ],
      'skipped-max-skip': [
        {
          stepTitle: 'Receiver Chain Ready',
          actor: 'Bob',
          action: 'Bob expects n=0 on receiving chain CKr_0 (MAX_SKIP = 1000)',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKr_0: ${shortHex(stepA0.ck)}`,
          mkHex: '—',
          skippedDict: [],
          attackerKnows: 'Network reorders packets',
          securityStatus: 'safe',
          detail: 'Normal in-order expectation: Nr = 0.',
        },
        {
          stepTitle: 'n=2 Arrives First',
          actor: 'Bob',
          action: 'Fast-forward CKr 0->1->2->3; stash MK_0, MK_1 in MKSKIPPED',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKr_3: ${shortHex(aMsg2.nextCk)}`,
          mkHex: `Used MK_2: ${shortHex(aMsg2.mk)}`,
          skippedDict: [
            `(DHa0, 0) -> ${shortHex(aMsg0.mk)}`,
            `(DHa0, 1) -> ${shortHex(aMsg1.mk)}`,
          ],
          attackerKnows: 'Cannot read C0, C1, or C2',
          securityStatus: 'safe',
          detail: 'Bob advances Nr = 3 and bounds dictionary size to prevent memory bloat.',
        },
        {
          stepTitle: 'Delayed n=0 Arrives',
          actor: 'Bob',
          action: 'Pop & delete MKSKIPPED[(DHa0, 0)] to decrypt n=0',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKr_3: ${shortHex(aMsg2.nextCk)}`,
          mkHex: `Popped MK_0: ${shortHex(aMsg0.mk)} (DELETED)`,
          skippedDict: [`(DHa0, 1) -> ${shortHex(aMsg1.mk)}`],
          attackerKnows: 'Zero keys left for n=0 or n=2',
          securityStatus: 'safe',
          detail: 'Immediate deletion from MKSKIPPED restores Forward Secrecy for n=0.',
        },
        {
          stepTitle: 'Spoofed n=5000 Blocked',
          actor: 'Attacker -> Bob',
          action: 'Check (N - Nr > MAX_SKIP): 5000 - 3 = 4997 > 1000 -> ABORT',
          dhPub: `DHa0: ${shortHex(dha0.pubBytes)}`,
          rkHex: shortHex(stepA0.nextRk),
          ckHex: `CKr_3 unchanged`,
          mkHex: 'REJECTED BEFORE KDF',
          skippedDict: [`(DHa0, 1) -> ${shortHex(aMsg1.mk)}`],
          attackerKnows: 'DoS attempt fails with 0 KDF calls & 0 bytes allocated',
          securityStatus: 'blocked',
          detail: 'MAX_SKIP check runs prior to stepping CKr, defeating CPU/RAM exhaustion.',
        },
      ],
    };
  }, []);

  const preset = PRESETS[presetId];
  const rows = traces[presetId];
  const activeRow = rows[step];
  const predictionCorrect = prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
  };

  const bannerClass =
    step === 0
      ? ''
      : activeRow.securityStatus === 'exposed'
      ? 'lab-banner--danger'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="Signal Double Ratchet: Curve25519 + Symmetric KDF Simulator"
      badge="Step-0 POE Lab"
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
                  fontSize: '0.73rem',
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
          <div className="panel-box dr-lab-anim" style={{ padding: '0.85rem 1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
                <HelpCircle size={16} style={{ color: 'var(--accent)' }} />
                <span>Step 0 (Predict): {preset.title}</span>
              </div>
              <span className="status-pill status-pill--pilot mono">{preset.modeTag}</span>
            </div>

            <p style={{ margin: '0.45rem 0 0.65rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {preset.promptQuestion}
            </p>

            <div className="lab-grid-2">
              {PREDICTIONS.map((opt) => {
                const chosen = prediction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${chosen ? 'correct' : ''}`}
                    style={{ textAlign: 'left', padding: '0.6rem 0.75rem' }}
                    onClick={() => setPrediction(opt.id)}
                  >
                    <div style={{ fontWeight: 650, fontSize: '0.81rem' }}>{opt.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Steps 1..3 Live Cryptographic State */}
        {step >= 1 && (
          <div className="lab-grid-2 dr-lab-anim" style={{ alignItems: 'start' }}>
            <div
              className="panel-box"
              style={{
                padding: '0.7rem 0.85rem',
                borderColor:
                  activeRow.securityStatus === 'exposed'
                    ? 'var(--danger-border)'
                    : 'var(--ok-border)',
              }}
            >
              <div
                className="panel-box-title"
                style={{
                  color:
                    activeRow.securityStatus === 'exposed'
                      ? 'var(--danger)'
                      : activeRow.securityStatus === 'healed'
                      ? 'var(--teal)'
                      : 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <ArrowLeftRight size={14} />
                <span>
                  {activeRow.stepTitle} ({activeRow.actor})
                </span>
              </div>

              <div className="kv-list mono" style={{ fontSize: '0.73rem' }}>
                <div>
                  <strong>Event:</strong> {activeRow.action}
                </div>
                <div>
                  <strong>Header DH:</strong> {activeRow.dhPub}
                </div>
                <div>
                  <strong>Root Key (RK):</strong> {activeRow.rkHex}
                </div>
                <div>
                  <strong>Chain Key (CK):</strong> {activeRow.ckHex}
                </div>
                <div
                  style={{
                    color:
                      activeRow.securityStatus === 'exposed'
                        ? 'var(--danger)'
                        : activeRow.securityStatus === 'healed'
                        ? 'var(--ok)'
                        : 'var(--text)',
                  }}
                >
                  <strong>Message Key (MK):</strong> {activeRow.mkHex}
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div
                className="panel-box-title"
                style={{
                  color:
                    activeRow.securityStatus === 'exposed'
                      ? 'var(--danger)'
                      : 'var(--ok)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                {activeRow.securityStatus === 'exposed' ? (
                  <ShieldAlert size={14} />
                ) : activeRow.securityStatus === 'healed' ? (
                  <ShieldCheck size={14} />
                ) : (
                  <Lock size={14} />
                )}
                <span>Adversary View &amp; Skipped-Key Cache</span>
              </div>

              <div className="kv-list mono" style={{ fontSize: '0.73rem' }}>
                <div
                  style={{
                    color:
                      activeRow.securityStatus === 'exposed'
                        ? 'var(--danger)'
                        : 'var(--ok)',
                    fontWeight: 650,
                  }}
                >
                  <strong>Attacker Knowledge:</strong> {activeRow.attackerKnows}
                </div>
                <div>
                  <strong>MKSKIPPED Cache ({activeRow.skippedDict.length}):</strong>
                </div>
                {activeRow.skippedDict.length === 0 ? (
                  <div style={{ paddingLeft: '0.6rem', color: 'var(--text-muted)' }}>
                    (empty)
                  </div>
                ) : (
                  activeRow.skippedDict.map((entry) => (
                    <div key={entry} style={{ paddingLeft: '0.6rem', color: 'var(--teal)' }}>
                      {entry}
                    </div>
                  ))
                )}
                <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
                  {activeRow.detail}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* POE Status Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step === 0 ? (
              <KeyRound size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : activeRow.securityStatus === 'exposed' ? (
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
                <strong style={{ color: predictionCorrect ? 'var(--ok)' : 'var(--danger)' }}>
                  {predictionCorrect ? 'Correct!' : 'Incorrect'} ({PREDICTION_LABELS[prediction]})
                </strong>
              </span>
              <span>Ground truth: {PREDICTION_LABELS[preset.truth]}</span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
