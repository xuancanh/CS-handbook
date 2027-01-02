import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { MpcGarbledAndThresholdLab } from './labs/MpcGarbledAndThresholdLab';

function YaoOptimizationSvg() {
  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Yao Garbled Circuit optimization stack showing classic 4-ciphertext truth table, Point-and-Permute color-bit indexing, Free-XOR global offset Delta eliminating XOR ciphertexts, and Half-Gates shrinking AND gates to 2 ciphertexts (32 bytes)"
    >
      <rect x="14" y="10" width="812" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Yao Garbled Gate Optimization Stack (Per Gate Bandwidth at 128-Bit Security)
      </text>

      <rect x="28" y="52" width="182" height="164" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="119" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">1. Naive Yao (1986)</text>
      <text x="119" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">AND: 4 CTs (64 B)</text>
      <text x="119" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">XOR: 4 CTs (64 B)</text>
      <text x="119" y="142" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Evaluator trial-decrypts</text>
      <text x="119" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">all 4 shuffled rows</text>
      <text x="119" y="196" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--danger)">4× AES calls per gate</text>

      <rect x="228" y="52" width="182" height="164" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="319" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">2. Point-and-Permute</text>
      <text x="319" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">Color bit p = LSB(k)</text>
      <text x="319" y="116" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Rows ordered by (p_A, p_B)</text>
      <text x="319" y="142" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Evaluator decrypts ONLY</text>
      <text x="319" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">row [p_A, p_B] directly</text>
      <text x="319" y="196" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--accent)">1× hash call (no padding)</text>

      <rect x="428" y="52" width="182" height="164" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="519" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">3. Free-XOR (2008)</text>
      <text x="519" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">k_w¹ = k_w⁰ ⊕ Δ</text>
      <text x="519" y="116" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--teal)">XOR: 0 CTs (0 B!)</text>
      <text x="519" y="142" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">k_out = k_u ⊕ k_v locally</text>
      <text x="519" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Zero network &amp; zero AES</text>
      <text x="519" y="196" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--teal)">Only AND gates cost bytes</text>

      <rect x="628" y="52" width="184" height="164" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="720" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">4. Half-Gates (2015)</text>
      <text x="720" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">a∧b = (a∧r) ⊕ (a∧(b⊕r))</text>
      <text x="720" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">AND: 2 CTs (32 B)</text>
      <text x="720" y="142" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Splits AND into 2 half-gates</text>
      <text x="720" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">compatible with Free-XOR</text>
      <text x="720" y="196" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ok)">Production 2PC baseline</text>
    </svg>
  );
}

export const mpcSecretSharingEnginesTopic: Topic = {
  id: 'mpc-secret-sharing-engines',
  number: '10.1',
  title: 'Secret Sharing, VSS/DKG, Security Models & MPC Execution Engines',
  summary:
    'Build from additive two-party sharing and Shamir (t, n) polynomials to Feldman/Pedersen VSS, Distributed Key Generation (DKG), Semi-Honest vs. Malicious (UC) security, Oblivious Transfer (IKNP/Silent OT), Yao Garbled Circuits, Beaver Triples, and SPDZ.',
  status: 'ready',
  sections: [
    {
      id: 'mpc-shamir-vss-security-models',
      number: '10.1',
      title: 'Secret Sharing, Feldman/Pedersen VSS, DKG & UC Security Models',
      depth: 'concept',
      summary:
        'Two-party privacy intuition, Shamir (t, n) Lagrange interpolation, verifiable secret sharing (Feldman & Pedersen), dealerless DKG, and Semi-Honest vs. Malicious (UC) adversarial models.',
      prerequisites: [
        'Chapter 1 (Information-theoretic secrecy & simulation)',
        'Chapter 4 (Elliptic curve groups)',
        'Chapter 9 (Pedersen commitments & Zero-Knowledge intuition)',
      ],
      terms: [
        'Additive Secret Sharing',
        'Shamir (t, n) Secret Sharing',
        'Lagrange Interpolation',
        'Feldman VSS',
        'Pedersen VSS',
        'Distributed Key Generation (DKG)',
        'Semi-Honest vs. Malicious',
        'Universal Composability (UC)',
      ],
      slides: [
        {
          id: 'mpc-two-party-additive-intuition',
          title: 'First Principles: Computing Together Without a Trusted Dealer',
          subtitle: 'Why additive splitting over F_17 hides private salaries—and why availability demands threshold (t, n)',
          tag: 'Stage 1 · Intuition',
          fragments: 2,
          takeaway:
            'Additive secret sharing splits s = s₁ + s₂ (mod p) so neither party sees s alone; Shamir (t, n) generalizes this to degree-(t−1) polynomials so losing up to n − t hosts never loses the secret.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Toy Example: Computing Alice + Bob Salary Sum mod 17
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Alice holds <MathFormula tex="x = 9" />, Bob holds <MathFormula tex="y = 5" />. Each splits their
                    number into two random additive shares mod 17:
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>Alice picks <MathFormula tex="r_A = 14" />, keeps <MathFormula tex="x_1 = 14" />, sends <MathFormula tex="x_2 = 9 - 14 \equiv 12" /> to Bob.</li>
                      <li>Bob picks <MathFormula tex="r_B = 6" />, keeps <MathFormula tex="y_2 = 6" />, sends <MathFormula tex="y_1 = 5 - 6 \equiv 16" /> to Alice.</li>
                      <li>Each adds locally: <MathFormula tex="s_1 = 14 + 16 \equiv 13" />, <MathFormula tex="s_2 = 12 + 6 \equiv 1" />.</li>
                      <li>Reveal shares: <MathFormula tex="13 + 1 = 14 = 9 + 5" />—neither learns the other&apos;s salary!</li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Additive n-of-n Fails Availability
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Additive sharing <MathFormula tex="s = \sum_{i=1}^n s_i \pmod p" /> gives maximum{' '}
                      <MathFormula tex="(n-1)" />-party secrecy, yet losing <em>a single disk</em> destroys <MathFormula tex="s" />{' '}
                      permanently. Conversely, replicating <MathFormula tex="s" /> leaks everything on 1 breach. We need{' '}
                      <strong>threshold <MathFormula tex="(t, n)" /></strong>: any <MathFormula tex="t" /> reconstruct, while{' '}
                      <MathFormula tex="t - 1" /> learn 0 bits.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="No Single Point of Compromise — Even at Key Generation">
                  In true MPC, we do not trust one server (&ldquo;dealer&rdquo;) to generate secret <MathFormula tex="s" />{' '}
                  in RAM and slice it up afterward. Every participant generates an independent sub-secret and exchanges
                  shares so the joint secret <MathFormula tex="s = \sum s_i" /> <em>never exists in any single host&apos;s memory</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two panels above:</strong> In the left card, Alice (salary 9) and Bob (salary 5)
                work mod 17 so every random mask wraps uniformly around the clock: Alice sends <code>x₂ = 12</code>, Bob
                sends <code>y₁ = 16</code>, each adds locally (<code>s₁ = 13</code>, <code>s₂ = 1</code>), and only the
                final sum <code>13 + 1 = 14</code> is revealed. Notice the direct link to Chapter 1&apos;s One-Time Pad:
                subtracting a uniform random <MathFormula tex="r" /> mod 17 hides Alice&apos;s salary perfectly!
              </p>
              <p>
                The right card exposes the availability flaw of <em>n-of-n</em> additive sharing: losing a single server
                destroys the sum forever. That motivates <strong>threshold (t, n)</strong> sharing (any <code>t</code>
                out of <code>n</code> reconstruct), plus dealerless generation so no host ever holds the full secret.
              </p>
            </>
          ),
        },
        {
          id: 'shamir-lagrange-it-secrecy',
          title: 'Shamir (t, n) Secret Sharing & Lagrange Interpolation',
          subtitle: 'Degree-(t − 1) polynomials over F_p delivering information-theoretic threshold secrecy',
          tag: 'Stage 2 · Shamir (t, n)',
          fragments: 2,
          takeaway:
            'Encoding secret s = f(0) in a random degree-(t−1) polynomial over F_p ensures any t shares uniquely interpolate s via linear Lagrange weights λⱼ, while t−1 shares leave all p secrets equally probable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Polynomial Encoding Over Finite Field F_p
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Pick prime <MathFormula tex="p > n" />, sample random coefficients{' '}
                    <MathFormula tex="a_1, \dots, a_{t-1} \xleftarrow{\$} \mathbb{F}_p" />, and set:
                    <div style={{ margin: '0.25rem 0' }}>
                      <MathFormula tex="f(X) = s + a_1 X + a_2 X^2 + \dots + a_{t-1} X^{t-1} \pmod p" />
                    </div>
                    Party <MathFormula tex="i" /> receives <MathFormula tex="(i, y_i) = (i, f(i))" />.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Information-Theoretic Secrecy Proof
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Given any <MathFormula tex="t - 1" /> shares, for <em>every</em> candidate secret{' '}
                      <MathFormula tex="s^* \in \mathbb{F}_p" /> there exists a <strong>unique</strong> degree-
                      <MathFormula tex="(t-1)" /> polynomial passing through <MathFormula tex="(0, s^*)" /> and those{' '}
                      <MathFormula tex="t - 1" /> points. Even an unbounded adversary learns <strong>0 bits</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Derivation
                  title="Lagrange Reconstruction at X = 0 & Linear Homomorphism"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Public Lagrange Basis Coefficient for Quorum S (|S| = t)',
                      tex: '\\lambda_{j, S} = \\prod_{m \\in S,\\, m \\neq j} \\frac{-x_m}{x_j - x_m} \\pmod p',
                      note: 'Depends ONLY on public x-indices; converts Shamir shares y_j into additive shares y_j·λ_j!',
                    },
                    {
                      label: '2. Reconstruct Secret s = f(0)',
                      tex: 's = f(0) = \\sum_{j \\in S} y_j \\cdot \\lambda_{j, S} \\pmod p',
                      note: 'In threshold signing, parties multiply by λ_j locally and publish [λ_j·y_j]G instead of y_j!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two top cards and the Derivation below:</strong> Encode secret{' '}
                <code>s = f(0)</code> as the y-intercept of a random degree-<code>(t − 1)</code> polynomial over a prime
                field <MathFormula tex="\mathbb{F}_p" /> (so two points fix a line, three fix a parabola, etc.). Given
                only <code>t − 1</code> points, every candidate y-intercept <code>s*</code> fits a unique valid
                polynomial—giving true <em>information-theoretic</em> secrecy!
              </p>
              <p>
                The 2-step Derivation converts Shamir shares into additive shares using public Lagrange weights{' '}
                <code>λ_j</code> (depending only on x-indices). <strong>Why never share over plain integers{' '}
                <MathFormula tex="\mathbb{Z}" />?</strong> Over integers, seeing even <code>f(1) = s + a₁</code> leaks
                size and divisibility hints about <code>s</code>! Always work in a finite field (<MathFormula tex="\mathbb{F}_p" />{' '}
                or <MathFormula tex="\mathbb{F}_{2^8}" /> in HashiCorp Vault&apos;s Shamir unseal).
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Share a Secret',
              authors: 'Adi Shamir',
              venue: 'Commun. ACM',
              year: 1979,
            },
          ],
        },
        {
          id: 'vss-feldman-pedersen-dkg',
          title: 'Feldman & Pedersen VSS + Distributed Key Generation (DKG)',
          subtitle: 'Preventing cheating dealers and eliminating trusted dealers completely',
          tag: 'Stage 2–3 · VSS & DKG',
          fragments: 2,
          takeaway:
            'Feldman VSS publishes C_k = [a_k]G so each party checks its share in the exponent; Pedersen VSS adds blinding [b_k]H for information-theoretic hiding; DKG sums n independent VSS instances so nobody ever knows the secret key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Feldman VSS (1987) — Verifying Shares Publicly
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    How does party <MathFormula tex="i" /> know the dealer didn&apos;t hand out inconsistent random numbers?
                    Dealer broadcasts coefficient commitments <MathFormula tex="C_0 = [s]G, C_1 = [a_1]G, \dots, C_{t-1} = [a_{t-1}]G" />.
                    Party <MathFormula tex="i" /> verifies:
                    <div style={{ margin: '0.25rem 0' }}>
                      <MathFormula tex="[y_i]G \stackrel{?}{=} \sum_{k=0}^{t-1} [i^k] C_k" />
                    </div>
                    <strong>Trade-off:</strong> Public <MathFormula tex="C_0 = [s]G" /> leaks computational DLP info (not IT-hiding).
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Pedersen VSS (1991) &amp; Dealerless DKG
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Pedersen VSS</strong> pairs <MathFormula tex="f(X)" /> with random blinding polynomial{' '}
                      <MathFormula tex="g(X)" /> and commits <MathFormula tex="C_k = [a_k]G + [b_k]H" /> (independent
                      generator <MathFormula tex="H" /> with unknown <MathFormula tex="\log_G H" />)—achieving{' '}
                      <strong>information-theoretic hiding</strong> of <MathFormula tex="s" />!
                      <br />
                      <strong>Pedersen DKG:</strong> All <MathFormula tex="n" /> nodes act as simultaneous VSS dealers for
                      sub-secrets <MathFormula tex="u_j" />; node <MathFormula tex="i" />&apos;s final share is{' '}
                      <MathFormula tex="s_i = \sum_j f_j(i)" />, giving joint key <MathFormula tex="Y = \sum_j [u_j]G" />.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Gennaro et al. (1999) DKG Biasing Trap">
                  In naive Feldman-DKG, a corrupt last-to-reveal party can see others&apos; <MathFormula tex="C_{j,0}" />{' '}
                  commitments and selectively abort to bias the distribution of public key <MathFormula tex="Y" />! Modern
                  DKGs (<strong>JF-DKG</strong> / Pedersen-DKG + proof-of-knowledge of <MathFormula tex="u_j" /> before
                  opening) enforce commit-then-open rounds so the public key remains uniform.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through Feldman VSS (left) vs. Pedersen VSS &amp; DKG (right):</strong> Plain Shamir trusts
                the dealer not to hand out garbage points. <strong>Feldman VSS</strong> (<em>Verifiable Secret
                Sharing</em>) lets every party check its share against published curve points{' '}
                <code>C_k = [a_k]G</code>—fast, yet <code>C_0 = [s]G</code> exposes the secret computationally.{' '}
                <strong>Pedersen VSS</strong> adds a blinding polynomial <code>g(X)</code> on an independent generator{' '}
                <code>H</code> (where nobody knows <MathFormula tex="\log_G H" />), giving <em>information-theoretic
                hiding</em> and computational binding!
              </p>
              <p>
                To eliminate the trusted dealer altogether, <strong>DKG</strong> (<em>Distributed Key Generation</em>)
                runs <code>n</code> parallel VSS instances and sums each party&apos;s received shares—so the joint
                secret key <code>s</code> never exists on any single machine!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Practical Scheme for Non-interactive Verifiable Secret Sharing (Feldman VSS)',
              authors: 'Paul Feldman',
              venue: 'FOCS',
              year: 1987,
            },
            {
              label: 'Secure Distributed Key Generation for Discrete-Log Based Cryptosystems',
              authors: 'Gennaro, Jarecki, Krawczyk, Rabin',
              venue: 'EUROCRYPT / J. Cryptology',
              year: 1999,
            },
          ],
        },
        {
          id: 'mpc-semi-honest-malicious-uc',
          title: 'Security Models: Semi-Honest vs. Malicious & Universal Composability (UC)',
          subtitle: 'The Real-vs-Ideal simulation paradigm, dishonest majority, and concurrent composition',
          tag: 'Stage 2 · Formal MPC Security',
          fragments: 2,
          takeaway:
            'MPC proves security by showing a Simulator S in the Ideal World (where a trusted box F computes f and returns only outputs) reproduces the Real World adversary view; UC guarantees security even when protocols run concurrently.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Semi-Honest (Passive)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Corrupted parties follow the exact protocol code but try to infer peers&apos; secrets from transcripts
                    and internal state. Fast (e.g., plain Yao/GMW), yet collapses if an attacker injects malformed shares.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Malicious (Active)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Corrupted parties can send arbitrary garbage, drop messages, or abort after seeing output (<strong>security with abort</strong>). Requires ZK proofs, cut-and-choose, or MACs (<strong>SPDZ</strong>). Under <strong>dishonest majority</strong> (<MathFormula tex="t \ge n/2" />), fairness is impossible (Cleve 1986).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Universal Composability (UC)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Canetti (2001): An interactive environment <MathFormula tex="\mathcal{Z}" /> runs arbitrary protocols
                      concurrently alongside ours. Proving <strong>UC security</strong> (with straight-line extraction in
                      CRS/ROM) ensures composition never leaks secrets across parallel sessions.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Cleve&apos;s Impossibility (1986):</strong> In 2-party computation (or any dishonest majority{' '}
                <MathFormula tex="t \ge n/2" />), no protocol can guarantee <em>fairness</em> (where either both learn the
                output or neither does)—the last party to receive the final bit can always learn the answer and unplug its
                network cable. Hence practical dishonest-majority MPC targets <em>security with abort</em> (or{' '}
                <em>identifiable abort</em>, blaming the exact cheater).
              </p>
            </>
          ),
          references: [
            {
              label: 'Universally Composable Security: A New Paradigm for Cryptographic Protocols',
              authors: 'Ran Canetti',
              venue: 'FOCS',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-mpc-vss-uc',
          title: 'Retrieval Check: Shamir, VSS/DKG & Malicious Security',
          subtitle: 'Predict → Observe → Explain on DKG biasing, Pedersen hiding, and Cleve impossibility',
          tag: 'Check · Section 10.1',
          visual: (
            <CheckQuestion
              scenario="A custody system uses Shamir (3, 5) with Feldman VSS where a single coordinator node generates secret key d, distributes shares, and calls explicit_bzero(d), claiming UC malicious fairness against 3 colluding nodes."
              prompt="Which diagnosis identifies the real architectural flaws in this claim?"
              options={[
                {
                  id: 'a',
                  label: 'A single dealer sees d in RAM (use DKG instead), and with 3-of-5 dishonest majority Cleve’s theorem forbids fairness (only security with abort holds).',
                },
                {
                  id: 'b',
                  label: 'Feldman VSS hides d information-theoretically, while explicit_bzero prevents the dealer from reconstructing d before signing.',
                },
                {
                  id: 'c',
                  label: 'Shamir (3, 5) leaks 60% of d if 2 nodes collude, unless Pedersen commitments use RSA-2048 moduli.',
                },
                {
                  id: 'd',
                  label: 'UC security guarantees simultaneous output delivery even when all 5 nodes run semi-honest code.',
                },
              ]}
              correctId="a"
              explanation="Using a single dealer puts the full secret d in that host's RAM at keygen—eliminating single-point compromise requires Distributed Key Generation (DKG). Furthermore, by Cleve's impossibility result, once a dishonest majority is tolerated (3 of 5 corrupt), guaranteed fairness is impossible; protocols achieve security with (identifiable) abort."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Spot the two structural defects in the claim. First,
                a single coordinator generating <code>d</code> in RAM creates a single point of compromise (even if it
                later calls <code>explicit_bzero</code>); eliminating that requires dealerless <strong>DKG</strong>.
                Second, tolerating 3 corrupt out of 5 nodes is a <strong>dishonest majority</strong> (
                <MathFormula tex="t \ge n/2" />), where <strong>Cleve&apos;s impossibility theorem</strong> forbids
                guaranteed fairness—the last cheater to receive output can abort! Practical dishonest-majority MPC
                targets <em>security with (identifiable) abort</em>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mpc-garbled-ot-spdz',
      number: '10.2',
      title: 'Oblivious Transfer, Yao Garbled Circuits, GMW/BGW, Beaver Triples & SPDZ',
      depth: 'mechanism',
      summary:
        'Execute private Boolean circuits in O(1) rounds via Yao (Point-and-Permute, Free-XOR, Half-Gates) + IKNP/Silent OT, scale arithmetic MPC with Beaver Triples, and catch active cheaters via SPDZ α-MACs.',
      prerequisites: ['Section 10.1 (Secret sharing & security models)'],
      terms: [
        'Oblivious Transfer (OT)',
        'IKNP OT Extension',
        'Silent OT',
        'Yao Garbled Circuits',
        'Point-and-Permute / Free-XOR / Half-Gates',
        'GMW / BGW',
        'Beaver Triples',
        'SPDZ',
      ],
      slides: [
        {
          id: 'oblivious-transfer-iknp-silent',
          title: '1-out-of-2 Oblivious Transfer (OT) & IKNP / Silent OT Extension',
          subtitle: 'The completeness primitive of MPC—and stretching 128 public-key base OTs into millions per second',
          tag: 'Stage 3 · OT & Extensions',
          fragments: 2,
          takeaway:
            'In 1-out-of-2 OT, Receiver learns m_b and nothing about m_{1−b}, while Sender learns nothing about choice bit b; IKNP and Silent OT (Ferret/Silver) turn 128 base OTs into millions of symmetric OTs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Chou–Orlandi Simple Base OT (1-out-of-2 OT over Prime-Order Curve G)"
                actors={[
                  { id: 's', label: 'Sender S', sublabel: 'holds (m₀, m₁)' },
                  { id: 'r', label: 'Receiver R', sublabel: 'holds choice bit b ∈ {0,1}' },
                ]}
                steps={[
                  {
                    from: 's',
                    to: 'r',
                    label: '1. Sample a ← Z_q, send A = [a]G',
                    detail: 'Sender commits ephemeral DH key A.',
                  },
                  {
                    from: 'r',
                    to: 's',
                    label: '2. Sample x ← Z_q; if b=0 send B=[x]G, if b=1 send B=A+[x]G',
                    detail: 'Sender sees a random point B and cannot tell whether R knows log_G(B) or log_G(B−A)!',
                    kind: 'return',
                  },
                  {
                    from: 's',
                    to: 'r',
                    label: '3. Send c₀ = m₀ ⊕ H([a]B) and c₁ = m₁ ⊕ H([a](B−A))',
                    detail: 'Receiver decrypts ONLY c_b via H([x]A), while the other key H([a]([x]G ± A)) requires solving CDH!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      IKNP OT Extension (2003): Matrix Transpose + Hashing
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Running 10M ECC base OTs would take minutes. <strong>IKNP</strong> runs only{' '}
                      <MathFormula tex="\lambda = 128" /> base OTs in <em>reverse</em>, then stretches an{' '}
                      <MathFormula tex="m \times 128" /> bit-matrix via AES/SHA correlation-robust hashes—generating{' '}
                      <strong>10M+ OTs/sec</strong> on one CPU core!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Silent OT (Ferret / Boyle et al. 2019–2024)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      IKNP still sends <MathFormula tex="128" /> bits per OT over the network (~160 MB for 10M OTs).{' '}
                      <strong>Silent OT</strong> combines Puncturable PRFs (GGM trees) with <strong>LPN</strong> (Learning
                      Parity with Noise) codes to generate millions of random OTs locally with <strong>sublinear ~100 KB total communication</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Kilian&apos;s Completeness Theorem (1988):</strong> Oblivious Transfer alone is{' '}
                <em>complete for all of MPC</em>—meaning any multi-party functionality can be built using only OT +
                symmetric cryptography, without needing FHE or pairings!
              </p>
            </>
          ),
          references: [
            {
              label: 'Extending Oblivious Transfers Efficiently (IKNP)',
              authors: 'Ishai, Kilian, Nissim, Petrank',
              venue: 'CRYPTO',
              year: 2003,
            },
            {
              label: 'Ferret: Fast Extension for Correlated OT with Small Communication',
              authors: 'Yang, Weng, Lan, Zhang, Wang',
              venue: 'ACM CCS',
              year: 2020,
            },
          ],
        },
        {
          id: 'yao-garbled-circuits-optimizations',
          title: "Yao's Garbled Circuits: Point-and-Permute, Free-XOR & Half-Gates",
          subtitle: 'Constant-round Boolean 2PC at 32 bytes per AND gate and 0 bytes per XOR gate',
          tag: 'Stage 3 · Boolean 2PC',
          fragments: 2,
          takeaway:
            'Yao Garbled Circuits evaluate arbitrary Boolean circuits in O(1) network rounds; Point-and-Permute removes trial decryptions, Free-XOR makes XOR gates free, and Half-Gates shrinks AND gates to 2 ciphertexts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <YaoOptimizationSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>How Half-Gates Work:</strong> Rewrite <MathFormula tex="a \land b" /> using a random bit{' '}
                      <MathFormula tex="r" /> known to the Garbler as{' '}
                      <MathFormula tex="(a \land r) \oplus (a \land (b \oplus r))" />. The Garbler sends 1 ciphertext for
                      each half-gate (total <strong>2 ciphertexts = 32 B</strong>), and Evaluator combines them with Free-XOR!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="invariant" title="Malicious Yao: Cut-and-Choose vs. Authenticated Garbling">
                    Semi-honest Yao trusts the Garbler not to send a bogus truth table. To stop a malicious Garbler,{' '}
                    <strong>Authenticated Garbling</strong> (Wang–Ranellucci–Katz, CCS 2017) pairs Free-XOR wire labels
                    with SPDZ-style TinyOT MACs so corrupting any single gate fails authentication!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the Yao Optimization Stack diagram left to right (4 stages):</strong> Stage 1
                (<strong>Naive Yao, 1986</strong>) encrypts all 4 rows of a truth table (64 B per AND or XOR gate) and
                forces the Evaluator to trial-decrypt all 4 rows. Stage 2 (<strong>Point-and-Permute</strong>) tags
                every wire label with a random color bit <code>p</code> so the Evaluator jumps straight to 1 row. Stage 3
                (<strong>Free-XOR, 2008</strong>) fixes a global secret offset <code>Δ</code> so{' '}
                <code>k¹ = k⁰ ⊕ Δ</code>—shrinking every XOR gate to <strong>0 bytes</strong> and local XOR only! Stage
                4 (<strong>Half-Gates, 2015</strong>) splits AND into two half-gates—<strong>2 ciphertexts (32 B)</strong>.
              </p>
              <p>
                <strong>2021–2024 SOTA (Three-Halves, Rosulek–Roy CRYPTO 2021):</strong> Linear gate slicing pushed AND
                gates even lower, down to <MathFormula tex="1.5\lambda + 5" /> bits (~24 bytes per AND gate)!
              </p>
            </>
          ),
          references: [
            {
              label: 'Two Halves Make a Whole: Reducing Data Transfer in Garbled Circuits using Half Gates',
              authors: 'Zahur, Rosulek, Evans',
              venue: 'EUROCRYPT',
              year: 2015,
            },
          ],
        },
        {
          id: 'gmw-bgw-beaver-spdz',
          title: 'Arithmetic MPC: GMW/BGW, Beaver Triples & SPDZ Active MACs',
          subtitle: 'Separating heavy cryptography into an input-independent offline phase so online multiplications cost 1 opening',
          tag: 'Stage 3–4 · Arithmetic & Malicious MPC',
          fragments: 2,
          takeaway:
            'Beaver triples precompute random [a], [b], [c=ab] offline so online multiplication costs one linear opening of (d, e); SPDZ authenticates every share with global MAC key α to abort on any active tampering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    GMW (Boolean) vs. BGW (Shamir Arithmetic)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Unlike Yao&apos;s <MathFormula tex="O(1)" />-round garbled tables, <strong>GMW</strong> (1987) shares
                    bits via XOR (<MathFormula tex="\text{XOR}" /> is local, <MathFormula tex="\text{AND}" /> uses 1 OT),
                    and <strong>BGW</strong> (1988) shares field elements via Shamir polynomials (additions are local,
                    multiplications double polynomial degree <MathFormula tex="t-1 \to 2t-2" />, requiring 1 round of
                    degree reduction for <MathFormula tex="t &lt; n/2" />).
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      SPDZ (Damgård et al. 2012): Information-Theoretic α-MACs
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Global secret MAC key <MathFormula tex="\alpha \in \mathbb{F}_p" /> is additively shared across{' '}
                      <MathFormula tex="n" /> parties (<em>nobody knows <MathFormula tex="\alpha" /></em>). Every secret{' '}
                      <MathFormula tex="x" /> carries share + MAC share:
                      <div style={{ margin: '0.2rem 0' }}>
                        <MathFormula tex="\langle x \rangle = (x_i,\, \gamma(x)_i) \quad\text{s.t.}\quad \sum \gamma(x)_i \equiv \alpha \sum x_i \pmod p" />
                      </div>
                      Cheating on any opened value by <MathFormula tex="\Delta \neq 0" /> passes the final MAC check only
                      if the cheater guesses <MathFormula tex="\alpha \Delta \bmod p" /> (prob <MathFormula tex="1/p \approx 2^{-128}" />)!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Derivation
                  title="Beaver Triple Online Multiplication (1 Round per Depth)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Input-Independent Offline Preprocessing (SHE / Overdrive / Silent OT)',
                      tex: '\\text{Generate random } \\langle a \\rangle, \\langle b \\rangle, \\langle c \\rangle \\text{ such that } c = a \\cdot b \\pmod p',
                      note: 'Done overnight before inputs even exist!',
                    },
                    {
                      label: '2. Fast Online Opening of Masked Differences (d, e)',
                      tex: 'd = \\text{Open}(\\langle x \\rangle - \\langle a \\rangle), \\qquad e = \\text{Open}(\\langle y \\rangle - \\langle b \\rangle)',
                      note: 'Uniform random (a, b) act as one-time pads, leaking zero information about x or y.',
                    },
                    {
                      label: '3. Purely Linear Local Combination',
                      tex: '\\langle x \\cdot y \\rangle = \\langle c \\rangle + d\\langle b \\rangle + e\\langle a \\rangle + d \\cdot e',
                      note: 'All terms are linear in existing authenticated shares—check MACs before revealing final output!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How does SPDZ generate Beaver triples offline under dishonest majority?</strong> Modern{' '}
                <code>MP-SPDZ</code> supports <strong>Overdrive</strong> (somewhat homomorphic BGV RLWE ciphertexts computing
                triples in batch + ZK proofs of plaintext knowledge) and <strong>MASCOT / LowGear / Silent-OT</strong>{' '}
                (OT-based triple generation).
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
          ],
        },
        {
          id: 'mpc-interactive-lab',
          title: 'Interactive Lab: Shamir, Yao Garbled Gates, SPDZ α-MAC & Path ORAM',
          subtitle: 'Predict → Observe → Explain across secret sharing, 2PC garbling, active cheating, and ORAM',
          tag: 'Interactive Lab · Section 10.2',
          visual: <MpcGarbledAndThresholdLab />,
          notes: (
            <>
              <p>
                Experiment with all four presets: toggle party shares under Shamir <code>(3, 5)</code>, flip Alice/Bob
                bits and switch <code>AND</code> vs. <code>Free-XOR</code> in Yao, toggle Party 2&apos;s{' '}
                <code>+7</code> share tamper in SPDZ, and click blocks repeatedly in Path ORAM to watch leaf remapping.
              </p>
            </>
          ),
        },
        {
          id: 'check-mpc-yao-spdz',
          title: 'Retrieval Check: OT Extension, Yao Rounds & SPDZ Triples',
          subtitle: 'Predict → Observe → Explain on WAN latency vs. circuit depth and Beaver triples',
          tag: 'Check · Section 10.2',
          visual: (
            <CheckQuestion
              scenario="An engineering team must evaluate an AES-128 PRF (depth 40 AND gates, ~6,800 AND gates total) privately between two servers separated by an 80 ms RTT transcontinental WAN link."
              prompt="Why does Yao's Garbled Circuit with Half-Gates + IKNP OT outperform GMW/SPDZ on wall-clock latency here?"
              options={[
                {
                  id: 'a',
                  label: 'Yao runs in 40 sequential OT rounds matching AES depth, while GMW requires FHE bootstrapping per gate.',
                },
                {
                  id: 'b',
                  label: 'GMW requires sending 64 KB per XOR gate over WAN, whereas Yao executes arithmetic mod p without OTs.',
                },
                {
                  id: 'c',
                  label: 'Yao evaluates the entire depth-40 circuit in O(1) network rounds (~160 ms WAN RTT) vs. 40 sequential RTTs (~3.2 s) for GMW/SPDZ.',
                },
                {
                  id: 'd',
                  label: 'IKNP OT eliminates the need for garbled tables so Yao transmits 0 bytes for AND gates.',
                },
              ]}
              correctId="c"
              explanation="Because Yao sends the entire garbled circuit in one batch (plus 1 round for IKNP/Silent OT), its round complexity is O(1) regardless of circuit depth (~218 KB for 6,800 Half-Gate ANDs). By contrast, GMW and SPDZ open masked values at every multiplicative layer, incurring 40 sequential 80 ms RTTs (= 3.2 seconds of pure speed-of-light wait)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Compare <em>round count</em> vs.{' '}
                <em>bandwidth</em> across the 80 ms transcontinental link! Because AES-128 has multiplicative depth 40,
                interactive secret-sharing engines (<code>GMW</code> / <code>SPDZ</code>) must open masked values at
                each AND layer—spending <strong>40 × 80 ms = 3.2 seconds</strong> just waiting for light in fiber!{' '}
                <strong>Yao Garbled Circuits</strong> ship the entire garbled circuit in one flight (~218 KB with
                Half-Gates), finishing in <code>O(1)</code> rounds (~160 ms). Over a 0.2 ms LAN, the trade-off flips
                and Silent-OT SPDZ overtakes Yao!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
