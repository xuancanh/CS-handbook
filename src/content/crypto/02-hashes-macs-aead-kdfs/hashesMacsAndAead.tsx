import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { NonceReuseAndAeadLab } from './labs/NonceReuseAndAeadLab';

function SpongeVsMerkleDamgardSvg() {
  return (
    <svg
      viewBox="0 0 840 336"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Merkle-Damgard SHA-256 exposing its entire 256-bit internal state as the digest (enabling length-extension attacks) versus the Keccak SHA-3 sponge hiding 512 capacity bits"
    >
      <defs>
        <marker id="cr2-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cr2-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cr2-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: Merkle-Damgard (SHA-256) */}
      <rect x="16" y="12" width="808" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Merkle–Damgård (SHA-256 · FIPS 180-4) — Digest Exposes Full Internal State
      </text>
      <text x="808" y="34" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        256-bit chaining state = 256-bit output
      </text>

      {/* Blocks */}
      <rect x="32" y="56" width="76" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="70" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        IV₀
      </text>
      <text x="70" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        256 bits
      </text>

      <line x1="108" y1="78" x2="136" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="138" y="56" width="110" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="193" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(H₀, M₁)
      </text>
      <text x="193" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        compress 512b
      </text>

      <line x1="248" y1="78" x2="276" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="278" y="56" width="122" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="339" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(H₁, M₂‖pad)
      </text>
      <text x="339" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1‖0*‖len₆₄
      </text>

      <line x1="400" y1="78" x2="428" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="430" y="56" width="126" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="493" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Digest = H₂
      </text>
      <text x="493" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        publicly observed
      </text>

      <line x1="556" y1="78" x2="590" y2="78" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#cr2-arr-dan)" />
      <text x="573" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        seed
      </text>

      <rect x="592" y="56" width="96" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="640" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(H₂, evil)
      </text>
      <text x="640" y="90" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        no key needed
      </text>

      <line x1="688" y1="78" x2="712" y2="78" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cr2-arr-dan)" />

      <rect x="714" y="56" width="94" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="761" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Forged H₃
      </text>
      <text x="761" y="90" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        H(K‖M‖pad‖evil)
      </text>

      <text x="32" y="138" fontSize="10.4" fill="var(--text-secondary)">
        Pitfall: Because SHA-256 outputs its entire chaining state H₂, an attacker can resume compression with arbitrary suffix blocks.
      </text>

      {/* Bottom Panel: Keccak Sponge (SHA-3) */}
      <rect x="16" y="174" width="808" height="150" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="32" y="196" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Keccak Sponge (SHA3-256 · FIPS 202) — Hidden Capacity c Defeats Extension
      </text>
      <text x="808" y="196" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 1600b = r (1088b rate) + c (512b capacity)
      </text>

      {/* Init state */}
      <rect x="32" y="214" width="88" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="76" y="233" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r = 0¹⁰⁸⁸
      </text>
      <rect x="32" y="246" width="88" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="76" y="262" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        c = 0⁵¹²
      </text>

      <line x1="120" y1="230" x2="148" y2="230" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />
      <text x="134" y="222" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊕M₁
      </text>

      <rect x="150" y="214" width="88" height="56" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="194" y="239" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Keccak-f
      </text>
      <text x="194" y="255" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        [1600] 24 rds
      </text>

      <line x1="238" y1="230" x2="266" y2="230" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />
      <text x="252" y="222" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊕M₂
      </text>

      <rect x="268" y="214" width="88" height="56" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="312" y="239" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Keccak-f
      </text>
      <text x="312" y="255" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        absorb pad
      </text>

      <line x1="356" y1="242" x2="386" y2="242" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />

      {/* Final Split State */}
      <rect x="388" y="214" width="168" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="472" y="233" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        rate r (1088b) → squeeze
      </text>
      <rect x="388" y="246" width="168" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="472" y="262" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        capacity c (512b) HIDDEN
      </text>

      <line x1="556" y1="229" x2="584" y2="229" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />

      <rect x="586" y="214" width="222" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="697" y="235" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Digest = first 256 bits of r
      </text>
      <text x="697" y="265" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        1344 bits of state (832b r + 512b c) stay unknown!
      </text>

      <text x="32" y="306" fontSize="10.4" fill="var(--text-secondary)">
        Invariant: Output exposes only 256 bits of r. Without knowing the hidden 512-bit capacity c, resuming Keccak-f is infeasible.
      </text>
    </svg>
  );
}

function AeadCompositionSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three symmetric encryption and MAC compositions: Encrypt-and-MAC leaks plaintext equality, MAC-then-Encrypt enables Vaudenay padding oracles, and Encrypt-then-MAC achieves IND-CCA2 and INT-CTXT"
    >
      <defs>
        <marker id="aead-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="aead-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="aead-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Card 1: Encrypt-and-MAC */}
      <rect x="14" y="14" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="144" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">
        1. Encrypt-and-MAC
      </text>
      <text x="144" y="55" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Legacy SSH (CTR + HMAC)
      </text>

      <rect x="36" y="72" width="216" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="144" y="92" textAnchor="middle" fontSize="10.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        C = Enc(Kₑ, P)
      </text>
      <text x="144" y="108" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        T = MAC(Kₘ, P)  ← deterministic!
      </text>

      <line x1="144" y1="118" x2="144" y2="142" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#aead-arr-w)" />

      <rect x="36" y="144" width="216" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="144" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Leak: T is over Plaintext P
      </text>
      <text x="144" y="180" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Repeated P produces identical T
      </text>

      <line x1="144" y1="190" x2="144" y2="214" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#aead-arr-w)" />

      <rect x="36" y="216" width="216" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="144" y="236" textAnchor="middle" fontSize="10.2" fontWeight="650" fill="var(--text)">
        Receiver Decrypts C → P First
      </text>
      <text x="144" y="252" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Must process unverified bytes
      </text>

      <rect x="36" y="276" width="216" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="144" y="297" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Fails IND-CPA in general
      </text>

      {/* Card 2: MAC-then-Encrypt */}
      <rect x="290" y="14" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="420" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        2. MAC-then-Encrypt
      </text>
      <text x="420" y="55" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SSLv3 / TLS 1.0–1.2 CBC
      </text>

      <rect x="312" y="72" width="216" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="92" textAnchor="middle" fontSize="10.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        T = MAC(Kₘ, P)
      </text>
      <text x="420" y="108" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C = CBC_Enc(Kₑ, P ‖ T ‖ pad)
      </text>

      <line x1="420" y1="118" x2="420" y2="142" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aead-arr-d)" />

      <rect x="312" y="144" width="216" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Receiver Strips Padding FIRST
      </text>
      <text x="420" y="180" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Bad pad vs. bad MAC error/timing
      </text>

      <line x1="420" y1="190" x2="420" y2="214" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aead-arr-d)" />

      <rect x="312" y="216" width="216" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="236" textAnchor="middle" fontSize="10.2" fontWeight="650" fill="var(--danger)">
        Vaudenay / POODLE / Lucky 13
      </text>
      <text x="420" y="252" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        256 queries/byte recover full P
      </text>

      <rect x="312" y="276" width="216" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="297" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Vulnerable · Banned in TLS 1.3
      </text>

      {/* Card 3: Encrypt-then-MAC */}
      <rect x="566" y="14" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.7" />
      <text x="696" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        3. Encrypt-then-MAC (EtM)
      </text>
      <text x="696" y="55" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IPsec / Modern AEAD Contract
      </text>

      <rect x="588" y="72" width="216" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="92" textAnchor="middle" fontSize="10.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        C = Enc(Kₑ, N, P)
      </text>
      <text x="696" y="108" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        T = MAC(Kₘ, AAD ‖ N ‖ C)
      </text>

      <line x1="696" y1="118" x2="696" y2="142" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#aead-arr-o)" />

      <rect x="588" y="144" width="216" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="696" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Verify T BEFORE Decrypting
      </text>
      <text x="696" y="180" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Constant-time tag check rejects ⊥
      </text>

      <line x1="696" y1="190" x2="696" y2="214" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#aead-arr-o)" />

      <rect x="588" y="216" width="216" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="696" y="236" textAnchor="middle" fontSize="10.2" fontWeight="650" fill="var(--text)">
        Unverified C Never Hits Cipher
      </text>
      <text x="696" y="252" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Eliminates all chosen-ciphertext oracles
      </text>

      <rect x="588" y="276" width="216" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="696" y="297" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Provably IND-CCA2 + INT-CTXT
      </text>
    </svg>
  );
}

const LENGTH_EXT_CODE = `import hashlib, struct

# 1. Server computes naive MAC: tag = SHA256(secret || b"role=user")
secret = b"s3cr3t_key_16byt"  # 16 bytes (attacker only knows len=16)
orig_msg = b"role=user"
leaked_tag = hashlib.sha256(secret + orig_msg).hexdigest()

# 2. Attacker reconstructs exact FIPS 180-4 padding for (secret || orig_msg)
total_len = len(secret) + len(orig_msg)          # 25 bytes
pad_zeros = (56 - (total_len + 1) % 64) % 64     # align to 56 mod 64
glue_pad = b"\\x80" + b"\\x00" * pad_zeros + struct.pack(">Q", total_len * 8)

# 3. Seed SHA-256 registers H0..H7 directly with leaked_tag (bypass secret!)
state_words = struct.unpack(">8I", bytes.fromhex(leaked_tag))
suffix = b"&role=admin"
forged_tag = sha256_compress_from(state_words, suffix, offset=total_len + len(glue_pad))

# 4. forged_msg = b"role=user" + glue_pad + b"&role=admin"
# Server checks: SHA256(secret + forged_msg) == forged_tag  --> TRUE!`;

export const hashesMacsAndAeadTopic: Topic = {
  id: 'hashes-macs-aead',
  number: '3.1',
  title: 'Cryptographic Hashes, MACs & Authenticated Encryption (AEAD)',
  summary:
    'Build integrity from first principles: hash security games and the Birthday bound, Merkle–Damgård length-extension vs. Keccak sponge capacity and BLAKE3 SIMD trees, HMAC/Poly1305, Encrypt-then-MAC vs. padding oracles, and AES-GCM internals and nonce-reuse collapse.',
  status: 'ready',
  sections: [
    {
      id: 'hash-functions-collision-sponges',
      number: '3.1',
      title: 'Hash Functions, Collision Bounds & Sponge Constructions',
      depth: 'concept',
      summary:
        'Define preimage, second-preimage, and collision resistance games, derive the 2^(n/2) Birthday bound, and contrast Merkle–Damgård (SHA-256) length-extension against SHA-3 Keccak sponges and BLAKE3.',
      prerequisites: ['Chapter 1 (PRFs, bitstrings, negligible advantage)', 'Chapter 2 (Birthday bounds & block modes)'],
      terms: [
        'Collision Resistance',
        'Birthday Bound',
        'Merkle–Damgård',
        'Length-Extension Attack',
        'Keccak Sponge',
        'BLAKE3',
      ],
      slides: [
        {
          id: 'hash-security-games-birthday',
          title: 'Cryptographic Hash Security Games & The Birthday Bound',
          subtitle: 'Why a 256-bit digest only provides 128-bit collision security',
          tag: 'Concept · Security Games',
          takeaway:
            'Collision resistance lets the adversary pick BOTH inputs, dropping complexity from 2^n (preimage) to ~2^(n/2) via the Birthday Paradox.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box">
                  <div className="panel-box-title">Three Distinct Adversarial Games (Digest = n bits)</div>
                  <div className="kv-list">
                    <div>
                      <strong>1. Preimage (One-Wayness):</strong> Challenger picks random{' '}
                      <MathFormula tex="x" /> and gives <MathFormula tex="y = H(x)" />. Adversary must find any{' '}
                      <MathFormula tex="x'" /> with <MathFormula tex="H(x') = y" />. Best generic work:{' '}
                      <MathFormula tex="2^n" />.
                    </div>
                    <div>
                      <strong>2. Second-Preimage:</strong> Challenger gives fixed <MathFormula tex="x_1" />. Adversary
                      must find <MathFormula tex="x_2 \neq x_1" /> with <MathFormula tex="H(x_2) = H(x_1)" />. Best generic
                      work: <MathFormula tex="2^n" />.
                    </div>
                    <div>
                      <strong>3. Collision Resistance:</strong> Adversary chooses <em>both</em>{' '}
                      <MathFormula tex="x_1 \neq x_2" /> freely such that <MathFormula tex="H(x_1) = H(x_2)" />. Generic
                      work drops to <MathFormula tex="2^{n/2}" />!
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Real Digest Security Margins
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                    <div><strong>MD5 (128-bit):</strong> 2⁶⁴ bound → shattered in seconds (Flame 2012)</div>
                    <div><strong>SHA-1 (160-bit):</strong> 2⁸⁰ bound → shattered in 2⁶³·¹ (SHAttered 2017)</div>
                    <div style={{ color: 'var(--ok)' }}>
                      <strong>SHA-256 / SHA3-256:</strong> 2¹²⁸ collision · 2²⁵⁶ preimage
                    </div>
                  </div>
                </div>
              </div>

              <Derivation
                title="Deriving the Birthday Collision Bound q ≈ 2^(n/2)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count Distinct Pairs Among q Queries',
                    tex: '\\binom{q}{2} = \\frac{q(q-1)}{2} \\text{ pairs in } \\{0,1\\}^n',
                    note: 'Each hash query output is compared against all q−1 previous outputs simultaneously, not against one fixed target.',
                  },
                  {
                    label: 'Probability of Zero Collisions',
                    tex: '\\Pr[\\text{no collision}] \\approx \\prod_{i=1}^{q-1}\\left(1 - \\frac{i}{2^n}\\right) \\le \\exp\\!\\left(-\\frac{q(q-1)}{2 \\cdot 2^n}\\right)',
                    note: 'Uses the inequality 1 − x ≤ e^(−x) across each of the q−1 incremental draws.',
                  },
                  {
                    label: 'Solve for 50% Collision Threshold',
                    tex: '\\frac{q^2}{2 \\cdot 2^n} \\approx \\ln 2 \\implies q \\approx 1.177 \\cdot 2^{n/2}',
                    note: 'For n = 256, q ≈ 2¹²⁸ hashes yields a 50% collision probability; memory-less Pollard rho finds collisions in O(2^(n/2)) time and O(1) RAM.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the strict implication hierarchy: <strong>Collision Resistance ⇒ Second-Preimage Resistance</strong>{' '}
                (if you can find a second preimage for a random input, you immediately have a collision pair), whereas
                preimage resistance does not imply collision resistance.
              </p>
              <Callout kind="production" title="SHAttered (2017) & Chosen-Prefix Collisions">
                In 2017, Stevens et al. produced two distinct PDFs with the exact same SHA-1 digest using{' '}
                <MathFormula tex="2^{63.1}" /> SHA-1 compressions—nearly 100,000× faster than the{' '}
                <MathFormula tex="2^{80}" /> generic birthday bound via differential cryptanalysis. Always use at least
                256-bit digests (SHA-256, SHA-3-256, BLAKE3) for 128-bit collision security.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The First Collision for Full SHA-1 (SHAttered)',
              authors: 'Stevens, M., Bursztein, E., Karpman, P., Albertini, A., & Markov, Y.',
              venue: 'CRYPTO 2017',
              year: 2017,
            },
            {
              label: 'FIPS 180-4: Secure Hash Standard (SHS)',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication 180-4',
              year: 2015,
            },
          ],
        },
        {
          id: 'merkle-damgard-vs-sponge-blake3',
          title: 'Merkle–Damgård (SHA-256) vs. Keccak Sponge (SHA-3) & BLAKE3',
          subtitle: 'How internal state exposure creates length-extension—and how sponges and Merkle trees eliminate it',
          tag: 'Mechanism · Constructions',
          fragments: 1,
          takeaway:
            'SHA-256 leaks its entire 256-bit state in the digest (enabling length-extension); SHA-3 hides c = 512 capacity bits, while BLAKE3 uses SIMD Merkle trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SpongeVsMerkleDamgardSvg />

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SHA-256 (NIST FIPS 180-4)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Serial 64-round Merkle–Damgård over 512-bit blocks. Hardware <strong>SHA-NI</strong> (
                      <code>sha256rnds2</code>) and ARMv8 Crypto hit ~2–4 GB/s/core, but single-stream dependencies cap
                      parallelism.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SHA-3 / SHAKE (NIST FIPS 202)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Keccak-f[1600]</strong> sponge: XORs input into <em>bitrate</em> <MathFormula tex="r" />{' '}
                      and keeps <em>capacity</em> <MathFormula tex="c = 2n" /> hidden. Indifferentiable from a Random
                      Oracle up to <MathFormula tex="2^{c/2}" /> queries; supports Extendable-Output Functions (XOFs, e.g.{' '}
                      <code>SHAKE128/256</code>).
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      BLAKE3 (SIMD Merkle Tree)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Splits inputs into 1 KiB chunks hashed in a binary Merkle tree using a 7-round ChaCha-like
                      compression function. Exploits <strong>AVX-512 / NEON</strong> across 16 chunks simultaneously
                      (&gt;10 GB/s), with domain-separated KDF/MAC modes built in.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Merkle–Damgård Theorem (1989):</strong> If a fixed-input-length compression function{' '}
                <MathFormula tex="f(H, M)" /> is collision-resistant, iterating it with unambiguous length-encoding padding
                yields a collision-resistant hash for arbitrary lengths. However, collision resistance alone does{' '}
                <em>not</em> make it behave like a Random Oracle!
              </p>
              <p>
                <strong>SHA-256 Truncation Workaround:</strong> Notice that <code>SHA-512/256</code> (FIPS 180-4) truncates
                a 512-bit internal state down to 256 output bits—keeping 256 bits hidden just like a sponge capacity and
                blocking length-extension!
              </p>
            </>
          ),
          references: [
            {
              label: 'FIPS 202: SHA-3 Standard: Permutation-Based Hash and Extendable-Output Functions',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication 202',
              year: 2015,
            },
          ],
        },
        {
          id: 'length-extension-attack-walkthrough',
          title: 'Length-Extension Attack in Practice: Breaking SHA256(secret ‖ msg)',
          subtitle: 'Forging valid tags for secret-prefixed messages without ever recovering the secret key',
          tag: 'Internals · Cryptanalysis',
          takeaway:
            'Because SHA-256 outputs its full chaining registers H0..H7, knowing len(secret) lets an attacker append glue padding + evil suffix and compute the exact new digest.',
          visual: (
            <CodeWalkthrough
              title="Merkle–Damgård Length-Extension Exploit (Python)"
              filename="length_extension_poc.py"
              language="python"
              code={LENGTH_EXT_CODE}
              steps={[
                {
                  title: 'Observe Naive Secret-Prefix Tag',
                  lines: [3, 4, 5, 6],
                  tag: 'Broken Auth',
                  explanation:
                    'A legacy API signs requests using SHA256(secret || msg). The attacker captures msg = b"role=user" and its 32-byte digest leaked_tag.',
                },
                {
                  title: 'Reconstruct FIPS 180-4 Glue Padding',
                  lines: [8, 9, 10, 11],
                  tag: 'Padding',
                  explanation:
                    'FIPS 180-4 appends 0x80, zero bytes up to 56 mod 64, and the 64-bit big-endian bit length. Knowing len(secret) = 16 gives the exact 39-byte glue_pad.',
                },
                {
                  title: 'Seed Registers H0..H7 & Resume',
                  lines: [13, 14, 15, 16],
                  tag: 'State Resume',
                  explanation:
                    'Because leaked_tag IS the exact 8x32-bit internal SHA-256 state after compressing (secret || orig_msg || glue_pad), the attacker resumes compression from block offset 64 with b"&role=admin".',
                },
                {
                  title: 'Server Accepts Forged Message',
                  lines: [18, 19],
                  tag: 'Bypass',
                  explanation:
                    'Sending forged_msg = orig_msg + glue_pad + b"&role=admin" alongside forged_tag passes SHA256(secret + forged_msg) == forged_tag without knowing a single bit of secret.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Real-World Impact:</strong> This exact flaw broke early signatures in the Flickr API (2009),
                Vimeo, and Amazon S3 legacy signature schemes before services migrated to <strong>HMAC-SHA256</strong>.
              </p>
              <Callout kind="invariant" title="Never Authenticate with Raw H(K ‖ M) or H(M ‖ K)">
                <code>H(K ‖ M)</code> falls to length-extension on Merkle–Damgård hashes; <code>H(M ‖ K)</code> falls if
                an attacker finds a collision <MathFormula tex="H(M_1) = H(M_2)" /> (even without knowing{' '}
                <MathFormula tex="K" />!). Always use a keyed MAC like <strong>HMAC</strong>, <strong>KMAC</strong>, or an
                AEAD construction.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-hash-collision-sponge',
          title: 'Diagnostic Check: Collision Bounds & Sponge Capacity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1',
          takeaway:
            'Keccak capacity c prevents length-extension structurally, while any 128-bit digest caps collision resistance at 2^64.',
          visual: (
            <CheckQuestion
              scenario="An architect compares SHA3-256(K || msg) against SHA256(K || msg) for message authentication, and also proposes truncating SHA-256 to 128 bits for a global deduplication ID across 2^65 objects."
              prompt="Which evaluation of these two design decisions is cryptographically accurate?"
              options={[
                {
                  id: 'a',
                  label: 'SHA3-256 blocks extension via hidden capacity c; 128-bit digests hit birthday collisions',
                  detail: 'Unexposed c = 512 bits prevents state resume; 2^(128/2) = 2^64 bound.',
                },
                {
                  id: 'b',
                  label: 'SHA256(K || M) blocks extension via padding; 128-bit digests stay safe up to 2^128 keys',
                  detail: 'FIPS 180-4 length fields seal state; birthday attacks fail below 2^128.',
                },
                {
                  id: 'c',
                  label: 'SHA3-256 exposes capacity c in output; 128-bit digests resist collisions past 2^65 items',
                  detail: 'Squeezing outputs r + c bits; birthday bound only halves preimage size.',
                },
                {
                  id: 'd',
                  label: 'Both SHA-256 and SHA3-256 leak full state, making HMAC strictly required for SHA3-256',
                  detail: 'Sponge digests still mirror internal state without outer HMAC wrapping.',
                },
              ]}
              correctId="a"
              explanation="SHA3-256 exposes only 256 bits of its 1088-bit rate while keeping 512 capacity bits hidden inside its 1600-bit state, making length-extension infeasible (though standardized KMAC or HMAC is still preferred for domain-separated MACs). Meanwhile, a 128-bit digest has only 2^(128/2) = 2^64 collision resistance—meaning 2^65 objects virtually guarantee collisions."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option B is backwards on both counts: FIPS 180-4 length padding is precisely what enables an
                attacker to compute the <em>glue padding</em> and extend <code>SHA256(K || M)</code>, and 128-bit
                truncation gives <MathFormula tex="2^{64}" /> (not <MathFormula tex="2^{128}" />) collision security.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'macs-composition-aead',
      number: '3.2',
      title: 'MACs, Composition & Authenticated Encryption (AEAD)',
      depth: 'mechanism',
      summary:
        'Construct unforgeable MACs (HMAC RFC 2104, Poly1305), prove why Encrypt-then-MAC eliminates Vaudenay CBC padding oracles, dissect AES-GCM CTR + GHASH internals, and analyze the Forbidden Attack via live GF(2^128) forgery.',
      prerequisites: ['Section 3.1 (Merkle–Damgård hashes, PRFs)'],
      terms: [
        'HMAC (RFC 2104)',
        'Poly1305',
        'Encrypt-then-MAC',
        'Padding Oracle',
        'AES-GCM',
        'GHASH',
        'Forbidden Attack',
        'ChaCha20-Poly1305',
      ],
      slides: [
        {
          id: 'hmac-and-poly1305',
          title: 'Message Authentication Codes: HMAC (RFC 2104) & Poly1305',
          subtitle: 'Two distinct ways to build an unforgeable tag: nested hash PRFs vs. one-time Carter–Wegman polynomials',
          tag: 'Concept & Mechanism · MACs',
          fragments: 1,
          takeaway:
            'HMAC wraps a Merkle–Damgård hash in two keyed passes to defeat length-extension; Poly1305 evaluates a polynomial mod (2^130 − 5) with a per-message one-time pad.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  1. HMAC (RFC 2104) — Nested Hash PRF
                </div>
                <MathFormula
                  tex="\text{HMAC}(K, m) = H\big((K' \oplus \text{opad}) \;\|\; H((K' \oplus \text{ipad}) \;\|\; m)\big)"
                  display
                />
                <div className="kv-list" style={{ marginTop: '0.4rem' }}>
                  <div>
                    <strong>Padding Constants:</strong> <MathFormula tex="K'" /> is <MathFormula tex="K" /> zero-padded
                    (or hashed if <MathFormula tex="|K| > B" />) to block size <MathFormula tex="B = 64" /> B;{' '}
                    <code>ipad = 0x36..36</code>, <code>opad = 0x5c..5c</code>.
                  </div>
                  <div>
                    <strong>Why Two Passes?</strong> The inner hash absorbs arbitrary-length <MathFormula tex="m" />{' '}
                    under secret <MathFormula tex="K' \oplus \text{ipad}" />; the outer hash seals the 32-byte digest
                    with <MathFormula tex="K' \oplus \text{opad}" />, so the inner state never leaks directly.
                  </div>
                  <div>
                    <strong>Security Reduction:</strong> Bellare (2006) proved HMAC is a PRF assuming only that the
                    underlying compression function <MathFormula tex="f" /> is a PRF—even when{' '}
                    <MathFormula tex="H" /> lacks full collision resistance (e.g., HMAC-MD5 survived MD5 collisions!).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Poly1305 (RFC 8439) — Carter–Wegman One-Time MAC
                  </div>
                  <MathFormula
                    tex="\text{Tag} = \left(\left(\sum_{i=1}^{q} c_i \cdot r^{\,q+1-i} \bmod (2^{130}-5)\right) + s\right) \bmod 2^{128}"
                    display
                  />
                  <div className="kv-list" style={{ marginTop: '0.4rem' }}>
                    <div>
                      <strong>Block Framing (RFC 8439 §2.5):</strong> Appends a <code>0x01</code> high byte to every
                      16-byte block (<MathFormula tex="c_i = m_i + 2^{128}" />) so zero-padded prefixes cannot collide.
                    </div>
                    <div>
                      <strong>Key Split (32 bytes):</strong> 16-byte clamped evaluation key <MathFormula tex="r" /> +
                      16-byte one-time pad <MathFormula tex="s" />, derived <em>fresh per nonce</em> from ChaCha20 block 0.
                    </div>
                    <div>
                      <strong>Information-Theoretic Bound:</strong> For a single message of <MathFormula tex="q" />{' '}
                      16-byte blocks, two distinct messages collide modulo <MathFormula tex="p = 2^{130}-5" /> with
                      probability at most <MathFormula tex="8q / 2^{106}" />.
                    </div>
                    <div style={{ color: 'var(--danger)' }}>
                      <strong>Strict Invariant:</strong> Never reuse <MathFormula tex="(r, s)" /> across two messages—subtracting
                      two tags cancels <MathFormula tex="s" /> and yields a polynomial root for <MathFormula tex="r" />!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking contrast between HMAC and Poly1305: HMAC can reuse the same key{' '}
                <MathFormula tex="K" /> indefinitely across messages (it is stateless and deterministic), whereas Poly1305
                is a <strong>one-time MAC</strong> that MUST receive a fresh <MathFormula tex="(r, s)" /> pair generated
                from a stream cipher (like ChaCha20 or AES) for every single message.
              </p>
              <p>
                In RFC 8439 §2.5, Poly1305 clears 22 specific bits of <MathFormula tex="r" /> (clamping top 4 bits of
                bytes 3, 7, 11, 15 and bottom 2 bits of bytes 4, 8, 12) so 26-bit limb arithmetic in C/SIMD executes
                without carries overflowing or secret-dependent branches.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 2104: HMAC: Keyed-Hashing for Message Authentication',
              authors: 'Krawczyk, H., Bellare, M., & Canetti, R.',
              venue: 'IETF',
              year: 1997,
            },
            {
              label: 'New Proofs for NMAC and HMAC: Security without Collision-Resistance',
              authors: 'Bellare, M.',
              venue: 'CRYPTO 2006',
              year: 2006,
            },
          ],
        },
        {
          id: 'aead-composition-and-padding-oracle',
          title: 'Combining Confidentiality & Integrity: Why Encrypt-then-MAC Wins',
          subtitle: 'How MAC-then-Encrypt enabled Vaudenay padding oracles and POODLE—and the AEAD contract',
          tag: 'Mechanism & Failure · AEAD',
          fragments: 1,
          takeaway:
            'Only Encrypt-then-MAC rejects tampered ciphertexts before decryption touches padding, achieving IND-CCA2 + INT-CTXT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AeadCompositionSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Modern AEAD Contract (Rogaway 2002)
                  </div>
                  <div className="lab-grid-2" style={{ fontSize: '0.83rem' }}>
                    <div>
                      <strong>Seal:</strong>{' '}
                      <code>AEAD.Seal(K, N, P, AAD) → (C, Tag)</code>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        Encrypts plaintext <MathFormula tex="P" /> under unique nonce <MathFormula tex="N" /> and
                        authenticates both <MathFormula tex="C" /> and unencrypted{' '}
                        <strong>Associated Data (AAD)</strong> (e.g., TLS record headers, packet IDs).
                      </div>
                    </div>
                    <div>
                      <strong>Open:</strong>{' '}
                      <code>AEAD.Open(K, N, C, AAD, Tag) → P | ⊥</code>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        Verifies <code>Tag</code> in constant time <em>before</em> releasing any plaintext bytes; returns
                        a single opaque failure <code>⊥</code> on any mismatch.
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
                    <strong>Definitions &amp; Theorem:</strong> Legacy <strong>CBC</strong> (Cipher Block Chaining)
                    leaks padding via MAC-then-Encrypt. Pairing an <code>IND-CPA</code> cipher with a{' '}
                    <strong>strongly unforgeable MAC (<code>sEUF-CMA</code>)</strong> via Encrypt-then-MAC yields{' '}
                    <code>IND-CCA2</code> + <strong>INT-CTXT</strong> (Integrity of Ciphertext).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Vaudenay’s Padding Oracle (2002) Works:</strong> In CBC decryption,{' '}
                <MathFormula tex="P_i = D_K(C_i) \oplus C_{i-1}" />. An attacker flips byte{' '}
                <MathFormula tex="j" /> of the preceding block <MathFormula tex="C_{i-1}" /> and observes whether the
                server returns <code>Bad Padding</code> vs. <code>Bad MAC</code> (or responds slower because it ran HMAC
                before rejecting—the <strong>Lucky 13</strong> timing attack). Trying at most 256 guesses per byte
                decrypts an entire secret session cookie without the key!
              </p>
              <Callout kind="pitfall" title="POODLE (CVE-2014-3566) & TLS 1.3 Cleanup">
                Even without a distinct error message, SSLv3’s non-deterministic CBC padding allowed MITM attackers to
                extract HTTP cookies at ~256 requests/byte. Bellare &amp; Namprempre (2000) proved that{' '}
                <strong>Encrypt-then-MAC</strong> using an <code>IND-CPA</code> cipher and a{' '}
                <strong>strongly unforgeable MAC (<code>sEUF-CMA</code>)</strong> is the unique generic composition
                yielding <code>IND-CCA2 + INT-CTXT</code>; TLS 1.3 (RFC 8446) removed CBC and MAC-then-Encrypt
                entirely.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Authenticated Encryption: Relations among Notions and Analysis of the Generic Composition Paradigm',
              authors: 'Bellare, M. & Namprempre, C.',
              venue: 'ASIACRYPT 2000',
              year: 2000,
            },
            {
              label: 'Security Flaws Induced by CBC Padding — Applications to SSL, IPSEC, WTLS...',
              authors: 'Vaudenay, S.',
              venue: 'EUROCRYPT 2002',
              year: 2002,
            },
          ],
        },
        {
          id: 'aes-gcm-internals-and-bitfield',
          title: 'AES-GCM Internals: CTR Encryption + GHASH in GF(2¹²⁸)',
          subtitle: 'Inside NIST SP 800-38D: the 128-bit counter layout and carry-less polynomial authentication',
          tag: 'Internals · NIST SP 800-38D',
          fragments: 1,
          takeaway:
            'AES-GCM pairs parallel AES-CTR encryption with Horner polynomial hashing (GHASH) in GF(2^128), capping each key+nonce pair at 2^32 − 2 blocks (~64 GiB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="AES-GCM Counter Block J₀ (128 bits = 16 bytes, NIST SP 800-38D §7.1)"
                wordWidthLabel="128-bit AES input block (96-bit IV fast path)"
                defaultSelectedId="counter"
                segments={[
                  {
                    id: 'nonce',
                    bits: '127:32',
                    name: 'Nonce / IV (96 bits)',
                    value: '12 bytes (unique per key)',
                    widthWeight: 3,
                    tone: 'accent',
                    description:
                      'Fixed across all AES-CTR blocks of a single message. Using 96 bits avoids an extra GHASH call to compress arbitrary-length IVs into J0.',
                    hardwareEffect:
                      'Loaded once into an XMM/NEON register; only the low 32-bit lane increments across AES-NI pipelined blocks.',
                  },
                  {
                    id: 'counter',
                    bits: '31:0',
                    name: 'Big-Endian Counter (32 bits)',
                    value: '0x00000001 → J₀',
                    widthWeight: 1.4,
                    tone: 'ok',
                    description:
                      'Counter = 1 (J0) generates the one-time tag mask E_K(J0). Payload encryption starts at inc32(J0) = 2, wrapping mod 2^32 (max 2^32 − 2 blocks ≈ 64 GiB per nonce).',
                    hardwareEffect:
                      'Zero cross-block data dependency allows 4–8 parallel aesenc instructions in flight (~0.5–1 cycles/byte with AES-NI + PCLMULQDQ).',
                  },
                ]}
              />

              <Fragment index={1}>
                <StateTrace
                  title="AES-GCM Seal Pipeline Trace (AAD + 2 Ciphertext Blocks)"
                  columns={['Register / Value', 'Computation', 'Role & Transition']}
                  steps={[
                    {
                      label: 'Subkey H & J0',
                      summary: 'Derive the secret GHASH evaluation key H = AES_K(0^128) and initial counter block J0.',
                      status: 'normal',
                      state: {
                        H: 'AES_K(0x00..00)',
                        J0: 'Nonce (96b) || 0x00000001',
                        'Tag Mask S': 'AES_K(J0)',
                        GHASH_acc: '0x00..00',
                      },
                    },
                    {
                      label: 'CTR Keystream',
                      summary: 'Encrypt plaintext blocks P1, P2 independently using inc32(J0) = 2 and 3.',
                      status: 'normal',
                      state: {
                        H: 'AES_K(0x00..00)',
                        J0: 'Nonce (96b) || 0x00000002..03',
                        'Tag Mask S': 'AES_K(J0) (held for final XOR)',
                        GHASH_acc: 'C1 = P1 ^ AES_K(ctr=2), C2 = P2 ^ AES_K(ctr=3)',
                      },
                    },
                    {
                      label: 'GHASH Horner Step',
                      summary: 'Multiply AAD, C1, C2, and 64-bit length block by H in GF(2)[x]/(x^128 + x^7 + x^2 + x + 1).',
                      status: 'normal',
                      state: {
                        H: 'AES_K(0x00..00)',
                        J0: 'Nonce (96b) || 0x00000003',
                        'Tag Mask S': 'AES_K(J0)',
                        GHASH_acc: '((((A * H + C_1) * H + C_2) * H) + (len(A) || len(C))) * H',
                      },
                    },
                    {
                      label: 'Blinded Auth Tag',
                      summary: 'XOR the final GHASH polynomial output with the one-time pad S = AES_K(J0).',
                      status: 'ok',
                      state: {
                        H: 'AES_K(0x00..00)',
                        J0: 'Nonce (96b) || 0x00000003',
                        'Tag Mask S': 'AES_K(J0)',
                        GHASH_acc: 'Tag = GHASH_acc ^ S  (128-bit AEAD tag)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why is AES-GCM fast?</strong> Unlike CBC encryption (which is strictly sequential because{' '}
                <MathFormula tex="C_i" /> feeds into <MathFormula tex="C_{i+1}" />), AES-GCM computes both{' '}
                <code>AES-CTR</code> blocks and Karatsuba/aggregated <code>GHASH</code> powers{' '}
                <MathFormula tex="H, H^2, H^4, H^8" /> in parallel using x86-64 <code>aesenc</code> +{' '}
                <code>pclmulqdq</code> (or ARMv8 <code>aese</code> + <code>pmull</code>).
              </p>
              <Callout kind="invariant" title="NIST SP 800-38D §8.3 Random Nonce Limit: 2³²">
                Because a 96-bit nonce has a birthday bound of <MathFormula tex="2^{48}" />, NIST mandates rotating the
                key before <MathFormula tex="2^{32}" /> (~4.29 billion) random-nonce invocations (keeping collision odds
                below <MathFormula tex="2^{-32}" />). Prefer deterministic 64/96-bit monotonic counters (like TLS 1.3
                sequence numbers) whenever state is available.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-38D: Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM)',
              authors: 'Dworkin, M.',
              venue: 'NIST',
              year: 2007,
            },
          ],
        },
        {
          id: 'aes-gcm-forbidden-attack-derivation',
          title: 'The Forbidden Attack: Total Collapse on One Repeated GCM Nonce',
          subtitle: 'Algebraically recovering GHASH subkey H—and comparing ChaCha20-Poly1305 & XChaCha20',
          tag: 'Internals · Forbidden Attack',
          fragments: 1,
          takeaway:
            'Repeating a 96-bit nonce once in AES-GCM cancels E_K(J0) in T1 ⊕ T2, revealing H via polynomial root-finding and allowing universal forgery forever under K.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Joux's Forbidden Attack (2006) over GF(2¹²⁸)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Two Messages Sealed with Same (K, N)',
                    tex: 'T_1 = \\text{GHASH}_H(A_1, C_1) \\oplus E_K(J_0), \\quad T_2 = \\text{GHASH}_H(A_2, C_2) \\oplus E_K(J_0)',
                    note: 'Same N produces both the same CTR keystream (leaking P1 ⊕ P2 = C1 ⊕ C2) AND the exact same tag blind E_K(J0).',
                  },
                  {
                    label: '2. XOR Tags to Eliminate E_K(J0)',
                    tex: 'T_1 \\oplus T_2 = (C_{1,1} \\oplus C_{2,1})H^k + \\dots + (L_1 \\oplus L_2)H \\in \\mathbb{F}_{2^{128}}',
                    note: 'Notice E_K(J0) cancels completely! What remains is a known low-degree polynomial in the single unknown secret H.',
                  },
                  {
                    label: '3. Solve for H & Blind E_K(J0)',
                    tex: 'F(H) + (T_1 \\oplus T_2) = 0 \\implies H \\text{ recovered};\\; E_K(J_0) = T_1 \\oplus \\text{GHASH}_H(A_1, C_1)',
                    note: 'For equal-length 1-block messages (L1 = L2), H = ((T1 ⊕ T2)/(C1 ⊕ C2))^(2^127). Attacker can now forge tags for ANY ciphertext under nonce N (and even other messages via H)!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      ChaCha20-Poly1305 (RFC 8439) &amp; Misuse-Resistant AEAD
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>ChaCha20-Poly1305 (RFC 8439):</strong> 20-round ARX (Add-Rotate-XOR) stream cipher
                        (constant-time without AES-NI, immune to AES cache-timing) + Poly1305. Still breaks on nonce
                        reuse (recovers <MathFormula tex="r" /> for that nonce, though <em>not</em> across other
                        fresh nonces!).
                      </div>
                      <div>
                        <strong>XChaCha20-Poly1305:</strong> Derives a subkey via <code>HChaCha20</code> using 16 bytes
                        of a <strong>192-bit (24-byte) nonce</strong>, making random nonce collisions negligible up to{' '}
                        <MathFormula tex="2^{72}" /> messages (used in <code>libsodium</code> and <code>age</code>).
                      </div>
                      <div>
                        <strong>AES-GCM-SIV (RFC 8452):</strong> Derives keystream &amp; nonce synthetically from{' '}
                        <MathFormula tex="\text{POLYVAL}(P, AAD)" />; repeating a nonce leaks{' '}
                        <em>only</em> whether two plaintexts are identical!
                      </div>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Böck et al. (USENIX WOOT 2016): Nonce-Disrespecting Adversaries">
                    Internet-wide scans in 2016 found 184+ HTTPS servers reusing AES-GCM nonces (often hardcoding random/zero
                    explicit IVs), enabling immediate MITM TLS script injection via Joux’s polynomial attack.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle difference in blast radius: in <strong>ChaCha20-Poly1305</strong>, reusing nonce{' '}
                <MathFormula tex="N" /> exposes <MathFormula tex="(r_N, s_N)" /> derived only for that nonce{' '}
                <MathFormula tex="N" />, whereas in <strong>AES-GCM</strong>, the authentication subkey{' '}
                <MathFormula tex="H = E_K(0^{128})" /> is global across <em>all</em> nonces under key{' '}
                <MathFormula tex="K" />! Even after recovering <MathFormula tex="H" />, forging under a different nonce{' '}
                still needs <MathFormula tex="E_K(J_0')" />, unless that nonce is also reused—or the same{' '}
                <MathFormula tex="N" /> is used again.
              </p>
            </>
          ),
          references: [
            {
              label: 'Authentication Failures in NIST version of GCM',
              authors: 'Joux, A.',
              venue: 'NIST Comment / Cryptanalysis',
              year: 2006,
            },
            {
              label: 'Nonce-Disrespecting Adversaries: Practical Forgery Attacks on GCM in TLS',
              authors: 'Böck, H., Zauner, A., Devlin, S., Somorovsky, J., & Jovanovic, P.',
              venue: 'USENIX WOOT',
              year: 2016,
            },
            {
              label: 'RFC 8439: ChaCha20 and Poly1305 for IETF Protocols',
              authors: 'Nir, Y. & Langley, A.',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'nonce-reuse-aead-lab',
          title: 'Interactive Lab: AES-GCM Nonce Reuse & GHASH Forgery Simulator',
          subtitle: 'Predict the blast radius at Step 0, then watch exact 128-bit GF(2¹²⁸) algebra recover H and forge tags',
          tag: 'Interactive Lab · Forbidden Attack',
          takeaway:
            'In AES-GCM, one repeated 96-bit nonce collapses both confidentiality (C1 ⊕ C2) and integrity (recovering H); Encrypt-then-MAC with HMAC preserves integrity under the same IV bug.',
          visual: <NonceReuseAndAeadLab />,
          notes: (
            <>
              <p>
                Walk through all three presets starting at Step 0 (Predict → Keystream XOR → GHASH / MAC Algebra → Forge
                &amp; Verify):
              </p>
              <ol>
                <li>
                  <strong>1. AES-GCM Nonce Reuse:</strong> Runs real 128-bit <code>GF(2^128)</code> polynomial inversion
                  and Frobenius square-rooting (<MathFormula tex="Y^{2^{127}}" />) in your browser to recover exact{' '}
                  <code>H</code> and forge a valid 128-bit tag for <code>PAY=999999.00USD</code> or{' '}
                  <code>ROLE=ADMIN_ROOT!</code>.
                </li>
                <li>
                  <strong>2. AES-GCM Unique Nonces:</strong> Shows how fresh counter nonces blind{' '}
                  <MathFormula tex="T_1 \oplus T_2" /> with independent <MathFormula tex="E_K(J_0)" /> pads, blocking
                  forgery.
                </li>
                <li>
                  <strong>3. EtM-HMAC Nonce Reuse:</strong> Proves why Encrypt-then-MAC (<code>AES-CTR + HMAC</code>)
                  still loses confidentiality of the colliding pair but prevents algebraic key recovery and tag forgery.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-aead-and-nonce-reuse',
          title: 'Diagnostic Check: AEAD Composition & Nonce-Reuse Blast Radius',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2',
          takeaway:
            'Repeating an AES-GCM nonce reveals P1 ⊕ P2 AND exposes the polynomial root for H, shattering both confidentiality and authentication.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput microservice migrates from AES-CBC + HMAC-SHA256 (Encrypt-then-MAC) to AES-128-GCM using random 96-bit nonces without rotating keys after 2^32 messages. Two requests collide on nonce N."
              prompt="What is the cryptographic consequence of that single 96-bit nonce collision in AES-128-GCM?"
              options={[
                {
                  id: 'a',
                  label: 'Only the two colliding plaintexts XOR-leak, while GHASH authentication stays intact',
                },
                {
                  id: 'b',
                  label: 'The 128-bit AES encryption key K leaks directly via linear elimination over GF(2)',
                },
                {
                  id: 'c',
                  label: 'Both plaintexts XOR-leak and GHASH polynomial roots reveal H for universal forgery',
                },
                {
                  id: 'd',
                  label: 'CBC padding oracle queries decrypt future packets, though GHASH tags stay unforgeable',
                },
              ]}
              correctId="c"
              explanation="In AES-GCM, reusing nonce N reuses the AES-CTR keystream (leaking P1 ⊕ P2 = C1 ⊕ C2) AND cancels E_K(J0) in T1 ⊕ T2, turning GHASH into a known polynomial equation over GF(2^128) whose root reveals the global authentication subkey H—enabling forged tags. (AES key K itself is not revealed, and GCM CTR mode uses no padding.)"
            />
          ),
          notes: (
            <>
              <p>
                Notice Option A describes what would happen in <em>Encrypt-then-MAC with HMAC</em> (only confidentiality
                of the colliding pair breaks), NOT AES-GCM! Always rotate AES-GCM keys well before{' '}
                <MathFormula tex="2^{32}" /> random nonces—or switch to counter nonces or XChaCha20-Poly1305.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
