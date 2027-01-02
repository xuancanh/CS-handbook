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
      viewBox="0 0 880 344"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 880, margin: '0 auto' }}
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
      <rect x="16" y="12" width="848" height="150" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Merkle–Damgård (SHA-256 · FIPS 180-4) — Digest Exposes Full Internal State
      </text>
      <text x="848" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        256-bit chaining state = 256-bit output
      </text>

      {/* Blocks */}
      <rect x="28" y="56" width="80" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="68" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        IV₀
      </text>
      <text x="68" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        256b fixed
      </text>

      <line x1="108" y1="79" x2="128" y2="79" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="130" y="56" width="116" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="188" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(H₀, M₁)
      </text>
      <text x="188" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        compress 512b
      </text>

      <line x1="246" y1="79" x2="266" y2="79" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="268" y="56" width="126" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="331" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(H₁, M₂‖pad)
      </text>
      <text x="331" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        1‖0*‖len₆₄
      </text>

      <line x1="394" y1="79" x2="414" y2="79" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cr2-arr-acc)" />

      <rect x="416" y="56" width="124" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="478" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Digest = H₂
      </text>
      <text x="478" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        publicly visible
      </text>

      <line x1="540" y1="79" x2="570" y2="79" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#cr2-arr-dan)" />
      <text x="555" y="69" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        seed
      </text>

      <rect x="572" y="56" width="112" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="628" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(H₂, evil)
      </text>
      <text x="628" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        no key needed
      </text>

      <line x1="684" y1="79" x2="704" y2="79" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cr2-arr-dan)" />

      <rect x="706" y="56" width="142" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="777" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Forged H₃
      </text>
      <text x="777" y="92" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H(K‖M‖pad‖evil)
      </text>

      <text x="32" y="140" fontSize="10.3" fill="var(--text-secondary)">
        Pitfall: Because SHA-256 outputs its entire chaining state H₂, an attacker can resume compression with arbitrary suffix blocks.
      </text>

      {/* Bottom Panel: Keccak Sponge (SHA-3) */}
      <rect x="16" y="176" width="848" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="32" y="198" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Keccak Sponge (SHA3-256 · FIPS 202) — Hidden Capacity c Defeats Extension
      </text>
      <text x="848" y="198" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 1600b = r (1088b outer rate) + c (512b hidden capacity)
      </text>

      {/* Init state */}
      <rect x="28" y="218" width="96" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="76" y="237" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r = 0¹⁰⁸⁸
      </text>
      <rect x="28" y="250" width="96" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="76" y="266" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        c = 0⁵¹²
      </text>

      <line x1="124" y1="233" x2="150" y2="233" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />
      <text x="137" y="224" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊕M₁
      </text>

      <rect x="152" y="218" width="108" height="56" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="206" y="242" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Keccak-f
      </text>
      <text x="206" y="258" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        1600b · 24 rds
      </text>

      <line x1="260" y1="233" x2="286" y2="233" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />
      <text x="273" y="224" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊕M₂
      </text>

      <rect x="288" y="218" width="108" height="56" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="342" y="242" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Keccak-f
      </text>
      <text x="342" y="258" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        absorb pad
      </text>

      <line x1="396" y1="246" x2="420" y2="246" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />

      {/* Final Split State */}
      <rect x="422" y="218" width="196" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="520" y="237" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        rate r (1088b) → squeeze
      </text>
      <rect x="422" y="250" width="196" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="520" y="266" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        capacity c (512b) HIDDEN
      </text>

      <line x1="618" y1="233" x2="642" y2="233" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cr2-arr-ok)" />

      <rect x="644" y="218" width="204" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="746" y="239" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Digest = first 256b of r
      </text>
      <text x="746" y="269" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1344 bits stay hidden (832 r + 512 c)
      </text>

      <text x="32" y="310" fontSize="10.3" fill="var(--text-secondary)">
        Invariant: Output exposes only 256 bits of r. Without knowing the hidden 512-bit capacity c, resuming Keccak-f is infeasible.
      </text>
    </svg>
  );
}

function AeadCompositionSvg() {
  return (
    <svg
      viewBox="0 0 840 352"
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
      <rect x="14" y="12" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="144" y="36" textAnchor="middle" fontSize="12.4" fontWeight="700" fill="var(--warn)">
        1. Encrypt-and-MAC
      </text>
      <text x="144" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Legacy SSH (CTR + HMAC)
      </text>

      <rect x="32" y="70" width="224" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="144" y="90" textAnchor="middle" fontSize="10.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        C = Enc(Kₑ, P)
      </text>
      <text x="144" y="106" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        T = MAC(Kₘ, P) (deterministic)
      </text>

      <line x1="144" y1="116" x2="144" y2="140" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#aead-arr-w)" />

      <rect x="32" y="142" width="224" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="144" y="162" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Leak: T is over Plaintext P
      </text>
      <text x="144" y="178" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Repeated P gives identical T
      </text>

      <line x1="144" y1="188" x2="144" y2="212" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#aead-arr-w)" />

      <rect x="32" y="214" width="224" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="144" y="234" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--text)">
        Receiver Decrypts C → P First
      </text>
      <text x="144" y="250" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Processes unverified bytes
      </text>

      <rect x="32" y="274" width="224" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="144" y="295" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Fails IND-CPA in general
      </text>

      {/* Card 2: MAC-then-Encrypt */}
      <rect x="290" y="12" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="420" y="36" textAnchor="middle" fontSize="12.4" fontWeight="700" fill="var(--danger)">
        2. MAC-then-Encrypt
      </text>
      <text x="420" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SSLv3 / TLS 1.0–1.2 CBC
      </text>

      <rect x="308" y="70" width="224" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="90" textAnchor="middle" fontSize="10.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        T = MAC(Kₘ, P)
      </text>
      <text x="420" y="106" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C = CBC_Enc(Kₑ, P ‖ T ‖ pad)
      </text>

      <line x1="420" y1="116" x2="420" y2="140" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aead-arr-d)" />

      <rect x="308" y="142" width="224" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="162" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Receiver Strips Padding FIRST
      </text>
      <text x="420" y="178" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Bad pad vs. bad MAC timing/err
      </text>

      <line x1="420" y1="188" x2="420" y2="212" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aead-arr-d)" />

      <rect x="308" y="214" width="224" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="234" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--danger)">
        Vaudenay / POODLE / Lucky 13
      </text>
      <text x="420" y="250" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        ~256 queries/byte recover P
      </text>

      <rect x="308" y="274" width="224" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="295" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Vulnerable · Banned in TLS 1.3
      </text>

      {/* Card 3: Encrypt-then-MAC */}
      <rect x="566" y="12" width="260" height="312" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.7" />
      <text x="696" y="36" textAnchor="middle" fontSize="12.4" fontWeight="700" fill="var(--ok)">
        3. Encrypt-then-MAC (EtM)
      </text>
      <text x="696" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IPsec / Modern AEAD Contract
      </text>

      <rect x="584" y="70" width="224" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="90" textAnchor="middle" fontSize="10.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        C = Enc(Kₑ, N, P)
      </text>
      <text x="696" y="106" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        T = MAC(Kₘ, AAD ‖ N ‖ C)
      </text>

      <line x1="696" y1="116" x2="696" y2="140" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#aead-arr-o)" />

      <rect x="584" y="142" width="224" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="696" y="162" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Verify T BEFORE Decrypting
      </text>
      <text x="696" y="178" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Constant-time check; else ⊥
      </text>

      <line x1="696" y1="188" x2="696" y2="212" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#aead-arr-o)" />

      <rect x="584" y="214" width="224" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="696" y="234" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--text)">
        Unverified C Never Hits Cipher
      </text>
      <text x="696" y="250" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Blocks chosen-ciphertext oracles
      </text>

      <rect x="584" y="274" width="224" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="696" y="295" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Provably IND-CCA2 + INT-CTXT
      </text>

      {/* Notation legend */}
      <text x="420" y="342" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Notation: P = plaintext · C = ciphertext · N = nonce · AAD = associated header · T = auth tag · Kₑ / Kₘ = enc / MAC keys · ⊥ = opaque reject error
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
pad_zeros = (56 - (total_len + 1) % 64) % 64     # 30 zero bytes -> 56 mod 64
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
          fragments: 1,
          takeaway:
            'Collision resistance lets the adversary pick BOTH inputs, dropping complexity from 2^n (preimage) to ~2^(n/2) via the Birthday Paradox.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', padding: '0.72rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Plain-English Motivation &amp; Tiny Worked Example
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  A <strong>cryptographic hash function</strong> <MathFormula tex="H" /> compresses any message (from 1
                  byte to a 10 GB video) into a fixed <MathFormula tex="n" />-bit digital fingerprint called a{' '}
                  <strong>digest</strong>. Suppose you only want to check whether a file changed—you compare its digest.
                  Why must <MathFormula tex="n" /> be <em>twice as wide</em> as your security target? Think of the{' '}
                  <strong>Birthday Paradox</strong>: with <strong>365 days</strong>, matching <em>your</em> specific
                  birthday needs ~253 people, but finding <em>any two people</em> who share a birthday needs just{' '}
                  <strong>23 people</strong> (<MathFormula tex="\binom{23}{2} = 253" /> pairs →{' '}
                  <MathFormula tex="1 - e^{-253/365} \approx 50.0\%" />, exact 50.7%). Same for a{' '}
                  <strong>4-bit toy hash</strong> (<MathFormula tex="2^4 = 16" /> digests): hitting one fixed digest
                  takes ~16 guesses, while finding <em>any colliding pair</em> takes only ~
                  <MathFormula tex="\sqrt{16} = 4\text{–}5" /> hashes!
                </div>
              </div>

              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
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
                        must find <MathFormula tex="x_2 \neq x_1" /> with <MathFormula tex="H(x_2) = H(x_1)" />. Best
                        generic work: <MathFormula tex="2^n" />.
                      </div>
                      <div>
                        <strong>3. Collision Resistance:</strong> Adversary chooses <em>both</em>{' '}
                        <MathFormula tex="x_1 \neq x_2" /> freely such that <MathFormula tex="H(x_1) = H(x_2)" />.
                        Generic work drops to <MathFormula tex="2^{n/2}" />!
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Real Digest Security Margins (MD5, SHA-1, SHA-2, SHA-3, BLAKE3)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
                      <div>
                        <strong>MD5 (Message Digest 5, 128b):</strong> 2⁶⁴ bound → shattered (Flame 2012)
                      </div>
                      <div>
                        <strong>SHA-1 (Secure Hash Alg. 1, 160b):</strong> 2⁸⁰ bound → broken in 2⁶³·¹ (2017)
                      </div>
                      <div style={{ color: 'var(--ok)' }}>
                        <strong>SHA-256 (SHA-2) / SHA3-256 / BLAKE3:</strong> 2¹²⁸ collision · 2²⁵⁶ preimage
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ minWidth: 0 }}>
                  <Fragment index={1}>
                    <Derivation
                      title="Deriving the Birthday Collision Bound q ≈ 2^(n/2)"
                      revealAllByDefault={false}
                      steps={[
                        {
                          label: 'Count Distinct Pairs Among q Queries',
                          tex: '\\binom{q}{2} = \\frac{q(q-1)}{2} \\text{ pairs in } \\{0,1\\}^n',
                          note: 'Each hash query output is compared against all q−1 previous outputs simultaneously, not against one fixed target. (For q = 23, that is already 253 pairs.)',
                        },
                        {
                          label: 'Probability of Zero Collisions',
                          tex: '\\Pr[\\text{no collision}] \\approx \\prod_{i=1}^{q-1}\\left(1 - \\frac{i}{2^n}\\right) \\le \\exp\\!\\left(-\\frac{q(q-1)}{2 \\cdot 2^n}\\right)',
                          note: 'Uses the classic inequality 1 − x ≤ e^(−x) across each of the q−1 incremental draws so the product turns into a simple exponential.',
                        },
                        {
                          label: 'Solve for 50% Collision Threshold',
                          tex: '\\frac{q^2}{2 \\cdot 2^n} \\approx \\ln 2 \\implies q \\approx 1.177 \\cdot 2^{n/2}',
                          note: 'For n = 256, q ≈ 2¹²⁸ hashes reaches a 50% collision chance. Using Pollard rho (a cycle-finding walk that needs no giant lookup table), an attacker needs O(2^(n/2)) time and only O(1) memory.',
                        },
                      ]}
                    />
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the top intuition box first:</strong> Think of a hash function as a deterministic
                fingerprinting machine. If an attacker tries to match <em>one</em> specific fingerprint (preimage or
                second-preimage), every guess only gets 1 chance in <MathFormula tex="2^n" />—so a 4-bit toy hash with
                16 outputs forces ~16 guesses. In a <strong>collision</strong> attack, however, the attacker gets to
                collect outputs and wait for <em>any</em> two to match. Just like 23 people in a room create 253 pairs
                against 365 calendar days, each new hash compares against <em>every</em> previous hash simultaneously,
                cutting the work to roughly the square root (<MathFormula tex="\sqrt{16} = 4" />–5 tries for 4 bits, or{' '}
                <MathFormula tex="2^{n/2}" /> in general).
              </p>
              <p>
                <strong>Walk through the left cards:</strong> Notice the strict hierarchy between the three games.
                <strong> Collision Resistance implies Second-Preimage Resistance</strong>: if an attacker can reliably
                find a second input matching a given <MathFormula tex="x_1" />, then <MathFormula tex="(x_1, x_2)" />{' '}
                is automatically a collision pair! The reverse is false—a hash can be hard to invert (preimage resistant)
                yet still suffer practical collisions. Below the games, notice why legacy 128-bit MD5 and 160-bit SHA-1
                are retired: their birthday ceilings were already only <MathFormula tex="2^{64}" /> and{' '}
                <MathFormula tex="2^{80}" /> before cryptanalysis weakened them further.
              </p>
              <p>
                <strong>Walk through the right derivation (Fragment 1):</strong> Step 1 counts all{' '}
                <MathFormula tex="\binom{q}{2}" /> unordered pairs among <MathFormula tex="q" /> hashes. Step 2
                multiplies the probability that each new draw avoids every previous output and applies{' '}
                <MathFormula tex="1 - x \le e^{-x}" />. Step 3 sets the chance of avoiding collisions to{' '}
                <MathFormula tex="1/2" /> (<MathFormula tex="\ln 2 \approx 0.693" />), yielding{' '}
                <MathFormula tex="q \approx \sqrt{2\ln 2}\cdot 2^{n/2} \approx 1.177\cdot 2^{n/2}" />. For{' '}
                <code>n = 256</code> (SHA-256, SHA3-256, BLAKE3), that is <MathFormula tex="2^{128}" /> work—completely
                infeasible even for planet-scale compute.
              </p>
              <Callout kind="production" title="SHAttered (2017) & Chosen-Prefix Collisions">
                In 2017, Stevens et al. produced two distinct PDFs with the exact same SHA-1 digest using{' '}
                <MathFormula tex="2^{63.1}" /> SHA-1 compressions—nearly 100,000× faster than the{' '}
                <MathFormula tex="2^{80}" /> generic birthday bound using <strong>differential cryptanalysis</strong>{' '}
                (crafting small input bit-differences designed to cancel out inside SHA-1’s compression rounds). Always
                deploy 256-bit modern hashes (SHA-256, SHA3-256, or BLAKE3) for 128-bit collision security.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Key Terms:</strong> <strong>Merkle–Damgård</strong> chains fixed blocks through a compression
                function <MathFormula tex="f" /> starting from a public <strong>IV</strong> (Initialization Vector){' '}
                <MathFormula tex="IV_0" />. <strong>FIPS</strong> = Federal Information Processing Standards (published
                by <strong>NIST</strong>, the U.S. National Institute of Standards and Technology). A{' '}
                <strong>Keccak sponge</strong> XORs input into an outer <strong>rate</strong> <MathFormula tex="r" />{' '}
                while keeping an inner <strong>capacity</strong> <MathFormula tex="c" /> hidden. A{' '}
                <strong>Merkle tree</strong> hashes chunks in a binary tree for parallel <strong>SIMD</strong> (Single
                Instruction, Multiple Data) execution.
              </div>

              <SpongeVsMerkleDamgardSvg />

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SHA-256 (NIST FIPS 180-4)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Serial 64-round Merkle–Damgård over 512-bit blocks. Hardware <strong>SHA-NI</strong> (x86 SHA New
                      Instructions, e.g., <code>sha256rnds2</code>) and <strong>ARMv8</strong> crypto extensions hit
                      ~2–4 GB/s/core, but single-stream dependencies cap parallelism.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SHA-3 / SHAKE (NIST FIPS 202)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Keccak-f[1600]</strong> sponge: <em>rate</em> <MathFormula tex="r" /> absorbs input,{' '}
                      <em>capacity</em> <MathFormula tex="c = 2n" /> stays hidden. Matches an idealized{' '}
                      <strong>Random Oracle</strong> up to <MathFormula tex="2^{c/2}" /> queries and powers{' '}
                      <strong>XOFs</strong> (Extendable-Output Functions, e.g., <code>SHAKE128/256</code>) that squeeze
                      arbitrary-length output.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      BLAKE3 (SIMD Merkle Tree)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Splits inputs into 1 KiB chunks hashed in a binary Merkle tree with a 7-round ChaCha-like
                      compression function. Vector units (<strong>AVX-512</strong> / <strong>NEON</strong>) hash 16
                      chunks at once (&gt;10 GB/s), with built-in domain-separated <strong>KDF</strong> (Key Derivation
                      Function) and <strong>MAC</strong> (Message Authentication Code) modes.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through Panel A (Merkle–Damgård, SHA-256):</strong> From left to right, SHA-256 starts at
                the public 256-bit constant <code>IV₀</code>. Each 512-bit message block <code>M₁</code>,{' '}
                <code>M₂‖pad</code> is mixed into the 256-bit chaining state by the compression function{' '}
                <code>f(H, M)</code>. When the message ends, FIPS 180-4 appends padding (a single <code>1</code> bit,
                zero bits, and a 64-bit length field <code>len₆₄</code>). The critical design flaw for keyed hashing is
                highlighted in amber: the final output digest <code>H₂</code> <em>is literally the entire 256-bit internal
                state</em>. If someone mistakenly computes <code>SHA256(key ‖ msg)</code>, an attacker who sees the
                digest can plug <code>H₂</code> straight into <code>f(H₂, evil)</code> (the red dashed arrow) and
                compute a valid tag for <code>key ‖ msg ‖ pad ‖ evil</code> without knowing a single bit of the key!
              </p>
              <p>
                <strong>Walk through Panel B (Keccak Sponge, SHA3-256):</strong> SHA-3 works completely differently. Its
                internal state is <code>b = 1600</code> bits wide, split into a 1088-bit outer <strong>rate</strong>{' '}
                <code>r</code> and a 512-bit inner <strong>capacity</strong> <code>c</code>. Input blocks are XORed
                strictly into <code>r</code>, then the 24-round permutation <code>Keccak-f[1600]</code> thoroughly mixes
                all 1600 bits together. During the squeeze phase on the right, the hash outputs only the{' '}
                <em>first 256 bits of r</em>. A massive <strong>1344 bits</strong> of internal state (832 unused bits of{' '}
                <code>r</code> plus all 512 bits of <code>c</code>) never leave the chip, making it mathematically
                infeasible to resume the permutation for a length-extension attack.
              </p>
              <p>
                <strong>Walk through the 3 cards (Fragment 1):</strong> Compare the engineering trade-offs. SHA-256
                benefits from ubiquitous CPU silicon (<code>SHA-NI</code> on x86, crypto instructions on ARMv8) but runs
                serially. SHA-3/SHAKE (FIPS 202) acts like an ideal Random Oracle (a black box returning fresh random
                outputs for each new input) and natively supports variable-length output (XOFs). BLAKE3 rearranges
                hashing into a binary Merkle tree so modern wide vector registers (AVX-512 on Intel/AMD, NEON on ARM)
                process many 1 KiB chunks in parallel—achieving &gt;10 GB/s! Note also a neat hybrid trick:{' '}
                <code>SHA-512/256</code> (FIPS 180-4) truncates a 512-bit Merkle–Damgård state to 256 output bits,
                keeping 256 bits hidden just like a sponge capacity and blocking length-extension.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Setup:</strong> A <strong>MAC</strong> (Message Authentication Code) is a secret-keyed tag
                proving a message came from someone holding <code>secret</code>. Here a developer naively builds a MAC as{' '}
                <code>SHA256(secret ‖ msg)</code>. The attacker reconstructs SHA-256’s internal{' '}
                <strong>glue padding</strong> (encoded in <strong>big-endian</strong> byte order, where the most
                significant byte comes first: <code>&gt;Q</code> = 64-bit unsigned int, <code>&gt;8I</code> = eight 32-bit
                unsigned ints) and resumes compression from the leaked digest.
              </div>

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
                      'A legacy API signs requests using SHA256(secret || msg). The attacker captures orig_msg = b"role=user" and its 32-byte digest leaked_tag (plus guesses or knows len(secret) = 16).',
                  },
                  {
                    title: 'Reconstruct FIPS 180-4 Glue Padding',
                    lines: [8, 9, 10, 11],
                    tag: 'Padding',
                    explanation:
                      'total_len = 16 + 9 = 25 bytes. FIPS 180-4 appends 0x80 (1 byte), 30 zero bytes to reach 56 mod 64, and the 64-bit big-endian bit length (25 × 8 = 200). Total glue_pad = 39 bytes, aligning the first block to exactly 64 bytes.',
                  },
                  {
                    title: 'Seed Registers H0..H7 & Resume',
                    lines: [13, 14, 15, 16],
                    tag: 'State Resume',
                    explanation:
                      'Because leaked_tag IS the exact 8×32-bit internal SHA-256 state after compressing (secret || orig_msg || glue_pad), unpacking it into state_words lets a helper (sha256_compress_from, representing SHA-256 initialized with state_words instead of IV₀) process b"&role=admin" starting at byte offset 64.',
                  },
                  {
                    title: 'Server Accepts Forged Message',
                    lines: [18, 19],
                    tag: 'Bypass',
                    explanation:
                      'Sending forged_msg = b"role=user" + glue_pad + b"&role=admin" with forged_tag passes the server check SHA256(secret + forged_msg) == forged_tag—without ever learning a single bit of secret!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the exploit step by step:</strong> In lines 3–6, notice the attacker does{' '}
                <em>not</em> need the contents of <code>secret</code>—only its length (and if the length is unknown, a
                web attacker can simply try 8, 9, …, 64 in a few dozen requests). In lines 8–11, check the arithmetic by
                hand: <code>secret</code> (16 bytes) + <code>orig_msg</code> (9 bytes) = 25 bytes. Adding{' '}
                <code>0x80</code> brings us to byte 26; adding <code>56 − 26 = 30</code> zero bytes brings us to byte
                56; adding the 8-byte length field (<code>struct.pack("&gt;Q", 200)</code>) fills the block to exactly
                64 bytes.
              </p>
              <p>
                In lines 13–16, <code>struct.unpack("&gt;8I", ...)</code> splits the 32-byte digest into eight 32-bit
                big-endian integers—the exact SHA-256 working registers <code>H0..H7</code>. Note that{' '}
                <code>sha256_compress_from</code> is a conceptual helper (standard Python <code>hashlib</code> hides
                internal state registers, whereas tools like <code>hashpumpy</code> or 50 lines of pure Python expose
                them). When the server prepends <code>secret</code> to <code>forged_msg</code>, it naturally lands at
                the exact same 64-byte state right before reading <code>&amp;role=admin</code>, so the digests match
                bit-for-bit!
              </p>
              <Callout kind="invariant" title="Never Authenticate with Raw H(K ‖ M) or H(M ‖ K)">
                This exact flaw broke early signatures in the Flickr API (2009), Vimeo, and legacy Amazon S3 signing
                schemes. Switching to suffix-keyed <code>H(M ‖ K)</code> also fails: if an attacker finds an offline
                collision <MathFormula tex="H(M_1) = H(M_2)" /> (even without knowing <MathFormula tex="K" />!), the
                tags <MathFormula tex="H(M_1 \mathbin{\Vert} K)" /> and <MathFormula tex="H(M_2 \mathbin{\Vert} K)" />{' '}
                automatically match. Always use a proper keyed MAC such as <strong>HMAC</strong>,{' '}
                <strong>KMAC</strong>, or an AEAD construction.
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
              scenario="An architect compares SHA3-256(K || msg) against SHA256(K || msg) for message authentication (before deciding whether to adopt KMAC, the standardized Keccak Message Authentication Code), and also proposes truncating SHA-256 to 128 bits for a global deduplication ID across 2^65 objects."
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
              explanation="SHA3-256 exposes only 256 bits of its 1088-bit rate while keeping 512 capacity bits hidden inside its 1600-bit state, making length-extension infeasible (though standardized KMAC or HMAC is still preferred for clean domain separation). Meanwhile, a 128-bit digest has only 2^(128/2) = 2^64 collision resistance—meaning 2^65 objects virtually guarantee collisions."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through every option carefully:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option A (Correct):</strong> Both halves match the core mechanisms of Section 3.1. SHA3-256
                  keeps <code>c = 512</code> capacity bits (plus 832 unexposed rate bits) hidden inside its 1600-bit
                  state, blocking state resumption. And truncating <em>any</em> hash to 128 bits cuts its collision
                  bound to <MathFormula tex="2^{128/2} = 2^{64}" />, so storing <MathFormula tex="2^{65}" /> objects
                  pushes past the 50% birthday threshold and virtually guarantees duplicate IDs.
                </li>
                <li>
                  <strong>Option B (Backwards on both halves):</strong> FIPS 180-4 length padding does <em>not</em> seal
                  SHA-256’s state—knowing the message length lets the attacker reproduce the exact glue padding and
                  extend <code>SHA256(K ‖ M)</code>! And <MathFormula tex="2^{128}" /> is the <em>preimage</em> bound
                  of a 128-bit hash, not its collision bound.
                </li>
                <li>
                  <strong>Option C (Misunderstands squeezing &amp; birthday bound):</strong> A Keccak sponge{' '}
                  <em>never</em> outputs its capacity <code>c</code>; squeezing reads only from the outer rate{' '}
                  <code>r</code>. And the birthday bound halves the <em>collision</em> exponent (not preimage).
                </li>
                <li>
                  <strong>Option D (Conflates Merkle–Damgård with sponges):</strong> Only Merkle–Damgård hashes whose
                  output equals their full chaining state (SHA-256, SHA-512, MD5, SHA-1) suffer length-extension.
                  SHA3-256’s hidden capacity already defeats length-extension, so HMAC is unnecessary for that purpose
                  (though KMAC adds clean domain separation in NIST SP 800-185).
                </li>
              </ul>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', padding: '0.68rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Why Plain Hashes Can’t Authenticate — Tiny Polynomial MAC Example (mod 17)
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Anyone can alter a message and recompute <code>SHA-256</code>. A <strong>MAC</strong> (Message
                  Authentication Code) mixes in a secret key so forgers fail. Modern specs (<strong>RFC</strong> =
                  Request for Comments) use either a nested hash <strong>PRF</strong> (Pseudorandom Function—outputs
                  look random without the key) like <strong>HMAC</strong> (Hash-based MAC), or a{' '}
                  <strong>Carter–Wegman</strong> polynomial MAC. <strong>Tiny hand-traceable example:</strong> pick
                  prime <MathFormula tex="p = 17" />, secret evaluation key <MathFormula tex="r = 3" />, and one-time
                  pad <MathFormula tex="s = 5" />. For message blocks <MathFormula tex="(c_1, c_2) = (2, 4)" />:{' '}
                  <MathFormula tex="\text{Tag} = (2\cdot 3^2 + 4\cdot 3 + 5)\bmod 17 = (18 + 12 + 5)\bmod 17 = 1" />.
                  Watch what happens if you <em>reuse</em> <MathFormula tex="(r, s)" /> on{' '}
                  <MathFormula tex="(5, 4)" />: <MathFormula tex="\text{Tag}' = (45 + 12 + 5)\bmod 17 = 11" />.
                  Subtracting cancels <MathFormula tex="s" />:{' '}
                  <MathFormula tex="11 - 1 = 10 \equiv (5 - 2)r^2 = 3r^2 \pmod{17}" />{' '}
                  <MathFormula tex="\implies r^2 \equiv 9 \implies r \in \{3, 14\}" />! One reuse breaks{' '}
                  <MathFormula tex="r" />.
                </div>
              </div>

              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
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
                      <code>ipad = 0x36..36</code> (inner pad), <code>opad = 0x5c..5c</code> (outer pad).
                    </div>
                    <div>
                      <strong>Why Two Passes?</strong> The inner hash absorbs arbitrary-length <MathFormula tex="m" />{' '}
                      under secret <MathFormula tex="K' \oplus \text{ipad}" />; the outer hash seals the 32-byte digest
                      with <MathFormula tex="K' \oplus \text{opad}" />, so the inner state never leaks directly.
                    </div>
                    <div>
                      <strong>Security Reduction:</strong> Bellare (2006) proved HMAC is a PRF assuming only that the
                      compression function <MathFormula tex="f" /> is a PRF—even when <MathFormula tex="H" /> lacks full
                      collision resistance (e.g., HMAC-MD5 survived MD5 collisions!).
                    </div>
                  </div>
                </div>

                <div style={{ minWidth: 0 }}>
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
                          16-byte block (<MathFormula tex="c_i = m_i + 2^{128}" />) so zero-padded prefixes cannot
                          collide.
                        </div>
                        <div>
                          <strong>Key Split (32 bytes):</strong> 16-byte clamped evaluation key <MathFormula tex="r" />{' '}
                          (fixed bits zeroed for fast carry-free math) + 16-byte one-time pad <MathFormula tex="s" />,
                          derived <em>fresh per nonce</em> from ChaCha20 block 0.
                        </div>
                        <div>
                          <strong>Information-Theoretic Bound:</strong> For a single message of <MathFormula tex="q" />{' '}
                          16-byte blocks, two distinct messages collide mod <MathFormula tex="p = 2^{130}-5" /> with
                          odds at most <MathFormula tex="8q / 2^{106}" />.
                        </div>
                        <div style={{ color: 'var(--danger)' }}>
                          <strong>Strict Invariant:</strong> Never reuse <MathFormula tex="(r, s)" /> across two
                          messages—just like the mod 17 example above, subtracting tags cancels <MathFormula tex="s" />{' '}
                          and solves for <MathFormula tex="r" />!
                        </div>
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Trace the tiny mod-17 worked example first:</strong> Notice how simple the polynomial MAC idea
                is! Multiply each message block by a power of secret <MathFormula tex="r" /> modulo a prime{' '}
                <MathFormula tex="p" />: <MathFormula tex="2\cdot 9 + 4\cdot 3 = 30 \equiv 13 \pmod{17}" />. Then mask
                it by adding a one-time pad <MathFormula tex="s = 5" />: <MathFormula tex="13 + 5 = 18 \equiv 1" />.
                For a <em>single</em> message, <MathFormula tex="s" /> hides the polynomial value completely. But the
                moment <MathFormula tex="(r, s)" /> is reused on <MathFormula tex="(5, 4)" />, subtracting the two tags
                (<MathFormula tex="11 - 1 = 10" />) cancels <MathFormula tex="s" /> and leaves{' '}
                <MathFormula tex="3r^2 \equiv 10 \pmod{17}" />. Multiplying by{' '}
                <MathFormula tex="3^{-1} \equiv 6 \pmod{17}" /> gives <MathFormula tex="r^2 \equiv 9" />, exposing{' '}
                <MathFormula tex="r = 3" /> (or <MathFormula tex="14" />). That exact algebraic cancellation is how
                both Poly1305 misuse and AES-GCM’s Forbidden Attack break!
              </p>
              <p>
                <strong>Compare the two production cards:</strong> On the left, <strong>HMAC</strong> wraps a standard
                hash in two keyed passes using fixed XOR constants (<code>ipad = 0x36</code> repeated,{' '}
                <code>opad = 0x5c</code> repeated). Because the outer hash seals the inner digest, the inner Merkle–Damgård
                chaining state is never exposed—and HMAC can safely reuse the same key <MathFormula tex="K" /> across
                billions of messages. On the right (Fragment 1), <strong>Poly1305</strong> scales our tiny mod-17
                example up to the massive prime <MathFormula tex="p = 2^{130} - 5" />. It is blindingly fast on every
                CPU, but it is a <strong>one-time MAC</strong>: the enclosing cipher (such as ChaCha20) must generate a
                brand-new <MathFormula tex="(r, s)" /> pair for every single message.
              </p>
              <p>
                In RFC 8439 §2.5, Poly1305 <em>clamps</em> <MathFormula tex="r" /> by clearing 22 specific bits (the top
                4 bits of bytes 3, 7, 11, 15 and the bottom 2 bits of bytes 4, 8, 12) so 26-bit limb arithmetic in C or
                vector units executes without carry overflows or secret-dependent branches.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Definitions:</strong> <strong>AEAD</strong> = Authenticated Encryption with Associated Data
                (secrecy + integrity in one API). <strong>CBC</strong> = Cipher Block Chaining (requires block padding);{' '}
                <strong>CTR</strong> = Counter mode (stream cipher, no padding). Protocols shown:{' '}
                <strong>SSH</strong> (Secure Shell), <strong>SSLv3 / TLS</strong> (Secure Sockets Layer / Transport
                Layer Security), and <strong>IPsec</strong> (Internet Protocol Security). Security notions:{' '}
                <strong>IND-CPA</strong> (hides plaintext patterns under chosen-plaintext queries),{' '}
                <strong>IND-CCA2</strong> (stays secret even with a decryption oracle), <strong>INT-CTXT</strong>{' '}
                (Integrity of Ciphertexts—no new valid ciphertext can be forged), and <strong>sEUF-CMA</strong> (Strongly
                Existentially Unforgeable under Chosen-Message Attack—even altering a known tag fails).
              </div>

              <AeadCompositionSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Modern AEAD Contract (Rogaway 2002)
                  </div>
                  <div className="lab-grid-2" style={{ fontSize: '0.82rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Seal:</strong> <code>AEAD.Seal(K, N, P, AAD) → (C, Tag)</code>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        Encrypts plaintext <MathFormula tex="P" /> under unique nonce <MathFormula tex="N" /> and
                        authenticates both <MathFormula tex="C" /> and unencrypted{' '}
                        <strong>AAD</strong> (Associated Data, e.g., TLS record headers or packet sequence numbers).
                      </div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Open:</strong> <code>AEAD.Open(K, N, C, AAD, Tag) → P | ⊥</code>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        Verifies <code>Tag</code> in constant time <em>before</em> releasing any plaintext bytes; returns
                        a single opaque rejection error <code>⊥</code> on any mismatch.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three SVG cards from left to right:</strong>
              </p>
              <ul>
                <li>
                  <strong>Card 1 — Encrypt-and-MAC (Legacy SSH):</strong> Computes encryption and MAC side by side over
                  the plaintext <code>P</code>. Because standard MACs are deterministic, sending the same plaintext
                  twice produces the exact same tag <code>T</code>—leaking equality to an eavesdropper and breaking{' '}
                  <code>IND-CPA</code>! Worse, the receiver must decrypt unverified ciphertext just to verify the tag.
                </li>
                <li>
                  <strong>Card 2 — MAC-then-Encrypt (SSLv3 / TLS 1.0–1.2 CBC):</strong> Computes tag <code>T</code>{' '}
                  first, appends padding, and encrypts everything with CBC. On receipt, the server <em>must decrypt and
                  strip padding before it can check the MAC</em>. In <strong>Vaudenay’s padding oracle (2002)</strong>,
                  remember CBC decryption computes <MathFormula tex="P_i = D_K(C_i) \oplus C_{i-1}" />. Flipping the
                  last byte of <MathFormula tex="C_{i-1}" /> flips the last byte of <MathFormula tex="P_i" />. Trying
                  all 256 byte values until the server stops returning <code>Bad Padding</code> (and instead returns{' '}
                  <code>Bad MAC</code>—or takes slightly longer to run HMAC, the <strong>Lucky 13</strong> timing
                  attack) reveals that the decrypted byte equals valid PKCS#7 pad <code>0x01</code>, letting the
                  attacker solve for the secret plaintext byte one query burst at a time!
                </li>
                <li>
                  <strong>Card 3 — Encrypt-then-MAC (EtM, Modern AEAD):</strong> Encrypts first, then MACs{' '}
                  <code>AAD ‖ N ‖ C</code>. The receiver checks <code>T</code> in constant time <em>first</em> and
                  immediately returns <code>⊥</code> on failure—so tampered ciphertext never touches the decryptor or
                  padding parser. Bellare &amp; Namprempre (2000) proved EtM with an <code>IND-CPA</code> cipher and a{' '}
                  <code>sEUF-CMA</code> MAC achieves both <code>IND-CCA2</code> and <code>INT-CTXT</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="POODLE (CVE-2014-3566) & TLS 1.3 Cleanup">
                Even without distinct error strings, SSLv3’s non-deterministic CBC padding let{' '}
                <strong>POODLE</strong> (Padding Oracle On Downgraded Legacy Encryption) steal HTTPS cookies at ~256
                requests per byte. TLS 1.3 (RFC 8446) removed CBC mode and MAC-then-Encrypt completely, mandating
                AEAD-only cipher suites.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Key Terms:</strong> <strong>AES</strong> = Advanced Encryption Standard (128-bit block cipher);{' '}
                <strong>GCM</strong> = Galois/Counter Mode (NIST SP 800-38D); <strong>IV</strong> = Initialization
                Vector (synonymous with <strong>nonce</strong>, a number used once per key).{' '}
                <strong>GHASH</strong> (Galois Hash) multiplies blocks as polynomials over{' '}
                <strong>GF(2¹²⁸)</strong> (a finite field where 128-bit blocks add by XOR and multiply modulo an
                irreducible degree-128 polynomial) using <strong>Horner’s method</strong> (nested multiply-add).
                Hardware speed comes from x86 <strong>AES-NI</strong> + <strong>PCLMULQDQ</strong> (carry-less
                multiply) or ARMv8 <code>aese</code> + <code>pmull</code>.
              </div>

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
                        'Cipher Blocks': 'C1 = P1 ^ AES_K(ctr=2), C2 = P2 ^ AES_K(ctr=3)',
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
                        Tag: 'GHASH_acc ^ S  (128-bit AEAD tag)',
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
                <strong>Walk through the BitField diagram first:</strong> A 128-bit AES-GCM input block{' '}
                <code>J₀</code> splits cleanly into two fields. The upper 96 bits (<code>127:32</code>) hold the{' '}
                <strong>nonce/IV</strong>, which stays constant for the entire message. The lower 32 bits (
                <code>31:0</code>) hold a big-endian counter. Counter value <code>1</code> is reserved exclusively for
                generating the tag-blinding pad <MathFormula tex="S = \text{AES}_K(J_0)" />. Plaintext encryption begins
                at counter <code>2</code> and stops before wrapping back to <code>1</code>, capping any single
                key+nonce pair at <MathFormula tex="2^{32} - 2" /> blocks (~64 GiB). Click each segment in the diagram to
                inspect how it maps to CPU vector registers.
              </p>
              <p>
                <strong>Walk through the StateTrace (Fragment 1):</strong> Step 1 computes the global hash subkey{' '}
                <MathFormula tex="H = \text{AES}_K(0^{128})" /> (shared across every message under key{' '}
                <MathFormula tex="K" />!) and prepares <MathFormula tex="J_0" /> and <MathFormula tex="S" />. Step 2
                generates independent AES-CTR keystream blocks for <MathFormula tex="P_1, P_2" />. Step 3 folds the
                associated header <MathFormula tex="A" />, ciphertext blocks <MathFormula tex="C_1, C_2" />, and their
                64-bit bit-lengths into a polynomial over <MathFormula tex="\mathrm{GF}(2^{128})" /> using Horner’s
                nested multiply-add rule. Step 4 XORs the polynomial result with the one-time pad{' '}
                <MathFormula tex="S = \text{AES}_K(J_0)" /> to emit the final 128-bit tag.
              </p>
              <p>
                <strong>Why is AES-GCM so fast on modern servers?</strong> Unlike CBC encryption (where block{' '}
                <MathFormula tex="C_i" /> must wait for <MathFormula tex="C_{i-1}" />), AES-CTR has zero cross-block
                dependencies, and GHASH can precompute powers <MathFormula tex="H, H^2, H^4, H^8" /> so CPUs batch
                multiple blocks in parallel using <strong>Karatsuba</strong> multiplication (an algebraic trick that
                cuts the number of sub-multiplications) on hardware <code>pclmulqdq</code> / <code>pmull</code> units.
              </p>
              <Callout kind="invariant" title="NIST SP 800-38D §8.3 Random Nonce Limit: 2³²">
                Because a 96-bit random nonce hits a 50% birthday collision at <MathFormula tex="2^{48}" /> messages,
                NIST mandates rotating key <MathFormula tex="K" /> before <MathFormula tex="2^{32}" /> (~4.29 billion)
                random-nonce invocations so collision odds stay below <MathFormula tex="2^{-32}" />. Prefer monotonic
                64/96-bit counter nonces (as in TLS 1.3 sequence numbers) whenever state can be maintained safely.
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
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Joux's Forbidden Attack (2006) over GF(2¹²⁸)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Two Messages Sealed with Same (K, N)',
                      tex: 'T_1 = \\text{GHASH}_H(A_1, C_1) \\oplus E_K(J_0), \\quad T_2 = \\text{GHASH}_H(A_2, C_2) \\oplus E_K(J_0)',
                      note: 'Reusing nonce N forces the exact same CTR keystream (leaking P1 ⊕ P2 = C1 ⊕ C2) AND the exact same tag blind E_K(J0). Called "Forbidden" because NIST strictly forbids nonce reuse.',
                    },
                    {
                      label: '2. XOR Tags to Eliminate E_K(J0)',
                      tex: 'T_1 \\oplus T_2 = (C_{1,1} \\oplus C_{2,1})H^k + \\dots + (L_1 \\oplus L_2)H \\in \\mathbb{F}_{2^{128}}',
                      note: 'E_K(J0) cancels completely! What remains is a known low-degree polynomial over GF(2¹²⁸) in the single unknown secret subkey H.',
                    },
                    {
                      label: '3. Solve for H & Blind E_K(J0)',
                      tex: 'F(H) + (T_1 \\oplus T_2) = 0 \\implies H \\text{ recovered};\\; E_K(J_0) = T_1 \\oplus \\text{GHASH}_H(A_1, C_1)',
                      note: 'For equal-length 1-block messages (L1 = L2), Frobenius square-rooting gives H = ((T1 ⊕ T2)·(C1 ⊕ C2)⁻¹)^(2¹²⁷) because (y^(2¹²⁷))² = y in GF(2¹²⁸). Multi-block messages factor F(H) in milliseconds.',
                    },
                  ]}
                />
              </div>

              <div style={{ minWidth: 0 }}>
                <Fragment index={1}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                        ChaCha20-Poly1305 (RFC 8439) &amp; Misuse-Resistant AEAD
                      </div>
                      <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                        <div>
                          <strong>ChaCha20-Poly1305 (RFC 8439):</strong> 20-round <strong>ARX</strong> (Add–Rotate–XOR)
                          stream cipher—constant-time without AES-NI and immune to AES{' '}
                          <strong>cache-timing attacks</strong> (measuring CPU cache latency to infer table indices)—paired
                          with Poly1305. Nonce reuse still recovers <MathFormula tex="r" /> for that nonce, though{' '}
                          <em>not</em> across other fresh nonces!
                        </div>
                        <div>
                          <strong>XChaCha20-Poly1305:</strong> Derives a per-message subkey via <code>HChaCha20</code>{' '}
                          from a <strong>192-bit (24-byte) nonce</strong>, keeping random nonce collisions negligible up
                          to <MathFormula tex="2^{72}" /> messages (used in <code>libsodium</code> and <code>age</code>).
                        </div>
                        <div>
                          <strong>AES-GCM-SIV (RFC 8452):</strong> <strong>SIV</strong> = Synthetic Initialization
                          Vector. Derives nonce and keystream synthetically from{' '}
                          <MathFormula tex="\text{POLYVAL}(P, AAD)" /> (a little-endian variant of GHASH); repeating a
                          nonce leaks <em>only</em> whether two plaintexts are identical!
                        </div>
                      </div>
                    </div>

                    <Callout kind="pitfall" title="Böck et al. (USENIX WOOT 2016): Nonce-Disrespecting Adversaries">
                      Internet-wide scans presented at <strong>USENIX WOOT</strong> (Workshop on Offensive Technologies)
                      found 184+ HTTPS servers reusing AES-GCM nonces (often hardcoded or zeroed explicit IVs), allowing
                      immediate <strong>MITM</strong> (Man-in-the-Middle) TLS script injection via Joux’s polynomial
                      attack.
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through Joux’s 3-step derivation on the left:</strong> Remember the tiny mod-17 Poly1305
                attack from the start of Section 3.2—this is the exact same algebra lifted to{' '}
                <MathFormula tex="\mathrm{GF}(2^{128})" />. In Step 1, two ciphertexts share nonce{' '}
                <MathFormula tex="N" />, so both tags are masked by the identical pad{' '}
                <MathFormula tex="E_K(J_0)" />. In Step 2, XORing <MathFormula tex="T_1 \oplus T_2" /> erases{' '}
                <MathFormula tex="E_K(J_0)" /> completely because <MathFormula tex="X \oplus X = 0" />. That leaves an
                equation where the attacker knows <em>every</em> coefficient (<MathFormula tex="C_1 \oplus C_2" /> and
                the length blocks <MathFormula tex="L_1 \oplus L_2" />) except the single secret{' '}
                <MathFormula tex="H" />. In Step 3, for two 1-block messages of equal length,{' '}
                <MathFormula tex="(L_1 \oplus L_2)" /> also vanishes, leaving{' '}
                <MathFormula tex="(C_1 \oplus C_2) H^2 = T_1 \oplus T_2" />. Dividing by{' '}
                <MathFormula tex="(C_1 \oplus C_2)" /> gives <MathFormula tex="H^2" />, and squaring it 127 times
                (Frobenius root) recovers <MathFormula tex="H" /> verbatim! Once <MathFormula tex="H" /> is known,{' '}
                <MathFormula tex="E_K(J_0) = T_1 \oplus \text{GHASH}_H(A_1, C_1)" /> drops out immediately, enabling
                forged tags for any chosen ciphertext under nonce <MathFormula tex="N" />.
              </p>
              <p>
                <strong>Walk through the comparison card (Fragment 1):</strong> Notice a subtle blast-radius contrast.
                In <strong>ChaCha20-Poly1305</strong>, reusing nonce <MathFormula tex="N" /> leaks{' '}
                <MathFormula tex="(r_N, s_N)" /> generated strictly for that nonce—other fresh nonces remain
                uncompromised. In <strong>AES-GCM</strong>, the subkey <MathFormula tex="H = E_K(0^{128})" /> is global
                across <em>every</em> nonce under key <MathFormula tex="K" /> (though forging under a different nonce{' '}
                <MathFormula tex="N'" /> still requires its pad <MathFormula tex="E_K(J_0')" /> unless{' '}
                <MathFormula tex="N'" /> also repeats). Whenever you must pick random nonces without central
                coordination, prefer <strong>XChaCha20-Poly1305</strong> (192-bit nonce) or misuse-resistant{' '}
                <strong>AES-GCM-SIV</strong>.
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
                <strong>How to work through this lab (Predict → Observe → Explain):</strong> Start at{' '}
                <strong>Step 0 (Predict)</strong> for each preset, click your prediction button, and step forward
                through <strong>1. Keystream XOR</strong>, <strong>2. Recover H</strong>, and{' '}
                <strong>3. Forge Tag</strong>:
              </p>
              <ol>
                <li>
                  <strong>1. AES-GCM Nonce Reuse:</strong> Runs <em>exact</em> NIST SP 800-38D 128-bit{' '}
                  <code>GF(2¹²⁸)</code> multiplication, Fermat inversion (<MathFormula tex="a^{2^{128}-2}" />), and
                  Frobenius square-rooting (<MathFormula tex="Y^{2^{127}}" />) right in your browser. Watch Step 2
                  recover the exact secret subkey <code>H</code> and tag mask <code>E(J0)</code>, then watch Step 3 forge
                  a valid 128-bit tag for either <code>PAY=999999.00USD</code> or <code>ROLE=ADMIN_ROOT!</code>—and
                  toggle the Target <code>P*</code> buttons to see it succeed for <em>any</em> plaintext!
                </li>
                <li>
                  <strong>2. AES-GCM Unique Nonces:</strong> Increments the nonce from <code>...0001</code> to{' '}
                  <code>...0002</code>. Step 1 confirms <code>C2 ⊕ S1</code> produces unreadable garbage because{' '}
                  <code>S1 ≠ S2</code>. Step 2 confirms independent pads <code>E_K(J0_1) ≠ E_K(J0_2)</code> blind{' '}
                  <code>H</code>, so Step 3 is rejected (<code>⊥</code>).
                </li>
                <li>
                  <strong>3. EtM-HMAC Nonce Reuse:</strong> Reuses the nonce again, but switches the tag to a simulated
                  non-algebraic keyed PRF representing <code>HMAC-SHA256</code>. Step 1 still leaks victim plaintext{' '}
                  <code>P2</code> (CTR keystream reuse always breaks confidentiality!), yet Step 2 yields no algebraic
                  equation for the HMAC key, so Step 3 rejects the forged tag (<code>⊥</code>).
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
                <strong>Walk through every option carefully:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option A (Confuses EtM-HMAC with AES-GCM):</strong> This accurately describes what happens in
                  Encrypt-then-MAC using <code>AES-CTR + HMAC-SHA256</code> (Preset 3 of the interactive lab), where
                  HMAC is non-algebraic. In AES-GCM, however, GHASH is a polynomial over{' '}
                  <MathFormula tex="\mathrm{GF}(2^{128})" />, so authentication does <em>not</em> stay intact!
                </li>
                <li>
                  <strong>Option B (Overstates the breach):</strong> Joux’s Forbidden Attack recovers the GHASH
                  evaluation subkey <MathFormula tex="H = \text{AES}_K(0^{128})" /> and the tag mask{' '}
                  <MathFormula tex="E_K(J_0)" />, <em>not</em> the underlying 128-bit AES master key{' '}
                  <MathFormula tex="K" />. Breaking <MathFormula tex="K" /> from one plaintext-ciphertext block would
                  break AES itself.
                </li>
                <li>
                  <strong>Option C (Correct):</strong> Reusing <MathFormula tex="N" /> simultaneously collapses
                  confidentiality (<MathFormula tex="C_1 \oplus C_2 = P_1 \oplus P_2" />) and tag integrity (canceling{' '}
                  <MathFormula tex="E_K(J_0)" /> in <MathFormula tex="T_1 \oplus T_2" /> to recover{' '}
                  <MathFormula tex="H" /> via polynomial root-finding).
                </li>
                <li>
                  <strong>Option D (Wrong cipher mode):</strong> AES-GCM encrypts using counter mode (CTR), which is a
                  stream cipher with zero padding—so CBC padding oracles do not exist in GCM.
                </li>
              </ul>
              <p>
                <strong>Production checklist:</strong> Rotate AES-GCM keys well before <MathFormula tex="2^{32}" />{' '}
                random nonces, use deterministic monotonic counters when state is safe, or migrate stateless senders to{' '}
                <strong>XChaCha20-Poly1305</strong> (192-bit nonce) or <strong>AES-GCM-SIV</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
