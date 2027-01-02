import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const ED25519_CODE = `# RFC 8032 Ed25519 (GF(2^255 - 19), prime order L, cofactor h = 8)
def ed25519_sign(sk_seed: bytes, msg: bytes) -> bytes:
    h = sha512(sk_seed)                  # 64-byte expansion of 32-byte seed
    a = clamp_scalar(h[:32])             # clear low 3 bits -> multiple of 8
    prefix = h[32:]                      # secret deterministic nonce key
    A = scalar_mult(a, B)                # 32-byte encoded public key
    r = int_le(sha512(prefix + msg)) % L # deterministic ephemeral nonce
    R = scalar_mult(r, B)
    k = int_le(sha512(enc(R) + enc(A) + msg)) % L
    S = (r + k * a) % L
    return enc(R) + enc_le32(S)          # fixed 64-byte signature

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
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between ECDSA over Short Weierstrass curves (modular inverse k^-1 and RNG sensitivity) and Ed25519 over Twisted Edwards curves (complete addition law, deterministic SHA-512 nonce, cofactor 8)"
    >
      {/* Left Panel: ECDSA */}
      <rect x="16" y="12" width="396" height="314" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="34" y="37" fontSize="12" fontWeight="700" fill="var(--warn)">
        A. ECDSA (P-256 / secp256k1 · FIPS 186-5)
      </text>
      <text x="34" y="54" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Short Weierstrass: y² ≡ x³ + ax + b (mod p), h = 1
      </text>

      <rect x="34" y="70" width="360" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="214" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Addition Law: Separate Cases
      </text>
      <text x="214" y="107" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        P+Q, P+P (tangent), and P+(−P)=O need special branches
      </text>

      <rect x="34" y="130" width="360" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="214" y="151" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s = k⁻¹ (z + r·d) mod n
      </text>
      <text x="214" y="169" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Needs inverse k⁻¹; repeating or biasing k leaks d linearly
      </text>

      <rect x="34" y="194" width="360" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="214" y="215" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Verify: R&apos; = (z·s⁻¹)G + (r·s⁻¹)Q
      </text>
      <text x="214" y="233" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Check R&apos;.x ≡ r (mod n); note (r, n − s) also verifies!
      </text>

      <rect x="34" y="258" width="360" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="214" y="278" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="var(--warn)">
        Fix: RFC 6979 HMAC-DRBG + Low-S Canonical Form
      </text>
      <text x="214" y="295" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Stops weak-RNG leaks and BIP-62 signature malleability
      </text>

      {/* Right Panel: Ed25519 */}
      <rect x="428" y="12" width="396" height="314" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="446" y="37" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Ed25519 (Edwards25519 · RFC 8032)
      </text>
      <text x="446" y="54" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Twisted Edwards: −x² + y² ≡ 1 + d·x²y² (mod 2²⁵⁵−19), h=8
      </text>

      <rect x="446" y="70" width="360" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="626" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Addition Law: Single Complete Formula
      </text>
      <text x="626" y="107" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        One branch-free rule handles P+Q, P+P, and identity (0, 1)
      </text>

      <rect x="446" y="130" width="360" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="626" y="151" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        r = SHA-512(prefix ‖ M),  S = (r + k·a) mod ℓ
      </text>
      <text x="626" y="169" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        No sign-time RNG needed; no modular inversion to sign
      </text>

      <rect x="446" y="194" width="360" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="626" y="215" textAnchor="middle" fontSize="10.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Verify: [8·S]B == [8]R + [8·k]A  (ZIP-215)
      </text>
      <text x="626" y="233" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Linear check enables fast batching; always reject S ≥ ℓ
      </text>

      <rect x="446" y="258" width="360" height="50" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="626" y="278" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="var(--teal)">
        Subtlety: Cofactor h = 8 Torsion Subgroup E[8]
      </text>
      <text x="626" y="295" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Use strict S &lt; ℓ and uniform [8] cofactoring (ZIP-215)
      </text>
    </svg>
  );
}

export const signaturesSchnorrEcdsaTopic: Topic = {
  id: 'signatures-schnorr-ecdsa',
  number: '5.1–5.2',
  title: 'Digital Signatures: EUF-CMA, Schnorr, Ed25519 & ECDSA Nonce Collapse',
  summary:
    'Formalize EUF-CMA unforgeability, walk concrete tiny-prime Schnorr and ECDSA traces, turn 3-move Schnorr sigma protocols into Ed25519 (RFC 8032), and dissect how a single repeated or biased ECDSA nonce leaks the full private key.',
  status: 'ready',
  sections: [
    {
      id: 'euf-cma-schnorr-ed25519',
      number: '5.1',
      title: 'Signatures, EUF-CMA, Schnorr & Ed25519',
      depth: 'mechanism',
      summary:
        'Why symmetric MACs cannot provide public verifiability, the EUF-CMA security game, a tiny-prime Schnorr worked trace, Fiat–Shamir Schnorr signatures, and Ed25519 (RFC 8032) Twisted Edwards internals and cofactor subtleties.',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Plain-English Analogy:</strong> Think of a <em>rubber stamp</em> shared by Alice and Bob
                  versus a <em>unique handwritten signature</em> locked inside Alice&apos;s safe. Anyone can inspect the
                  signature to recognize it as Alice&apos;s, yet nobody else can reproduce it—even after seeing dozens of
                  past signed letters.
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why HMAC Fails Non-Repudiation
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A <strong>Message Authentication Code (MAC)</strong>—such as{' '}
                    <strong>HMAC</strong> (Hash-based MAC)—uses the <em>same</em> shared secret key{' '}
                    <MathFormula tex="K" /> to tag and verify. Bob can verify Alice&apos;s message, yet Bob cannot prove
                    to Judge Carol that Alice wrote it, because Bob could equally have computed{' '}
                    <MathFormula tex="\text{HMAC}_K(m)" /> himself.
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Asymmetric Triple (KeyGen, Sign, Verify)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>KeyGen() → (pk, sk)</code> publishes verification key <MathFormula tex="pk" /> globally while
                    keeping signing key <MathFormula tex="sk" /> locked in a{' '}
                    <strong>Hardware Security Module (HSM)</strong> or keyfile. Anyone can run{' '}
                    <MathFormula tex="\text{Verify}(pk, m, \sigma)" /> without gaining the ability to forge.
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
                      detail: 'Challenger keeps sk secret and hands public verification key pk to adversary A. λ sets the security level (e.g., 128 bits).',
                    },
                    {
                      from: 'adv',
                      to: 'chal',
                      label: '2. Adaptive Oracle Queries: m₁, m₂, …, m_q',
                      detail: 'A chooses arbitrary messages m_i one by one—each choice can depend on earlier signatures ("adaptive").',
                    },
                    {
                      from: 'chal',
                      to: 'adv',
                      label: '3. Oracle Returns σ_i ← Sign(sk, m_i)',
                      detail: 'Challenger records every queried message in Q = {m₁, …, m_q} and returns valid signatures σ_i.',
                      kind: 'return',
                    },
                    {
                      from: 'adv',
                      to: 'chal',
                      label: '4. Forgery Attempt: output (m*, σ*)',
                      detail: 'A wins iff Verify(pk, m*, σ*) == true AND m* ∉ Q—even if m* is random gibberish!',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.58rem 0.85rem' }}>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Key Terms:</strong> <strong>PPT</strong> (<em>Probabilistic Polynomial-Time</em>) means a
                    realistic attacker who can flip coins and run in polynomial time (not brute-forcing 2²⁵⁶ keys).{' '}
                    <strong>Strong EUF-CMA (sEUF-CMA / SUF-CMA)</strong> goes one step further than EUF-CMA: it also
                    forbids outputting a tweaked signature <MathFormula tex="\sigma' \neq \sigma_i" /> for an{' '}
                    <em>already signed</em> message <MathFormula tex="m_i" /> (malleability, such as flipping{' '}
                    <MathFormula tex="s" /> to <MathFormula tex="n - s \bmod n" /> in{' '}
                    <strong>ECDSA</strong>, the Elliptic Curve Digital Signature Algorithm).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start at the top teal callout to lock in the intuition: a symmetric <strong>HMAC</strong> is like a
                shared rubber stamp—if both Alice and Bob own the stamp, a judge can never tell which one stamped the
                receipt. That missing property is called <strong>non-repudiation</strong> (public verifiability).
              </p>
              <p>
                Now compare the two cards directly beneath it. On the left, HMAC uses one shared key <MathFormula tex="K" />.
                On the right, a digital signature splits power into two separate keys: a private signing key{' '}
                <MathFormula tex="sk" /> (often sealed inside a tamper-resistant chip called an <strong>HSM</strong>)
                and a public verification key <MathFormula tex="pk" /> that anyone can download.
              </p>
              <p>
                Next, walk the four arrows of the <strong>EUF-CMA</strong> sequence diagram. Step 1 gives the attacker{' '}
                <MathFormula tex="A" /> the public key <MathFormula tex="pk" /> (never <MathFormula tex="sk" />). Steps 2
                and 3 let <MathFormula tex="A" /> behave like an adaptive interrogator—submitting any messages{' '}
                <MathFormula tex="m_1, m_2, \dots, m_q" /> and receiving real signatures <MathFormula tex="\sigma_i" />.
                Step 4 defines what counts as breaking the scheme: <MathFormula tex="A" /> wins if it produces a valid
                pair <MathFormula tex="(m^*, \sigma^*)" /> for <em>any</em> message <MathFormula tex="m^* \notin Q" />
                —even meaningless random bits (&ldquo;existential&rdquo; forgery). If a scheme blocks even gibberish
                forgeries, it automatically blocks forged bank transfers and software updates.
              </p>
              <p>
                Finally, read the bottom purple card on <strong>Strong EUF-CMA (sEUF-CMA)</strong>. Standard EUF-CMA
                only forbids new messages; it does not stop an attacker from cosmetically modifying an existing
                signature on an already-seen message. Whenever a system hashes the signature bytes into a unique
                identifier (like a transaction ID), that malleability lets attackers rewrite IDs in transit.
              </p>
              <Callout kind="pitfall" title="Signature Malleability in Bitcoin (Mt. Gox / BIP-62)">
                In ECDSA, if <MathFormula tex="(r, s)" /> verifies on a curve of order <MathFormula tex="n" />, its
                mirror image <MathFormula tex="(r, n - s \bmod n)" /> also verifies for the exact same message! Before
                SegWit and <strong>BIP-62</strong> (Bitcoin Improvement Proposal 62) required canonical low-
                <code>s</code> signatures, relays could flip <code>s</code> to mutate transaction hashes while keeping
                transactions valid.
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
          id: 'tiny-schnorr-worked-trace',
          title: 'Worked Toy Example: Schnorr Signatures with Small Numbers',
          subtitle: 'Hand-verify KeyGen, Sign, and Verify on prime p = 23 before jumping to elliptic curves',
          tag: 'Worked Trace · Intuition First',
          takeaway:
            'In Schnorr, random nonce r masks secret key d inside s = (r + c·d) mod q; anyone can verify gˢ ≡ R · yᶜ (mod p) without learning r or d, yet changing the message breaks the equality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Arithmetic Setup (self-contained):</strong> Modular arithmetic <code>a mod p</code> takes the
                  remainder after dividing by <MathFormula tex="p" />. Pick prime <MathFormula tex="p = 23" /> and
                  generator <MathFormula tex="g = 2" />. Powers of 2 cycle cleanly every{' '}
                  <MathFormula tex="q = 11" /> steps because <MathFormula tex="2^{11} = 2048 = 89 \times 23 + 1 \equiv 1 \pmod{23}" />.
                  So exponents live mod <strong>q = 11</strong> while group values live mod <strong>p = 23</strong>.
                </div>
              </div>

              <StateTrace
                title="Tiny-Prime Schnorr Signature Trace (p = 23, q = 11, g = 2)"
                columns={['Variable / Check', 'Value', 'Change from Prior Step']}
                steps={[
                  {
                    label: 'KeyGen',
                    summary: 'Signer picks secret d = 4 and publishes y = g^d mod 23 = 2^4 mod 23 = 16.',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '4 (kept hidden)',
                      'Public key y': '2^4 mod 23 = 16',
                      'Message m': '"pay 5"',
                      'Nonce r & Commit R': '(not chosen yet)',
                      'Challenge c': '(not computed yet)',
                      'Response s': '(not computed yet)',
                      'Verify result': 'pending',
                    },
                  },
                  {
                    label: 'Commit',
                    summary: 'Signer picks a fresh secret random nonce r = 3 and computes commitment R = 2^3 mod 23 = 8.',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '4 (kept hidden)',
                      'Public key y': '2^4 mod 23 = 16',
                      'Message m': '"pay 5"',
                      'Nonce r & Commit R': 'r = 3 (secret), R = 2^3 mod 23 = 8',
                      'Challenge c': '(not computed yet)',
                      'Response s': '(not computed yet)',
                      'Verify result': 'pending',
                    },
                  },
                  {
                    label: 'Challenge',
                    summary: 'Hash R, public key y, and message m into a challenge mod 11 (toy digest gives c = 5).',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '4 (kept hidden)',
                      'Public key y': '2^4 mod 23 = 16',
                      'Message m': '"pay 5"',
                      'Nonce r & Commit R': 'r = 3 (secret), R = 8 (public)',
                      'Challenge c': 'H(8 ‖ 16 ‖ "pay 5") mod 11 = 5',
                      'Response s': '(not computed yet)',
                      'Verify result': 'pending',
                    },
                  },
                  {
                    label: 'Sign',
                    summary: 'Compute s = (r + c·d) mod 11 = (3 + 5·4) mod 11 = 23 mod 11 = 1. Publish σ = (R=8, s=1).',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '4 (kept hidden)',
                      'Public key y': '16',
                      'Message m': '"pay 5"',
                      'Nonce r & Commit R': 'R = 8 (sent; r = 3 stays secret!)',
                      'Challenge c': '5',
                      'Response s': '(3 + 5·4) mod 11 = 23 mod 11 = 1',
                      'Verify result': 'signature σ = (8, 1) sent',
                    },
                  },
                  {
                    label: 'Verify OK',
                    summary: 'Verifier recomputes c = 5, then checks LHS = 2^1 = 2 vs RHS = 8 · 16^5 mod 23 = 8 · 6 mod 23 = 2.',
                    status: 'ok',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '(unknown to verifier)',
                      'Public key y': '16',
                      'Message m': '"pay 5"',
                      'Nonce r & Commit R': 'R = 8 (received)',
                      'Challenge c': '5 (recomputed from R, y, m)',
                      'Response s': '1 (received)',
                      'Verify result': 'LHS 2^1 = 2 == RHS 8·6 mod 23 = 2 (VALID)',
                    },
                  },
                  {
                    label: 'Tamper Fail',
                    summary: 'Attacker changes message to "pay 500", which changes toy hash to c′ = 2. RHS becomes 8 · 16^2 mod 23 = 8 · 3 mod 23 = 1 ≠ 2!',
                    status: 'fault',
                    state: {
                      'Public group': 'p = 23, q = 11, g = 2',
                      'Secret key d': '(unknown to verifier)',
                      'Public key y': '16',
                      'Message m': '"pay 500" (TAMPERED)',
                      'Nonce r & Commit R': 'R = 8 (replayed)',
                      'Challenge c': '2 (changed by tampered message!)',
                      'Response s': '1 (replayed)',
                      'Verify result': 'LHS 2 != RHS 8·3 mod 23 = 1 (REJECTED)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Real cryptographic keys are 256-bit numbers, which makes mental checking impossible. Walk through this
                tiny <strong>StateTrace</strong> table step by step using <code>p = 23</code> and subgroup order{' '}
                <code>q = 11</code>—every single calculation can be checked on scratch paper:
              </p>
              <p>
                <strong>Step 1 (KeyGen):</strong> The signer picks secret <MathFormula tex="d = 4" /> and computes{' '}
                <MathFormula tex="y = 2^4 = 16 \pmod{23}" />. On a 256-bit prime, going forward from{' '}
                <MathFormula tex="d" /> to <MathFormula tex="y" /> takes microseconds, while going backward from{' '}
                <MathFormula tex="y" /> to <MathFormula tex="d" /> (the discrete logarithm problem) is infeasible.
              </p>
              <p>
                <strong>Steps 2–4 (Commit, Challenge, Sign):</strong> The signer generates a one-time secret mask{' '}
                <MathFormula tex="r = 3" /> and locks it in by computing <MathFormula tex="R = 2^3 = 8" />. Next,{' '}
                <MathFormula tex="R" />, <MathFormula tex="y" />, and the message are hashed mod 11 to produce the
                challenge <MathFormula tex="c = 5" />. Then the signer hides <MathFormula tex="d" /> behind{' '}
                <MathFormula tex="r" /> via simple linear arithmetic:{' '}
                <MathFormula tex="s = (3 + 5 \cdot 4) \bmod 11 = 23 \bmod 11 = 1" />. Only{' '}
                <MathFormula tex="(R, s) = (8, 1)" /> leaves the signer&apos;s machine; both <MathFormula tex="r" /> and{' '}
                <MathFormula tex="d" /> stay secret.
              </p>
              <p>
                <strong>Steps 5–6 (Verify OK vs Tamper Fail):</strong> Anyone can check{' '}
                <MathFormula tex="2^s \equiv R \cdot y^c \pmod{23}" />. Note why RHS equals 2:{' '}
                <MathFormula tex="16^2 = 256 = 11 \times 23 + 3 \equiv 3" />, so{' '}
                <MathFormula tex="16^4 \equiv 9" />, and{' '}
                <MathFormula tex="16^5 \equiv 9 \times 16 = 144 = 6 \times 23 + 6 \equiv 6 \pmod{23}" />. Multiplying by{' '}
                <MathFormula tex="R = 8" /> gives <MathFormula tex="48 = 2 \times 23 + 2 \equiv 2" />, matching{' '}
                <MathFormula tex="2^1 = 2" />! Changing the message to <code>&quot;pay 500&quot;</code> changes{' '}
                <MathFormula tex="c" /> to <code>2</code>, making RHS{' '}
                <MathFormula tex="8 \times 3 = 24 \equiv 1 \neq 2" />, so verification rejects immediately.
              </p>
              <p>
                <strong>Preview of Nonce Reuse:</strong> If this signer ever reused <MathFormula tex="r = 3" /> for a
                second message with <MathFormula tex="c_2 = 2" />, the second response would be{' '}
                <MathFormula tex="s_2 = (3 + 2 \cdot 4) \bmod 11 = 0" />. Subtracting eliminates{' '}
                <MathFormula tex="r" />: <MathFormula tex="(s_1 - s_2) = (c_1 - c_2)d \implies 1 \equiv 3d \pmod{11}" />.
                Multiplying by <MathFormula tex="3^{-1} \bmod 11 = 4" /> exposes <MathFormula tex="d = 4" />!
              </p>
            </>
          ),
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
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Schnorr 3-Move Sigma (Σ) Protocol → Fiat–Shamir"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Key Setup in Elliptic Curve Group ⟨G⟩ of Order n',
                      tex: 'd \\xleftarrow{\\$} \\mathbb{Z}_n^*, \\quad Q = [d]G',
                      note: 'Dictionary from the tiny trace: g^d mod p becomes scalar multiplication [d]G, and multiplication becomes point addition. Recovering d from Q is the Elliptic Curve Discrete Log Problem (ECDLP).',
                    },
                    {
                      label: '2. Commit Random Nonce & Receive Challenge',
                      tex: 'r \\xleftarrow{\\$} \\mathbb{Z}_n^*, \\; R = [r]G \\quad \\longrightarrow \\quad c = H(R \\parallel Q \\parallel m) \\bmod n',
                      note: 'A Sigma (Σ) protocol has 3 moves: Commit (R) → Challenge (c) → Response (s). Fiat–Shamir (1986) replaces the live verifier’s random challenge c with a cryptographic hash.',
                    },
                    {
                      label: '3. Compute Linear Response s (No Inversion!)',
                      tex: 's = r + c \\cdot d \\pmod n, \\quad \\sigma = (R, s)',
                      note: 'The random mask r hides d additively mod n like a one-time pad. Unlike ECDSA, signing requires zero modular inversion.',
                    },
                    {
                      label: '4. Algebraic Verification Check',
                      tex: '[s]G \\stackrel{?}{=} R + [c]Q \\iff [r + cd]G = [r]G + [c]([d]G)',
                      note: 'One multi-scalar multiplication checks the signature. If an attacker ever gets two transcripts with the same R and c₁ ≠ c₂, they solve d = (s₁ − s₂)(c₁ − c₂)⁻¹ mod n.',
                    },
                  ]}
                />
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Every Input in H(R ‖ Q ‖ m) Matters
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Why hash R?</strong> If <MathFormula tex="c" /> omitted <MathFormula tex="R" />, an
                        attacker could pick <MathFormula tex="s, c" /> first and compute{' '}
                        <MathFormula tex="R = [s]G - [c]Q" /> backward without knowing <MathFormula tex="d" />!
                      </div>
                      <div>
                        <strong>Why hash Q?</strong> Binding public key <MathFormula tex="Q" /> prevents{' '}
                        <em>key-substitution</em> attacks where an attacker invents a rogue public key{' '}
                        <MathFormula tex="Q'" /> that verifies an already-captured signature <MathFormula tex="(R, s)" />.
                      </div>
                      <div>
                        <strong>Multi-signature linearity:</strong> Because{' '}
                        <MathFormula tex="s = r + c d" /> is linear in <MathFormula tex="d" />, Schnorr cleanly supports{' '}
                        <strong>MuSig2</strong> (combining multiple signers into one compact signature).
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Random Oracle Model (ROM) &amp; Forking Lemma">
                    The <strong>Random Oracle Model</strong> analyzes a hash function as an idealized random lookup box.
                    If a forger breaks Schnorr, a proof simulator can rewind the forger to its hash query for{' '}
                    <MathFormula tex="R" /> and return a fresh challenge <MathFormula tex="c' \neq c" />, solving{' '}
                    <MathFormula tex="d = (s - s')(c - c')^{-1} \bmod n" /> to break ECDLP!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Now translate your scratch-paper trace from the previous slide into standard elliptic-curve notation on
                the left-hand <strong>Derivation</strong>. Click through its four steps one by one:
              </p>
              <p>
                <strong>Step 1</strong> switches from mod-23 exponentiation (<MathFormula tex="g^d \bmod p" />) to
                elliptic-curve scalar multiplication (<MathFormula tex="[d]G" /> = adding curve point{' '}
                <MathFormula tex="G" /> to itself <MathFormula tex="d" /> times). The difficulty of reversing{' '}
                <MathFormula tex="Q = [d]G" /> back to <MathFormula tex="d" /> is called the{' '}
                <strong>Elliptic Curve Discrete Logarithm Problem (ECDLP)</strong>.
              </p>
              <p>
                <strong>Step 2</strong> shows why Schnorr is called a <strong>Sigma (Σ) protocol</strong>: visually,
                the message flow moves like the letter Σ—prover sends commitment <MathFormula tex="R" />, verifier
                replies with random challenge <MathFormula tex="c" />, prover answers with response{' '}
                <MathFormula tex="s" />. The <strong>Fiat–Shamir heuristic</strong> removes the live back-and-forth by
                computing <MathFormula tex="c = H(R \parallel Q \parallel m)" /> locally. Because nobody can steer a
                cryptographic hash output, the hash plays the role of an honest random referee.
              </p>
              <p>
                <strong>Steps 3–4</strong> mirror our mod-11 calculation directly: <MathFormula tex="s = r + cd \bmod n" />
                requires zero modular inversion, and the verifier checks{' '}
                <MathFormula tex="[s]G \stackrel{?}{=} R + [c]Q" />. Notice the two defensive rules in the right-hand
                purple box: dropping <MathFormula tex="R" /> lets anyone simulate valid transcripts backward, and
                dropping <MathFormula tex="Q" /> lets attackers swap in a rogue public key that matches an existing
                signature.
              </p>
              <p>
                <strong>Historical Context:</strong> Claus-Peter Schnorr patented this design in 1990 (U.S. Patent
                4,995,082), which steered NIST and ANSI toward DSA/ECDSA during the 1990s. Once the patent expired in
                2008, Bernstein et al. standardized <strong>Ed25519</strong> (2011) and Bitcoin adopted{' '}
                <strong>BIP-340</strong> (Bitcoin Improvement Proposal 340, Taproot 2021) Schnorr signatures over
                secp256k1.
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
          subtitle: 'Complete curve arithmetic, SHA-512 nonce derivation, batch verification, and ZIP-215 consensus rules',
          tag: 'Internals · RFC 8032',
          fragments: 1,
          takeaway:
            'Ed25519 eliminates RNG failures via deterministic SHA-512(prefix ‖ m) nonces and branch-free Twisted Edwards addition, but cofactor h = 8 requires explicit canonicalization (ZIP-215) to avoid consensus splits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Decoder:</strong> <strong>EdDSA</strong> = Edwards-curve Digital Signature Algorithm ·{' '}
                  <strong>Ed25519</strong> = EdDSA on curve Edwards25519 (<strong>RFC 8032</strong>) ·{' '}
                  <strong>FIPS 186-5</strong> = U.S. NIST signature standard · <strong>RNG</strong> = Random Number
                  Generator · <strong>Cofactor h = 8</strong> = curve holds 8× more points than prime subgroup order{' '}
                  <MathFormula tex="\ell" />, creating 8 tiny torsion points <strong>E[8]</strong> ·{' '}
                  <strong>ZIP-215</strong> = Zcash Improvement Proposal 215 (uniform cofactored check).
                </div>
              </div>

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
                        'SHA-512 expands the 32-byte seed into 64 bytes: the lower half is clamped (clearing the lowest 3 bits so scalar a is a multiple of cofactor h = 8, stopping small-subgroup leaks) to compute A = [a]B; the upper 32 bytes become the secret nonce prefix.',
                    },
                    {
                      title: 'Deterministic Nonce Without Any RNG',
                      lines: [7, 8],
                      tag: 'Deterministic r',
                      explanation:
                        'Nonce r = SHA-512(prefix || msg) mod L depends solely on the secret prefix and message. Signing the same message twice outputs the identical (R, S), preventing weak-RNG nonce reuse across distinct messages.',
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
                        'Because Edwards25519 has order 8*L, an uncofactored check [S]B == R + [k]A and a cofactored check [8*S]B == [8]R + [8*k]A disagree if R or A includes an order-8 torsion point! ZIP-215 standardizes cofactored checks and strict S < L so distributed nodes never split.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the comparison SVG side by side from top to bottom. Panel A (orange/red) summarizes classic{' '}
                <strong>ECDSA</strong> on Short Weierstrass curves (such as NIST P-256 and Bitcoin&apos;s secp256k1).
                Notice three pain points: separate point-addition formulas (easy to leak timing or mishandle edge cases),
                modular inversion <MathFormula tex="k^{-1}" /> during signing (with catastrophic sensitivity to biased
                or repeated nonces), and mirror-image malleability <MathFormula tex="(r, n - s)" />.
              </p>
              <p>
                Panel B (green/blue) shows how <strong>Ed25519</strong> (a concrete instantiation of{' '}
                <strong>EdDSA</strong> over the Twisted Edwards curve mod <MathFormula tex="2^{255}-19" />) solves
                each problem: one single addition formula works for every pair of points including doubling and identity
                (<code>(0, 1)</code>), the nonce <MathFormula tex="r" /> is derived deterministically from{' '}
                <code>SHA-512(prefix ‖ msg)</code> so sign time needs zero randomness, and the Schnorr equation{' '}
                <MathFormula tex="S = r + k \cdot a \bmod \ell" /> avoids inversion completely.
              </p>
              <p>
                Now step through the Python code walkthrough below the diagram. Lines 3–6 expand the 32-byte secret
                seed via SHA-512 and &ldquo;clamp&rdquo; the bottom 3 bits of <code>a</code> to zero so{' '}
                <MathFormula tex="a" /> is a multiple of 8 (preventing small-subgroup attacks on the{' '}
                <code>E[8]</code> torsion subgroup). Lines 7–8 hash <code>prefix + msg</code> to produce{' '}
                <MathFormula tex="r" />. Lines 9–11 run the exact Fiat–Shamir Schnorr sign step you traced on mod 23.
                Lines 13–19 perform <strong>ZIP-215</strong> verification: reject any <MathFormula tex="S \ge L" /> (to
                stop <MathFormula tex="S + L" /> malleability), then multiply both sides by 8 to wipe out any
                order-8 torsion noise identically across every node.
              </p>
              <p>
                <strong>Batch Verification Bonus:</strong> To verify <MathFormula tex="m" /> Ed25519 signatures together,
                a verifier picks fresh random 128-bit weights <MathFormula tex="z_1, \dots, z_m" /> and checks one
                combined equation:{' '}
                <MathFormula tex="[8 \sum z_i S_i]B \stackrel{?}{=} \sum [8 z_i]R_i + \sum [8 z_i k_i]A_i" />.
                Random weights stop an attacker from crafting two invalid signatures whose errors cancel out, giving a
                2–3× throughput win!
              </p>
              <Callout kind="production" title="Never Mix Cofactored and Uncofactored Verifiers">
                In consensus systems (blockchains, certificate logs, distributed state machines), every validator must
                agree on accept vs. reject bit-for-bit. Standardize on strict <MathFormula tex="S < \ell" /> and
                uniform <code>[8]</code> cofactored checking (ZIP-215) in both single and batch paths.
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
          tag: 'Retrieval Check · Section 5.1',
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
              explanation="If single verification checks [S]B == R + [k]A while batch verification multiplies by 8, an adversary can add an order-8 torsion point to R or A so the batch check passes while single verify fails (splitting consensus nodes). Meanwhile, omitting enc(A) from the Fiat–Shamir challenge k breaks public-key binding, allowing key-substitution attacks."
            />
          ),
          notes: (
            <>
              <p>
                Walk through each option carefully before locking in your intuition:
              </p>
              <p>
                <strong>Why Option A is wrong:</strong> Multiplying by 8 adds three point doublings—it does not make
                verification faster. And the nonce <code>prefix</code> is never inside the challenge hash{' '}
                <MathFormula tex="k" />; dropping <code>enc(A)</code> does not reveal it.
              </p>
              <p>
                <strong>Why Option B is right:</strong> Adding a tiny order-8 torsion point <MathFormula tex="T \in E[8]" />{' '}
                (where <MathFormula tex="[8]T = O" />) to <MathFormula tex="R" /> causes the uncofactored equation{' '}
                <MathFormula tex="[S]B \stackrel{?}{=} R + T + [k]A" /> to <em>fail</em>, while the cofactored batch
                equation clears <MathFormula tex="[8]T = O" /> and <em>passes</em>! Node A accepts what Node B rejects—a
                classic consensus split (fixed by <strong>ZIP-215</strong> in 2020). Independently, omitting{' '}
                <code>enc(A)</code> from <MathFormula tex="k = H(R \parallel A \parallel m)" /> lets an attacker invent
                a rogue key <MathFormula tex="A'" /> reusing an existing signature on the same message.
              </p>
              <p>
                <strong>Why Options C &amp; D are wrong:</strong> Cofactoring and random batch scalars{' '}
                <MathFormula tex="z_i" /> are completely independent mechanisms, and Ed25519 does not use modular
                inversion or ECDSA low-<code>s</code> rules during signing. Clamped keys behave identically under
                cofactored verification, and deterministic nonce <MathFormula tex="r" /> comes from{' '}
                <code>SHA-512(prefix ‖ msg)</code>, not from challenge <MathFormula tex="k" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ecdsa-nonce-collapse',
      number: '5.2',
      title: 'ECDSA & Catastrophic Nonce Failures',
      depth: 'internals',
      summary:
        'A tiny-number ECDSA key-recovery trace, full FIPS 186-5 signing and verification math, Sony PS3 and Android Bitcoin thefts, lattice attacks on biased nonces, and RFC 6979 deterministic HMAC-DRBG.',
      terms: ['ECDSA', 'Nonce Reuse', 'Sony PS3', 'RFC 6979', 'Hidden Number Problem'],
      slides: [
        {
          id: 'tiny-ecdsa-k-reuse-trace',
          title: 'Worked Toy Example: Recovering Private Key d from One Reused Nonce',
          subtitle: 'Watch exact mod-11 arithmetic expose secret key d = 7 the instant two signatures share r = 5',
          tag: 'Worked Trace · Intuition First',
          takeaway:
            'In ECDSA, the nonce k is NOT a public IV like AES-CTR—it shares a linear equation with private key d. Repeating k once turns one equation in two unknowns into two solvable equations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Core Warning:</strong> In symmetric encryption (like AES-CTR), an Initialization Vector (IV) is
                  sent in the clear. In <strong>ECDSA</strong> (Elliptic Curve Digital Signature Algorithm), the random
                  number <strong>k</strong> is a <em>second private key</em>! Here we shrink the group order to{' '}
                  <MathFormula tex="n = 11" /> so you can verify every modular inverse by hand:{' '}
                  <code>3⁻¹ = 4</code> (since 3·4 = 12 ≡ 1), <code>6⁻¹ = 2</code> (6·2 = 12 ≡ 1),{' '}
                  <code>5⁻¹ = 9</code> (5·9 = 45 ≡ 1).
                </div>
              </div>

              <StateTrace
                title="Tiny-Order ECDSA Key Recovery Trace (n = 11, secret d = 7, reused k = 3)"
                columns={['Quantity', 'Value (mod 11)', 'Transition / Observation']}
                steps={[
                  {
                    label: 'Sign Msg 1',
                    summary: 'Signer has secret d = 7, hashes Msg 1 to z₁ = 4, picks secret k = 3 (with public r = ([3]G).x mod 11 = 5), and computes s₁ = k⁻¹(z₁ + r·d) mod 11 = 4·(4 + 35) mod 11 = 2.',
                    state: {
                      'Public (r₁, s₁, z₁)': '(r₁ = 5, s₁ = 2, z₁ = 4)',
                      'Public (r₂, s₂, z₂)': '(not signed yet)',
                      'Secret nonce k': '3 (k⁻¹ mod 11 = 4)',
                      'Recovered k': 'unknown',
                      'Recovered d': 'unknown (true d = 7)',
                    },
                  },
                  {
                    label: 'Bug: Reuse k',
                    summary: 'Buggy RNG reuses k = 3 for Msg 2 (z₂ = 8)! Because r depends only on k, r₂ = 5 matches r₁ = 5 publicly! s₂ = 4·(8 + 35) mod 11 = 4·10 mod 11 = 7.',
                    status: 'fault',
                    state: {
                      'Public (r₁, s₁, z₁)': '(r₁ = 5, s₁ = 2, z₁ = 4)',
                      'Public (r₂, s₂, z₂)': '(r₂ = 5, s₂ = 7, z₂ = 8)  <-- SAME r!',
                      'Secret nonce k': '3 (REUSED!)',
                      'Recovered k': 'attacker spots r₁ == r₂',
                      'Recovered d': 'unknown (true d = 7)',
                    },
                  },
                  {
                    label: 'Extract k',
                    summary: 'Subtract equations: k·(s₁ − s₂) ≡ z₁ − z₂ (mod 11). Here (z₁ − z₂) = −4 ≡ 7, (s₁ − s₂) = −5 ≡ 6, and 6⁻¹ = 2. So k = 7·2 mod 11 = 3!',
                    status: 'fault',
                    state: {
                      'Public (r₁, s₁, z₁)': '(r₁ = 5, s₁ = 2, z₁ = 4)',
                      'Public (r₂, s₂, z₂)': '(r₂ = 5, s₂ = 7, z₂ = 8)',
                      'Secret nonce k': '3 (compromised)',
                      'Recovered k': '7 · 6⁻¹ = 7 · 2 mod 11 = 3  (EXACT!)',
                      'Recovered d': 'solving next...',
                    },
                  },
                  {
                    label: 'Extract d',
                    summary: 'Substitute k = 3 into Sig 1: d = r⁻¹·(k·s₁ − z₁) mod 11 = 5⁻¹·(3·2 − 4) mod 11 = 9·2 mod 11 = 7. Game over—attacker owns d!',
                    status: 'fault',
                    state: {
                      'Public (r₁, s₁, z₁)': '(r₁ = 5, s₁ = 2, z₁ = 4)',
                      'Public (r₂, s₂, z₂)': '(r₂ = 5, s₂ = 7, z₂ = 8)',
                      'Secret nonce k': '3 (compromised)',
                      'Recovered k': '3 (EXACT!)',
                      'Recovered d': '9 · (6 − 4) mod 11 = 18 mod 11 = 7 (EXACT!)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Before seeing real 256-bit curves and historic hacks, watch the exact same attack succeed in four lines
                of elementary modular arithmetic using <MathFormula tex="n = 11" />:
              </p>
              <p>
                <strong>Step 1 (Sign Msg 1):</strong> Notice the signer has two secrets: long-term private key{' '}
                <MathFormula tex="d = 7" /> and ephemeral nonce <MathFormula tex="k = 3" />. From one equation{' '}
                <MathFormula tex="3 \cdot 2 \equiv 4 + 5 \cdot d \pmod{11}" />, an attacker faces two unknowns (
                <MathFormula tex="k" /> and <MathFormula tex="d" />) and cannot solve either one.
              </p>
              <p>
                <strong>Step 2 (Bug: Reuse k):</strong> The moment the signer signs a second message{' '}
                <MathFormula tex="z_2 = 8" /> with the same <MathFormula tex="k = 3" />, the public value{' '}
                <MathFormula tex="r" /> repeats (<MathFormula tex="r_1 = r_2 = 5" />). That broadcasts a neon sign to
                everyone watching the blockchain or firmware feed: &ldquo;these two signatures share the exact same{' '}
                <MathFormula tex="k" />!&rdquo;
              </p>
              <p>
                <strong>Steps 3–4 (Extract k, then d):</strong> High-school algebra finishes the job. Subtracting{' '}
                <MathFormula tex="k s_2 \equiv z_2 + r d" /> from <MathFormula tex="k s_1 \equiv z_1 + r d" /> cancels{' '}
                <MathFormula tex="r d" /> completely, giving <MathFormula tex="k \cdot 6 \equiv 7 \pmod{11}" />.
                Multiplying by <MathFormula tex="6^{-1} = 2" /> pops out <MathFormula tex="k = 3" />. Plugging{' '}
                <MathFormula tex="k = 3" /> back into Signature 1 yields{' '}
                <MathFormula tex="d = 5^{-1}(3 \cdot 2 - 4) = 9 \cdot 2 \equiv 7 \pmod{11}" />. On a real 256-bit curve
                like secp256k1, the exact same 4 lines execute in under 1 millisecond!
              </p>
            </>
          ),
        },
        {
          id: 'ecdsa-anatomy-derivation',
          title: 'ECDSA Anatomy: Why Nonce k Is a Secret Ephemeral Key',
          subtitle: 'FIPS 186-5 signing and verification equations—and how even partial bit leaks break d',
          tag: 'Mechanism · FIPS 186-5',
          fragments: 1,
          takeaway:
            'ECDSA computes s = k⁻¹(z + r·d) mod n; leaking k once, repeating k twice, or leaking just 4–8 MSBs of k across ~50–100 signatures lets an attacker extract private key d.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="ECDSA Sign & Verify over Subgroup ⟨G⟩ of Order n (FIPS 186-5)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Keypair & Message Digest',
                      tex: 'd \\xleftarrow{\\$} [1, n-1], \\; Q = [d]G, \\quad z = \\text{trunc}_n(H(m))',
                      note: 'FIPS 186-5 (NIST Digital Signature Standard) uses a 256-bit private key d (e.g., on P-256 or secp256k1). z is the message hash truncated to the bit length of n.',
                    },
                    {
                      label: '2. Ephemeral Point R & Signature x-Coordinate r',
                      tex: 'k \\xleftarrow{\\$} [1, n-1], \\; R = [k]G = (x_R, y_R), \\; r = x_R \\bmod n',
                      note: 'Only the x-coordinate r is transmitted in the signature! Retry with a fresh k if r = 0.',
                    },
                    {
                      label: '3. Solve Linear Equation for s',
                      tex: 's = k^{-1}(z + r \\cdot d) \\pmod n',
                      note: 'Retry if s = 0. Knowing k leaks d = r⁻¹(k·s − z) mod n instantaneously—keep k strictly confidential.',
                    },
                    {
                      label: '4. Verification Reconstructs R without k or d',
                      tex: 'w = s^{-1}, \\; u_1 = z w, \\; u_2 = r w \\implies R\' = [u_1]G + [u_2]Q',
                      note: 'Since [u₁]G + [u₂]Q = [s⁻¹(z + r·d)]G = [k]G = R, the verifier accepts iff R′ ≠ O and R′.x ≡ r (mod n).',
                    },
                  ]}
                />
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Three Ways Nonce Mistakes Destroy d
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>1. k leaks once:</strong> One signature leaks{' '}
                        <MathFormula tex="d = r^{-1}(k s - z) \bmod n" /> immediately.
                      </div>
                      <div>
                        <strong>2. k repeats twice:</strong> Even if <MathFormula tex="k" /> stays secret,{' '}
                        <MathFormula tex="r_1 = r_2" /> signals <MathFormula tex="k_1 = k_2" />, giving 2 equations in 2
                        unknowns.
                      </div>
                      <div>
                        <strong>3. Tiny bit bias (MSBs leak):</strong> If just 4–8{' '}
                        <strong>Most Significant Bits (MSBs)</strong> of <MathFormula tex="k" /> are known across ~50–100
                        signatures, the <strong>Hidden Number Problem (HNP)</strong> uses{' '}
                        <strong>LLL / BKZ lattice basis reduction</strong> (algorithms that find an unusually short
                        vector in a geometric grid of equations) to recover <MathFormula tex="d" />!
                      </div>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Never Reduce k via Modulo from a Small RNG">
                    Computing <code>k = rand_256() % n</code> on a curve where <MathFormula tex="n" /> is not close to{' '}
                    <MathFormula tex="2^{256}" /> (or using a 128-bit <strong>RNG</strong>, Random Number Generator)
                    creates slight statistical bias toward smaller values—enough for lattice reduction to recover{' '}
                    <MathFormula tex="d" />. Use rejection sampling or RFC 6979.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that you have hand-verified the mod-11 attack, walk through the official <strong>FIPS 186-5</strong>{' '}
                (NIST&apos;s Federal Information Processing Standard for digital signatures) ECDSA equations on the left:
              </p>
              <p>
                <strong>Steps 1–2</strong> compute the public key <MathFormula tex="Q = [d]G" />, hash the message into
                integer <MathFormula tex="z" />, pick secret nonce <MathFormula tex="k" />, and discard{' '}
                <MathFormula tex="y_R" /> so only <MathFormula tex="r = x_R \bmod n" /> goes on the wire.{' '}
                <strong>Step 3</strong> couples <MathFormula tex="k" /> and <MathFormula tex="d" /> inside{' '}
                <MathFormula tex="s = k^{-1}(z + r d) \bmod n" />. Notice Step 4 works cleanly even though the
                verifier knows neither <MathFormula tex="k" /> nor <MathFormula tex="d" />: substituting{' '}
                <MathFormula tex="Q = [d]G" /> and <MathFormula tex="s^{-1}(z + rd) = k" /> collapses{' '}
                <MathFormula tex="[u_1]G + [u_2]Q" /> right back to <MathFormula tex="[k]G = R" />!
              </p>
              <p>
                On the right, notice that <em>exact reuse</em> isn&apos;t the only threat. Even a tiny leak of 4–8{' '}
                <strong>Most Significant Bits (MSBs)</strong> (for example, if a timer reveals how many leading zero
                bits <MathFormula tex="k" /> had) creates an instance of the <strong>Hidden Number Problem (HNP)</strong>.
                Geometric lattice-reduction algorithms (<strong>LLL</strong> and <strong>BKZ</strong>—short for their
                inventors&apos; names) pack dozens of slightly biased signatures into a matrix and extract the unique
                short vector holding <MathFormula tex="d" />!
              </p>
              <p>
                <strong>Contrast with Schnorr:</strong> Schnorr signatures share the exact same nonce-reuse collapse (
                <MathFormula tex="s_1 - s_2 = (c_1 - c_2)d" /> if <MathFormula tex="r_1 = r_2" />). That is why both
                Ed25519 (RFC 8032) and deterministic ECDSA (RFC 6979) derive nonces deterministically from the secret
                key and message instead of blindly trusting a runtime PRNG.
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
          title: 'Algebraic Collapse: Sony PS3 (2010), Android (2013) & Minerva (2019)',
          subtitle: 'The exact closed-form key-extraction formula and real-world billion-dollar failures',
          tag: 'Internals · Cryptanalysis',
          fragments: 1,
          takeaway:
            'Two ECDSA signatures sharing the same r expose k = (z₁ − z₂)(s₁ − s₂)⁻¹ mod n and the full private key d = (s₂z₁ − s₁z₂)(r(s₁ − s₂))⁻¹ mod n in O(1) modular arithmetic.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Exact Key Extraction from One Repeated ECDSA Nonce"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Observe Shared r Across Two Messages z₁ ≠ z₂',
                      tex: 'r_1 = r_2 = ([k]G)_x \\bmod n \\implies k_1 = k_2 = k',
                      note: 'An attacker watching public signatures (on-chain transactions or signed firmware headers) spots two identical r values immediately.',
                    },
                    {
                      label: '2. Multiply Both Signing Equations by k',
                      tex: 'k s_1 \\equiv z_1 + r d \\pmod n, \\quad k s_2 \\equiv z_2 + r d \\pmod n',
                      note: 'Clearing k⁻¹ turns both signatures into plain linear equations in the two unknowns k and d.',
                    },
                    {
                      label: '3. Subtract to Eliminate d & Recover k',
                      tex: 'k(s_1 - s_2) \\equiv z_1 - z_2 \\implies k \\equiv (z_1 - z_2)(s_1 - s_2)^{-1} \\pmod n',
                      note: 'Because n is prime and z₁ ≠ z₂ forces s₁ ≠ s₂, the modular inverse (s₁ − s₂)⁻¹ always exists.',
                    },
                    {
                      label: '4. Substitute k to Extract Full Private Key d',
                      tex: 'd \\equiv \\frac{s_1 k - z_1}{r} \\equiv (s_2 z_1 - s_1 z_2)\\bigl(r(s_1 - s_2)\\bigr)^{-1} \\pmod n',
                      note: 'Verify sign order: numerator is s₂·z₁ − s₁·z₂ and denominator is r·(s₁ − s₂), yielding +d mod n in one step.',
                    },
                  ]}
                />
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Sony PlayStation 3 ECDSA Collapse (2010)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At the 27th Chaos Communication Congress (27C3), the research group <strong>fail0verflow</strong>{' '}
                      showed Sony signed PS3 firmware modules with a <em>hardcoded constant</em> <MathFormula tex="k" />.
                      Comparing just two firmware signatures exposed Sony&apos;s root ECDSA key permanently—allowing
                      anyone to sign custom code as official Sony firmware.
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Android SecureRandom (2013) &amp; Minerva Timing Leak (2019)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In 2013, a bug in Android&apos;s Java <code>SecureRandom</code> caused Bitcoin wallet apps to emit
                      duplicate <MathFormula tex="r" /> values; automated bots scanned the ledger and swept funds in
                      minutes. Later, <strong>Minerva</strong> (CVE-2019-1547 / TPM-FAIL) extracted keys via tiny
                      timing differences revealing how many leading zero bits <MathFormula tex="k" /> had!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps on the left to see the general closed-form equation behind the
                mod-11 trace you just completed. Step 1 triggers on a single public match:{' '}
                <MathFormula tex="r_1 = r_2" />. Step 2 clears denominators so <MathFormula tex="r d" /> aligns in both
                rows. Step 3 subtracts row 2 from row 1 to kill <MathFormula tex="r d" /> and solve{' '}
                <MathFormula tex="k" />. Step 4 plugs <MathFormula tex="k" /> back in to isolate{' '}
                <MathFormula tex="d" /> directly in <MathFormula tex="O(1)" /> modular arithmetic—even a phone can run
                this in milliseconds on 256-bit keys.
              </p>
              <p>
                Now read the two real-world case studies on the right to see <em>how</em> engineers accidentally trigger
                this math in production:
              </p>
              <p>
                <strong>Sony PS3 (2010):</strong> Someone treated <MathFormula tex="k" /> as an arbitrary constant
                instead of a fresh secret random number. Because firmware signatures are shipped inside every console
                update, anyone could recover Sony&apos;s master signing key.
              </p>
              <p>
                <strong>Android SecureRandom (2013) &amp; Minerva (2019):</strong> Even without a hardcoded constant,
                poorly seeded <strong>PRNGs</strong> (Pseudo-Random Number Generators) repeat nonces across
                transactions. And Minerva proved that non-constant-time scalar multiplication leaks the bit-length of{' '}
                <MathFormula tex="k" /> (its leading zero bits), handing attackers an HNP lattice break without ever
                repeating <MathFormula tex="r" />!
              </p>
              <p>
                <strong>VM Snapshot Trap:</strong> Even signing the <em>same</em> message twice can leak{' '}
                <MathFormula tex="d" /> if one protocol hashes <code>H(m)</code> and another hashes{' '}
                <code>H(prefix ‖ m)</code> after a virtual-machine snapshot rolls the RNG back to an identical state:
                same <MathFormula tex="k" />, different <MathFormula tex="z_1 \neq z_2" />!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Decoder:</strong> <strong>RFC 6979</strong> = standard for deterministic ECDSA nonces ·{' '}
                  <strong>HMAC-DRBG</strong> = Deterministic Random Bit Generator built from chained HMAC-SHA-256 calls
                  (acting as a <strong>PRF</strong>, Pseudorandom Function, indistinguishable from random noise without
                  key <MathFormula tex="d" />) · <strong>Rejection Sampling</strong> = retry loop that drops values{' '}
                  <MathFormula tex="\ge n" /> instead of computing <code>% n</code>.
                </div>
              </div>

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
                      'State starts at fixed constants V = 0x01..01 and K = 0x00..00. Private scalar d and message digest h1 (reduced mod n) are packed into seed bx—no external RNG required.',
                  },
                  {
                    title: 'Two-Round HMAC-DRBG Instantiation',
                    lines: [6, 7, 8, 9],
                    tag: 'Mix (d, h1)',
                    explanation:
                      'Mixing bx twice with domain-separator bytes 0x00 and 0x01 keys K and V pseudo-randomly from (d, H(m)). Changing even one bit of m scrambles k completely, and nobody without d can predict k.',
                  },
                  {
                    title: 'Rejection Sampling Without Modulo Bias',
                    lines: [10, 11, 12, 13, 14, 15, 16],
                    tag: 'Unbiased k',
                    explanation:
                      'Candidate k = bits2int(V, n) is accepted ONLY if 1 <= k < n (never k % n!). On the rare chance k >= n (or r == 0), the DRBG advances cleanly and retries until k is strictly uniform.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Deterministic vs. Hedged Signing Against Fault Attacks">
                  Pure deterministic signing (RFC 6979 / Ed25519) stops bad RNGs, <em>unless</em> an attacker with
                  physical access glitches hardware (e.g., a voltage spike) during a <em>second</em> signing of the exact
                  same message <MathFormula tex="m" />—producing one valid and one corrupted signature sharing the same{' '}
                  <MathFormula tex="k" />! Modern libraries (Signal XEdDSA, Bitcoin BIP-340, OpenSSL hedged ECDSA) mix
                  fresh OS entropy <code>aux_rand</code> alongside <MathFormula tex="d" /> and <MathFormula tex="m" />:{' '}
                  <MathFormula tex="k = \text{HMAC-DRBG}(d, \text{aux\_rand} \parallel H(m))" />—safe even if OS
                  entropy fails <em>or</em> a single fault occurs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 16-line <code>rfc6979_drbg.py</code> listing to see how engineering eliminates runtime
                RNG trust cleanly:
              </p>
              <p>
                <strong>Lines 3–5 (Seed Input):</strong> Rather than calling <code>/dev/urandom</code> directly, the
                generator starts from fixed public vectors <code>V</code> and <code>K</code> and concatenates the
                signer&apos;s secret key <code>d</code> with the message digest <code>h1</code> into seed{' '}
                <code>bx</code>.
              </p>
              <p>
                <strong>Lines 6–9 (Two-Round Mixing):</strong> HMAC-SHA-256 absorbs <code>bx</code> twice with
                distinct separator bytes (<code>0x00</code> and <code>0x01</code>). Because HMAC acts as a keyed
                pseudorandom function, an attacker who does not hold <code>d</code> sees outputs indistinguishable from
                pure randomness. Even better, if a cloud VM or enclave rolls back to an old snapshot and signs a new
                request, the different message digest <code>h1</code> guarantees a completely fresh <code>k</code>!
              </p>
              <p>
                <strong>Lines 10–16 (Rejection Sampling):</strong> Never reduce an integer via <code>k % n</code>
                when <MathFormula tex="2^{256}" /> is not an exact multiple of <MathFormula tex="n" />—values below{' '}
                <MathFormula tex="2^{256} - n" /> would occur twice as often as values above it! Checking{' '}
                <code>if 1 &lt;= k &lt; n: return k</code> and looping otherwise produces an exact uniform distribution.
              </p>
              <p>
                <strong>Why &ldquo;Hedged&rdquo; Signing Is Today&apos;s Gold Standard:</strong> Purely deterministic
                signatures are predictable across repeated calls on the same message, which helps physical fault-attack
                adversaries (voltage glitching). Mixing fresh <code>aux_rand</code> keeps you protected whether the OS
                RNG breaks <em>or</em> an attacker glitches the CPU.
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
          tag: 'Retrieval Check · Section 5.2',
          takeaway:
            'Two distinct messages signed with the same ECDSA nonce produce identical r values, leaking k and d directly—even if k itself was kept secret.',
          visual: (
            <CheckQuestion
              scenario="An audit of an embedded IoT bootloader reveals two signed Over-The-Air (OTA) firmware headers (z1 != z2) whose ECDSA signatures share the exact same r value, though the bootloader claims its RNG never exports k."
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
                Evaluate each option against the tiny mod-11 trace you just ran:
              </p>
              <p>
                <strong>Why Option A is wrong:</strong> The bootloader never has to export <MathFormula tex="k" /> for
                the attack to succeed. Knowing <MathFormula tex="r_1 = r_2" /> across two public signatures already
                supplies two independent linear equations in the two unknowns <MathFormula tex="(k, d)" />—zero
                discrete-log hardness remains!
              </p>
              <p>
                <strong>Why Option B is wrong:</strong> Subtracting the two equations eliminates <MathFormula tex="d" />{' '}
                only <em>temporarily</em> to isolate <MathFormula tex="k" /> first. The moment you know{' '}
                <MathFormula tex="k" />, you substitute it straight back into Signature 1 to solve for{' '}
                <MathFormula tex="d" /> in one division mod <MathFormula tex="n" />—no lattice attack or third
                signature is needed.
              </p>
              <p>
                <strong>Why Option C is wrong:</strong> RFC 6979 does the exact opposite! Because it feeds{' '}
                <code>H(m)</code> into HMAC-DRBG, distinct messages (<MathFormula tex="z_1 \neq z_2" />) produce
                completely different <MathFormula tex="k_1 \neq k_2" /> and <MathFormula tex="r_1 \neq r_2" />.
              </p>
              <p>
                <strong>Why Option D is right:</strong> Matching <MathFormula tex="r" /> values on distinct OTA
                firmware hashes expose both <MathFormula tex="k" /> and <MathFormula tex="d" /> instantly—just like the
                2010 Sony PS3 compromise. In Section 5.3 next, we connect signatures to real-world identity via X.509
                PKI and Certificate Transparency, then run the interactive{' '}
                <code>EcdsaNonceAndPkiLab</code> to extract a real 256-bit <code>secp256k1</code> key live in your
                browser!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
