import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { ZkProofAndMpcLab } from './labs/ZkProofAndMpcLab';

function FheNoiseBootstrapSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="LWE homomorphic noise trajectory showing linear growth during addition, exponential growth during multiplication toward the q over 2t decryption ceiling, and Gentry bootstrapping resetting noise back to a fresh floor"
    >
      {/* Background Frame */}
      <rect x="16" y="12" width="808" height="306" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="34" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        LWE Ciphertext Noise Budget Trajectory (q / 2t Ceiling vs. Gate Depth)
      </text>

      {/* Failure Ceiling Line */}
      <line x1="34" y1="76" x2="806" y2="76" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="6 4" />
      <text x="36" y="66" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DECRYPTION FAILURE CEILING (|e| ≥ q / 2t) — plaintext MSB corrupted
      </text>

      {/* Fresh Floor Line */}
      <line x1="34" y1="268" x2="806" y2="268" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 4" />
      <text x="36" y="286" textAnchor="start" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fresh encryption noise floor |e₀| (e.g., σ ≈ 3.2 in LWE)
      </text>

      {/* Stage 1: Fresh Enc(m) */}
      <rect x="36" y="218" width="112" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="92" y="236" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Enc(m₁)
      </text>
      <text x="92" y="251" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        noise = e₀ (tiny)
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="148" y1="234" x2="178" y2="222" stroke="var(--accent)" strokeWidth="1.8" />

      {/* Stage 2: Add */}
      <rect x="180" y="196" width="122" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="241" y="214" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Add (+ m₂)
      </text>
      <text x="241" y="229" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        e₁ + e₂ (linear)
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="302" y1="208" x2="334" y2="168" stroke="var(--warn)" strokeWidth="1.8" />

      {/* Stage 3: Mul #1 */}
      <rect x="336" y="142" width="122" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="397" y="160" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        3. Mul #1 (× ct)
      </text>
      <text x="397" y="175" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        ~t·max(e₁,e₂) (jumps!)
      </text>

      {/* Arrow 3 -> 4 */}
      <line x1="458" y1="150" x2="482" y2="118" stroke="var(--danger)" strokeWidth="1.8" />

      {/* Stage 4: Mul #2 */}
      <rect x="484" y="92" width="148" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="558" y="110" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4. Mul #2 (limit)
      </text>
      <text x="558" y="125" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        budget nearly 0 bits
      </text>

      {/* Branch A (No Bootstrap -> Overflow) */}
      <line x1="632" y1="100" x2="646" y2="62" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="648" y="38" width="160" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="728" y="58" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Mul #3 w/o Boot → FAIL!
      </text>

      {/* Branch B (Bootstrap -> Refresh) */}
      <path d="M 558 134 L 558 224 L 642 224" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <text x="566" y="182" textAnchor="start" fontSize="9.4" fontWeight="700" fill="var(--teal)">
        Eval(Dec, Enc(sk), ct)
      </text>
      <text x="566" y="196" textAnchor="start" fontSize="9" fill="var(--text-secondary)">
        Gentry Bootstrap
      </text>

      <rect x="644" y="200" width="164" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="726" y="219" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        5. Refreshed ct&apos;
      </text>
      <text x="726" y="235" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Low noise → Mul #3+ OK!
      </text>
    </svg>
  );
}

export const mpcAndFheTopic: Topic = {
  id: 'mpc-and-fhe',
  number: '7.2–7.3',
  title: 'Multi-Party Computation, Threshold Signing & Fully Homomorphic Encryption',
  summary:
    'Split secrets without single points of failure via Shamir (t, n), compute arbitrary Boolean circuits privately with Yao Garbled Circuits + OT, authenticate malicious MPC with SPDZ and FROST/Threshold ECDSA, and tame LWE noise growth in FHE via Gentry bootstrapping.',
  status: 'ready',
  sections: [
    {
      id: 'mpc-secret-sharing-threshold',
      number: '7.2',
      title: 'Multi-Party Computation (MPC) & Threshold Cryptography',
      depth: 'mechanism',
      summary:
        'Shamir (t, n) polynomial secret sharing over F_p, Yao’s Garbled Circuits + Oblivious Transfer, SPDZ MAC-authenticated malicious MPC, and threshold ECDSA/EdDSA custody.',
      terms: [
        'Shamir Secret Sharing',
        'Lagrange Interpolation',
        'Garbled Circuits',
        'Oblivious Transfer',
        'SPDZ',
        'Beaver Triples',
        'Threshold ECDSA',
        'FROST',
      ],
      slides: [
        {
          id: 'shamir-secret-sharing',
          title: 'Shamir (t, n) Secret Sharing over Finite Field F_p',
          subtitle: 'Splitting a secret across n servers so any t reconstruct it—while t − 1 learn literally zero bits',
          tag: 'Concept · Secret Sharing',
          fragments: 2,
          takeaway:
            'By encoding secret s as f(0) of a random degree-(t−1) polynomial over F_p, any t points uniquely recover s via Lagrange interpolation, while any t−1 points leave every s* ∈ F_p equally probable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Naive XOR Splitting Breaks Fault Tolerance
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Splitting <MathFormula tex="s = r_1 \oplus r_2 \oplus r_3" /> gives <MathFormula tex="n\text{-of-}n" /> secrecy, yet losing <em>one</em> disk destroys the
                    secret permanently. Conversely, plain replication leaks <MathFormula tex="s" /> if <em>one</em> host is breached. Shamir <MathFormula tex="(t, n)" />{' '}
                    simultaneously solves availability and confidentiality.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Degree-(t − 1) Polynomial Construction
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Dealer samples random <MathFormula tex="a_1, \dots, a_{t-1} \leftarrow \mathbb{F}_p" /> and sets:
                      <div style={{ margin: '0.25rem 0' }}>
                        <MathFormula tex="f(X) = s + a_1 X + \dots + a_{t-1} X^{t-1} \pmod p" />
                      </div>
                      Party <MathFormula tex="i" /> receives <MathFormula tex="(i, f(i))" /> for <MathFormula tex="i = 1, \dots, n &lt; p" />.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Derivation
                  title="Lagrange Reconstruction at X = 0 & Additive Homomorphism"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Lagrange Basis Weight for Quorum S (|S| = t)',
                      tex: '\\lambda_j = \\prod_{m \\in S,\\, m \\neq j} \\frac{-x_m}{x_j - x_m} \\pmod p',
                      note: 'Notice λⱼ depends ONLY on public x-indices, not on the secret y-shares!',
                    },
                    {
                      label: 'Reconstruct s = f(0) as Linear Combination',
                      tex: 's = f(0) = \\sum_{j \\in S} y_j \\cdot \\lambda_j \\pmod p',
                      note: 'Two secrets s₁, s₂ shared with polynomials f, g satisfy (f+g)(i) = f(i)+g(i)—free local additions in BGW MPC!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why is Shamir <MathFormula tex="(t, n)" /> information-theoretically secure?</strong> Given <MathFormula tex="t - 1" /> shares{' '}
                <MathFormula tex="(x_1, y_1), \dots, (x_{t-1}, y_{t-1})" />, for <em>every</em> possible secret guess <MathFormula tex="s^* \in \mathbb{F}_p" />, there
                exists a <em>unique</em> polynomial of degree at most <MathFormula tex="t - 1" /> passing through <MathFormula tex="(0, s^*)" /> and those{' '}
                <MathFormula tex="t - 1" /> points. Even an adversary with infinite computing power learns zero Shannon information.
              </p>
              <p>
                <strong>Field requirement:</strong> Working over integers without a prime modulus <MathFormula tex="p" /> leaks secret bits via divisibility/magnitude;
                real deployments use <MathFormula tex="\mathbb{F}_p" /> (e.g., curve order <MathFormula tex="\ell" /> for threshold keys) or <MathFormula tex="\mathbb{F}_{2^8}" /> (used in HashiCorp Vault Shamir unseal).
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Share a Secret',
              authors: 'Adi Shamir',
              venue: 'Communications of the ACM',
              year: 1979,
            },
          ],
        },
        {
          id: 'yao-garbled-circuits-ot',
          title: "Yao's Garbled Circuits & Oblivious Transfer (2-Party Computation)",
          subtitle: 'How two mutually distrusting parties evaluate any Boolean circuit without revealing their private inputs',
          tag: 'Mechanism · 2PC Boolean MPC',
          fragments: 2,
          takeaway:
            "Yao's Garbled Circuits encrypt each gate's 4-row truth table under random wire keys, while 1-out-of-2 Oblivious Transfer lets the Evaluator fetch its input keys without the Garbler learning its choice bit.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Yao 2PC Protocol: Alice (Garbler, input x_A) & Bob (Evaluator, input x_B)"
                actors={[
                  { id: 'alice', label: 'Alice (Garbler)', sublabel: 'holds private x_A' },
                  { id: 'bob', label: 'Bob (Evaluator)', sublabel: 'holds private x_B' },
                ]}
                steps={[
                  {
                    from: 'alice',
                    to: 'bob',
                    label: '1. Garble Circuit: 2 random 128-bit keys (k_w⁰, k_w¹) per wire',
                    detail:
                      'For each gate g(u, v)→w, Alice encrypts k_w^{g(a,b)} under (k_u^a, k_v^b), shuffles the 4 ciphertexts, and sends the garbled tables + her active input keys k_{A}^{x_A}.',
                  },
                  {
                    from: 'bob',
                    to: 'alice',
                    label: '2. 1-out-of-2 Oblivious Transfer (OT) for Bob’s input bits',
                    detail:
                      'For each bit b ∈ x_B, Bob runs OT: he receives ONLY k_{B}^b while learning nothing about k_{B}^{1−b}, and Alice learns nothing about b!',
                    kind: 'return',
                  },
                  {
                    from: 'bob',
                    to: 'bob',
                    label: '3. Local Gate-by-Gate Evaluation',
                    detail:
                      'Holding exactly one key per input wire, Bob decrypts only 1 of the 4 rows per gate (with point-and-permute / Free-XOR / Half-Gates costing just 2 ciphertexts per AND gate).',
                  },
                  {
                    from: 'bob',
                    to: 'alice',
                    label: '4. Output Decoding',
                    detail:
                      'Bob maps final output wire labels via Alice’s output-decoding table (or returns encrypted output keys) to obtain f(x_A, x_B) and nothing else.',
                    kind: 'return',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Constant-Round Advantage:</strong> Yao&apos;s protocol runs in just <strong>O(1) communication rounds</strong> regardless of circuit depth—critical
                      over high-latency WAN links—whereas arithmetic secret sharing (GMW/BGW) needs 1 round per multiplicative depth.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.6rem 0.85rem' }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>IKNP OT Extension:</strong> Public-key OT (e.g., Chou–Orlandi) is slow per bit, so IKNP runs only{' '}
                      <MathFormula tex="\lambda = 128" /> base OTs once and stretches them into <em>millions</em> of OTs using fast symmetric AES/SHA hashes.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Modern Garbled Circuit Optimizations:</strong>
              </p>
              <ul>
                <li>
                  <strong>Free-XOR (Kolesnikov–Schneider, 2008):</strong> Choose a global secret offset <MathFormula tex="\Delta" /> so every wire satisfies{' '}
                  <MathFormula tex="k_w^1 = k_w^0 \oplus \Delta" />. Then XOR gates require <strong>zero ciphertexts and zero hashes</strong>:{' '}
                  <MathFormula tex="k_w = k_u \oplus k_v" />!
                </li>
                <li>
                  <strong>Half-Gates (Zahur–Rosulek–Evans, 2015):</strong> Shrinks each AND gate from 4 ciphertexts down to just <strong>2 ciphertexts</strong> (32 bytes
                  per AND gate at 128-bit security).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'How to Generate and Exchange Secrets',
              authors: 'Andrew C. Yao',
              venue: 'FOCS',
              year: 1986,
            },
            {
              label: 'Extending Oblivious Transfers Efficiently',
              authors: 'Ishai, Kilian, Nissim, Petrank',
              venue: 'CRYPTO',
              year: 2003,
            },
          ],
        },
        {
          id: 'spdz-and-threshold-signing',
          title: 'Malicious MPC (SPDZ) & Threshold ECDSA / EdDSA Custody',
          subtitle: 'Defending against active cheaters with MAC shares—and signing transactions without ever reconstructing private key d',
          tag: 'Internals · Production MPC & Custody',
          fragments: 2,
          takeaway:
            'SPDZ authenticates every secret share with an information-theoretic MAC share γ(x)ᵢ = [α·x]ᵢ to abort on active tampering; Threshold EdDSA (FROST) and Threshold ECDSA compute valid standard signatures directly from key shares.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    SPDZ: Active Security via Global MAC Key α
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Semi-honest MPC assumes nodes run honest code. To defeat a <strong>malicious</strong> node injecting corrupted shares, SPDZ stores every value{' '}
                    <MathFormula tex="x" /> as paired additive shares across <MathFormula tex="n" /> parties:
                    <div style={{ margin: '0.3rem 0' }}>
                      <MathFormula tex="\langle x \rangle = \bigl(x_i,\; \gamma(x)_i\bigr) \quad\text{s.t.}\quad \sum_i \gamma(x)_i \equiv \alpha \cdot \sum_i x_i \pmod p" />
                    </div>
                    Offline preprocessing generates <strong>Beaver triples</strong> <MathFormula tex="(\langle a \rangle, \langle b \rangle, \langle c \rangle)" /> with{' '}
                    <MathFormula tex="c = ab" />; the fast online phase evaluates multiplications using 1 opening and verifies MACs before revealing output.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Threshold Signing (t-of-n) vs. On-Chain Multisig
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Verifiers see one ordinary <strong>Ed25519</strong> or <strong>ECDSA</strong> signature—no quorum policy leaks and zero extra signature bytes!
                      <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                        <li>
                          <strong>FROST (Schnorr / EdDSA):</strong> Linear response <MathFormula tex="z_i = r_i + c \cdot \lambda_i d_i" /> yields a sleek 2-round protocol.
                        </li>
                        <li>
                          <strong>Threshold ECDSA (GG20 / CGGMP):</strong> Non-linear <MathFormula tex="s = k^{-1}(z + r d)" /> requires Multiplicative-to-Additive (MtA)
                          conversion via Paillier HE or OT to share <MathFormula tex="k^{-1}" /> and <MathFormula tex="k^{-1} d" />.
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Eliminating Single-Host Key Material & Proactive Refresh">
                  In MPC custody wallets and distributed CA roots, the full private key <MathFormula tex="d" /> <strong>never exists in RAM</strong>—not at key generation
                  (via Distributed Key Generation, DKG) and not during signing. Running <em>proactive share refresh</em> (adding shares of zero{' '}
                  <MathFormula tex="\delta(0) = 0" />) periodically invalidates old shares stolen before rotation without changing public key <MathFormula tex="Q = [d]G" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Beaver Triples speed up online MPC multiplication:</strong> Given precomputed secret-shared <MathFormula tex="[a], [b], [c]" /> where{' '}
                <MathFormula tex="c = ab" />, to multiply secret-shared <MathFormula tex="[x]" /> and <MathFormula tex="[y]" />, parties locally compute{' '}
                <MathFormula tex="[d] = [x] - [a]" /> and <MathFormula tex="[e] = [y] - [b]" />, open only the masked random values <MathFormula tex="d, e" />, and
                locally evaluate the linear formula:
                <MathFormula tex="[x \cdot y] = [c] + d[b] + e[a] + d \cdot e" display />
              </p>
              <p>
                <strong>Why Threshold ECDSA is harder than FROST:</strong> Remember Chapter 4—ECDSA computes <MathFormula tex="s = k^{-1}(z + rd) \bmod n" />. Both{' '}
                <MathFormula tex="k^{-1}" /> and the product <MathFormula tex="k^{-1} \cdot d" /> are non-linear in secret shares, forcing extra MtA rounds and zero-knowledge
                range proofs (Paillier/bit-decomposition) to stop a corrupt signer from biasing <MathFormula tex="k" /> or aborting selectively.
              </p>
            </>
          ),
          references: [
            {
              label: 'Multiparty Computation from Somewhat Homomorphic Encryption (SPDZ)',
              authors: 'Damgård, Pastro, Smart, Zakarias',
              venue: 'CRYPTO',
              year: 2012,
            },
            {
              label: 'FROST: Flexible Round-Optimized Schnorr Threshold Signatures',
              authors: 'Komlo, C., & Goldberg, I.',
              venue: 'SAC (Selected Areas in Cryptography)',
              year: 2020,
            },
            {
              label: 'RFC 9591: Two-Round Threshold Schnorr Signatures with FROST',
              authors: 'Connolly, D., Komlo, C., Goldberg, I., & Wood, C. A.',
              venue: 'IETF',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-mpc-shamir-threshold',
          title: 'Retrieval Check: Secret Sharing, OT & Threshold Signing',
          subtitle: 'Predict → Observe → Explain on MPC quorum thresholds and threshold ECDSA',
          tag: 'Check · Section 7.2',
          visual: (
            <CheckQuestion
              scenario="A custody platform splits an institutional secp256k1 signing key across 5 HSMs in a 3-of-5 threshold MPC setup so any 3 nodes can authorize a transaction without single-point compromise."
              prompt="Which statement accurately describes how a valid ECDSA signature is produced and protected?"
              options={[
                {
                  id: 'a',
                  label: 'Three nodes send shares to a leader who reconstructs d in RAM, signs, and calls explicit_bzero.',
                },
                {
                  id: 'b',
                  label: 'If two nodes collude and leak their shares, attackers recover 40% of the key bits via Lagrange.',
                },
                {
                  id: 'c',
                  label: 'Nodes execute MtA/MPC rounds on their shares to emit (r, s) without ever assembling d in memory.',
                },
                {
                  id: 'd',
                  label: 'Verifiers check 3 separate signatures on-chain because threshold ECDSA triples signature byte size.',
                },
              ]}
              correctId="c"
              explanation="Threshold ECDSA uses MPC (DKG + Multiplicative-to-Additive share protocols) so private key d is never reconstructed in any single host's RAM, while emitting one standard 64-byte (r, s) signature indistinguishable to verifiers. Furthermore, t−1 = 2 Shamir shares reveal 0 bits of d."
            />
          ),
          notes: (
            <p>
              Reconstructing <MathFormula tex="d" /> on a coordinator node (&ldquo;dealer-in-the-middle&rdquo;) defeats the core security property of threshold MPC: a single
              compromised coordinator steals the whole key in RAM during signing.
            </p>
          ),
        },
      ],
    },
    {
      id: 'fhe-noise-bootstrapping-lab',
      number: '7.3',
      title: 'Fully Homomorphic Encryption (FHE) & Interactive Lab',
      depth: 'internals',
      summary:
        'Compute directly over encrypted LWE ciphertexts, track multiplicative noise growth toward the q/2t ceiling, reset noise via Gentry bootstrapping, compare BFV/CKKS/TFHE, and run the interactive multi-domain lab.',
      terms: [
        'FHE',
        'LWE Noise',
        'Leveled FHE',
        'Bootstrapping',
        'BFV',
        'CKKS',
        'TFHE',
        'Relinearization',
      ],
      slides: [
        {
          id: 'fhe-lwe-ciphertext-arithmetic',
          title: 'FHE First Principles: LWE Ciphertext Arithmetic & Noise Growth',
          subtitle: 'Why encrypted additions are nearly free while multiplications explode noise toward the decryption ceiling',
          tag: 'Concept · LWE Noise Mechanics',
          fragments: 2,
          takeaway:
            'In LWE-based FHE, noise hides the plaintext; homomorphic addition grows noise linearly (e₁ + e₂), whereas multiplication blows up noise via cross-terms (~O(t·max(e₁,e₂)) in BFV or ~t·e₁·e₂ in BGV), corrupting decryption once |e| reaches q / 2t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FheNoiseBootstrapSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      LWE / Ring-LWE (RLWE) Ciphertext Encoding
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Ring-LWE (RLWE)</strong> extends Ch 6&apos;s LWE into polynomial rings{' '}
                      <MathFormula tex="\mathbb{Z}_q[X]/(X^N+1)" />. In <strong>BFV</strong> MSB encoding, encrypt{' '}
                      <MathFormula tex="m \in \mathbb{Z}_t" /> as <MathFormula tex="b = \langle \mathbf{a}, \mathbf{s} \rangle + e + \Delta m \pmod q" />{' '}
                      (<MathFormula tex="\Delta = \lfloor q/t \rfloor" /> places <MathFormula tex="m" /> in <em>MSBs</em>, error <MathFormula tex="e" /> in <em>LSBs</em>), whereas <strong>BGV</strong> encodes <MathFormula tex="m + t e" /> in <em>LSBs</em>.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Add vs. Multiply Noise Law
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>Add:</strong> <MathFormula tex="\text{Dec}(ct_1 + ct_2)" /> has error <MathFormula tex="e_1 + e_2" /> (adds linearly—thousands of adds fit easily).
                        </li>
                        <li>
                          <strong>Multiply:</strong> In BGV LSB encoding, cross-terms yield <MathFormula tex="\approx t \cdot (e_1 e_2)" />; in BFV MSB encoding, scaling by <MathFormula tex="t/q" /> gives <MathFormula tex="\approx O(t \cdot \max(e_1, e_2)) + \frac{t}{q} e_1 e_2" /> plus relinearization key-switching noise—depth <MathFormula tex="D" /> explodes unless <MathFormula tex="q" /> grows or noise is refreshed!
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does multiplication also increase ciphertext dimension before relinearization?</strong> Multiplying two degree-1 polynomials{' '}
                <MathFormula tex="(c_0 + c_1 s) \cdot (c'_0 + c'_1 s)" /> yields a degree-2 polynomial in <MathFormula tex="s" />:{' '}
                <MathFormula tex="d_0 + d_1 s + d_2 s^2" />. A public <strong>Relinearization Key</strong> (an encryption of <MathFormula tex="s^2" /> under{' '}
                <MathFormula tex="s" />) folds <MathFormula tex="d_2 s^2" /> back into 2 ciphertext components at the cost of a small additive key-switching noise term.
              </p>
              <p>
                <strong>Leveled FHE:</strong> If you know the maximum multiplicative depth <MathFormula tex="D" /> ahead of time (e.g., a depth-5 credit score or logistic
                regression), you can pick a large enough ciphertext modulus <MathFormula tex="q" /> (say 200–400 bits via RNS limbs) so noise never hits{' '}
                <MathFormula tex="q / 2t" />—avoiding expensive bootstrapping altogether!
              </p>
            </>
          ),
          references: [
            {
              label: 'Fully Homomorphic Encryption using Ideal Lattices',
              authors: 'Craig Gentry',
              venue: 'STOC',
              year: 2009,
            },
          ],
        },
        {
          id: 'gentry-bootstrapping-schemes',
          title: "Gentry's Bootstrapping & BFV / CKKS / TFHE Trade-offs",
          subtitle: 'Homomorphically running Dec inside Enc to reset noise—and choosing the right FHE family for integers, ML, or branching',
          tag: 'Mechanism · Unbounded Depth & Schemes',
          fragments: 2,
          takeaway:
            'Gentry bootstrapping evaluates Dec(sk, ct) homomorphically using an encrypted secret key Enc(sk), yielding a fresh ciphertext with low noise; BFV excels at exact integers, CKKS at approximate ML vectors, and TFHE at fast LUT/boolean branching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Gentry Bootstrapping: Squashing Noisy Ciphertexts into Fresh Noise"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Publish Circular Encryption of Secret Key',
                    tex: '\\text{BootKey} = \\text{Enc}_{pk}(sk) \\quad (\\text{requires circular security assumption})',
                    note: 'Server holds Enc(sk) publicly—it cannot decrypt anything, yet it can feed sk into homomorphic circuits.',
                  },
                  {
                    label: '2. Homomorphically Evaluate Decryption Circuit on Noisy ct',
                    tex: "ct' = \\text{Eval}\\bigl(\\text{Dec}(\\cdot,\\, ct),\\; \\text{Enc}_{pk}(sk)\\bigr) \\implies \\text{Dec}_{sk}(ct') = \\text{Dec}_{sk}(ct) = m",
                    note: 'Running Dec removes the old accumulated error e_old and leaves ONLY the fixed, small noise of the Dec circuit itself!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      BFV / BGV (Exact Integers)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Brakerski–Fan–Vercauteren (BFV)</strong> &amp; <strong>Brakerski–Gentry–Vaikuntanathan (BGV)</strong> give exact modular arithmetic over{' '}
                      <MathFormula tex="\mathbb{Z}_t" /> with <strong>SIMD slot packing</strong> (4,096–16,384 integers in one <strong>Ring-LWE (RLWE)</strong> ciphertext). Great for private SQL; heavy bootstrapping (~0.1–1s).
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      CKKS (Approximate ML)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Cheon–Kim–Kim–Song (CKKS)</strong> encodes fixed-point real/complex vectors where noise blends into LSB rounding error. Ideal for encrypted dot products &amp; neural nets; needs rescaling and IND-CPA<MathFormula tex="^D" /> care on shared decryptions.
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      TFHE / CGGI (Fast Bootstrap)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Torus FHE (TFHE / Chillotti–Gama–Georgieva–Izabachène, CGGI)</strong> runs{' '}
                      <strong>Programmable Bootstrapping</strong> to evaluate a 4–8 bit lookup table (ReLU, sign) <em>during</em> noise refresh in ~10–20 ms per gate—unmatched for branching.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="CKKS IND-CPA^D Trap (Li–Micciancio, 2021)">
                  Because CKKS treats LWE noise as part of the approximate value, returning <em>decrypted outputs</em> <MathFormula tex="\tilde{m} = m + e" /> to an
                  untrusted party leaks linear equations in the secret key <MathFormula tex="sk" />! Production CKKS systems that reveal decrypted results must add fresh
                  differential/flooding noise before sharing outputs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does Programmable Bootstrapping (TFHE) work so fast?</strong> Instead of packing 16,384 values into one huge <MathFormula tex="N = 32768" />{' '}
                ring ciphertext, TFHE encrypts a single small integer (e.g. 4 bits) in a compact LWE vector and encodes the LWE inner product{' '}
                <MathFormula tex="b - \langle \mathbf{a}, \mathbf{s} \rangle" /> into the exponent of <MathFormula tex="X^k" /> inside an RLWE test polynomial{' '}
                <MathFormula tex="T(X)" />. Rotating <MathFormula tex="T(X)" /> homomorphically via Controlled Multiplexer (CMUX) gates both resets noise <em>and</em> evaluates an arbitrary non-linear Lookup Table (LUT)!
              </p>
            </>
          ),
          references: [
            {
              label: 'TFHE: Fast Fully Homomorphic Encryption over the Torus',
              authors: 'Chillotti, Gama, Georgieva, Izabachène',
              venue: 'Journal of Cryptology',
              year: 2020,
            },
            {
              label: 'On the Security of Homomorphic Encryption on Approximate Numbers (CKKS IND-CPAD)',
              authors: 'Li, Micciancio',
              venue: 'EUROCRYPT',
              year: 2021,
            },
          ],
        },
        {
          id: 'fhe-overhead-reality-check',
          title: 'The FHE Performance Gap & Choosing Between ZKP, MPC & FHE',
          subtitle: 'Why encrypted compute still carries a 10⁴×–10⁶× penalty—and an architectural decision guide for staff engineers',
          tag: 'SOTA · Cost Model & Selection',
          fragments: 2,
          takeaway:
            'FHE achieves zero-interaction outsourced computation at a 10⁴×–10⁶× CPU slowdown and KB-to-MB ciphertext expansion; use ZKP for verifiable integrity, MPC for multi-party joint inputs, and FHE when a single untrusted server must compute blind.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Order-of-Magnitude Latency per 64-bit / Non-Linear Operation (Log₁₀ Scale)"
                defaultScale="log"
                footnote="Illustrative latency orders of magnitude (single-core CPU unless noted). SIMD batching in BFV/CKKS amortizes per-element cost over 4k–16k slots; GPU/ASIC FHE accelerators aim to close the gap by ~100×."
                items={[
                  {
                    label: 'Plaintext CPU op',
                    sublabel: 'Native 64-bit ALU / AVX2 instruction',
                    value: 1,
                    displayValue: '~1 ns (1×)',
                    tone: 'ok',
                  },
                  {
                    label: 'MPC Online (SPDZ / Yao)',
                    sublabel: 'LAN/WAN network-bound per round/gate',
                    value: 10000,
                    displayValue: '~10 µs (10⁴×)',
                    tone: 'accent',
                  },
                  {
                    label: 'zk-SNARK Prover',
                    sublabel: 'MSM + NTT per constraint/gate',
                    value: 50000,
                    displayValue: '~50 µs (5·10⁴×)',
                    tone: 'purple',
                  },
                  {
                    label: 'FHE Bootstrapped Op',
                    sublabel: 'Amortized BFV / fast TFHE gate w/ refresh (10⁴×–10⁶×)',
                    value: 1000000,
                    displayValue: '~1 ms (10⁶×)',
                    tone: 'danger',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Architectural Decision Matrix: ZKP vs. MPC vs. FHE">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem' }}>
                    <li>
                      <strong>Use ZKP</strong> when <em>one prover</em> already holds all secrets and must convince <em>public verifiers</em> that <MathFormula tex="y = f(x, w)" />{' '}
                      was computed honestly (e.g., ZK-rollups, anonymous credentials, verifiable ML inference).
                    </li>
                    <li>
                      <strong>Use MPC</strong> when <em>multiple parties</em> each hold private inputs <MathFormula tex="x_i" /> and can stay online together (e.g., threshold
                      key custody, private set intersection, collaborative analytics).
                    </li>
                    <li>
                      <strong>Use FHE</strong> when a <em>thin client</em> wants to offload computation on encrypted data to <em>one untrusted cloud server</em> with zero
                      client interaction during execution (e.g., encrypted search, private PIR/database queries).
                    </li>
                  </ul>
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)', padding: '0.6rem 0.85rem' }}>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Memory Bandwidth Bottleneck:</strong> A single Ring-LWE (RLWE) ciphertext expands a 64-bit integer into ~64 KB–1 MB of NTT polynomials, making modern FHE
                    heavily <strong>HBM/cache-bandwidth bound</strong> rather than just compute-bound.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Can you combine them?</strong> Yes! Real SOTA architectures blend all three:
              </p>
              <ul>
                <li>
                  <strong>Verifiable FHE:</strong> Run FHE on an untrusted cloud server and attach a zk-SNARK proving the server applied the FHE circuit honestly (since FHE
                  alone guarantees confidentiality, <em>not</em> server integrity!).
                </li>
                <li>
                  <strong>Threshold FHE (Multiparty FHE):</strong> Share the FHE secret key <MathFormula tex="sk" /> across <MathFormula tex="n" /> parties via Shamir/MPC so
                  no single server can decrypt ciphertexts, and only a <MathFormula tex="t" />-quorum can threshold-decrypt the final result.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zk-mpc-fhe-interactive-lab',
          title: 'Interactive Lab: R1CS Witness Checker, Shamir (t, n) & FHE Noise',
          subtitle: 'Predict → Observe → Explain across all three privacy-enhancing cryptographic primitives',
          tag: 'Interactive Lab · ZKP + MPC + FHE',
          visual: <ZkProofAndMpcLab />,
          notes: (
            <>
              <p>
                <strong>How to explore this lab:</strong>
              </p>
              <ul>
                <li>
                  <strong>R1CS Presets:</strong> Test why tampering an intermediate wire <MathFormula tex="t_2" /> to fake output <MathFormula tex="y = 40" /> passes Gate 3
                  yet immediately fails Gate 2 mod 97.
                </li>
                <li>
                  <strong>Shamir (3, 5) Presets:</strong> Verify Lagrange interpolation over <MathFormula tex="\mathbb{F}_{257}" /> with 3 shares recovers{' '}
                  <MathFormula tex="s = 42" />, whereas holding 2 shares lets you construct a valid quadratic for <em>any</em> guessed secret <MathFormula tex="s^* \in [0, 256]" />.
                </li>
                <li>
                  <strong>FHE Noise Presets:</strong> Watch multiplicative noise breach the <MathFormula tex="q/4 = 65{,}536" /> ceiling at Mul #4—and toggle{' '}
                  <strong>Gentry Bootstrapping</strong> after Mul #2 to keep the depth-4 circuit cleanly decryptable.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-fhe-noise-bootstrapping',
          title: 'Retrieval Check: FHE Noise, Bootstrapping & Primitive Selection',
          subtitle: 'Predict → Observe → Explain on LWE noise ceilings and FHE vs MPC vs ZKP',
          tag: 'Check · Section 7.3',
          visual: (
            <CheckQuestion
              scenario="A healthcare startup wants an untrusted cloud GPU to evaluate a deep 12-layer encrypted neural network on a patient's MRI scan while the patient's laptop goes offline right after uploading Enc(scan)."
              prompt="Which engineering constraint and primitive choice matches this requirement?"
              options={[
                {
                  id: 'a',
                  label: 'Use Yao Garbled Circuits, because the patient laptop stays offline after uploading one garbled table.',
                },
                {
                  id: 'b',
                  label: 'Use plain Leveled BFV with a 16-bit modulus q, because multiplications reduce LWE noise linearly.',
                },
                {
                  id: 'c',
                  label: 'Use a Groth16 zk-SNARK on the cloud GPU, because SNARKs hide the MRI scan from the GPU server itself.',
                },
                {
                  id: 'd',
                  label: 'Use FHE (CKKS/TFHE) with bootstrapping or a large leveled modulus, accepting ~10⁴×–10⁶× compute overhead.',
                },
              ]}
              correctId="d"
              explanation="Only FHE lets an untrusted single server compute non-interactively over encrypted inputs while the client is offline. Because 12 multiplicative layers blow up LWE noise exponentially, the system needs either a large leveled modulus q or bootstrapping (accepting orders-of-magnitude FHE overhead). By contrast, Yao requires OT interaction with the client, and ZKPs prove integrity of data the prover already sees."
            />
          ),
          notes: (
            <p>
              Keep the core boundary crystal clear: <strong>FHE protects data from the server</strong> (server computes blind); <strong>ZKP protects the verifier from a lying prover</strong> (prover sees the secret witness!).
            </p>
          ),
        },
      ],
    },
  ],
};
