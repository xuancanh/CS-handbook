import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

const ED25519_CODE = `# RFC 8032 Ed25519 (GF(2^255 - 19), order L, cofactor 8)
def ed25519_sign(sk_seed: bytes, msg: bytes) -> bytes:
    h = sha512(sk_seed)                  # 64 bytes
    a = clamp_scalar(h[:32])             # clear low 3 bits -> multiple of 8
    prefix = h[32:]                      # deterministic nonce key
    A = scalar_mult(a, B)                # 32-byte encoded public key
    r = int_le(sha512(prefix + msg)) % L # deterministic ephemeral nonce
    R = scalar_mult(r, B)
    k = int_le(sha512(enc(R) + enc(A) + msg)) % L
    S = (r + k * a) % L
    return enc(R) + enc_le32(S)          # 64-byte signature

def ed25519_verify_zip215(pk: bytes, msg: bytes, sig: bytes) -> bool:
    R, pk_pt, S = decode_pt(sig[:32]), decode_pt(pk), int_le(sig[32:])
    if S >= L or R is None or pk_pt is None:
        return False
    k = int_le(sha512(sig[:32] + pk + msg)) % L
    # Cofactored equation clears E[8] torsion uniformly across implementations
    return scalar_mult(8 * S, B) == add(scalar_mult(8, R), scalar_mult(8 * k, pk_pt))`;

const RFC6979_CODE = `# RFC 6979 Deterministic ECDSA Nonce via HMAC-DRBG(SHA-256)
def rfc6979_nonce(d: int, n: int, h1: bytes) -> int:
    V = b"\\x01" * 32
    K = b"\\x00" * 32
    bx = int_to_be32(d) + bits2octets(h1, n)
    K = hmac_sha256(K, V + b"\\x00" + bx)
    V = hmac_sha256(K, V)
    K = hmac_sha256(K, V + b"\\x01" + bx)
    V = hmac_sha256(K, V)
    while True:
        V = hmac_sha256(K, V)
        k = bits2int(V, n)
        if 1 <= k < n:
            return k
        K = hmac_sha256(K, V + b"\\x00")
        V = hmac_sha256(K, V)`;

function EcdsaVsEd25519Svg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between ECDSA over Short Weierstrass curves (modular inverse k^-1 and RNG sensitivity) and Ed25519 over Twisted Edwards curves (complete addition law, deterministic SHA-512 nonce, cofactor 8)"
    >
      {/* Left Panel: ECDSA */}
      <rect x="16" y="12" width="396" height="306" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="34" y="36" fontSize="12.5" fontWeight="700" fill="var(--warn)">
        A. ECDSA (P-256 / secp256k1 · FIPS 186-5)
      </text>
      <text x="34" y="53" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Short Weierstrass: y² ≡ x³ + ax + b (mod p), h = 1
      </text>

      <rect x="34" y="70" width="360" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="214" y="89" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Addition Law: Separate Cases
      </text>
      <text x="214" y="106" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        P + Q, P + P (tangent), P + (−P) = O require branches/completeness tricks
      </text>

      <rect x="34" y="128" width="360" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="214" y="148" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s = k⁻¹ (z + r·d) mod n
      </text>
      <text x="214" y="166" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Requires modular inverse k⁻¹; reusing or biasing k leaks d linearly!
      </text>

      <rect x="34" y="192" width="360" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="214" y="212" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Verify: R&apos; = (z·s⁻¹)G + (r·s⁻¹)Q
      </text>
      <text x="214" y="230" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Check R&apos;.x ≡ r (mod n); note (r, n − s) is also valid!
      </text>

      <rect x="34" y="256" width="360" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="214" y="275" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Mitigation: RFC 6979 HMAC-DRBG + Low-S Normalization
      </text>
      <text x="214" y="291" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Mandatory in TLS 1.3 / Bitcoin BIP-62 to stop RNG &amp; malleability bugs
      </text>

      {/* Right Panel: Ed25519 */}
      <rect x="428" y="12" width="396" height="306" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="446" y="36" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        B. Ed25519 (Edwards25519 · RFC 8032)
      </text>
      <text x="446" y="53" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Twisted Edwards: −x² + y² ≡ 1 + d·x²y² (mod 2²⁵⁵−19), h = 8
      </text>

      <rect x="446" y="70" width="360" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="626" y="89" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Addition Law: Single Complete Formula
      </text>
      <text x="626" y="106" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Uniform branch-free formula works for P + Q, P + P, and identity (0, 1)
      </text>

      <rect x="446" y="128" width="360" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="626" y="148" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        r = SHA-512(prefix ‖ M),  S = (r + k·a) mod ℓ
      </text>
      <text x="626" y="166" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Zero RNG needed at sign time; no modular inversion during signing
      </text>

      <rect x="446" y="192" width="360" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="626" y="212" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Verify: [8·S]B == [8]R + [8·k]A  (ZIP-215)
      </text>
      <text x="626" y="230" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Linear Schnorr check enables fast batch verification; reject S ≥ ℓ
      </text>

      <rect x="446" y="256" width="360" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="626" y="275" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Subtlety: Cofactor h = 8 Torsion &amp; Single-Hash Inputs
      </text>
      <text x="626" y="291" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Check canonical S &lt; ℓ and apply consistent cofactoring (ZIP-215)
      </text>
    </svg>
  );
}

export const signaturesSchnorrEcdsaTopic: Topic = {
  id: 'signatures-schnorr-ecdsa',
  number: '4.1–4.2',
  title: 'Digital Signatures: EUF-CMA, Schnorr, Ed25519 & ECDSA Nonce Collapse',
  summary:
    'Formalize EUF-CMA unforgeability, turn 3-move Schnorr sigma protocols into Ed25519 (RFC 8032), and dissect how a single repeated or biased ECDSA nonce leaks the full private key.',
  status: 'ready',
  sections: [
    {
      id: 'euf-cma-schnorr-ed25519',
      number: '4.1',
      title: 'Signatures, EUF-CMA, Schnorr & Ed25519',
      depth: 'mechanism',
      summary:
        'Why symmetric MACs cannot provide public verifiability, the EUF-CMA security game, Fiat–Shamir Schnorr signatures, and Ed25519 (RFC 8032) Twisted Edwards internals and cofactor subtleties.',
      terms: ['EUF-CMA', 'Schnorr Signature', 'Fiat–Shamir', 'Ed25519', 'RFC 8032', 'ZIP-215'],
      slides: [
        {
          id: 'mac-vs-signature-euf-cma',
          title: 'Public Verifiability & the EUF-CMA Security Game',
          subtitle: 'Why shared-secret MACs cannot convince a third party—and how EUF-CMA defines unforgeability',
          tag: 'Concept · Security Definition',
          fragments: 2,
          takeaway:
            'A digital signature separates private signing (sk) from public verification (pk) and satisfies EUF-CMA: even after adaptive queries to Sign(sk, ·), no PPT adversary can forge a valid signature on a fresh message m*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why HMAC Fails Non-Repudiation
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    In a symmetric MAC, Alice and Bob share the <em>exact same</em> key <MathFormula tex="K" />. Bob can
                    verify Alice&apos;s message, yet Bob cannot prove to Judge Carol that Alice created it—because Bob
                    could equally have computed <MathFormula tex="\text{HMAC}_K(m)" /> himself.
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Asymmetric Triple (KeyGen, Sign, Verify)
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <code>KeyGen() → (pk, sk)</code> publishes <MathFormula tex="pk" /> globally while keeping{' '}
                    <MathFormula tex="sk" /> sealed in an HSM/keyfile. Any verifier checks{' '}
                    <MathFormula tex="\text{Verify}(pk, m, \sigma) \in \{\text{true}, \text{false}\}" /> without holding
                    forging capability.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <SequenceDiagram
                  title="EUF-CMA Game (Existential Unforgeability under Chosen-Message Attack)"
                  actors={[
                    { id: 'chal', label: 'Challenger C', sublabel: 'holds (pk, sk)' },
                    { id: 'adv', label: 'Adversary A', sublabel: 'PPT Forger' },
                  ]}
                  steps={[
                    {
                      from: 'chal',
                      to: 'adv',
                      label: '1. Setup: (pk, sk) ← KeyGen(1^λ); send pk',
                      detail: 'Challenger keeps sk secret and hands public verification key pk to adversary A.',
                    },
                    {
                      from: 'adv',
                      to: 'chal',
                      label: '2. Adaptive Oracle Queries: m₁, m₂, …, m_q',
                      detail: 'A chooses arbitrary (even adversarial) messages m_i one by one based on prior responses.',
                    },
                    {
                      from: 'chal',
                      to: 'adv',
                      label: '3. Oracle Returns σ_i ← Sign(sk, m_i)',
                      detail: 'Challenger records Q = {m₁, …, m_q} and returns valid signatures σ_i.',
                      kind: 'return',
                    },
                    {
                      from: 'adv',
                      to: 'chal',
                      label: '4. Forgery Attempt: output (m*, σ*)',
                      detail: 'A wins iff Verify(pk, m*, σ*) == true AND m* ∉ Q (even if m* is gibberish!).',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <strong>Strong EUF-CMA (sEUF-CMA):</strong> Standard EUF-CMA allows an attacker to output a
                    different valid signature <MathFormula tex="\sigma' \neq \sigma_i" /> for an <em>already signed</em>{' '}
                    message <MathFormula tex="m_i" /> (malleability, e.g. ECDSA <MathFormula tex="(r, -s \bmod n)" />).
                    Strong EUF-CMA forbids even re-randomizing an existing signature—critical for blockchain tx IDs!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why &ldquo;Existential&rdquo; Unforgeability?</strong> Goldwasser, Micali, and Rivest (1988)
                chose the strongest reasonable definition: the adversary does <em>not</em> have to forge a meaningful
                contract like <code>&quot;Pay Eve $1M&quot;</code>; forging a valid signature on <em>any</em> unqueried
                bitstring <MathFormula tex="m^*" /> counts as a break. Any scheme meeting EUF-CMA is automatically safe
                against selective or universal forgeries.
              </p>
              <Callout kind="pitfall" title="Signature Malleability in Bitcoin (Mt. Gox / BIP-62)">
                ECDSA signatures have a trivial mathematical twin: if <MathFormula tex="(r, s)" /> verifies, then{' '}
                <MathFormula tex="(r, n - s \bmod n)" /> also verifies for the exact same message! Before SegWit and
                BIP-62 low-<code>s</code> canonicalization, relays could flip <code>s</code> to mutate transaction
                hashes while keeping transactions valid.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Digital Signature Scheme Secure Against Adaptive Chosen-Message Attacks',
              authors: 'Goldwasser, S., Micali, S., & Rivest, R. L.',
              venue: 'SIAM Journal on Computing',
              year: 1988,
            },
          ],
        },
        {
          id: 'schnorr-sigma-to-fiat-shamir',
          title: 'From Schnorr Identification to Fiat–Shamir Signatures',
          subtitle: 'Sigma (Σ) 3-move protocols (Commit → Challenge → Response) collapsed into a non-interactive hash',
          tag: 'Mechanism · Σ-Protocol → Signature',
          fragments: 1,
          takeaway:
            'Schnorr identification is a 3-move Sigma (Σ) proof of knowledge of d; replacing the verifier challenge c with H(R ‖ Q ‖ m) via Fiat–Shamir yields a compact EUF-CMA signature in the Random Oracle Model.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Schnorr 3-Move Sigma (Σ) Protocol → Fiat–Shamir"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Key Setup in Prime-Order Group ⟨G⟩ of Order n',
                    tex: 'd \\xleftarrow{\\$} \\mathbb{Z}_n^*, \\quad Q = [d]G',
                    note: 'Signer holds secret scalar d; public key Q is a point on the curve. Recovering d from Q is the Elliptic Curve Discrete Log Problem (ECDLP).',
                  },
                  {
                    label: '2. Commit Random Nonce & Receive Challenge',
                    tex: 'r \\xleftarrow{\\$} \\mathbb{Z}_n^*, \\; R = [r]G \\quad \\longrightarrow \\quad c = H(R \\parallel Q \\parallel m) \\bmod n',
                    note: 'In interactive Schnorr ID, the verifier picks random c. Under Fiat–Shamir (1986), the signer computes c deterministically from commitment R, public key Q, and message m.',
                  },
                  {
                    label: '3. Compute Linear Response s (No Inversion!)',
                    tex: 's = r + c \\cdot d \\pmod n, \\quad \\sigma = (R, s)',
                    note: 'Notice r masks d additively like a one-time pad mod n. Unlike ECDSA, signing requires zero modular inversion.',
                  },
                  {
                    label: '4. Algebraic Verification Check',
                    tex: '[s]G \\stackrel{?}{=} R + [c]Q \\iff [r + cd]G = [r]G + [c]([d]G)',
                    note: 'Verifying checks a single multi-scalar multiplication. Special soundness guarantees two transcripts with the same R and c₁ ≠ c₂ reveal d = (s₁ − s₂)(c₁ − c₂)⁻¹.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Every Input in H(R ‖ Q ‖ m) Matters
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Why hash R?</strong> If <MathFormula tex="c" /> omitted <MathFormula tex="R" />, an
                        attacker could pick <MathFormula tex="s, c" /> first and solve{' '}
                        <MathFormula tex="R = [s]G - [c]Q" /> backward!
                      </div>
                      <div>
                        <strong>Why hash Q?</strong> Binding <MathFormula tex="Q" /> prevents key-substitution
                        (related-key) attacks where an attacker crafts a rogue public key{' '}
                        <MathFormula tex="Q'" /> for an already-captured signature <MathFormula tex="(R, s)" />.
                      </div>
                      <div>
                        <strong>Multi-signature linearity:</strong> Because{' '}
                        <MathFormula tex="s = r + c d" /> is linear in <MathFormula tex="d" />, Schnorr cleanly
                        supports <strong>MuSig2</strong> key aggregation and threshold signing!
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Rewinding & Forking Lemma Intuition">
                    In the Random Oracle Model (Pointcheval–Stern 1996), if a forger breaks Schnorr, an extractor can
                    rewind the forger to the oracle query for <MathFormula tex="R" /> and supply a fresh hash{' '}
                    <MathFormula tex="c' \neq c" />, extracting <MathFormula tex="d = (s - s')(c - c')^{-1} \bmod n" />{' '}
                    to break ECDLP!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why wasn&apos;t Schnorr standardized before ECDSA?</strong> Claus-Peter Schnorr patented the
                Schnorr signature algorithm in 1990 (U.S. Patent 4,995,082), which pushed NIST and ANSI in the 1990s to
                adopt DSA/ECDSA instead. After the patent expired in 2008, Bernstein et al. designed{' '}
                <strong>Ed25519</strong> (2011) and Bitcoin adopted <strong>BIP-340 Schnorr</strong> over secp256k1
                (Taproot, 2021).
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Signature Generation by Smart Cards',
              authors: 'Schnorr, C. P.',
              venue: 'Journal of Cryptology',
              year: 1991,
            },
            {
              label: 'Security Proofs for Signature Schemes',
              authors: 'Pointcheval, D. & Stern, J.',
              venue: 'EUROCRYPT',
              year: 1996,
            },
          ],
        },
        {
          id: 'ed25519-rfc8032-zip215',
          title: 'Ed25519 (RFC 8032): Twisted Edwards, Deterministic Nonces & ZIP-215',
          subtitle: 'Complete curve arithmetic, SHA-512 nonce derivation, batch verification, and Zcash Improvement Proposal 215 (ZIP-215)',
          tag: 'Internals · RFC 8032',
          fragments: 1,
          takeaway:
            'Ed25519 eliminates RNG failures via deterministic SHA-512(prefix ‖ m) nonces and branch-free Twisted Edwards addition, but cofactor h = 8 requires explicit canonicalization (ZIP-215) to avoid consensus splits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EcdsaVsEd25519Svg />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Ed25519 Sign & Cofactored Verification (RFC 8032 / ZIP-215)"
                  filename="ed25519_rfc8032.py"
                  language="python"
                  code={ED25519_CODE}
                  steps={[
                    {
                      title: 'Derive Clamped Scalar & Nonce Prefix',
                      lines: [3, 4, 5, 6],
                      tag: 'Keygen',
                      explanation:
                        'SHA-512 expands the 32-byte seed into 64 bytes: the lower half is clamped (clearing the lowest 3 bits so scalar a is a multiple of cofactor h = 8) to produce A = [a]B; the upper 32 bytes become the secret nonce prefix.',
                    },
                    {
                      title: 'Deterministic Nonce Without Any RNG',
                      lines: [7, 8],
                      tag: 'Deterministic r',
                      explanation:
                        'Nonce r = SHA-512(prefix || msg) mod L depends solely on the secret prefix and message. Signing the same message twice outputs the identical (R, S), preventing nonce reuse leaks across distinct messages.',
                    },
                    {
                      title: 'Schnorr Equation mod L (No Inversion)',
                      lines: [9, 10, 11],
                      tag: 'Sign',
                      explanation:
                        'Challenge k = SHA-512(enc(R) || enc(A) || msg) mod L binds R, public key A, and msg. Response S = (r + k*a) mod L yields a fixed 64-byte signature.',
                    },
                    {
                      title: 'Cofactor h = 8 & ZIP-215 Consensus Hygiene',
                      lines: [13, 14, 15, 16, 17, 18, 19],
                      tag: 'ZIP-215',
                      explanation:
                        'Edwards25519 has order 8*L (an 8-element torsion subgroup E[8]). Uncofactored [S]B == R + [k]A and cofactored [8*S]B == [8]R + [8*k]A disagree on torsion components! Zcash Improvement Proposal 215 (ZIP-215) standardizes cofactored checks and strict S < L so distributed nodes never split.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Batch Verification Speedup:</strong> To verify <MathFormula tex="m" /> Ed25519 signatures at
                once, pick random 128-bit scalars <MathFormula tex="z_1, \dots, z_m" /> and check one combined equation:{' '}
                <MathFormula tex="[8 \sum z_i S_i]B \stackrel{?}{=} \sum [8 z_i]R_i + \sum [8 z_i k_i]A_i" />. Using
                Straus/Pippenger multi-scalar multiplication, batch verification is ~2–3× faster than individual checks.
                Random <MathFormula tex="z_i" /> prevents an attacker from crafting cancelling invalid signatures!
              </p>
              <Callout kind="production" title="Ed25519ph vs Pure Ed25519 &amp; Small-Subgroup Pitfalls">
                Always reject signatures with <MathFormula tex="S \ge \ell" /> (preventing{' '}
                <MathFormula tex="S + \ell" /> malleability) and decide explicitly whether single and batch verifiers
                both use cofactored <code>[8]</code> verification (ZIP-215). Never mix uncofactored single-verify with
                cofactored batch-verify in a blockchain or consensus engine!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA)',
              authors: 'Josefsson, S. & Liusvaara, I.',
              venue: 'IETF',
              year: 2017,
            },
            {
              label: 'ZIP-215: Explicitly Defining and Modifying Ed25519 Validation Rules',
              authors: 'de Valence, H.',
              venue: 'Zcash Improvement Proposal',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-signatures-schnorr-ed25519',
          title: 'Diagnostic Check: EUF-CMA, Fiat–Shamir & Ed25519 Cofactors',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1',
          takeaway:
            'Omitting R or pk from Fiat–Shamir breaks soundness/key binding, and mismatched cofactor [8] checks cause single-vs-batch validation splits.',
          visual: (
            <CheckQuestion
              scenario="A protocol team implements a custom Ed25519 library where single-signature Verify() checks [S]B == R + [k]A without clearing torsion, while batch_verify() multiplies by cofactor 8, and a teammate proposes dropping enc(A) from the SHA-512 challenge hash k to save 32 bytes of hashing."
              prompt="Which pair of security and consensus bugs does this implementation introduce?"
              options={[
                {
                  id: 'a',
                  label: 'Single verify runs slower without [8]; dropping enc(A) leaks the nonce prefix immediately',
                  detail: 'Scalar multiplication by 8 reduces latency; prefix leaks from SHA-512.',
                },
                {
                  id: 'b',
                  label: 'Torsion signatures diverge between single/batch verify; dropping enc(A) allows key-substitution',
                  detail: 'Small-order E[8] components split nodes; unbound A permits rogue public keys.',
                },
                {
                  id: 'c',
                  label: 'Batch verify breaks EUF-CMA by omitting z_i; dropping enc(A) enables ECDSA low-S malleability',
                  detail: 'Cofactoring removes randomizers; Ed25519 uses mod n inversion in signing.',
                },
                {
                  id: 'd',
                  label: 'Single verify rejects valid clamped keys; dropping enc(A) breaks deterministic nonce reuse safety',
                  detail: 'Clamped keys lack order L; challenge k controls the ephemeral r calculation.',
                },
              ]}
              correctId="b"
              explanation="If single verification checks [S]B == R + [k]A while batch verification multiplies by 8, an adversary can add an order-8 torsion point to R or A so the batch check passes while single verify fails (breaking consensus). Meanwhile, omitting enc(A) from the Fiat–Shamir challenge k breaks public-key binding, allowing key-substitution attacks."
            />
          ),
          notes: (
            <>
              <p>
                In 2020, this exact single-vs-batch cofactor discrepancy was highlighted by the Zcash / Tendermint /
                Ed25519 ecosystem audit (leading to <strong>ZIP-215</strong> and <code>ed25519-consensus</code> in Rust).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ecdsa-nonce-collapse',
      number: '4.2',
      title: 'ECDSA & Catastrophic Nonce Failures',
      depth: 'internals',
      summary:
        'ECDSA signing and verification math, algebraic private-key extraction from a single repeated nonce (Sony PS3, Android Bitcoin theft), lattice attacks on biased nonces, and RFC 6979 deterministic HMAC-DRBG.',
      terms: ['ECDSA', 'Nonce Reuse', 'Sony PS3', 'RFC 6979', 'Hidden Number Problem'],
      slides: [
        {
          id: 'ecdsa-anatomy-derivation',
          title: 'ECDSA Anatomy: Why Nonce k Is a Secret Ephemeral Key',
          subtitle: 'FIPS 186-5 signing and verification equations—and the lethal difference between k and an AEAD IV',
          tag: 'Mechanism · FIPS 186-5',
          fragments: 1,
          takeaway:
            'ECDSA computes s = k⁻¹(z + r·d) mod n; unlike a public CTR IV, the ephemeral scalar k shares an algebraic equation with private key d and must never be leaked, repeated, or biased.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="ECDSA Sign & Verify over Subgroup ⟨G⟩ of Order n"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Keypair & Message Digest',
                    tex: 'd \\xleftarrow{\\$} [1, n-1], \\; Q = [d]G, \\quad z = \\text{trunc}_n(H(m))',
                    note: 'Private key d is a 256-bit scalar (e.g., on P-256 or secp256k1). z is the hash truncated to the bit length of group order n.',
                  },
                  {
                    label: '2. Ephemeral Point R & Signature (r, s)',
                    tex: 'k \\xleftarrow{\\$} [1, n-1], \\; R = [k]G = (x_R, y_R), \\; r = x_R \\bmod n',
                    note: 'Only the x-coordinate r is transmitted! Retry if r = 0.',
                  },
                  {
                    label: '3. Solve Linear Equation for s',
                    tex: 's = k^{-1}(z + r \\cdot d) \\pmod n',
                    note: 'Retry if s = 0. Notice: one equation with TWO unknowns (k, d)—revealing k immediately reveals d = r⁻¹(k·s − z) mod n!',
                  },
                  {
                    label: '4. Verification Reconstructs R without k or d',
                    tex: 'w = s^{-1}, \\; u_1 = z w, \\; u_2 = r w \\implies R\' = [u_1]G + [u_2]Q',
                    note: 'Since [u1]G + [u2]Q = [s⁻¹(z + r·d)]G = [k]G = R, verifier accepts iff R\' ≠ O and R\'.x ≡ r (mod n).',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why &ldquo;Unique-ish&rdquo; or Leaked Nonces Are Fatal
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>If k itself leaks once:</strong> A single signature leaks{' '}
                        <MathFormula tex="d = r^{-1}(k s - z) \bmod n" /> instantly.
                      </div>
                      <div>
                        <strong>If k is repeated twice:</strong> Even if <MathFormula tex="k" /> stays secret,{' '}
                        <MathFormula tex="r_1 = r_2" /> signals publicly that <MathFormula tex="k_1 = k_2" />, giving
                        2 equations in 2 unknowns!
                      </div>
                      <div>
                        <strong>If even 4–8 MSBs of k leak:</strong> Across ~50–100 signatures, the{' '}
                        <strong>Hidden Number Problem</strong> reduces to lattice shortest-vector via LLL/BKZ lattice
                        basis reduction and recovers <MathFormula tex="d" />!
                      </div>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Never Reduce k via modulo from a Small RNG">
                    Computing <code>k = rand_256() % n</code> on a curve where <MathFormula tex="n" /> is not close to{' '}
                    <MathFormula tex="2^{256}" /> (or using a 128-bit RNG!) introduces modular bias—which LLL lattice
                    basis reduction turns into full key recovery. Use rejection sampling or RFC 6979.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Check the Contrast with Schnorr:</strong> Notice that Schnorr signatures have the{' '}
                <em>exact same</em> nonce-reuse risk (<MathFormula tex="s_1 - s_2 = (c_1 - c_2)d" /> if{' '}
                <MathFormula tex="r_1 = r_2" />). That is why both Ed25519 (RFC 8032) and deterministic ECDSA (RFC 6979)
                derive the nonce deterministically from the secret key and message rather than trusting a runtime PRNG!
              </p>
            </>
          ),
          references: [
            {
              label: 'FIPS 186-5: Digital Signature Standard (DSS)',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication 186-5',
              year: 2023,
            },
          ],
        },
        {
          id: 'ecdsa-k-reuse-and-incidents',
          title: 'Algebraic Collapse: How k₁ = k₂ Reveals Private Key d',
          subtitle: 'Two signatures, identical r, and Sony PS3 (2010) + Android SecureRandom Bitcoin thefts (2013)',
          tag: 'Internals · Cryptanalysis',
          fragments: 1,
          takeaway:
            'Two ECDSA signatures sharing the same r expose k = (z₁ − z₂)(s₁ − s₂)⁻¹ mod n and the full private key d = (s₂z₁ − s₁z₂)(r(s₁ − s₂))⁻¹ mod n in O(1) modular arithmetic.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Exact Key Extraction from One Repeated ECDSA Nonce"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Observe Shared r Across Two Messages z₁ ≠ z₂',
                    tex: 'r_1 = r_2 = ([k]G)_x \\bmod n \\implies k_1 = k_2 = k',
                    note: 'The attacker monitors public signatures (e.g., on-chain transactions or firmware headers) and spots identical r values.',
                  },
                  {
                    label: '2. Multiply Both Signing Equations by k',
                    tex: 'k s_1 \\equiv z_1 + r d \\pmod n, \\quad k s_2 \\equiv z_2 + r d \\pmod n',
                    note: 'Moving k to the left turns both equations into simple linear equations in unknowns k and d.',
                  },
                  {
                    label: '3. Subtract to Eliminate d & Recover k',
                    tex: 'k(s_1 - s_2) \\equiv z_1 - z_2 \\implies k \\equiv (z_1 - z_2)(s_1 - s_2)^{-1} \\pmod n',
                    note: 'Since n is prime and s₁ ≠ s₂ (because z₁ ≠ z₂), (s₁ − s₂)⁻¹ exists modulo n.',
                  },
                  {
                    label: '4. Substitute k to Extract Full Private Key d',
                    tex: 'd \\equiv \\frac{s_1 k - z_1}{r} \\equiv (s_2 z_1 - s_1 z_2)\\bigl(r(s_1 - s_2)\\bigr)^{-1} \\pmod n',
                    note: 'Check sign order carefully: (s₂z₁ − s₁z₂) / (r(s₁ − s₂)) yields +d mod n directly!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Sony PlayStation 3 ECDSA Collapse (2010)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At 27C3, <strong>fail0verflow</strong> showed Sony signed PS3 firmware modules with ECDSA using a{' '}
                      <em>hardcoded constant</em> <MathFormula tex="k" /> (zero randomness!). Comparing two firmware
                      signatures yielded Sony&apos;s root ECDSA signing key instantly, allowing anyone to sign custom
                      code as official Sony firmware.
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Android SecureRandom Bitcoin Theft (2013) &amp; Minerva (2019)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In 2013, an Android Java <code>SecureRandom</code> initialization bug caused wallet apps to emit
                      duplicate <MathFormula tex="r" /> values; automated bots scanned the Bitcoin ledger and swept funds
                      within minutes. Later, <strong>Minerva</strong> (CVE-2019-1547 / TPM-FAIL) extracted keys via
                      timing leaks on the bit-length of <MathFormula tex="k" />!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>What if a signer reuses k across two different curves or protocols?</strong> Even if{' '}
                <code>m₁ = m₂</code>, if one system signs raw <code>H(m)</code> and another signs a domain-separated
                digest <code>H(prefix || m)</code> using the same RNG state (e.g., VM snapshot rollback!),{' '}
                <MathFormula tex="z_1 \neq z_2" /> while <MathFormula tex="k_1 = k_2" />, leaking <MathFormula tex="d" />{' '}
                just the same!
              </p>
            </>
          ),
          references: [
            {
              label: 'Console Hacking 2010: PS3 Epic Fail (27C3)',
              authors: 'fail0verflow (bushing, marcan, sven, segher)',
              venue: '27th Chaos Communication Congress',
              year: 2010,
            },
            {
              label: 'Minerva: The Curse of ECDSA Nonces',
              authors: 'Jancar, J., Sedlacek, V., Svenda, P., & Sys, M.',
              venue: 'IACR TCHES',
              year: 2020,
            },
          ],
        },
        {
          id: 'rfc6979-deterministic-ecdsa',
          title: 'RFC 6979 Deterministic Nonces & Hedged Signing',
          subtitle: 'Replacing fragile runtime entropy with HMAC-DRBG(d, H(m))—and defending against fault attacks',
          tag: 'Internals · RFC 6979',
          fragments: 1,
          takeaway:
            'RFC 6979 derives ECDSA nonces deterministically from (d, H(m)) via HMAC-DRBG, defeating VM rollback and bad RNGs; production signers can further hedge with auxiliary OS randomness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="RFC 6979 Deterministic Nonce Generation (HMAC-DRBG)"
                filename="rfc6979_drbg.py"
                language="python"
                code={RFC6979_CODE}
                steps={[
                  {
                    title: 'Initialize DRBG State V and Key K',
                    lines: [3, 4, 5],
                    tag: 'Seed Input',
                    explanation:
                      'State starts at V = 0x01..01, K = 0x00..00. Private scalar d and message hash h1 (reduced mod n) are concatenated into a deterministic seed bx.',
                  },
                  {
                    title: 'Two-Round HMAC-DRBG Instantiation',
                    lines: [6, 7, 8, 9],
                    tag: 'Mix (d, h1)',
                    explanation:
                      'Mixing bx twice with separators 0x00 and 0x01 seeds K and V pseudo-randomly as a PRF of (d, H(m))—never leaking d and never colliding across distinct messages.',
                  },
                  {
                    title: 'Rejection Sampling Without Modulo Bias',
                    lines: [10, 11, 12, 13, 14, 15, 16],
                    tag: 'Unbiased k',
                    explanation:
                      'Candidate k = bits2int(V, n) is accepted ONLY if 1 <= k < n (never k % n!). On the rare chance k >= n or r == 0, the DRBG advances cleanly and retries.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Deterministic vs. Hedged Signing Against Fault Attacks">
                  Pure deterministic signing (RFC 6979 / Ed25519) is vulnerable if an attacker with physical access
                  injects a transient hardware fault (voltage glitch) during the <em>second</em> signing of the same
                  message <MathFormula tex="m" />—producing two different signatures with the <em>same</em>{' '}
                  <MathFormula tex="k" />! Modern libraries (e.g., Signal XEdDSA, BIP-340, OpenSSL hedged ECDSA) mix
                  fresh OS entropy alongside <MathFormula tex="d" /> and <MathFormula tex="m" />:{' '}
                  <MathFormula tex="k = \text{HMAC-DRBG}(d, \text{aux\_rand} \parallel H(m))" />, getting the best of
                  both worlds.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Notice why VM Snapshots Break Random ECDSA:</strong> If a cloud VM or hardware enclave rolls back
                to a saved snapshot with identical PRNG state and signs two different requests, pure random ECDSA
                reuses <MathFormula tex="k" /> and loses <MathFormula tex="d" />. RFC 6979 and hedged signing remain
                completely immune because distinct messages always perturb the HMAC-DRBG input.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 6979: Deterministic Usage of the Digital Signature Algorithm (DSA) and ECDSA',
              authors: 'Pornin, T.',
              venue: 'IETF',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-ecdsa-nonce-collapse',
          title: 'Diagnostic Check: ECDSA Nonce Reuse & RFC 6979',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2',
          takeaway:
            'Two distinct messages signed with the same ECDSA nonce produce identical r values, leaking k and d directly—even if k itself was kept secret.',
          visual: (
            <CheckQuestion
              scenario="An audit of an embedded IoT bootloader reveals two signed OTA firmware headers (z1 != z2) whose ECDSA signatures share the exact same r value, though the bootloader claims its RNG never exports k."
              prompt="What is the exact security status of the embedded device's ECDSA private signing key d?"
              options={[
                {
                  id: 'a',
                  label: 'Key d stays safe because k was never exported and ECDSA hides d behind ECDLP',
                  detail: 'Without k on the wire, solving s = k^-1(z + r*d) still requires discrete log.',
                },
                {
                  id: 'b',
                  label: 'Only the shared nonce k leaks, while recovering d still needs a lattice attack',
                  detail: 'Subtracting equations eliminates d completely so a third signature is required.',
                },
                {
                  id: 'c',
                  label: 'Key d leaks only if the signer used RFC 6979 rather than a hardware RNG seed',
                  detail: 'HMAC-DRBG outputs identical r across distinct message hashes by specification.',
                },
                {
                  id: 'd',
                  label: 'Identical r across z1 != z2 proves k1 = k2 and exposes both k and d directly',
                  detail: 'Linear elimination over mod n solves k first and then extracts private key d.',
                },
              ]}
              correctId="d"
              explanation="Because r = ([k]G).x mod n depends solely on k, seeing identical r across two distinct message digests z1 != z2 proves k1 = k2. Subtracting k*s1 and k*s2 eliminates d to give k = (z1 - z2)(s1 - s2)^-1 mod n, which immediately yields the private key d = (s2*z1 - s1*z2)(r*(s1 - s2))^-1 mod n."
            />
          ),
          notes: (
            <>
              <p>
                In the next section, we connect signatures to real-world identity via X.509 PKI and Certificate
                Transparency—and then run the interactive{' '}
                <code>EcdsaNonceAndPkiLab</code> to extract a live 256-bit secp256k1 private key step by step!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
