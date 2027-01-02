import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

const CHACHA_AES_CODE = `// Constant-time ChaCha20 ARX quarter-round (RFC 8439) vs. AES-NI round
#define ROTL32(x, n) (((x) << (n)) | ((x) >> (32 - (n))))

static inline void chacha_qr(uint32_t *a, uint32_t *b, uint32_t *c, uint32_t *d) {
    *a += *b; *d ^= *a; *d = ROTL32(*d, 16); // Pure Add-Rotate-XOR:
    *c += *d; *b ^= *c; *b = ROTL32(*b, 12); // Zero secret-indexed S-box
    *a += *b; *d ^= *a; *d = ROTL32(*d,  8); // lookups -> immune to L1
    *c += *d; *b ^= *c; *b = ROTL32(*b,  7); // Flush+Reload cache timing
}

// Hardware AES-CTR block (x86-64 AES-NI): 10 rounds for AES-128
__m128i aes128_ctr_block(__m128i nonce_ctr, const __m128i rk[11]) {
    __m128i s = _mm_xor_si128(nonce_ctr, rk[0]); // AddRoundKey
    for (int r = 1; r < 10; r++)
        s = _mm_aesenc_si128(s, rk[r]);          // SubBytes+ShiftRows+MixCols+ARK
    return _mm_aesenclast_si128(s, rk[10]);      // Omit MixColumns in final round
}`;

function EcbVsCbcCtrSvg() {
  return (
    <svg
      viewBox="0 0 840 300"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ECB deterministic block leakage versus CBC chaining and CTR parallel counter keystream encryption"
    >
      <defs>
        <marker id="cm-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: ECB */}
      <rect x="14" y="12" width="258" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="143" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        ECB: Stateless (Broken)
      </text>
      <text x="143" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        C_i = E_K(P_i) · Deterministic!
      </text>

      <rect x="34" y="68" width="90" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="79" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">P₁ = "USER"</text>
      <rect x="162" y="68" width="90" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="207" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">P₂ = "USER"</text>

      <line x1="79" y1="102" x2="79" y2="138" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />
      <line x1="207" y1="102" x2="207" y2="138" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />

      <rect x="34" y="142" width="90" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="79" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">E_K(P₁)</text>
      <rect x="162" y="142" width="90" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">E_K(P₂)</text>

      <line x1="79" y1="178" x2="79" y2="210" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />
      <line x1="207" y1="178" x2="207" y2="210" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />

      <rect x="34" y="214" width="90" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="79" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">C₁ = 0x9F1A</text>
      <rect x="162" y="214" width="90" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="207" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">C₂ = 0x9F1A</text>

      <text x="143" y="272" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--danger)">
        C₁ == C₂ fails IND-CPA immediately
      </text>

      {/* Middle: CBC */}
      <rect x="288" y="12" width="264" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="420" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        CBC: Serial Enc / Parallel Dec
      </text>
      <text x="420" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        C_i = E_K(P_i ⊕ C_{'{i-1}'}) · Needs PKCS#7
      </text>

      <rect x="304" y="68" width="94" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="351" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">P₁ ⊕ IV</text>
      <rect x="442" y="68" width="94" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="489" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">P₂ ⊕ C₁</text>

      <line x1="351" y1="100" x2="351" y2="138" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />
      <line x1="489" y1="100" x2="489" y2="138" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />

      <rect x="304" y="142" width="94" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="351" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">E_K(·)</text>
      <rect x="442" y="142" width="94" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="489" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">E_K(·)</text>

      <line x1="351" y1="178" x2="351" y2="210" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />
      <line x1="489" y1="178" x2="489" y2="210" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cm-arr-acc)" />
      {/* Chaining diagonal arrow from C1 to P2 ^ C1 */}
      <path d="M 398 228 L 418 228 L 418 84 L 440 84" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#cm-arr-acc)" />

      <rect x="304" y="214" width="94" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="351" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">C₁ (random)</text>
      <rect x="442" y="214" width="94" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="489" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">C₂ ≠ C₁</text>

      <text x="420" y="272" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Trap: Predictable IV or padding oracle breaks CBC
      </text>

      {/* Right: CTR */}
      <rect x="568" y="12" width="258" height="276" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="697" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        CTR: Parallel Stream Mode
      </text>
      <text x="697" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        C_i = P_i ⊕ E_K(Nonce ‖ i) · No padding!
      </text>

      <rect x="586" y="68" width="98" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="635" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">N ‖ ctr=1</text>
      <rect x="710" y="68" width="98" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="759" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">N ‖ ctr=2</text>

      <line x1="635" y1="100" x2="635" y2="138" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cm-arr-ok)" />
      <line x1="759" y1="100" x2="759" y2="138" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cm-arr-ok)" />

      <rect x="586" y="142" width="98" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="635" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">E_K(N‖1) ⊕ P₁</text>
      <rect x="710" y="142" width="98" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="759" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">E_K(N‖2) ⊕ P₂</text>

      <line x1="635" y1="178" x2="635" y2="210" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cm-arr-ok)" />
      <line x1="759" y1="178" x2="759" y2="210" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cm-arr-ok)" />

      <rect x="586" y="214" width="98" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="635" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">C₁ (parallel)</text>
      <rect x="710" y="214" width="98" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="759" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">C₂ (parallel)</text>

      <text x="697" y="272" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Never needs E_K⁻¹ · Random seek · Fatal if N repeats
      </text>
    </svg>
  );
}

export const blockModesAndSecurityBoundsTopic: Topic = {
  id: 'block-modes-security-bounds',
  number: '2.1',
  title: 'Block Cipher Modes, PRP Birthday Bounds & Stream Ciphers',
  summary:
    'Bridge single-block PRPs (AES) to multi-block IND-CPA modes: birthday collision bounds (64-bit Sweet32 vs. 128-bit AES), Luby–Rackoff Feistel theorems, ECB/CBC padding oracle traps, parallel CTR, and constant-time ChaCha20 ARX quarter-rounds.',
  status: 'ready',
  sections: [
    {
      id: 'prp-bounds-and-feistel',
      number: '2.1',
      title: 'Single-Block PRPs, Multi-Block Birthday Bounds & Luby–Rackoff',
      depth: 'concept',
      summary:
        'Why a single-block PRP cannot directly encrypt multi-block messages, the PRP/PRF Switching Lemma & birthday bound (Sweet32 vs. AES), and Luby–Rackoff 3/4-round Feistel theorems.',
      prerequisites: ['Chapter 1 (PRFs, PRPs, OTP two-time pad, IND-CPA/IND-CCA2 games)'],
      terms: [
        'Block Cipher Mode of Operation',
        'PRP/PRF Switching Lemma',
        'Birthday Bound (2^(n/2))',
        'Sweet32 Attack',
        'Feistel Network',
        'Luby–Rackoff Theorem',
        'Strong PRP (SPRP)',
      ],
      slides: [
        {
          id: 'single-block-vs-multiblock',
          title: 'First Principles: From a 128-Bit Block PRP to Arbitrary Messages',
          subtitle: 'Why a secure block cipher E_K does not automatically yield multi-block IND-CPA security',
          tag: 'Stage 1 · Intuition & ECB Failure',
          fragments: 2,
          takeaway:
            'A keyed PRP maps fixed n-bit blocks deterministically; encrypting multi-block data safely requires randomization (an IV/nonce) and block chaining or counter keystreams so identical plaintext blocks never repeat identically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    What a Block Cipher Gives You (And Doesn&apos;t)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    In Chapter 1, AES-128 is modeled as a{' '}
                    <strong>Pseudorandom Permutation (PRP)</strong> over fixed{' '}
                    <MathFormula tex="n = 128" />-bit strings: <MathFormula tex="E_K : \{0,1\}^{128} \to \{0,1\}^{128}" />.
                    Real payloads—4 KB disk sectors, TLS records, or 1 GB blobs—are <em>not</em> 16 bytes long.
                    Naively slicing <MathFormula tex="P = P_1 \| P_2 \| \dots \| P_m" /> and applying{' '}
                    <MathFormula tex="E_K(P_i)" /> independently (<strong>ECB</strong>, Electronic Codebook) leaks every
                    repeated block!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Concrete Hand-Traceable Example (4-Byte Toy Blocks)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose a toy block cipher maps 4-byte blocks deterministically under key <MathFormula tex="K" />:
                      <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
                        <li><MathFormula tex="E_K(\texttt{ROLE}) = \texttt{0x7A12}" />, <MathFormula tex="E_K(\texttt{USER}) = \texttt{0x9F1A}" />, <MathFormula tex="E_K(\texttt{ADMN}) = \texttt{0x3C08}" />.</li>
                        <li>Record 1: <MathFormula tex="\texttt{ROLE\|USER}" /> → <MathFormula tex="\texttt{0x7A12\|0x9F1A}" />.</li>
                        <li>Record 2: <MathFormula tex="\texttt{ROLE\|USER}" /> → <MathFormula tex="\texttt{0x7A12\|0x9F1A}" /> (exact match!).</li>
                        <li>In an <strong>IND-CPA</strong> game, the adversary submits <MathFormula tex="M_0 = \texttt{USER\|USER}" /> vs. <MathFormula tex="M_1 = \texttt{USER\|ADMN}" /> and wins with advantage <MathFormula tex="1 - 2^{-n}" />!</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="Modes of Operation Separate Local Block Security from Global IND-CPA">
                  A <strong>mode of operation</strong> wraps a fixed-width PRP <MathFormula tex="E_K" /> with an{' '}
                  <strong>Initialization Vector (IV)</strong> or <strong>nonce</strong> (<em>number used once</em>) and
                  chaining/counter logic to turn a deterministic bijection into a randomized (or nonce-based) IND-CPA
                  scheme—and, when paired with a <strong>MAC</strong> (<em>Message Authentication Code</em>) or{' '}
                  <strong>SIV</strong> (<em>Synthetic Initialization Vector</em>) pass, an authenticated{' '}
                  <strong>AEAD</strong> (<em>Authenticated Encryption with Associated Data</em>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two panels and the bottom callout:</strong> Left panel shows what AES-128
                actually gives you—a deterministic 16-byte permutation—so encrypting <code>ROLE|USER</code> twice in
                ECB produces the exact same ciphertext pair both times. Now trace the right panel&apos;s 4-byte toy
                block example: because <code>E_K(&quot;USER&quot;) = 0x9F1A</code> every time, an IND-CPA challenger
                who returns <code>0x9F1A | 0x9F1A</code> vs. <code>0x9F1A | 0x3C08</code> hands the adversary a 100%
                win without ever breaking AES itself!
              </p>
              <p>
                This is famously visualized by the &ldquo;ECB penguin,&rdquo; where identical 16-byte runs of
                background pixels map to identical ciphertext blocks, preserving the entire silhouette. Wrapping{' '}
                <MathFormula tex="E_K" /> inside a randomized mode (CBC with random IV, CTR with unique nonce, or an
                AEAD) ensures repeated plaintext blocks produce unlinkable ciphertext blocks.
              </p>
            </>
          ),
        },
        {
          id: 'birthday-bound-prp-prf',
          title: 'Formal Bounds: PRP/PRF Switching, Birthday Collisions & Sweet32',
          subtitle: 'Why 64-bit block ciphers break at 32 GiB while 128-bit AES survives 256 EiB',
          tag: 'Stage 2 · Foundations & Bounds',
          fragments: 2,
          takeaway:
            'A permutation never repeats outputs on distinct inputs, whereas a random function collides at q ≈ 2^(n/2); this PRP/PRF gap bounds CBC/CTR IND-CPA security to q ≪ 2^(n/2) blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="PRP/PRF Switching Lemma & CBC Birthday Leakage Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. PRP/PRF Switching Bound',
                    tex: '\\left|\\Pr[\\mathcal{A}^{\\text{PRP}} = 1] - \\Pr[\\mathcal{A}^{\\text{PRF}} = 1]\\right| \\le \\frac{q(q-1)}{2 \\cdot 2^n}',
                    note: 'After q block queries, a true random function has a ~q²/2^{n+1} chance of repeating an output, while a permutation never repeats on distinct inputs.',
                  },
                  {
                    label: '2. CBC Ciphertext Collision',
                    tex: 'C_i = C_j \\implies E_K(P_i \\oplus C_{i-1}) = E_K(P_j \\oplus C_{j-1})',
                    note: 'In CBC mode, two identical ciphertext blocks imply identical inputs to the invertible permutation E_K.',
                  },
                  {
                    label: '3. Plaintext XOR Recovery',
                    tex: 'P_i \\oplus C_{i-1} = P_j \\oplus C_{j-1} \\implies P_i \\oplus P_j = C_{i-1} \\oplus C_{j-1}',
                    note: 'A passive wiretapper immediately learns the exact bitwise XOR of two plaintext blocks!',
                  },
                  {
                    label: '4. 64-bit vs. 128-bit Wall',
                    tex: 'n = 64 \\implies q \\approx 2^{32}\\text{ blocks} = 32\\text{ GiB}; \\quad n = 128 \\implies q \\approx 2^{64}\\text{ blocks} = 256\\text{ EiB}',
                    note: 'Sweet32 (Bhargavan & Leurent 2016) exploited 3DES/Blowfish 64-bit blocks in TLS/OpenVPN after ~32 GiB on a single key.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      CBC IND-CPA Security Bound (Bellare et al.)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="q" /> messages of max length <MathFormula tex="\ell" /> blocks with uniform
                      random IVs, the CBC IND-CPA advantage is bounded by{' '}
                      <MathFormula tex="\text{Adv}^{\text{IND-CPA}}_{\text{CBC}} \le \text{Adv}^{\text{PRP}}_{E} + \frac{(q\ell)^2}{2^n}" />.
                      Once total encrypted blocks <MathFormula tex="\sigma = q\ell" /> approach <MathFormula tex="2^{n/2}" />,
                      the bound collapses!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        CTR Advantage vs. Keystream Uniqueness
                      </div>
                      <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                        CTR avoids <MathFormula tex="C_i = C_j" /> input collisions as long as{' '}
                        <MathFormula tex="(N, \text{ctr})" /> never repeats—yet because{' '}
                        <MathFormula tex="E_K(N \| i)" /> is a permutation, keystream blocks{' '}
                        <em>never</em> collide, distinguishing CTR from an ideal XOR stream after{' '}
                        <MathFormula tex="\sigma^2 / 2^{n+1}" /> blocks.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2016, Karthikeyan Bhargavan and Gaëtan Leurent demonstrated <strong>Sweet32 (CVE-2016-2183)</strong>:
                an attacker injecting JavaScript into a browser could generate ~785 GB of repeated TLS-3DES requests over
                a single connection and recover HTTP session cookies using the <MathFormula tex="P_i \oplus P_j" />{' '}
                collision equation. That killed 64-bit ciphers in TLS 1.2 and OpenVPN.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Sweet32 Birthday Attack on 64-bit Block Ciphers in TLS and OpenVPN',
              authors: 'Karthikeyan Bhargavan, Gaëtan Leurent',
              venue: 'ACM CCS',
              year: 2016,
            },
          ],
        },
        {
          id: 'feistel-luby-rackoff',
          title: 'Feistel Networks & the Luby–Rackoff Theorem',
          subtitle: 'Building an invertible PRP/SPRP from non-invertible PRFs via 3 or 4 Feistel rounds',
          tag: 'Stage 2 · Canonical Theorem',
          fragments: 2,
          takeaway:
            'Luby–Rackoff proves that 3 Feistel rounds with independent PRFs produce a CPA-secure PRP, and 4 rounds produce a CCA-secure Strong PRP (SPRP) against both encryption and decryption queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Feistel Round Algebra (Invertible for ANY F_i!)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Split a <MathFormula tex="2m" />-bit input into halves <MathFormula tex="(L_0, R_0)" />. Each round{' '}
                    <MathFormula tex="i = 1, \dots, r" /> applies an arbitrary keyed function{' '}
                    <MathFormula tex="F_{k_i} : \{0,1\}^m \to \{0,1\}^m" />:
                    <div style={{ margin: '0.35rem 0' }}>
                      <MathFormula display tex="L_i = R_{i-1}, \qquad R_i = L_{i-1} \oplus F_{k_i}(R_{i-1})" />
                    </div>
                    Even if <MathFormula tex="F_{k_i}" /> is completely non-invertible (e.g., SHA-256 or a hash PRF),
                    decryption reverses cleanly via{' '}
                    <MathFormula tex="R_{i-1} = L_i,\; L_{i-1} = R_i \oplus F_{k_i}(L_i)" />!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Luby–Rackoff Theorem (1988) Round Hierarchy
                    </div>
                    <table className="data-table" style={{ marginTop: '0.25rem' }}>
                      <thead>
                        <tr>
                          <th>Rounds</th>
                          <th>Security</th>
                          <th>Why / Attack if Fewer</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="mono">1–2</td>
                          <td style={{ color: 'var(--danger)' }}>Insecure</td>
                          <td><MathFormula tex="L_1 = R_0" /> leaks half unchanged; 2-round breaks on 2 chosen inputs.</td>
                        </tr>
                        <tr>
                          <td className="mono">3</td>
                          <td style={{ color: 'var(--warn)' }}>CPA PRP</td>
                          <td>Indistinguishable under chosen-plaintext queries up to <MathFormula tex="q \ll 2^{m/2}" />.</td>
                        </tr>
                        <tr>
                          <td className="mono">4</td>
                          <td style={{ color: 'var(--ok)' }}>CCA SPRP</td>
                          <td>Resists chosen-plaintext <em>and</em> chosen-ciphertext queries (Strong PRP)!</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="research" title="From Luby–Rackoff to Format-Preserving & Wide-Block Ciphers">
                  Luby–Rackoff is not merely historical DES theory: modern <strong>Format-Preserving Encryption</strong>{' '}
                  (NIST SP 800-38G FF1/FF3-1) and wide-block disk modes like <strong>HCTR2</strong> (using an{' '}
                  <code>XCTR</code> + <code>Polyhash</code> Feistel-like structure) rely directly on Luby–Rackoff-style
                  PRF-to-SPRP reductions over arbitrary block domains.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does 3-round Luby–Rackoff fail CCA (Strong PRP)? Because an adversary can query two plaintexts{' '}
                <MathFormula tex="(L_0, R_0)" /> and <MathFormula tex="(L'_0, R_0)" /> sharing the same right half,
                receive <MathFormula tex="(L_3, R_3)" /> and <MathFormula tex="(L'_3, R'_3)" />, and construct a crafted
                decryption query <MathFormula tex="(L'_3 \oplus L_0 \oplus L'_0, \dots)" /> that cancels the 3rd round
                output! A 4th round adds an independent PRF masking <MathFormula tex="L_3" /> before decryption queries
                can exploit it.
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Construct Pseudorandom Permutations from Pseudorandom Functions',
              authors: 'Michael Luby, Charles Rackoff',
              venue: 'SIAM J. Comput.',
              year: 1988,
            },
          ],
        },
        {
          id: 'modes-bounds-check',
          title: 'Retrieval Check: Birthday Bounds & Luby–Rackoff',
          tag: 'Check · Stage 2',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="A legacy VPN still runs 64-bit 3DES-CBC with a 40 GiB session transfer before rekeying. Which statement accurately describes the cryptographic failure?"
              options={[
                {
                  id: 'a',
                  label: '3DES-CBC has a 168-bit key, so 40 GiB is completely safe until 2⁸⁴ blocks are encrypted.',
                },
                {
                  id: 'b',
                  label: 'Because n = 64 bits, 40 GiB exceeds the 2^(n/2) = 2³²-block (~32 GiB) birthday bound, causing C_i = C_j collisions that leak P_i ⊕ P_j = C_{i-1} ⊕ C_{j-1}.',
                },
                {
                  id: 'c',
                  label: '3DES uses a 3-round Luby–Rackoff Feistel network, so its key schedule repeats after 32 GiB.',
                },
                {
                  id: 'd',
                  label: 'CBC XOR chaining prevents any two ciphertext blocks from ever colliding under the same key.',
                },
              ]}
              correctId="b"
              explanation="The birthday bound depends on the block width n (64 bits), NOT the key length! By q ≈ 2^(64/2) = 2³² blocks (32 GiB), CBC ciphertext collisions C_i = C_j occur with ~39% probability and directly expose P_i ⊕ P_j = C_{i-1} ⊕ C_{j-1} (Sweet32)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Distinguish <em>key width</em> from{' '}
                <em>block width</em>. 3DES uses three 56-bit DES keys (168 bits total, ~112 bits effective security
                against meet-in-the-middle), so nobody brute-forces the key. Yet its block size is only{' '}
                <MathFormula tex="n = 64" /> bits (8 bytes). Once you encrypt{' '}
                <MathFormula tex="q \approx 2^{64/2} = 2^{32}" /> blocks (32 GiB), the birthday paradox forces repeated
                ciphertext blocks <MathFormula tex="C_i = C_j" />—which cancels <MathFormula tex="E_K" /> and leaks{' '}
                <MathFormula tex="P_i \oplus P_j = C_{i-1} \oplus C_{j-1}" /> directly (the Sweet32 attack).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cbc-ctr-chacha20-mechanisms',
      number: '2.2',
      title: 'ECB/CBC Padding Oracles, CTR Mechanics & ChaCha20 ARX vs. AES SPN',
      depth: 'mechanism',
      summary:
        'Byte-level mechanics of ECB, CBC + PKCS#7 padding oracles, parallel CTR mode, and ChaCha20 Add-Rotate-XOR quarter-rounds versus AES Substitution-Permutation Networks.',
      prerequisites: ['Section 2.1 (PRP/PRF bounds)', 'Chapter 1 (AES FIPS 197 round structure)'],
      terms: [
        'ECB (Electronic Codebook)',
        'CBC (Cipher Block Chaining)',
        'PKCS#7 Padding',
        'Vaudenay Padding Oracle',
        'CTR (Counter Mode)',
        'ChaCha20 (RFC 8439)',
        'ARX (Add-Rotate-XOR)',
        'SPN (Substitution-Permutation Network)',
      ],
      slides: [
        {
          id: 'ecb-cbc-ctr-mechanics',
          title: 'Mode Mechanics: ECB, CBC (+ PKCS#7) & Parallel CTR',
          subtitle: 'Parallelism, random-access seeking, padding rules, and why CTR turns any PRP into a stream cipher',
          tag: 'Stage 3 · Mode Internals',
          fragments: 2,
          takeaway:
            'CBC encryption is strictly serial and requires PKCS#7 padding (opening padding-oracle risk if unauthenticated), whereas CTR turns E_K into a parallel, random-access stream cipher requiring no decryption circuit and zero padding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EcbVsCbcCtrSvg />

              <Fragment index={1}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Mode</th>
                      <th>Enc / Dec Parallelism</th>
                      <th>Padding Needed?</th>
                      <th>Critical Trap</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">ECB</td>
                      <td>Enc: Parallel · Dec: Parallel</td>
                      <td>Yes (PKCS#7)</td>
                      <td style={{ color: 'var(--danger)' }}>Deterministic block equality leaks structure</td>
                    </tr>
                    <tr>
                      <td className="mono">CBC</td>
                      <td>Enc: <strong>Serial</strong> · Dec: Parallel</td>
                      <td>Yes (1–16 B PKCS#7)</td>
                      <td style={{ color: 'var(--warn)' }}>Padding oracle (IND-CCA break) + predictable IV (BEAST)</td>
                    </tr>
                    <tr>
                      <td className="mono">CTR</td>
                      <td>Enc: Parallel · Dec: Parallel + Seek</td>
                      <td><strong>No</strong> (truncate keystream)</td>
                      <td style={{ color: 'var(--danger)' }}>Nonce/counter reuse collapses to Two-Time Pad (<MathFormula tex="P_1 \oplus P_2" />)</td>
                    </tr>
                  </tbody>
                </table>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="PKCS#7 Padding Rule (RFC 5652)">
                  For a 16-byte block cipher, if the final block has <MathFormula tex="k \in \{1, \dots, 16\}" /> bytes
                  of slack, append <MathFormula tex="k" /> copies of byte value <code>k</code> (e.g.,{' '}
                  <code>0x03 0x03 0x03</code>). If the plaintext is already an exact multiple of 16 bytes, an entire dummy
                  block <code>16 × 0x10</code> must be appended so stripping padding is unambiguous.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three vertical columns of the diagram from left to right:</strong>
              </p>
              <ol>
                <li>
                  <strong>ECB (left, red):</strong> Both blocks carry <code>&quot;USER&quot;</code> and go straight into{' '}
                  <code>E_K</code> independently, producing identical outputs <code>0x9F1A</code> and{' '}
                  <code>0x9F1A</code>—an instant IND-CPA failure.
                </li>
                <li>
                  <strong>CBC (middle, blue):</strong> Notice the dashed diagonal arrow from <code>C_1</code> feeding
                  back into <code>P_2 ⊕ C_1</code>. That chaining hides repeated blocks, yet forces encryption to wait
                  for each previous block (strictly serial!) while decryption can run in parallel.
                </li>
                <li>
                  <strong>CTR (right, green):</strong> Instead of encrypting plaintext directly, CTR encrypts{' '}
                  <code>Nonce || counter</code> to generate a keystream block and XORs it with plaintext. Both
                  encryption and decryption are fully parallel (ideal for SIMD vector lanes—<em>Single Instruction,
                  Multiple Data</em>), support random-access seeking, need zero padding, and never even need the inverse
                  cipher circuit <MathFormula tex="E_K^{-1}" />!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cbc-padding-oracle-trace',
          title: 'CBC Malleability & Vaudenay Padding Oracle Attack',
          subtitle: 'Recovering every plaintext byte in ≤ 256 queries per byte when a server distinguishes bad padding from bad MAC',
          tag: 'Stage 4 · Failure Modes',
          fragments: 1,
          takeaway:
            'Because CBC decryption computes P_i = D_K(C_i) ⊕ C_{i-1}, a single bit error in C_{i-1} deterministically flips the same bit in P_i—letting an attacker brute-force 256 guesses per byte whenever padding validity leaks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Vaudenay CBC Padding Oracle Trace (Recovering Last Byte P_2[15])"
                columns={['Variable / Byte', 'State', 'Oracle Transition']}
                steps={[
                  {
                    label: '1. Intercept (C₁, C₂)',
                    summary: 'Attacker captures target block C₂ and previous block C₁ (with last byte C₁[15] = 0xA4).',
                    status: 'normal',
                    state: {
                      'Target Byte P₂[15]': 'Secret (actually 0x41 = "A")',
                      'Original C₁[15]': '0xA4',
                      'Intermediate D_K(C₂)[15]': 'P₂[15] ⊕ C₁[15] = 0xE5',
                      'Oracle Response': 'Baseline 200 OK',
                    },
                  },
                  {
                    label: '2. Probe g = 0x00..0xE3',
                    summary: 'Attacker replaces C₁[15] with guess g and submits (C₁*, C₂); last decrypted byte is D_K(C₂)[15] ⊕ g ≠ 0x01.',
                    status: 'fault',
                    state: {
                      'Target Byte P₂[15]': 'Unknown',
                      'Probed C₁*[15]': '0x42 (wrong guess)',
                      'Decrypted P₂*[15]': '0xE5 ⊕ 0x42 = 0xA7 (invalid PKCS#7)',
                      'Oracle Response': 'HTTP 400 Invalid Padding (or 10 µs faster)',
                    },
                  },
                  {
                    label: '3. Hit g = 0xE4 → 0x01',
                    summary: 'At g = 0xE4, decrypted P₂*[15] = 0xE5 ⊕ 0xE4 = 0x01 (valid 1-byte PKCS#7 padding!).',
                    status: 'ok',
                    state: {
                      'Target Byte P₂[15]': 'Solved: 0x01 ⊕ 0xE4 ⊕ 0xA4 = 0x41 ("A")!',
                      'Probed C₁*[15]': '0xE4 (Oracle says padding valid!)',
                      'Decrypted P₂*[15]': '0x01 (Valid PKCS#7)',
                      'Oracle Response': 'HTTP 401 Bad MAC / Token (Padding Valid!)',
                    },
                  },
                  {
                    label: '4. Advance to Byte 14',
                    summary: 'Fix C₁*[15] = 0xE5 ⊕ 0x02 = 0xE7 so P₂*[15] = 0x02, then brute-force C₁*[14] for 0x02 0x02.',
                    status: 'ok',
                    state: {
                      'Target Byte P₂[15]': 'Known: 0x41 ("A")',
                      'Pinned C₁*[15]': '0xE7 (forces P₂*[15] = 0x02)',
                      'Cost per 16B Block': 'At most 16 × 256 = 4,096 queries',
                      'Defense': 'Encrypt-then-MAC or AEAD (verify tag BEFORE decrypting!)',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Historical TLS Disasters: Padding Oracles, Lucky 13 & BEAST">
                  TLS 1.0–1.2 used <strong>MAC-then-Encrypt</strong> CBC, forcing servers to decrypt before checking the
                  HMAC. Even after servers returned unified alert codes, <strong>Lucky 13</strong> (AlFardan &amp;
                  Paterson 2013) extracted the padding oracle from microsecond HMAC-compression timing differences—while{' '}
                  <strong>BEAST</strong> (2011) exploited TLS 1.0&apos;s predictable chained IVs. TLS 1.3 banned CBC
                  entirely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 4-step trace above:</strong> Remember that in CBC decryption,{' '}
                <MathFormula tex="P_2 = D_K(C_2) \oplus C_1" />. Because we hold the previous ciphertext block{' '}
                <code>C_1</code> (original last byte <code>0xA4</code>), changing <code>C_1[15]</code> to our guess{' '}
                <code>g</code> flips the last decrypted byte linearly without touching <code>D_K(C_2)</code>!
              </p>
              <p>
                In <strong>Step 2</strong>, probing <code>g = 0x42</code> yields <code>0xE5 ⊕ 0x42 = 0xA7</code>—invalid
                PKCS#7 padding, so the server replies <code>400 Invalid Padding</code>. In <strong>Step 3</strong>,
                when we hit <code>g = 0xE4</code>, the server computes <code>0xE5 ⊕ 0xE4 = 0x01</code> (valid 1-byte
                padding!) and replies with a <em>different</em> error (<code>401 Bad MAC</code>). That 1-bit oracle
                solves the secret plaintext byte immediately: <code>P_2[15] = 0x01 ⊕ 0xE4 ⊕ 0xA4 = 0x41 (&quot;A&quot;)</code>.
                In <strong>Step 4</strong>, we pin byte 15 to decrypt to <code>0x02</code> and repeat leftwards—at most
                256 guesses per byte!
              </p>
            </>
          ),
          references: [
            {
              label: 'Security Flaws Induced by CBC Padding — Applications to SSL, IPSEC, WTLS',
              authors: 'Serge Vaudenay',
              venue: 'EUROCRYPT',
              year: 2002,
            },
          ],
        },
        {
          id: 'chacha20-arx-vs-aes-spn',
          title: 'ChaCha20 ARX Quarter-Rounds vs. AES SPN Architecture',
          subtitle: 'Why Bernstein’s 4×4 32-bit ARX matrix beats software AES on constant-time safety and mobile SIMD',
          tag: 'Stage 3 · Stream vs. Block SPN',
          fragments: 2,
          takeaway:
            'AES is a byte-oriented SPN (Substitution-Permutation Network) requiring hardware AES-NI for constant-time speed, whereas ChaCha20 uses pure 32-bit ARX (Add-Rotate-XOR) arithmetic that is natively constant-time and vectorizes (SIMD) on any CPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="ChaCha20 ARX Quarter-Round (RFC 8439) vs. Hardware AES-NI Round"
                filename="chacha_vs_aes.c"
                language="c"
                code={CHACHA_AES_CODE}
                steps={[
                  {
                    title: 'ChaCha20 Pure ARX Operations',
                    lines: [4, 5, 6, 7, 8, 9],
                    tag: 'Constant-Time',
                    explanation:
                      'Every ChaCha20 round executes only 32-bit modular addition (+), XOR (^), and fixed-distance bit rotations (16, 12, 8, 7)—zero table lookups, zero secret-dependent branches.',
                  },
                  {
                    title: 'Hardware AES-NI SPN Execution',
                    lines: [12, 13, 14, 15, 16, 17],
                    tag: 'AES-NI / ARMv8',
                    explanation:
                      'AES applies SubBytes (8-bit S-box in GF(2⁸)), ShiftRows, MixColumns, and AddRoundKey. In hardware (aesenc), all 4 steps execute in ~4 cycles with zero cache footprint; in naive software T-tables, cache timing leaks the key!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      ChaCha20 4×4 State Matrix (64 Bytes / Block)
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Row 0: <code>&quot;expa&quot;  &quot;nd 3&quot;  &quot;2-by&quot;  &quot;te k&quot;</code> (128-bit constant)<br />
                      Row 1: <code>Key[0]  Key[1]  Key[2]  Key[3]</code> (256-bit key)<br />
                      Row 2: <code>Key[4]  Key[5]  Key[6]  Key[7]</code> (256-bit key)<br />
                      Row 3: <code>Ctr₃₂   Nonce₀  Nonce₁  Nonce₂</code> (32b ctr + 96b nonce)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                      Runs 20 rounds (10 column + 10 diagonal), then adds original matrix (preventing inversion) to emit 64 B keystream.
                    </div>
                  </div>

                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        XChaCha20 (192-Bit Nonces via HChaCha20)
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Standard ChaCha20&apos;s 96-bit nonce still hits birthday collisions at{' '}
                        <MathFormula tex="2^{48}" /> random nonces (dangerous around <MathFormula tex="2^{32}" />).{' '}
                        <strong>XChaCha20</strong> runs HChaCha20 on the first 16 nonce bytes to derive a fresh
                        subkey, then passes the remaining 8 bytes + <code>0x00000000</code> as the ChaCha20 nonce—making
                        random 192-bit nonces virtually collision-free!
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the code and 4×4 matrix side-by-side:</strong> In <code>chacha_qr</code> (lines
                4–9), every step uses only 32-bit modular addition (<code>+</code>), XOR (<code>^</code>), and fixed
                rotations (<code>16, 12, 8, 7</code>)—the <strong>ARX</strong> (<em>Add-Rotate-XOR</em>) recipe. Because
                there are zero array lookups indexed by secrets and zero secret-dependent branches, execution time is
                constant on almost any CPU.
              </p>
              <p>
                Compare that with <code>aes128_ctr_block</code> (lines 12–17), an <strong>SPN</strong> (
                <em>Substitution-Permutation Network</em>) that relies on dedicated <strong>AES-NI</strong> silicon
                instructions (<code>_mm_aesenc_si128</code>) to run fast and constant-time. On x86-64 servers with
                AES-NI and <strong>VAES</strong> (vectorized AES-512), AES-256-GCM exceeds 10–40 GB/s per core, beating
                ChaCha20 (~2–4 GB/s on AVX2). Yet on low-power ARMv7/RISC-V IoT devices without crypto extensions,
                ChaCha20 is 3–5× faster than constant-time bit-sliced AES and eliminates all S-box cache-timing risks
                (audited in Chapter 12).
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 8439: ChaCha20 and Poly1305 for IETF Protocols',
              authors: 'Y. Nir, A. Langley',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'chacha-ctr-check',
          title: 'Retrieval Check: ChaCha20 vs. AES Modes',
          tag: 'Check · Stage 3',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Why does TLS 1.3 prioritize ChaCha20-Poly1305 on devices lacking hardware AES-NI / ARMv8 Crypto extensions?"
              options={[
                {
                  id: 'a',
                  label: 'ChaCha20 uses a 256-bit block cipher in CBC mode, eliminating the Sweet32 birthday bound.',
                },
                {
                  id: 'b',
                  label: 'ChaCha20 allows reusing the same 96-bit nonce safely across distinct messages without leaking P₁ ⊕ P₂.',
                },
                {
                  id: 'c',
                  label: 'ChaCha20 relies solely on 32-bit Add-Rotate-XOR (ARX) operations with zero secret-dependent table lookups, providing high SIMD speed and native cache-timing resistance without dedicated silicon.',
                },
                {
                  id: 'd',
                  label: 'ChaCha20 runs only 4 rounds instead of 10–14 rounds, cutting CPU instructions by 70%.',
                },
              ]}
              correctId="c"
              explanation="ChaCha20 executes 20 ARX rounds (Add, Rotate, XOR) on a 4×4 32-bit state matrix with zero S-box table lookups, avoiding L1 cache timing leaks while remaining fast on general-purpose ALU/SIMD pipelines. Like CTR, reusing its 96-bit nonce still leaks P₁ ⊕ P₂!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Eliminate the three classic misconceptions first:
                ChaCha20 is a <em>stream cipher</em> (not CBC), it runs 20 rounds (not 4), and like CTR mode, reusing a
                96-bit nonce immediately cancels the keystream and leaks <MathFormula tex="P_1 \oplus P_2" />! Its real
                advantage on CPUs without AES-NI / ARMv8 Crypto extensions is that pure 32-bit <strong>ARX</strong>{' '}
                (Add-Rotate-XOR) arithmetic runs fast in general ALU/SIMD registers with zero secret-indexed S-box
                lookups. For random nonces at massive scale, use 192-bit <strong>XChaCha20</strong> or a
                misuse-resistant AEAD (covered next in Topic 2.2).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
