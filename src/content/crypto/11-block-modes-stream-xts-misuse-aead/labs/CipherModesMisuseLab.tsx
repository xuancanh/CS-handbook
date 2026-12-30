import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'ecb-cbc-malleability' | 'birthday-sweet32' | 'xts-disk-splice' | 'nonce-misuse-siv';
type LabDomain = 'modes' | 'birthday' | 'xts' | 'mrae';
type PredictionChoice =
  | 'ecb-leaks-patterns'
  | 'ecb-hides-all'
  | 'bday-64-breaks'
  | 'bday-64-safe'
  | 'xts-malleable'
  | 'xts-authenticated'
  | 'siv-contains-blast'
  | 'siv-leaks-h';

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
  'ecb-cbc-malleability': {
    id: 'ecb-cbc-malleability',
    domain: 'modes',
    title: 'ECB Block Repetition & Unauthenticated CBC Bit-Flipping',
    badge: '1. ECB / CBC / CTR',
    prompt:
      'Encrypting 4 blocks [ROLE=USER, ROLE=USER, BAL=0100, NOTE=OK__] under ECB or CBC without a MAC: predict whether ECB leaks identical blocks and whether flipping a byte in CBC C[1] silently alters P[2].',
    stepLabels: ['0. Predict', '1. Mode & Plaintext', '2. Ciphertext & Tamper', '3. Security Verdict'],
    stepSummaries: [
      'Commit a Step-0 prediction on ECB determinism and CBC unauthenticated ciphertext malleability.',
      'Select ECB, CBC, or CTR and optionally inject a 1-byte XOR delta (Δ = 0x05) into ciphertext block C[1].',
      'Inspect block outputs: ECB leaks repeated plaintexts; CBC C[1] ^ Δ scrambles P[1] and flips P[2] by exact Δ.',
      'Neither ECB nor unauthenticated CBC/CTR satisfies IND-CCA2; confidentiality requires fresh IVs + an explicit MAC or AEAD.',
    ],
  },
  'birthday-sweet32': {
    id: 'birthday-sweet32',
    domain: 'birthday',
    title: 'PRP/PRF Switching & Sweet32 Birthday Bound (64-bit vs. 128-bit)',
    badge: '2. Birthday Bound',
    prompt:
      'An older TLS/VPN tunnel encrypts 32 GiB of data using 64-bit 3DES-CBC (2³² blocks). Predict whether a birthday collision C_i = C_j occurs with high probability and leaks P_i ⊕ P_j.',
    stepLabels: ['0. Predict', '1. Block Size & Volume', '2. Collision Algebra', '3. Bound Verdict'],
    stepSummaries: [
      'Predict whether 2^(n/2) blocks under a 64-bit block cipher hits a 50%+ collision wall at 32 GiB.',
      'Compare 64-bit (3DES/Blowfish) against 128-bit (AES) across encrypted volume exponents q = 2^k blocks.',
      'Whenever C_i = C_j in CBC, P_i ⊕ P_j = C_{i-1} ⊕ C_{j-1} leaks plaintext XOR directly to a passive eavesdropper.',
      '64-bit blocks collapse around 2³² blocks (~32 GiB, Sweet32); 128-bit AES stays safe up to ~2⁶⁴ blocks (256 EiB).',
    ],
  },
  'xts-disk-splice': {
    id: 'xts-disk-splice',
    domain: 'xts',
    title: 'AES-XTS Storage Encryption: Tweakable Confidentiality vs. Sector Splice',
    badge: '3. AES-XTS Malleability',
    prompt:
      'AES-XTS encrypts 4 KB NVMe sectors in place with zero byte expansion (no auth tag). If an attacker swaps 16-byte block #2 from an older snapshot of the same sector LBA, does AES-XTS detect the rollback?',
    stepLabels: ['0. Predict', '1. Sector & Tweak', '2. Snapshot Splice', '3. Storage Verdict'],
    stepSummaries: [
      'Predict whether AES-XTS detects an attacker restoring an older ciphertext block/sector at the same LBA.',
      'Inspect IEEE 1619 XTS tweaking: T_j = E_{K₂}(LBA) ⊗ α^j in GF(2¹²⁸) isolates block positions without expanding sectors.',
      'Splicing an old snapshot block C*_2 at the exact same (LBA, j=2) decrypts cleanly to the old plaintext without any tag error!',
      'AES-XTS provides IND-CPA sector confidentiality, NOT integrity—defending active disk tampering requires dm-integrity or HCTR2 + Merkle/AEAD.',
    ],
  },
  'nonce-misuse-siv': {
    id: 'nonce-misuse-siv',
    domain: 'mrae',
    title: 'Nonce Collision: AES-GCM Catastrophe vs. AES-GCM-SIV / AEGIS / Ascon',
    badge: '4. Misuse-Resistant AEAD',
    prompt:
      'A VM snapshot rollback forces the same 96-bit nonce N to encrypt two distinct messages P₁ ≠ P₂. Compare AES-GCM vs. AES-GCM-SIV (RFC 8452): does GCM-SIV still protect P₁ ⊕ P₂ and the authentication key?',
    stepLabels: ['0. Predict', '1. Nonce Collision', '2. Mode Internals', '3. MRAE Verdict'],
    stepSummaries: [
      'Predict whether AES-GCM-SIV contains nonce-reuse damage to equality detection or suffers GCM keystream/GHASH collapse.',
      'Compare standard AES-GCM against deterministic SIV (AES-GCM-SIV) and high-rate sponges/wide-state ciphers (AEGIS-128L, Ascon).',
      'AES-GCM reuses the exact CTR keystream and exposes GHASH H; GCM-SIV computes synthetic IV = POLYVAL(AAD, P) so distinct P₂ derives an independent keystream.',
      'In MRAE (Rogaway–Shrimpton), nonce reuse leaks ONLY whether (N, AAD, P₁) == (N, AAD, P₂)—no GHASH key recovery and no XOR stream collapse.',
    ],
  },
};

const PREDICTIONS: Record<LabDomain, { id: PredictionChoice; label: string }[]> = {
  modes: [
    { id: 'ecb-leaks-patterns', label: 'ECB leaks identical blocks; CBC C[1] tamper silently flips P[2]' },
    { id: 'ecb-hides-all', label: 'CBC chaining acts as a MAC and rejects tampered C[1]' },
  ],
  birthday: [
    { id: 'bday-64-breaks', label: '64-bit cipher hits ~39–63% collision by 2³² blocks (32 GiB), leaking P_i ⊕ P_j' },
    { id: 'bday-64-safe', label: '64-bit CBC remains safe up to 2⁶⁴ blocks before any collision' },
  ],
  xts: [
    { id: 'xts-malleable', label: 'XTS has no tag—old-snapshot splice at same LBA silently decrypts' },
    { id: 'xts-authenticated', label: 'The GF(2¹²⁸) α^j tweak catches rollback and throws a sector auth error' },
  ],
  mrae: [
    { id: 'siv-contains-blast', label: 'GCM-SIV leaks only exact message equality; GCM leaks P₁⊕P₂ and GHASH H' },
    { id: 'siv-leaks-h', label: 'GCM-SIV also exposes its POLYVAL subkey on the first nonce collision' },
  ],
};

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'ecb-leaks-patterns': 'ECB leaks repeated blocks; CBC tamper flips P[2]',
  'ecb-hides-all': 'CBC detects tampering automatically',
  'bday-64-breaks': '64-bit breaks at ~2³² blocks (Sweet32)',
  'bday-64-safe': '64-bit safe until 2⁶⁴ blocks',
  'xts-malleable': 'XTS has no auth tag; splice/rollback succeeds silently',
  'xts-authenticated': 'XTS tweak rejects tampered sectors',
  'siv-contains-blast': 'GCM-SIV limits reuse leak to equality; GCM loses keystream & H',
  'siv-leaks-h': 'GCM-SIV loses POLYVAL key on reuse',
};

function toyHexXor(text: string, maskByte: number, delta0: number): string {
  const bytes = Array.from(text).map((ch, idx) => {
    const code = ch.charCodeAt(0) ^ ((maskByte + idx * 19) & 0xff) ^ (idx === 0 ? delta0 : 0);
    return code.toString(16).padStart(2, '0');
  });
  return bytes.join('');
}

function toyDecryptBlock(cipherHex: string, maskByte: number): string {
  let out = '';
  for (let i = 0; i < cipherHex.length; i += 2) {
    const b = parseInt(cipherHex.slice(i, i + 2), 16);
    const ch = b ^ ((maskByte + (i / 2) * 19) & 0xff);
    out += ch >= 32 && ch <= 126 ? String.fromCharCode(ch) : '?';
  }
  return out;
}

export function CipherModesMisuseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('ecb-cbc-malleability');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Domain 1: Modes
  const [cipherMode, setCipherMode] = useState<'ECB' | 'CBC' | 'CTR'>('CBC');
  const [tamperDelta, setTamperDelta] = useState<boolean>(true);

  // Domain 2: Birthday
  const [blockBits, setBlockBits] = useState<64 | 128>(64);
  const [logBlocks, setLogBlocks] = useState<number>(32);

  // Domain 3: XTS
  const [lba, setLba] = useState<number>(4096);
  const [spliceBlock, setSpliceBlock] = useState<boolean>(true);

  // Domain 4: MRAE
  const [aeadChoice, setAeadChoice] = useState<'AES-GCM' | 'AES-GCM-SIV' | 'AEGIS-128L' | 'Ascon-AEAD128'>('AES-GCM-SIV');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const nodes = containerRef.current.querySelectorAll('.cm-lab-anim');
      if (nodes.length === 0) return;
      gsap.fromTo(nodes, { opacity: 0, y: 7 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' });
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'ecb-cbc-malleability') {
      setCipherMode('CBC');
      setTamperDelta(true);
    } else if (id === 'birthday-sweet32') {
      setBlockBits(64);
      setLogBlocks(32);
    } else if (id === 'xts-disk-splice') {
      setLba(4096);
      setSpliceBlock(true);
    } else if (id === 'nonce-misuse-siv') {
      setAeadChoice('AES-GCM-SIV');
    }
  };

  // 1. Mode calculation (4-byte blocks)
  const modeData = useMemo(() => {
    const ptBlocks = ['USER', 'USER', '0100', 'OK__'];
    const masks = [0x4a, 0x91, 0xc3, 0x2f];
    const ivSeed = 0x55;
    const deltaByte = tamperDelta ? 0x05 : 0x00; // '0' (0x30) ^ 0x05 = '5' (0x35)!

    const rows = ptBlocks.map((pt, idx) => {
      if (cipherMode === 'ECB') {
        // Deterministic per plaintext string!
        const ecbSalt = pt === 'USER' ? 0x7a : pt === '0100' ? 0x3b : 0x9e;
        const rawC = toyHexXor(pt, ecbSalt, 0);
        const modC = idx === 1 && tamperDelta ? toyHexXor(pt, ecbSalt, deltaByte) : rawC;
        const decP = idx === 1 && tamperDelta ? '????' : pt;
        return { idx, pt, rawC, modC, decP, leakedRepeat: idx === 0 || idx === 1 };
      }
      if (cipherMode === 'CBC') {
        const rawC = toyHexXor(pt, masks[idx] ^ ivSeed, 0);
        const modC = idx === 1 && tamperDelta ? toyHexXor(pt, masks[idx] ^ ivSeed, deltaByte) : rawC;
        let decP = pt;
        if (tamperDelta && idx === 1) decP = '!#?%';
        if (tamperDelta && idx === 2) {
          // Flipping byte 0 of C[1] by 0x05 flips byte 0 of P[2] by 0x05: '0' -> '5' => '5100'
          const firstChar = String.fromCharCode(pt.charCodeAt(0) ^ deltaByte);
          decP = `${firstChar}${pt.slice(1)}`;
        }
        return { idx, pt, rawC, modC, decP, leakedRepeat: false };
      }
      // CTR
      const rawC = toyHexXor(pt, masks[idx], 0);
      const modC = idx === 1 && tamperDelta ? toyHexXor(pt, masks[idx], deltaByte) : rawC;
      const decP = idx === 1 && tamperDelta ? toyDecryptBlock(modC, masks[idx]) : pt;
      return { idx, pt, rawC, modC, decP, leakedRepeat: false };
    });

    const p2Tampered = tamperDelta && cipherMode === 'CBC' && rows[2].decP !== ptBlocks[2];
    const p1Tampered = tamperDelta && cipherMode !== 'CBC' && rows[1].decP !== ptBlocks[1];
    return { rows, p2Tampered, p1Tampered };
  }, [cipherMode, tamperDelta]);

  // 2. Birthday calculation
  const bdayData = useMemo(() => {
    const q = Math.pow(2, logBlocks);
    const space = Math.pow(2, blockBits);
    const exponentRatio = 2 * logBlocks - 1 - blockBits; // log2(q^2 / (2 * 2^n))
    const lambda = Math.pow(2, exponentRatio);
    const pCollision = lambda > 30 ? 1 : 1 - Math.exp(-lambda);
    const bytesPerBlock = blockBits / 8;
    const totalGiB = (q * bytesPerBlock) / (1024 ** 3);
    const sweet32Danger = blockBits === 64 && pCollision >= 0.01;
    return { q, space, pCollision, totalGiB, sweet32Danger };
  }, [blockBits, logBlocks]);

  // 3. XTS calculation
  const xtsData = useMemo(() => {
    const blocks = [
      { j: 0, tweakHex: `E_K2(${lba}) ⊗ α⁰`, currentPt: 'HEADER_MAGIC_V2', oldPt: 'HEADER_MAGIC_V1' },
      { j: 1, tweakHex: `E_K2(${lba}) ⊗ α¹`, currentPt: 'ADMIN_KEY=REVOKED', oldPt: 'ADMIN_KEY=ACTIVE!' },
      { j: 2, tweakHex: `E_K2(${lba}) ⊗ α²`, currentPt: 'QUOTA_LIMIT=0000', oldPt: 'QUOTA_LIMIT=9999' },
      { j: 3, tweakHex: `E_K2(${lba}) ⊗ α³`, currentPt: 'AUDIT_SEQ=000042', oldPt: 'AUDIT_SEQ=000007' },
    ];
    return {
      blocks: blocks.map((b) => ({
        ...b,
        decrypted: spliceBlock && b.j === 1 ? b.oldPt : b.currentPt,
        spliced: spliceBlock && b.j === 1,
      })),
    };
  }, [lba, spliceBlock]);

  // 4. MRAE comparison
  const mraeData = useMemo(() => {
    const profiles = {
      'AES-GCM': {
        passMode: '1-Pass (CTR + GHASH)',
        reuseStream: 'IDENTICAL CTR keystream → P₁ ⊕ P₂ = C₁ ⊕ C₂ leaked!',
        reuseAuth: 'CRITICAL: 2 tags with same R₀ = E_K(N||1) expose polynomial H in GF(2¹²⁸)!',
        tagForge: 'YES — attacker forges arbitrary valid ciphertexts forever under key K.',
        isMrae: false,
      },
      'AES-GCM-SIV': {
        passMode: '2-Pass SIV (POLYVAL → Tag/IV → AES-CTR)',
        reuseStream: 'INDEPENDENT keystream for P₁ ≠ P₂ because Tag = E_K_enc(POLYVAL(AAD,P) ⊕ N)!',
        reuseAuth: 'SAFE — POLYVAL key H_auth never leaks from reused nonces; only exact (N,AAD,P₁)==(N,AAD,P₂) equality leaks.',
        tagForge: 'NO — existential forgery remains negligible (~2⁻¹²⁸).',
        isMrae: true,
      },
      'AEGIS-128L': {
        passMode: '1-Pass Wide AES-Round Sponge (8×128-bit = 1024-bit state)',
        reuseStream: 'Nonce reuse still leaks P₁ ⊕ P₂ on first differing block (online 1-pass cipher), though state recovery is prevented.',
        reuseAuth: 'SAFE — Finalization absorbs secret state + lengths without exposing a linear GF(2¹²⁸) key.',
        tagForge: 'NO — key/state recovery from nonce reuse is infeasible, though 1-pass still leaks first-diff stream.',
        isMrae: false,
      },
      'Ascon-AEAD128': {
        passMode: '1-Pass 320-bit Permutation Sponge (NIST SP 800-232)',
        reuseStream: 'Online 1-pass: repeating (N, P₁/P₂) leaks P₁ ⊕ P₂ up to first difference; safe against key recovery.',
        reuseAuth: 'SAFE — Capacity (192 bits) + final keyed XOR protects key against length extension & tag key recovery.',
        tagForge: 'NO — key recovery prevented even under nonce reuse, though stream XOR leaks on repeated prefix.',
        isMrae: false,
      },
    };
    return profiles[aeadChoice];
  }, [aeadChoice]);

  const actualOutcome: PredictionChoice = useMemo(() => {
    if (preset.domain === 'modes') return 'ecb-leaks-patterns';
    if (preset.domain === 'birthday') return bdayData.sweet32Danger || blockBits === 64 ? 'bday-64-breaks' : 'bday-64-safe';
    if (preset.domain === 'xts') return 'xts-malleable';
    return 'siv-contains-blast';
  }, [preset.domain, bdayData.sweet32Danger, blockBits]);

  const isPredictionMatch = prediction === actualOutcome;
  const canAdvance = step > 0 || prediction !== null;

  const isDangerVerdict =
    step === 3 &&
    ((preset.domain === 'modes' && (cipherMode === 'ECB' || tamperDelta)) ||
      (preset.domain === 'birthday' && bdayData.sweet32Danger) ||
      (preset.domain === 'xts' && spliceBlock) ||
      (preset.domain === 'mrae' && aeadChoice === 'AES-GCM'));

  const bannerClass = step < 3 ? '' : isDangerVerdict ? 'lab-banner--danger' : 'lab-banner--ok';

  return (
    <CustomLab
      title="Block Modes, Birthday Bounds, AES-XTS Malleability & Misuse-Resistant AEAD Lab"
      badge="Step-0 POE · Ch 2"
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
        <div className="step-pills" role="tablist" aria-label="Block mode lab presets">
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
            <Lock size={16} />
          )}
          <span>{preset.stepSummaries[step]}</span>
        </div>

        {step === 0 && (
          <div className="panel-box cm-lab-anim" style={{ borderLeft: '3px solid var(--accent)' }}>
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
                Prediction locked. Click <strong>Run Trace</strong> to inspect the exact execution.
              </div>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'modes' && (
          <div className="cm-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Mode:</span>
                {(['ECB', 'CBC', 'CTR'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${cipherMode === m ? 'primary' : ''}`}
                    onClick={() => setCipherMode(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`step-btn ${tamperDelta ? 'primary' : ''}`}
                onClick={() => setTamperDelta((v) => !v)}
              >
                {tamperDelta ? 'Tamper C[1] Byte 0 (Δ = 0x05): ON' : 'Tamper C[1]: OFF'}
              </button>
            </div>

            {step >= 2 && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Block i</th>
                    <th>Original P[i]</th>
                    <th>Ciphertext C[i]</th>
                    <th>Decrypted P&apos;[i]</th>
                    <th>Security Observation</th>
                  </tr>
                </thead>
                <tbody>
                  {modeData.rows.map((r) => (
                    <tr key={r.idx}>
                      <td className="mono">#{r.idx}</td>
                      <td className="mono">{r.pt}</td>
                      <td className="mono" style={{ color: r.leakedRepeat ? 'var(--warn)' : 'var(--text)' }}>
                        0x{r.modC}
                      </td>
                      <td
                        className="mono"
                        style={{
                          color: r.decP !== r.pt ? 'var(--danger)' : 'var(--ok)',
                          fontWeight: r.decP !== r.pt ? 700 : 400,
                        }}
                      >
                        {r.decP}
                      </td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {cipherMode === 'ECB' && r.leakedRepeat
                          ? 'Repeated plaintext "USER" yields identical ciphertext!'
                          : cipherMode === 'CBC' && tamperDelta && r.idx === 1
                            ? 'Scrambling C[1] turns P[1] into pseudorandom garbage.'
                            : cipherMode === 'CBC' && tamperDelta && r.idx === 2
                              ? 'Silent bit-flip: P[2] = "0100" becomes "5100" (0x30 ^ 0x05 = 0x35)!'
                              : cipherMode === 'CTR' && tamperDelta && r.idx === 1
                                ? 'Direct keystream bit-flip: attacker controls exact P[1] ^ Δ!'
                                : 'Clean block'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'birthday' && (
          <div className="cm-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Block Width n</div>
                <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.35rem' }}>
                  <button type="button" className={`step-btn ${blockBits === 64 ? 'primary' : ''}`} onClick={() => setBlockBits(64)}>
                    64-bit (3DES / Blowfish)
                  </button>
                  <button type="button" className={`step-btn ${blockBits === 128 ? 'primary' : ''}`} onClick={() => setBlockBits(128)}>
                    128-bit (AES)
                  </button>
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Volume Encrypted: 2^{logBlocks} blocks ({bdayData.totalGiB.toFixed(2)} GiB)</div>
                <input
                  type="range"
                  min={20}
                  max={40}
                  value={logBlocks}
                  onChange={(e) => setLogBlocks(Number(e.target.value))}
                  style={{ width: '100%', marginTop: '0.35rem' }}
                />
              </div>
            </div>

            {step >= 2 && (
              <div className="panel-box" style={{ borderLeft: `3px solid ${bdayData.sweet32Danger ? 'var(--danger)' : 'var(--ok)'}` }}>
                <div className="panel-box-title">Birthday Collision Probability: P(C_i = C_j)</div>
                <div className="mono" style={{ fontSize: '0.86rem', marginTop: '0.3rem' }}>
                  q = 2^{logBlocks} blocks · Space = 2^{blockBits} ·{' '}
                  <strong style={{ color: bdayData.sweet32Danger ? 'var(--danger)' : 'var(--ok)' }}>
                    P(collision) ≈ {(bdayData.pCollision * 100).toExponential(3)}%
                  </strong>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  {blockBits === 64
                    ? 'In CBC mode, once C_i = C_j happens (~39.3% at 2³² blocks = 32 GiB), P_i ⊕ P_j = C_{i-1} ⊕ C_{j-1} leaks the XOR of two plaintext blocks (Sweet32, CVE-2016-2183).'
                    : 'At 128-bit block width (AES), 2⁴⁰ blocks gives P ≈ 2⁻⁴⁹ (~10⁻¹⁵). Even 2⁴⁸ blocks (4 PiB) stays below 2⁻³³.'}
                </div>
              </div>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'xts' && (
          <div className="cm-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                <HardDrive size={15} />
                <span className="mono" style={{ fontSize: '0.8rem' }}>NVMe Sector LBA:</span>
                {[4096, 4097].map((v) => (
                  <button key={v} type="button" className={`step-btn ${lba === v ? 'primary' : ''}`} onClick={() => setLba(v)}>
                    LBA #{v}
                  </button>
                ))}
              </div>
              <button type="button" className={`step-btn ${spliceBlock ? 'primary' : ''}`} onClick={() => setSpliceBlock((v) => !v)}>
                {spliceBlock ? 'Splice Block j=1 from Snapshot t₀: ON' : 'Splice Block j=1: OFF'}
              </button>
            </div>

            {step >= 2 && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Block j</th>
                    <th>XTS Tweak (GF(2¹²⁸))</th>
                    <th>Current Disk Plaintext</th>
                    <th>Decrypted Output</th>
                    <th>Integrity Check?</th>
                  </tr>
                </thead>
                <tbody>
                  {xtsData.blocks.map((b) => (
                    <tr key={b.j}>
                      <td className="mono">j={b.j}</td>
                      <td className="mono" style={{ fontSize: '0.76rem' }}>{b.tweakHex}</td>
                      <td className="mono">{b.currentPt}</td>
                      <td className="mono" style={{ color: b.spliced ? 'var(--danger)' : 'var(--ok)', fontWeight: b.spliced ? 700 : 400 }}>
                        {b.decrypted}
                      </td>
                      <td style={{ fontSize: '0.78rem', color: b.spliced ? 'var(--danger)' : 'var(--text-muted)' }}>
                        {b.spliced ? 'NO TAG — Rolled back to ACTIVE!' : 'None (0-byte overhead)'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {step >= 1 && preset.domain === 'mrae' && (
          <div className="cm-lab-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, marginRight: '0.35rem' }}>AEAD Construction:</span>
              {(['AES-GCM', 'AES-GCM-SIV', 'AEGIS-128L', 'Ascon-AEAD128'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${aeadChoice === m ? 'primary' : ''}`}
                  onClick={() => setAeadChoice(m)}
                >
                  {m}
                </button>
              ))}
            </div>

            {step >= 2 && (
              <div className="panel-box" style={{ borderLeft: `3px solid ${mraeData.isMrae ? 'var(--ok)' : aeadChoice === 'AES-GCM' ? 'var(--danger)' : 'var(--warn)'}` }}>
                <div className="panel-box-title">{aeadChoice} — {mraeData.passMode}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.4rem', fontSize: '0.82rem' }}>
                  <div><strong>Confidentiality on Nonce Reuse:</strong> {mraeData.reuseStream}</div>
                  <div><strong>Auth Key Survival:</strong> {mraeData.reuseAuth}</div>
                  <div>
                    <strong>Universal Tag Forgery?</strong>{' '}
                    <span style={{ color: aeadChoice === 'AES-GCM' ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                      {mraeData.tagForge}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && prediction && (
          <div
            className="panel-box cm-lab-anim"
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
