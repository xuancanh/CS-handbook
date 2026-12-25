import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

const R1CS_CHECKER_CODE = `# Verify R1CS witness z = [1, x, y, t1, t2] for y = x^3 + x + 5 (mod p)
def verify_r1cs(p: int, z: list[int]) -> bool:
    # Each constraint: (a . z) * (b . z) == (c . z) mod p
    constraints = [
        ([0, 1, 0, 0, 0], [0, 1, 0, 0, 0], [0, 0, 0, 1, 0]), # t1 = x * x
        ([0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 0, 0, 1]), # t2 = t1 * x
        ([5, 1, 0, 0, 1], [1, 0, 0, 0, 0], [0, 0, 1, 0, 0]), # y  = t2 + x + 5
    ]
    for a, b, c in constraints:
        az = sum(ai * zi for ai, zi in zip(a, z)) % p
        bz = sum(bi * zi for bi, zi in zip(b, z)) % p
        cz = sum(ci * zi for ci, zi in zip(c, z)) % p
        if (az * bz) % p != cz:
            return False
    return True`;

function ZkpTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 840 350"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of modern zero-knowledge proof systems: Groth16, PLONK with KZG, Halo2 with IPA, and STARKs with FRI across arithmetization, polynomial commitments, trusted setup, post-quantum security, and proof size"
    >
      {/* Header Banner */}
      <rect x="16" y="12" width="808" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="420" y="39" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        SNARK / STARK Architecture Stack = Arithmetization + Polynomial Commitment Scheme (PCS)
      </text>

      {/* Column 1: Groth16 */}
      <rect x="16" y="70" width="190" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Groth16 (2016)
      </text>
      <text x="111" y="114" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        R1CS + QAP + Pairings
      </text>
      <line x1="28" y1="126" x2="194" y2="126" stroke="var(--border)" strokeWidth="1" />
      <text x="111" y="148" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--danger)">
        Setup: Circuit-Specific
      </text>
      <text x="111" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        New ceremony per circuit
      </text>
      <rect x="28" y="182" width="166" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1" />
      <text x="111" y="200" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Proof: ~192 B (3 pts)
      </text>
      <text x="111" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Verify: 3 pairings (constant)
      </text>
      <rect x="28" y="236" width="166" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="111" y="254" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        Post-Quantum: No
      </text>
      <text x="111" y="270" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        BN254 / BLS12-381 DL
      </text>
      <text x="111" y="312" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--accent)">
        Smallest on-chain proof
      </text>

      {/* Column 2: PLONK + KZG */}
      <rect x="222" y="70" width="190" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="317" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        PLONK + KZG
      </text>
      <text x="317" y="114" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Plonkish + Pairing KZG
      </text>
      <line x1="234" y1="126" x2="400" y2="126" stroke="var(--border)" strokeWidth="1" />
      <text x="317" y="148" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--warn)">
        Setup: Universal SRS
      </text>
      <text x="317" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        1 ceremony up to degree N
      </text>
      <rect x="234" y="182" width="166" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1" />
      <text x="317" y="200" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Proof: ~400–600 B
      </text>
      <text x="317" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Custom gates + lookups
      </text>
      <rect x="234" y="236" width="166" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="317" y="254" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        Post-Quantum: No
      </text>
      <text x="317" y="270" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        KZG pairing openings
      </text>
      <text x="317" y="312" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--teal)">
        Updatable circuit agility
      </text>

      {/* Column 3: Halo2 (IPA) */}
      <rect x="428" y="70" width="190" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="523" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Halo2 (IPA)
      </text>
      <text x="523" y="114" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Plonkish + Bulletproofs IPA
      </text>
      <line x1="440" y1="126" x2="606" y2="126" stroke="var(--border)" strokeWidth="1" />
      <text x="523" y="148" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ok)">
        Setup: Transparent
      </text>
      <text x="523" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Zero toxic waste (Pasta)
      </text>
      <rect x="440" y="182" width="166" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1" />
      <text x="523" y="200" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Proof: ~1.5–4 KB
      </text>
      <text x="523" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Verify: O(n) MSM or folded
      </text>
      <rect x="440" y="236" width="166" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="523" y="254" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        Post-Quantum: No
      </text>
      <text x="523" y="270" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        ECC discrete-log cycle
      </text>
      <text x="523" y="312" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--purple)">
        Accumulation recursion
      </text>

      {/* Column 4: STARKs (FRI) */}
      <rect x="634" y="70" width="190" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="729" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        zk-STARKs (FRI)
      </text>
      <text x="729" y="114" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        AIR + Hash-Based FRI
      </text>
      <line x1="646" y1="126" x2="812" y2="126" stroke="var(--border)" strokeWidth="1" />
      <text x="729" y="148" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ok)">
        Setup: Transparent
      </text>
      <text x="729" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Public-coin hashes only
      </text>
      <rect x="646" y="182" width="166" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1" />
      <text x="729" y="200" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Proof: ~40–120 KB
      </text>
      <text x="729" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Verify: O(log² N) hashes
      </text>
      <rect x="646" y="236" width="166" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1" />
      <text x="729" y="254" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Post-Quantum: Yes
      </text>
      <text x="729" y="270" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Collision-resistant hash
      </text>
      <text x="729" y="312" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--ok)">
        Fast prover, larger proof
      </text>
    </svg>
  );
}

export const zkpProofSystemsTopic: Topic = {
  id: 'zkp-proof-systems',
  number: '7.1',
  title: 'Zero-Knowledge Proofs, Sigma Protocols & SNARK/STARK Landscape',
  summary:
    'Formalize Completeness, Knowledge Soundness, and Zero-Knowledge; convert Schnorr sigma protocols via Fiat–Shamir (and dissect Frozen Heart); compile circuits into R1CS/Plonkish; and trade off KZG pairings vs FRI hash-based STARKs.',
  status: 'ready',
  sections: [
    {
      id: 'zkp-sigma-snark-stark',
      number: '7.1',
      title: 'ZKP Properties, Fiat–Shamir, Arithmetization & SNARK/STARK Trade-offs',
      depth: 'mechanism',
      summary:
        'Extractor-based knowledge soundness, simulator-based zero-knowledge, Frozen Heart weak-Fiat-Shamir bugs, R1CS/Plonkish constraint systems, and KZG vs FRI polynomial commitments.',
      terms: [
        'Completeness',
        'Knowledge Soundness',
        'Simulator',
        'Fiat–Shamir',
        'Frozen Heart',
        'R1CS',
        'Plonkish',
        'KZG',
        'FRI',
        'STARK',
      ],
      slides: [
        {
          id: 'zkp-three-properties',
          title: 'What Is a Zero-Knowledge Proof? The Three Defining Properties',
          subtitle: 'Interactive proofs for an NP relation R(x, w): proving you know secret witness w without leaking a single bit of it',
          tag: 'Concept · Security Definitions',
          fragments: 2,
          takeaway:
            'A Zero-Knowledge Proof of Knowledge guarantees three orthogonal properties: Completeness (honest provers pass), Knowledge Soundness (an Extractor recovers w from any convincing prover), and Zero-Knowledge (a Simulator fakes transcripts without w).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.65rem 0.9rem' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <strong>Setup:</strong> Prover <MathFormula tex="P(x, w)" /> and Verifier <MathFormula tex="V(x)" /> share a public statement{' '}
                  <MathFormula tex="x" /> (e.g., public key <MathFormula tex="Y" /> or Merkle root), while only <MathFormula tex="P" /> holds the private witness{' '}
                  <MathFormula tex="w" /> satisfying relation <MathFormula tex="(x, w) \in \mathcal{R}" />.
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Completeness
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    If <MathFormula tex="(x, w) \in \mathcal{R}" /> and both parties follow the protocol, <MathFormula tex="V" /> accepts with probability{' '}
                    <MathFormula tex="1" /> (or <MathFormula tex="1 - \text{negl}(\lambda)" />). Honest proofs never spuriously fail.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Knowledge Soundness
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Stronger than mere membership! If any cheating <MathFormula tex="P^*" /> convinces <MathFormula tex="V" /> with non-negligible probability, an{' '}
                      <strong>Extractor</strong> <MathFormula tex="\mathcal{E}" /> (by rewinding <MathFormula tex="P^*" />) can extract a valid witness <MathFormula tex="w'" />.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Zero-Knowledge
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      There exists a PPT <strong>Simulator</strong> <MathFormula tex="\mathcal{S}(x)" /> given <em>only</em> public <MathFormula tex="x" /> (zero access to{' '}
                      <MathFormula tex="w" />) whose output transcript is indistinguishable from a real <MathFormula tex="\langle P(x,w), V^*(x) \rangle" /> run.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does a Simulator prove Zero-Knowledge?</strong> Goldwasser, Micali, and Rackoff (1985) formalized ZK via simulation: if a simulator{' '}
                <MathFormula tex="\mathcal{S}(x)" /> can manufacture a look-alike transcript <em>without ever touching <MathFormula tex="w" /></em>, then the real
                proof transcript could not possibly contain information that helps compute <MathFormula tex="w" />—otherwise <MathFormula tex="\mathcal{S}" /> itself
                would be a magic solver!
              </p>
              <p>
                <strong>Soundness vs. Knowledge Soundness:</strong> Ordinary soundness only says &ldquo;a valid <MathFormula tex="w" /> exists somewhere.&rdquo; For authentication
                or private rollups, we need <em>Proof of Knowledge</em> (Knowledge Soundness): the prover itself actually <em>knows</em> <MathFormula tex="w" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Knowledge Complexity of Interactive Proof Systems',
              authors: 'Goldwasser, Micali, Rackoff',
              venue: 'STOC / SIAM J. Comput.',
              year: 1989,
            },
          ],
        },
        {
          id: 'schnorr-fiat-shamir-frozen-heart',
          title: 'Schnorr Sigma Protocol, Fiat–Shamir & the Frozen Heart Bug',
          subtitle: 'Turning 3-move interactive proofs into non-interactive NIZKs—and why omitting public inputs collapses soundness',
          tag: 'Mechanism · Transcript Hashing',
          fragments: 2,
          takeaway:
            'Fiat–Shamir replaces the verifier’s random challenge with c = H(domain ‖ x ‖ R); omitting public statement x (the Frozen Heart vulnerability) lets an attacker forge proofs for arbitrary keys or statements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Interactive Schnorr Sigma Protocol (Public Y = [w]G in prime-order group G)"
                actors={[
                  { id: 'p', label: 'Prover P', sublabel: 'knows secret w' },
                  { id: 'v', label: 'Verifier V', sublabel: 'knows public Y' },
                ]}
                steps={[
                  {
                    from: 'p',
                    to: 'v',
                    label: '1. Commit: sample r ← Z_q, send R = [r]G',
                    detail: 'Fresh ephemeral nonce r blinds secret w in the final response.',
                  },
                  {
                    from: 'v',
                    to: 'p',
                    label: '2. Challenge: sample random c ← Z_q',
                    detail: 'Public-coin random challenge prevents P from choosing r after seeing c.',
                    kind: 'return',
                  },
                  {
                    from: 'p',
                    to: 'v',
                    label: '3. Response: z = r + c·w mod q',
                    detail: 'Verifier accepts iff [z]G == R + [c]Y. Simulator fakes this by picking (c, z) first and setting R = [z]G − [c]Y!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Derivation
                  title="Special Soundness Extractor & Fiat–Shamir Non-Interactive Transform"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Knowledge Extractor (Rewinding)',
                      tex: 'z_1 - z_2 \\equiv (r + c_1 w) - (r + c_2 w) \\pmod q \\implies w \\equiv (z_1 - z_2)(c_1 - c_2)^{-1} \\pmod q',
                      note: 'Two accepting responses (c₁ ≠ c₂) for the SAME commitment R immediately extract witness w.',
                    },
                    {
                      label: 'Strong Fiat–Shamir Heuristic (ROM)',
                      tex: 'c = H(\\text{domain} \\parallel x \\parallel R) \\quad \\text{(e.g. } x = Y \\parallel \\text{public\\_inputs}\\text{)}',
                      note: 'Binding public statement x AND commitment R into H forces R to be fixed before challenge c is determined.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Frozen Heart: Weak Fiat–Shamir Vulnerability (Trail of Bits, 2022)">
                  If an implementation computes <MathFormula tex="c = H(R)" /> while <strong>omitting the public statement <MathFormula tex="x" /></strong> (such as public key{' '}
                  <MathFormula tex="Y" /> or circuit public inputs), the verifier&apos;s equation <MathFormula tex="[z]G - R = [c]Y" /> becomes trivial to forge: pick any{' '}
                  <MathFormula tex="z, R" />, compute <MathFormula tex="c = H(R)" />, and adaptively solve for a matching statement or reuse <MathFormula tex="(R, z)" /> across
                  distinct statements—breaking soundness in real-world Bulletproofs, PlonK, and Schnorr deployments.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How does Simulator <MathFormula tex="\mathcal{S}(Y)" /> work without knowing <MathFormula tex="w" />?</strong> In interactive Schnorr,{' '}
                <MathFormula tex="\mathcal{S}" /> cheats time&apos;s arrow: sample challenge <MathFormula tex="c \leftarrow \mathbb{Z}_q" /> and response{' '}
                <MathFormula tex="z \leftarrow \mathbb{Z}_q" /> <em>first</em>, then compute <MathFormula tex="R = [z]G - [c]Y" />. The check{' '}
                <MathFormula tex="[z]G = R + [c]Y" /> holds identically, and <MathFormula tex="(R, c, z)" /> has the exact uniform distribution of a real transcript (Honest-Verifier ZK).
              </p>
              <p>
                <strong>Why Frozen Heart happened in production:</strong> Several ZKP libraries initialized their Fiat–Shamir transcript (e.g., Merlin) and absorbed prover
                commitments <MathFormula tex="R" /> without first absorbing the circuit&apos;s public inputs, verifying keys, or domain separator.
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Prove Yourself: Practical Solutions to Identification and Signature Problems',
              authors: 'Fiat, Shamir',
              venue: 'CRYPTO',
              year: 1986,
            },
            {
              label: 'Coordinated Disclosure: Frozen Heart (Weak Fiat–Shamir Vulnerabilities)',
              authors: 'Trail of Bits',
              venue: 'Security Advisory',
              year: 2022,
            },
          ],
        },
        {
          id: 'arithmetization-r1cs-plonkish',
          title: 'Arithmetization: Compiling Programs into R1CS & Plonkish Constraints',
          subtitle: 'How arbitrary code becomes algebraic polynomial equations over a finite field F_p',
          tag: 'Mechanism · Circuit Compilation',
          fragments: 2,
          takeaway:
            'R1CS encodes computation as quadratic inner-product gates (aᵢ·z)(bᵢ·z) = (cᵢ·z) where additions are free; Plonkish adds custom selector gates, copy-constraint permutations, and lookup tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                <strong>Why compile code to polynomials?</strong> By the <strong>Schwartz–Zippel lemma</strong>, two distinct
                degree-<MathFormula tex="d" /> polynomials over <MathFormula tex="\mathbb{F}_p" /> agree at most{' '}
                <MathFormula tex="d/p" /> of the time—letting a verifier check <MathFormula tex="N" /> execution steps
                at one random point in <MathFormula tex="O(1)/\text{polylog}(N)" />!
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    R1CS (Rank-1 Constraint System)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Flatten computation into witness vector <MathFormula tex="\mathbf{z} = (1, \mathbf{x}_{\text{pub}}, \mathbf{w}_{\text{priv}})" /> over{' '}
                    <MathFormula tex="\mathbb{F}_p" />. Each row <MathFormula tex="i" /> enforces one bilinear product:
                    <div style={{ margin: '0.3rem 0' }}>
                      <MathFormula tex="(\mathbf{a}_i \cdot \mathbf{z}) \cdot (\mathbf{b}_i \cdot \mathbf{z}) = (\mathbf{c}_i \cdot \mathbf{z}) \pmod p" />
                    </div>
                    Linear combinations (additions &amp; scalar muls) pack directly into <MathFormula tex="\mathbf{a}_i, \mathbf{b}_i, \mathbf{c}_i" /> at zero extra gate cost.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Plonkish Arithmetization (PLONK / Halo2)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Arrange execution trace into an <MathFormula tex="N \times k" /> matrix with{' '}
                      <strong>Left, Right, Output, Multiplication, and Constant</strong> selector polynomials{' '}
                      <MathFormula tex="(q_L, q_R, q_O, q_M, q_C)" />:
                      <div style={{ margin: '0.3rem 0' }}>
                        <MathFormula tex="q_L a_i + q_R b_i + q_O c_i + q_M a_i b_i + q_C = 0" />
                      </div>
                      Supports <strong>custom degree-<MathFormula tex="d" /> gates</strong>, grand-product <strong>copy constraints</strong> wiring cells across rows, and{' '}
                      <strong>lookup tables</strong> (Plookup) for fast XOR/SHA-256 bit ops.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <CodeWalkthrough
                  title="Concrete R1CS Constraint Check: y = x³ + x + 5 (mod p)"
                  filename="r1cs_check.py"
                  language="python"
                  code={R1CS_CHECKER_CODE}
                  steps={[
                    {
                      title: 'Flatten non-linear multiplications into witness wires',
                      lines: [1, 2],
                      tag: 'Witness Layout',
                      explanation:
                        'R1CS allows only one multiplication per constraint, so x³ is split into intermediate wires t₁ = x·x and t₂ = t₁·x inside witness z = [1, x, y, t₁, t₂].',
                    },
                    {
                      title: 'Pack quadratic & linear terms into (a, b, c) vectors',
                      lines: [4, 5, 6, 7, 8],
                      tag: 'Gate Matrices',
                      explanation:
                        'Notice Row 3 computes (5 + x + t₂) · 1 = y in a single constraint—additions and constants fold into vector a without consuming extra gates!',
                    },
                    {
                      title: 'Verify every constraint vanishes mod p',
                      lines: [9, 10, 11, 12, 13, 14, 15],
                      tag: 'Soundness',
                      explanation:
                        'For x = 3 over F_97, z = [1, 3, 35, 9, 27] satisfies all 3 gates. In a SNARK, polynomial divisibility checks all M gates simultaneously in O(1) or O(log N).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does R1CS hate SHA-256 &amp; XOR?</strong> A 32-bit bitwise XOR or rotation requires decomposing integers into 32 individual Boolean wires{' '}
                <MathFormula tex="b_i \in \{0, 1\}" /> (enforced via <MathFormula tex="b_i(b_i - 1) = 0" />), costing ~25,000+ R1CS constraints per SHA-256 compression!
                That motivated ZK-friendly algebraic hashes (<strong>Poseidon / Poseidon2</strong>) and <strong>Plonkish lookup arguments</strong> (checking 8-bit/16-bit XOR
                tables in 1 row).
              </p>
            </>
          ),
          references: [
            {
              label: 'PLONK: Permutations over Lagrange-bases for Oecumenical Non-interactive arguments of Knowledge',
              authors: 'Gabizon, Williamson, Ciobotaru',
              venue: 'IACR ePrint 2019/953',
              year: 2019,
            },
          ],
        },
        {
          id: 'pcs-kzg-vs-fri-landscape',
          title: 'Polynomial Commitments (KZG vs FRI) & the SNARK/STARK Trade-off Space',
          subtitle: 'Succinct Non-Interactive Arguments of Knowledge (SNARKs) vs. Scalable Transparent Arguments of Knowledge (STARKs)',
          tag: 'SOTA · Proof System Landscape',
          fragments: 2,
          takeaway:
            'KZG (Kate–Zaverucha–Goldberg) uses bilinear pairings and a trusted SRS for O(1) ~48 B openings (non-PQ); FRI (Fast Reed–Solomon IOP of Proximity) uses Merkle hashes for transparent, post-quantum STARKs (~40–120 KB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.8rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Core Contract — Polynomial Commitment Scheme (PCS, distinct from Ch 5&apos;s Post-Compromise Security):</strong>{' '}
                  Commit to a degree-<MathFormula tex="d" /> polynomial <MathFormula tex="P(X)" /> in{' '}
                  <MathFormula tex="O(1)" /> bytes, then prove <MathFormula tex="P(\zeta) = v" /> without sending all{' '}
                  <MathFormula tex="d+1" /> coefficients. Stack acronyms:{' '}
                  <strong>QAP</strong> (<em>Quadratic Arithmetic Program</em>), <strong>IPA</strong> (<em>Inner Product Argument</em>),{' '}
                  <strong>MSM</strong> (<em>Multi-Scalar Multiplication</em>), <strong>AIR</strong> (<em>Algebraic Intermediate Representation</em>),{' '}
                  <strong>IOP</strong> (<em>Interactive Oracle Proof</em>), and <strong>FRI</strong> (<em>Fast Reed–Solomon IOP of Proximity</em>).
                </div>
              </div>

              <ZkpTaxonomySvg />

              <Fragment index={1}>
                <MetricChart
                  title="Typical Proof Size by ZKP Architecture (128-bit Security, Log₁₀ Scale)"
                  defaultScale="log"
                  footnote="Approximate proof byte sizes for a medium-scale statement (e.g., Merkle membership / rollup batch). STARK proofs shrink to ~200 B when wrapped in a final Groth16/PLONK recursion layer for L1 verification."
                  items={[
                    {
                      label: 'Groth16 (BN254)',
                      sublabel: 'R1CS + QAP · Circuit-specific trusted setup',
                      value: 192,
                      displayValue: '~192 B',
                      tone: 'ok',
                    },
                    {
                      label: 'PLONK + KZG',
                      sublabel: 'Plonkish · Universal SRS ceremony',
                      value: 512,
                      displayValue: '~512 B',
                      tone: 'teal',
                    },
                    {
                      label: 'Halo2 + IPA',
                      sublabel: 'Plonkish · Transparent ECC (O(n) MSM)',
                      value: 2560,
                      displayValue: '~2.5 KB',
                      tone: 'purple',
                    },
                    {
                      label: 'zk-STARK + FRI',
                      sublabel: 'AIR + Hash IOP · Transparent + Post-Quantum',
                      value: 65536,
                      displayValue: '~64 KB',
                      tone: 'warn',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.6rem 0.85rem' }}>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Bilinear Pairing Bridge &amp; KZG (Kate–Zaverucha–Goldberg) Opening:</strong> A{' '}
                    <strong>bilinear pairing</strong> <MathFormula tex="e: \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T" />{' '}
                    allows <em>one</em> multiplication in the exponent:{' '}
                    <MathFormula tex="e([a]G_1, [b]G_2) = e(G_1, G_2)^{ab}" />. Proving{' '}
                    <MathFormula tex="P(\zeta) = v" /> reduces to <MathFormula tex="P(X)-v = Q(X)(X-\zeta)" />, checked via{' '}
                    <MathFormula tex="e(C_P - [v]G_1, G_2) \stackrel{?}{=} e(C_Q, [\tau - \zeta]G_2)" /> against a secret
                    trapdoor <MathFormula tex="\tau" /> destroyed (&ldquo;toxic waste&rdquo;) in a ceremony.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How FRI (Fast Reed–Solomon IOP of Proximity) stays transparent &amp; post-quantum:</strong> Instead of hiding a trapdoor{' '}
                <MathFormula tex="\tau" /> in an elliptic curve exponent, FRI commits to polynomial evaluations over a large domain using a plain{' '}
                <strong>Merkle tree</strong> (SHA-256 / Blake3 / Poseidon). It repeatedly folds even/odd terms{' '}
                <MathFormula tex="f(X) = f_{\text{even}}(X^2) + X \cdot f_{\text{odd}}(X^2)" /> with random verifier challenges <MathFormula tex="\alpha_i" />, halving
                degree <MathFormula tex="d \to d/2" /> in <MathFormula tex="O(\log d)" /> rounds until a constant remains. Security rests purely on collision-resistant hashes!
              </p>
              <p>
                <strong>Production Hybrid Pattern:</strong> Many ZK-rollups run a fast <strong>STARK/FRI prover</strong> inside the cluster (cheap prover time, zero trusted setup
                per VM upgrade) and then verify that STARK inside a single <strong>Groth16 or KZG-PLONK wrapper</strong> to post a ~200–500 B proof on-chain.
              </p>
            </>
          ),
          references: [
            {
              label: 'Constant-Size Commitments to Polynomials and Their Applications (KZG)',
              authors: 'Kate, Zaverucha, Goldberg',
              venue: 'ASIACRYPT',
              year: 2010,
            },
            {
              label: 'Scalable, transparent, and post-quantum secure computational integrity (STARK / FRI)',
              authors: 'Ben-Sasson, Bentov, Horesh, Riabzev',
              venue: 'IACR ePrint 2018/046',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-zkp-fiat-shamir-r1cs',
          title: 'Retrieval Check: Fiat–Shamir & SNARK/STARK Trade-offs',
          subtitle: 'Predict → Observe → Explain on weak Fiat–Shamir and polynomial commitments',
          tag: 'Check · Section 7.1',
          visual: (
            <CheckQuestion
              scenario="An audit of a custom Plonkish NIZK prover finds that challenge α is computed as SHA256(commitments) without absorbing the public inputs x or circuit verifying key, and the team claims their KZG setup is safe against Shor's algorithm."
              prompt="Which diagnosis accurately identifies BOTH cryptographic flaws in this deployment?"
              options={[
                {
                  id: 'a',
                  label: 'Hashing only commitments breaks Zero-Knowledge, and KZG pairings resist Shor via large primes.',
                },
                {
                  id: 'b',
                  label: 'Omitting public inputs causes Frozen Heart forgery, and Shor breaks KZG elliptic-curve pairings.',
                },
                {
                  id: 'c',
                  label: 'Omitting public inputs slows verifier time, and FRI Merkle trees require a trusted SRS ceremony.',
                },
                {
                  id: 'd',
                  label: 'Hashing only commitments leaks witness w, and Groth16 eliminates trusted setups via FRI folding.',
                },
              ]}
              correctId="b"
              explanation="Omitting public inputs x from the Fiat–Shamir hash is the Frozen Heart weak-Fiat-Shamir bug, letting an attacker solve/forge proofs against arbitrary statements (breaking soundness). Additionally, KZG relies on pairing-friendly elliptic curves (discrete log), which Shor's quantum algorithm breaks—unlike hash-based FRI STARKs."
            />
          ),
          notes: (
            <p>
              Always bind <code>domain_separator || verifying_key || public_inputs || prover_commitments</code> into the Fiat–Shamir sponge/transcript{' '}
              <em>before</em> squeezing any verifier challenge, and remember that only hash-based PCS designs (like FRI/STARKs) remain post-quantum today.
            </p>
          ),
        },
      ],
    },
  ],
};
