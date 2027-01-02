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
import { ZkpArithmetizationAndPcsLab } from './labs/ZkpArithmetizationAndPcsLab';

const R1CS_QAP_CODE = `# R1CS witness check for y = x^3 + x + 5 (mod p), compiled to QAP polynomials
def verify_r1cs(p: int, z: list[int]) -> bool:
    # z = [1, x, y, t1, t2]; each gate enforces (a.z) * (b.z) == (c.z) mod p
    constraints = [
        ([0, 1, 0, 0, 0], [0, 1, 0, 0, 0], [0, 0, 0, 1, 0]), # t1 = x * x
        ([0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 0, 0, 1]), # t2 = t1 * x
        ([5, 1, 0, 0, 1], [1, 0, 0, 0, 0], [0, 0, 1, 0, 0]), # y  = (t2 + x + 5) * 1
    ]
    for a, b, c in constraints:
        az = sum(ai * zi for ai, zi in zip(a, z)) % p
        bz = sum(bi * zi for bi, zi in zip(b, z)) % p
        cz = sum(ci * zi for ci, zi in zip(c, z)) % p
        if (az * bz) % p != cz:
            return False
    return True`;

function BilinearPairingSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Bilinear pairing map from elliptic curve torsion groups G1 over F_p and G2 over F_p2 into multiplicative target group G_T in F_p12 star on BLS12-381, enabling one multiplication in the exponent"
    >
      <defs>
        <marker id="bp-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bp-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="290" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12.2" fontWeight="700" fill="var(--text)">
        Closing the Ch 4 Gap: Pairing-Friendly Elliptic Curves (BLS12-381 · Embedding Degree k = 12)
      </text>

      {/* G1 Box */}
      <rect x="30" y="54" width="235" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="147" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        G₁ ⊂ E(F_p) [r-torsion]
      </text>
      <text x="147" y="96" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        p ≈ 381 bits · r ≈ 255 bits
      </text>
      <text x="147" y="114" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        y² = x³ + 4 (48 B compressed)
      </text>
      <text x="147" y="134" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Input 1: [a]G₁
      </text>
      <text x="147" y="154" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Fast MSM &amp; smallest commitments
      </text>

      {/* G2 Box */}
      <rect x="30" y="184" width="235" height="100" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="147" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        G₂ ⊂ E′(F_p²) [sextic twist]
      </text>
      <text x="147" y="224" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        96 B compressed (2 × F_p)
      </text>
      <text x="147" y="243" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Input 2: [b]G₂
      </text>
      <text x="147" y="264" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Isomorphic to trace-0 r-torsion in E(F_p¹²)
      </text>

      {/* Arrows into Pairing Engine */}
      <line x1="265" y1="113" x2="346" y2="148" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bp-arr-acc)" />
      <line x1="265" y1="234" x2="346" y2="190" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#bp-arr-teal)" />

      {/* Pairing Computation Box */}
      <rect x="350" y="102" width="206" height="132" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="453" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Optimal Ate Pairing
      </text>
      <text x="453" y="148" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        e(P, Q) → G_T
      </text>
      <text x="453" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1. Miller Loop (line functions)
      </text>
      <text x="453" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        2. Final Exponentiation ((p¹²−1)/r)
      </text>
      <text x="453" y="214" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        ~0.6–1.2 ms CPU · ~190k gas EVM
      </text>

      <line x1="556" y1="168" x2="604" y2="168" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bp-arr-acc)" />

      {/* Target Group G_T */}
      <rect x="608" y="64" width="202" height="214" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="709" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Target Group G_T ⊂ F_p¹²*
      </text>
      <text x="709" y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Order r roots of unity
      </text>
      <rect x="620" y="124" width="178" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="709" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Bilinearity (1 Mult in Exponent)
      </text>
      <text x="709" y="162" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        e([a]G₁, [b]G₂) = e(G₁,G₂)^{'{ab}'}
      </text>
      <text x="709" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Non-degenerate: e(G₁, G₂) ≠ 1
      </text>
      <text x="709" y="210" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Note: Cannot pair G_T × G_T!
      </text>
      <text x="709" y="228" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        (Depth-1 multiplication only)
      </text>
      <text x="709" y="256" textAnchor="middle" fontSize="9.1" fontWeight="600" fill="var(--danger)">
        Broken by Shor (DLP/MOV)
      </text>
    </svg>
  );
}

function ZkpStackSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four zero-knowledge proof stacks: Groth16 (R1CS+QAP+Pairings), PLONK with KZG, Halo2 with IPA, and STARKs with AIR+FRI"
    >
      <rect x="14" y="10" width="812" height="42" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="420" y="36" textAnchor="middle" fontSize="12.6" fontWeight="700" fill="var(--text)">
        Modern ZKP Stack = Arithmetization (Front-End) + Polynomial Commitment Scheme (Back-End)
      </text>

      {/* Col 1: Groth16 */}
      <rect x="14" y="64" width="192" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Groth16 (2016)</text>
      <text x="110" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">R1CS + QAP + Pairings</text>
      <line x1="26" y1="118" x2="194" y2="118" stroke="var(--border)" />
      <text x="110" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">Setup: Circuit-Specific</text>
      <text x="110" y="154" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Phase-2 ceremony per circuit</text>
      <rect x="26" y="168" width="168" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="110" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Proof: 192 B (2 G₁ + 1 G₂)</text>
      <text x="110" y="202" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Verify: 3 pairings (~200k gas)</text>
      <rect x="26" y="224" width="168" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="110" y="242" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="var(--text)">Post-Quantum: No</text>
      <text x="110" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">BN254 / BLS12-381</text>
      <text x="110" y="295" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--accent)">Final L1 wrapper standard</text>

      {/* Col 2: PLONK + KZG */}
      <rect x="220" y="64" width="192" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="316" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">PLONK + KZG</text>
      <text x="316" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Plonkish + Lookups + KZG</text>
      <line x1="232" y1="118" x2="400" y2="118" stroke="var(--border)" />
      <text x="316" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--warn)">Setup: Universal SRS</text>
      <text x="316" y="154" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">1 ceremony up to degree N</text>
      <rect x="232" y="168" width="168" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="316" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Proof: ~400–700 B</text>
      <text x="316" y="202" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Verify: 2 pairings (batched)</text>
      <rect x="232" y="224" width="168" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="316" y="242" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="var(--text)">Post-Quantum: No</text>
      <text x="316" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">Pairing elliptic curves</text>
      <text x="316" y="295" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--teal)">Custom gates &amp; LogUp</text>

      {/* Col 3: Halo2 IPA */}
      <rect x="426" y="64" width="192" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="522" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Halo2 / Bulletproofs</text>
      <text x="522" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Plonkish + IPA (No Pairing)</text>
      <line x1="438" y1="118" x2="606" y2="118" stroke="var(--border)" />
      <text x="522" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">Setup: Transparent</text>
      <text x="522" y="154" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Zero toxic waste (Pasta cycle)</text>
      <rect x="438" y="168" width="168" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="522" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Proof: O(log N) ~2 KB</text>
      <text x="522" y="202" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Verify: O(N) MSM (or folded)</text>
      <rect x="438" y="224" width="168" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="522" y="242" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="var(--text)">Post-Quantum: No</text>
      <text x="522" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">Discrete-log Pedersen</text>
      <text x="522" y="295" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--purple)">Accumulation recursion</text>

      {/* Col 4: STARK + FRI */}
      <rect x="632" y="64" width="194" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="729" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">zk-STARK (FRI)</text>
      <text x="729" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">AIR + Reed–Solomon FRI</text>
      <line x1="644" y1="118" x2="814" y2="118" stroke="var(--border)" />
      <text x="729" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">Setup: Transparent</text>
      <text x="729" y="154" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Public-coin hashes only</text>
      <rect x="644" y="168" width="170" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="729" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Proof: ~40–150 KB</text>
      <text x="729" y="202" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Verify: O(log² N) hashes</text>
      <rect x="644" y="224" width="170" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="729" y="242" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">Post-Quantum: Yes</text>
      <text x="729" y="257" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">Collision-resistant hash</text>
      <text x="729" y="295" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--ok)">Fast small-field prover</text>
    </svg>
  );
}

export const zkpFoundationsPairingsTopic: Topic = {
  id: 'zkp-foundations-pairings',
  number: '9.1',
  title: 'Interactive Proofs, Formal Zero-Knowledge, Pairings & Arithmetization',
  summary:
    'Build from interactive proofs and Schnorr sigma protocols to Knowledge Soundness (Extractors) and Zero-Knowledge (Simulators), close the Ch 4 bilinear pairing prerequisite gap (BLS12-381), and compile programs into R1CS/QAP, Plonkish+Lookups, AIR, and KZG/IPA/FRI commitments.',
  status: 'ready',
  sections: [
    {
      id: 'zkp-ip-sigma-formal',
      number: '9.1',
      title: 'Interactive Proofs, Sigma Protocols, Formal ZK & Bilinear Pairings',
      depth: 'concept',
      summary:
        'Concrete small-field interactive proof intuition, Completeness/Soundness/Knowledge Soundness/Zero-Knowledge, Schnorr Sigma + Fiat–Shamir, and Bilinear Pairings on BLS12-381.',
      prerequisites: [
        'Chapter 3 (Cryptographic hashes & ROM)',
        'Chapter 4 (Modular arithmetic & Elliptic Curves)',
        'Chapter 5 (Schnorr identification & signatures)',
      ],
      terms: [
        'Interactive Proof (IP)',
        'Completeness',
        'Knowledge Soundness',
        'Extractor',
        'Simulator',
        'Sigma Protocol',
        'Fiat–Shamir Heuristic',
        'Bilinear Pairing',
        'BLS12-381',
      ],
      slides: [
        {
          id: 'zkp-ip-first-principles',
          title: 'First Principles: Why Interaction & Randomness Beat Static Proofs',
          subtitle: 'From NP static verification to Interactive Proofs (IP) with a concrete small-number example',
          tag: 'Stage 1 · Intuition & IP',
          fragments: 2,
          takeaway:
            'In NP, a verifier deterministically checks a static witness w; in an Interactive Proof (IP), randomized verifier challenges catch cheating provers without ever seeing w.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    NP vs. Interactive Proofs (IP = PSPACE)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    In classical <strong>NP</strong>, Prover sends a static witness <MathFormula tex="w" /> (e.g., plaintext{' '}
                    <MathFormula tex="w" /> such that <MathFormula tex="g^w \equiv Y \pmod p" />) and Verifier checks it in
                    polynomial time—which leaks <MathFormula tex="w" /> completely! Adding <strong>interaction</strong>{' '}
                    and <strong>verifier coin flips</strong> (Shamir 1992: <MathFormula tex="\text{IP} = \text{PSPACE}" />) lets{' '}
                    <MathFormula tex="V" /> verify massive claims without seeing <MathFormula tex="w" />.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Concrete Toy Example over Z_23 (Subgroup Order q = 11)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Public <MathFormula tex="g = 2" />, secret <MathFormula tex="w = 6" />, public key{' '}
                      <MathFormula tex="Y = 2^6 \bmod 23 = 18" />. To prove knowledge of <MathFormula tex="w" /> without
                      sending <MathFormula tex="6" />:
                      <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>Prover picks random <MathFormula tex="r = 4" />, sends <MathFormula tex="R = 2^4 \bmod 23 = 16" />.</li>
                        <li>Verifier flips challenge <MathFormula tex="c = 3" />.</li>
                        <li>Prover sends <MathFormula tex="z = 4 + 3 \cdot 6 = 22 \equiv 0 \pmod{11}" />.</li>
                        <li>Verifier checks <MathFormula tex="2^0 \equiv 1 \pmod{23}" /> vs. <MathFormula tex="16 \cdot 18^3 \equiv 16 \cdot 13 \equiv 1 \pmod{23}" />!</li>
                      </ol>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why the Prover Cannot Cheat Without Knowing w">
                  Because <MathFormula tex="R = 16" /> is committed <em>before</em> <MathFormula tex="c" /> is revealed, a
                  cheating prover can guess at most 1 challenge <MathFormula tex="c" /> in advance. Over a 256-bit subgroup{' '}
                  <MathFormula tex="q" />, guessing right happens with probability <MathFormula tex="2^{-256}" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the tiny <MathFormula tex="\mathbb{Z}_{23}^*" /> example demonstrates zero-knowledge intuition:
                the verifier only ever sees <MathFormula tex="(R=16, c=3, z=0)" />. Because <MathFormula tex="r=4" /> is
                uniform mod 11, <MathFormula tex="z = r + cw \bmod 11" /> is also uniform mod 11—completely masking{' '}
                <MathFormula tex="w=6" /> as a one-time pad in <MathFormula tex="\mathbb{Z}_{11}" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'IP = PSPACE',
              authors: 'Adi Shamir',
              venue: 'J. ACM',
              year: 1992,
            },
          ],
        },
        {
          id: 'zkp-three-formal-properties',
          title: 'Formal Theory: Completeness, Knowledge Soundness & Zero-Knowledge',
          subtitle: 'Extractor-based Proof of Knowledge vs. Simulator-based Indistinguishability',
          tag: 'Stage 2 · Formal Definitions',
          fragments: 2,
          takeaway:
            'Zero-Knowledge Proofs of Knowledge rest on three pillars: Completeness (honest provers pass), Knowledge Soundness (a PPT Extractor rewinds any convincing prover to extract w), and Zero-Knowledge (a PPT Simulator fakes transcripts without w).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.9rem' }}>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  For NP relation <MathFormula tex="\mathcal{R} = \{(x, w)\}" />, Prover <MathFormula tex="P(x, w)" />{' '}
                  convinces Verifier <MathFormula tex="V(x)" /> that <MathFormula tex="P" /> holds a witness{' '}
                  <MathFormula tex="w" /> for public statement <MathFormula tex="x" />:
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Completeness
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    If <MathFormula tex="(x, w) \in \mathcal{R}" />, an honest <MathFormula tex="\langle P(x,w), V(x) \rangle" />{' '}
                    accepts with probability <MathFormula tex="1" /> (perfect) or <MathFormula tex="1 - \text{negl}(\lambda)" />.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Knowledge Soundness
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Stronger than membership soundness! For any PPT <MathFormula tex="P^*" /> winning with prob{' '}
                      <MathFormula tex="\epsilon > \kappa(x)" /> (knowledge error), a PPT <strong>Extractor</strong>{' '}
                      <MathFormula tex="\mathcal{E}^{P^*}" /> (with rewinding access) extracts a valid witness{' '}
                      <MathFormula tex="w'" /> satisfying <MathFormula tex="(x, w') \in \mathcal{R}" />.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Zero-Knowledge
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      There exists a PPT <strong>Simulator</strong> <MathFormula tex="\mathcal{S}(x)" /> given{' '}
                      <em>only</em> public <MathFormula tex="x" /> (zero access to <MathFormula tex="w" />) whose output
                      distribution is indistinguishable from <MathFormula tex="\text{View}_{V^*}\langle P(x,w), V^*(x) \rangle" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Soundness vs. Knowledge Soundness:</strong> Suppose a language statement is trivially true (e.g.,
                &ldquo;some preimage exists for a random 256-bit hash&rdquo;). Mere soundness is satisfied vacuously—even
                if the prover does <em>not</em> know the preimage! Proof-of-Knowledge requires an explicit{' '}
                <strong>Extractor</strong> <MathFormula tex="\mathcal{E}" /> proving the prover itself actually possesses{' '}
                <MathFormula tex="w" />.
              </p>
              <p>
                <strong>HVZK vs. Full ZK &amp; NIZK:</strong> Sigma protocols satisfy <em>Honest-Verifier Zero-Knowledge</em>{' '}
                (HVZK) when <MathFormula tex="V" /> chooses <MathFormula tex="c" /> uniformly. Under Fiat–Shamir in the Random
                Oracle Model (ROM), the simulator programs <MathFormula tex="H(\text{domain} \parallel x \parallel R) := c" />,
                promoting HVZK to full Non-Interactive Zero-Knowledge (NIZK).
              </p>
            </>
          ),
          references: [
            {
              label: 'The Knowledge Complexity of Interactive Proof Systems',
              authors: 'Goldwasser, Micali, Rackoff',
              venue: 'SIAM J. Comput.',
              year: 1989,
            },
            {
              label: 'On Defining Proofs of Knowledge',
              authors: 'Bellare, Goldreich',
              venue: 'CRYPTO',
              year: 1992,
            },
          ],
        },
        {
          id: 'schnorr-sigma-fiat-shamir',
          title: 'Schnorr Sigma Protocol, Rewinding Extractor & Fiat–Shamir',
          subtitle: '3-move public-coin proof mechanics and deterministic transcript hashing',
          tag: 'Stage 3 · Sigma & NIZK',
          fragments: 2,
          takeaway:
            'Rewinding a Schnorr prover at the same commitment R with two challenges c₁ ≠ c₂ extracts w = (z₁ − z₂)(c₁ − c₂)⁻¹ mod q; Fiat–Shamir replaces V’s coin with c = H(domain ‖ x ‖ R).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Schnorr Sigma Protocol (Public Y = [w]G in Prime-Order Group G of Order q)"
                actors={[
                  { id: 'p', label: 'Prover P', sublabel: 'holds witness w' },
                  { id: 'v', label: 'Verifier V', sublabel: 'holds public Y' },
                ]}
                steps={[
                  {
                    from: 'p',
                    to: 'v',
                    label: '1. Commit: sample r ← Z_q, send R = [r]G',
                    detail: 'Fresh ephemeral nonce r blinds w; R is fixed before challenge c is chosen.',
                  },
                  {
                    from: 'v',
                    to: 'p',
                    label: '2. Challenge: sample uniform c ← Z_q',
                    detail: 'Public-coin challenge (no secret verifier state needed).',
                    kind: 'return',
                  },
                  {
                    from: 'p',
                    to: 'v',
                    label: '3. Response: z = r + c·w mod q',
                    detail: 'V accepts iff [z]G == R + [c]Y. Simulator S fakes (R, c, z) without w by sampling (c, z) first and setting R = [z]G − [c]Y.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Derivation
                  title="Special Soundness Extractor & Strong Fiat–Shamir Transform"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Rewinding Extractor (Two Accepting Transcripts for Same R)',
                      tex: 'z_1 - z_2 \\equiv (r + c_1 w) - (r + c_2 w) \\pmod q \\implies w \\equiv (z_1 - z_2)(c_1 - c_2)^{-1} \\pmod q',
                      note: 'Just like ECDSA k-reuse in Ch 5, answering two challenges from the same r algebraically exposes w.',
                    },
                    {
                      label: '2. Strong Fiat–Shamir Heuristic (Random Oracle Model)',
                      tex: 'c = H(\\text{domain} \\parallel \\text{vk} \\parallel x_{\\text{pub}} \\parallel R)',
                      note: 'Must absorb domain separator, verifying key, AND all public inputs x_pub before R!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Succinctness vs. Sigma Protocols">
                  Schnorr proves knowledge of 1 scalar in 64 bytes, whereas proving a general <MathFormula tex="N" />-gate
                  program requires committing to the computation trace as polynomials so verifier time stays{' '}
                  <MathFormula tex="O(1)" /> or <MathFormula tex="O(\text{polylog } N)" /> — a{' '}
                  <strong>SNARK</strong> (<em>Succinct Non-Interactive Argument of Knowledge</em>) or{' '}
                  <strong>STARK</strong> (<em>Scalable Transparent Argument of Knowledge</em>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Proof vs. Argument:</strong> Technically, if soundness holds even against an <em>all-powerful</em>{' '}
                (computationally unbounded) cheating prover, it is an <em>interactive proof</em>. When soundness relies on a
                computational assumption (such as discrete log, pairings, or collision-resistant hashing in FRI) so only PPT
                cheaters fail, it is an <em>argument</em>—hence the &ldquo;A&rdquo; in SN<strong>A</strong>RK and ST<strong>A</strong>RK.
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Identification and Signatures for Smart Cards',
              authors: 'Claus-Peter Schnorr',
              venue: 'CRYPTO',
              year: 1989,
            },
            {
              label: 'How to Prove Yourself: Practical Solutions to Identification and Signature Problems',
              authors: 'Fiat, Shamir',
              venue: 'CRYPTO',
              year: 1986,
            },
          ],
        },
        {
          id: 'bilinear-pairings-bls12-381',
          title: 'Bilinear Pairings & Pairing-Friendly Curves (Closing the Ch 4 Gap)',
          subtitle: 'Extending Ch 4 single-curve ECC ([k]P) to e: G₁ × G₂ → G_T for exponent multiplication & KZG/Groth16',
          tag: 'Stage 3 · Pairings & BLS12-381',
          fragments: 2,
          takeaway:
            'A bilinear pairing e: G₁ × G₂ → G_T maps two elliptic-curve points into a finite-field extension target group so e([a]G₁, [b]G₂) = e(G₁, G₂)^{ab}, enabling one secret multiplication check in the exponent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BilinearPairingSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three Axioms of a Cryptographic Pairing
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>Bilinearity:</strong> <MathFormula tex="e([a]P, [b]Q) = e(P, Q)^{ab}" /> and{' '}
                          <MathFormula tex="e(P_1 + P_2, Q) = e(P_1, Q) \cdot e(P_2, Q)" />.
                        </li>
                        <li>
                          <strong>Non-degeneracy:</strong> For generators <MathFormula tex="G_1, G_2" />,{' '}
                          <MathFormula tex="e(G_1, G_2) \neq 1_{\mathbb{G}_T}" />.
                        </li>
                        <li>
                          <strong>Efficiency:</strong> Computable in polynomial time via <strong>Miller&apos;s algorithm</strong>{' '}
                          + final exponentiation.
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why Curve25519 Cannot Pair vs. BLS12-381 &amp; BN254
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Ch 4, Curve25519 has huge <strong>embedding degree</strong> <MathFormula tex="k" /> (smallest{' '}
                      <MathFormula tex="k" /> with <MathFormula tex="r \mid p^k - 1" />), making <MathFormula tex="\mathbb{F}_{p^k}" />{' '}
                      astronomical. Pairing-friendly curves engineer small <MathFormula tex="k = 12" />:
                      <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>BN254:</strong> 254-bit prime; fast EVM precompiles (<code>ecPairing</code>), ~100-bit
                          effective security after Kim–Barbulescu NFS attacks.
                        </li>
                        <li>
                          <strong>BLS12-381:</strong> 381-bit prime (<MathFormula tex="p^{12} \approx 4572" /> bits), solid
                          ~128-bit security; standard for Zcash, Ethereum PoS BLS signatures, and KZG blobs (EIP-4844).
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
                <strong>Walk through the Bilinear Pairing diagram left to right:</strong> On the left sit two distinct
                elliptic-curve subgroups of prime order <MathFormula tex="r" />: <code>G₁</code> (48 B compressed over{' '}
                <MathFormula tex="\mathbb{F}_p" />) and <code>G₂</code> (96 B compressed over sextic twist{' '}
                <MathFormula tex="\mathbb{F}_{p^2}" />). Both feed into the middle <strong>Optimal Ate Pairing</strong>{' '}
                engine (Miller loop + final exponentiation, ~0.6–1.2 ms CPU), emitting a target element in{' '}
                <code>G_T ⊂ F_p¹²*</code> on the right where scalars multiply in the exponent:{' '}
                <code>e([a]G₁, [b]G₂) = e(G₁, G₂)^{'{ab}'}</code>. Notice the limitation at the bottom right: you
                cannot feed <code>G_T</code> back into a pairing (depth-1 multiplication only!).
              </p>
              <p>
                <strong>Type-3 Asymmetric Pairings (<MathFormula tex="\mathbb{G}_1 \neq \mathbb{G}_2" />):</strong> Production
                SNARKs use Type-3 pairings where no efficiently computable isomorphism exists between{' '}
                <MathFormula tex="\mathbb{G}_2" /> and <MathFormula tex="\mathbb{G}_1" />, preserving the{' '}
                <strong>SXDH</strong> (<em>Symmetric External Diffie–Hellman</em>) assumption in both groups.
              </p>
            </>
          ),
          references: [
            {
              label: 'Constructing Elliptic Curves with Prescribed Embedding Degrees (Barreto–Lynn–Scott)',
              authors: 'Barreto, Lynn, Scott',
              venue: 'SCN',
              year: 2002,
            },
            {
              label: 'Extended Tower Number Field Sieve (Impact on BN254)',
              authors: 'Kim, Barbulescu',
              venue: 'CRYPTO',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-zkp-ip-pairings',
          title: 'Retrieval Check: Knowledge Soundness, Simulators & Pairings',
          subtitle: 'Predict → Observe → Explain on extractors, simulators, and BLS12-381 pairings',
          tag: 'Check · Section 9.1',
          visual: (
            <CheckQuestion
              scenario="A protocol designer claims their interactive proof is Zero-Knowledge because an Extractor can recover witness w from a single run, and tries to compute e(G₁, G₂)^{abc} by pairing an output from G_T with another point in G₁."
              prompt="Which option accurately corrects BOTH misconceptions?"
              options={[
                {
                  id: 'a',
                  label: 'Zero-Knowledge requires a Simulator without w, and pairing G_T with G₁ is supported via BLS12-381 sextic twists.',
                },
                {
                  id: 'b',
                  label: 'Knowledge Soundness requires a Simulator, while bilinear pairings compute arbitrary-depth multiplications in G_T.',
                },
                {
                  id: 'c',
                  label: 'Zero-Knowledge requires a Simulator without w (Extractor proves Knowledge Soundness via rewinding), and pairings support only depth-1 G₁ × G₂ → G_T.',
                },
                {
                  id: 'd',
                  label: 'Curve25519 supports native k=12 pairings directly, whereas BLS12-381 only supports additive homomorphic commitments.',
                },
              ]}
              correctId="c"
              explanation="An Extractor (using rewinding across two challenges on the same commitment) proves Knowledge Soundness, while Zero-Knowledge is proved by a Simulator producing indistinguishable transcripts without access to w. Furthermore, bilinear pairings map G₁ × G₂ → G_T—allowing only ONE multiplication in the exponent; you cannot feed a G_T element back into e(·,·)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Keep the three definitions strictly separated!
                First, <strong>Extractor</strong> (rewinding a prover across two challenges on the same commitment{' '}
                <MathFormula tex="R" />) proves <em>Knowledge Soundness</em>. Second, <strong>Simulator</strong>{' '}
                (producing fake transcripts indistinguishable from real ones <em>without</em> witness{' '}
                <MathFormula tex="w" />) proves <em>Zero-Knowledge</em>. Third, bilinear pairings map{' '}
                <code>G₁ × G₂ → G_T</code>—allowing exactly <strong>one</strong> multiplication in the exponent, never
                chained pairings on <code>G_T</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'zkp-arithmetization-and-pcs',
      number: '9.2',
      title: 'Arithmetization (R1CS, Plonkish, Lookups, AIR) & PCS (KZG, IPA, FRI, Sumcheck)',
      depth: 'mechanism',
      summary:
        'Compile arbitrary code via Schwartz–Zippel into R1CS+QAP, Plonkish custom gates + Plookup/LogUp/Lasso, and AIR traces; compare KZG pairings, Bulletproofs/Halo2 IPA, hash-only FRI, and multivariate Sumcheck/GKR.',
      prerequisites: ['Section 9.1 (Formal ZKP & Bilinear Pairings)'],
      terms: [
        'Schwartz–Zippel Lemma',
        'R1CS',
        'QAP',
        'Plonkish',
        'Plookup / LogUp / Lasso',
        'AIR',
        'KZG',
        'IPA / Bulletproofs',
        'FRI',
        'Sumcheck / GKR',
      ],
      slides: [
        {
          id: 'r1cs-qap-schwartz-zippel',
          title: 'Schwartz–Zippel, R1CS & Quadratic Arithmetic Programs (QAP)',
          subtitle: 'Flattening code into bilinear gates and compressing M constraints into one polynomial divisibility identity',
          tag: 'Stage 3 · R1CS + QAP',
          fragments: 2,
          takeaway:
            'By Schwartz–Zippel, checking N gates reduces to testing A(X)B(X) − C(X) = H(X)Z_H(X) at one random point ζ ∈ F_p (soundness error ≤ deg/p).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Schwartz–Zippel Lemma (The Core Compression Engine)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Two distinct polynomials of degree <MathFormula tex="\le d" /> over <MathFormula tex="\mathbb{F}_p" />{' '}
                    agree at most <MathFormula tex="d" /> points. Evaluating at one random{' '}
                    <MathFormula tex="\zeta \leftarrow \mathbb{F}_p" /> catches any mismatch across <MathFormula tex="10^6" />{' '}
                    gates with probability <MathFormula tex="\ge 1 - d/p \approx 1 - 2^{-234}" />!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      R1CS → QAP via Lagrange Interpolation
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Interpolate each column of matrices <MathFormula tex="A, B, C" /> over roots{' '}
                      <MathFormula tex="\omega^0, \dots, \omega^{M-1}" /> using <MathFormula tex="O(M \log M)" />{' '}
                      <strong>NTT</strong> (from Ch 8). All <MathFormula tex="M" /> constraints hold iff vanishing polynomial{' '}
                      <MathFormula tex="Z_H(X) = X^M - 1" /> divides:
                      <div style={{ margin: '0.2rem 0' }}>
                        <MathFormula tex="A(X)B(X) - C(X) = H(X) \cdot Z_H(X)" />
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <CodeWalkthrough
                  title="R1CS Flattening of y = x³ + x + 5 (mod p)"
                  filename="r1cs_qap.py"
                  language="python"
                  code={R1CS_QAP_CODE}
                  steps={[
                    {
                      title: 'Decompose cubic into quadratic wires',
                      lines: [1, 2, 3, 4],
                      tag: 'Witness Vector',
                      explanation:
                        'Each R1CS gate allows one bilinear product, so x³ splits into t₁ = x·x and t₂ = t₁·x inside witness z = [1, x, y, t₁, t₂].',
                    },
                    {
                      title: 'Additions fold into linear dot products for free',
                      lines: [5, 6],
                      tag: 'Free Addition',
                      explanation:
                        'Row 3 computes (5 + x + t₂) · 1 = y in a single R1CS row because linear combinations pack into vector a at zero multiplication cost.',
                    },
                    {
                      title: 'Check every gate simultaneously via QAP quotient H(X)',
                      lines: [8, 9, 10, 11, 12, 13, 14],
                      tag: 'QAP Soundness',
                      explanation:
                        'In Groth16, Prover computes H(X) = (AB−C)/Z_H(X) and Verifier checks e([A]₁, [B]₂) == e([α]₁,[β]₂)·e([pub]₁,[γ]₂)·e([C]₁,[δ]₂) in 3 pairings!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Groth16 vs. Universal SNARKs:</strong> Because Groth16 bakes the exact circuit matrices{' '}
                <MathFormula tex="(A(X), B(X), C(X))" /> into the Structured Reference String (SRS), any circuit edit
                invalidates the ceremony and requires a new Phase-2 trusted setup. Universal SNARKs (PLONK, Marlin) separate
                the SRS (powers of <MathFormula tex="\tau" />) from circuit-specific selector commitments.
              </p>
            </>
          ),
          references: [
            {
              label: 'Quadratic Span Programs and Succinct NIZKs without PCPs (QAP)',
              authors: 'Gennaro, Gentry, Parno, Raykova',
              venue: 'EUROCRYPT',
              year: 2013,
            },
            {
              label: 'On the Size of Pairing-Based Non-interactive Arguments (Groth16)',
              authors: 'Jens Groth',
              venue: 'EUROCRYPT',
              year: 2016,
            },
          ],
        },
        {
          id: 'plonkish-lookups-air-sumcheck',
          title: 'Plonkish Custom Gates, Lookups (Plookup/LogUp/Lasso), AIR & Sumcheck/GKR',
          subtitle: 'Beyond rigid R1CS: high-degree custom gates, lookup tables for hashes/CPUs, and FFT-free Sumcheck',
          tag: 'Stage 3 · Modern Front-Ends',
          fragments: 2,
          takeaway:
            'Plonkish enables custom degree-d gates and lookups (Plookup/LogUp/Lasso) that slash SHA-256/XOR costs by 100×; AIR models CPU register traces for STARKs; Sumcheck/GKR eliminates large FFTs via multilinear folding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Plonkish + Copy Constraints + Lookups
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Instead of fixed <MathFormula tex="a \cdot b = c" />, an <MathFormula tex="N \times k" /> witness grid
                    enforces selector polynomials <MathFormula tex="q_L a_i + q_R b_i + q_O c_i + q_M a_i b_i + q_C = 0" />{' '}
                    (plus custom degree-<MathFormula tex="d" /> gates like Poseidon S-boxes <MathFormula tex="x^5" />). A
                    grand-product argument proves wiring permutations, while <strong>Lookups</strong> check{' '}
                    <MathFormula tex="f_i \in T" /> against a precomputed table:
                    <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                      <li><strong>Plookup:</strong> Sorted multiset grand product.</li>
                      <li><strong>LogUp (Haböck 2022):</strong> Logarithmic derivatives <MathFormula tex="\sum \frac{1}{X + f_i} = \sum \frac{m_j}{X + t_j}" /> (only 1 auxiliary column!).</li>
                      <li><strong>Lasso (Setty et al. 2023):</strong> Decomposes giant <MathFormula tex="2^{64}" /> tables into small sparse subtables—prover pays only for accessed entries!</li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        AIR (Algebraic Intermediate Representation)
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Used by <strong>STARKs</strong>: represent a CPU as a uniform <MathFormula tex="T \times w" /> trace
                        table of <MathFormula tex="w" /> registers across <MathFormula tex="T" /> clock cycles, constrained
                        by <strong>transition polynomials</strong> relating row <MathFormula tex="t" /> to row{' '}
                        <MathFormula tex="t+1" /> plus boundary constraints.
                      </div>
                    </div>

                    <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                        Sumcheck &amp; GKR (FFT-Free Multilinear IOPs)
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <strong>IOP</strong> = <em>Interactive Oracle Proof</em> (verifier queries committed polynomials).{' '}
                        <strong>Sumcheck (LFKN 1992):</strong> Prove <MathFormula tex="\sum_{b \in \{0,1\}^v} g(b) = H" /> in{' '}
                        <MathFormula tex="v = \log_2 N" /> rounds by sending univariate degree-<MathFormula tex="d" />{' '}
                        partials—<strong>zero <MathFormula tex="O(N \log N)" /> FFTs!</strong> <strong>GKR</strong> runs
                        sumcheck layer-by-layer across arithmetic circuits so the prover never even commits to intermediate
                        gate wires.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Why Lookups & Sumcheck Power 2024–2026 zkVMs">
                  Bitwise XOR/AND/range-checks cost 32+ R1CS gates per word. With 8-bit/16-bit <strong>LogUp</strong> or{' '}
                  <strong>Lasso</strong> lookups, an entire 32-bit RISC-V instruction or Keccak operation reduces to a handful
                  of table queries, while Sumcheck avoids memory-heavy NTT/FFT transposes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three modern front-ends side-by-side:</strong> On the left,{' '}
                <strong>Plonkish</strong> replaces rigid R1CS <MathFormula tex="a \cdot b = c" /> gates with selector
                rows plus <strong>Lookups</strong> (<code>Plookup</code>, <code>LogUp</code>, <code>Lasso</code>) that
                slash bitwise XOR/SHA-256 costs by ~100×. Top right, <strong>AIR</strong> (<em>Algebraic Intermediate
                Representation</em>) models a CPU execution trace across <MathFormula tex="T" /> clock cycles using
                adjacent-row transition polynomials. Bottom right, <strong>Sumcheck/GKR</strong> eliminates expensive{' '}
                <MathFormula tex="O(N \log N)" /> FFTs via multilinear folding across <MathFormula tex="\log_2 N" />{' '}
                rounds.
              </p>
              <p>
                <strong>How LogUp works:</strong> Differentiating the polynomial identity{' '}
                <MathFormula tex="\prod_i (X + f_i) = \prod_j (X + t_j)^{m_j}" /> with respect to{' '}
                <MathFormula tex="X" /> turns expensive sorted multiset products into simple rational sums:{' '}
                <MathFormula tex="\sum_i \frac{1}{X + f_i} = \sum_j \frac{m_j}{X + t_j}" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Multivariate lookups based on logarithmic derivatives (LogUp)',
              authors: 'Ulrich Haböck',
              venue: 'IACR ePrint 2022/1530',
              year: 2022,
            },
            {
              label: 'Unlocking the lookup singularity with Lasso',
              authors: 'Setty, Thaler, Wahby',
              venue: 'EUROCRYPT',
              year: 2024,
            },
          ],
        },
        {
          id: 'pcs-kzg-ipa-fri-tradeoffs',
          title: 'Polynomial Commitments: KZG vs. IPA/Bulletproofs vs. FRI',
          subtitle: 'Comparing opening proof size, verifier work, trusted setups, and post-quantum security',
          tag: 'Stage 3–4 · PCS Landscape',
          fragments: 2,
          takeaway:
            'KZG delivers constant 48 B openings using bilinear pairings and a universal SRS; IPA removes trusted setups at O(N) verifier MSM cost; FRI achieves transparent, post-quantum O(log² N) hash-based openings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ZkpStackSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>KZG (Kate–Zaverucha–Goldberg) Pairing Check:</strong> Commit{' '}
                      <MathFormula tex="C_P = [P(\tau)]G_1" /> using SRS powers <MathFormula tex="[\tau^i]G_1" />. Since{' '}
                      <MathFormula tex="P(\zeta) = v \iff (X - \zeta) \mid (P(X) - v)" />, prover sends quotient commitment{' '}
                      <MathFormula tex="\pi = [Q(\tau)]G_1" /> (just <strong>48 B</strong> on BLS12-381!) and verifier checks{' '}
                      <MathFormula tex="e(C_P - [v]G_1, G_2) \stackrel{?}{=} e(\pi, [\tau]G_2 - [\zeta]G_2)" />.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <MetricChart
                    title="Proof Size Comparison at ~1M Constraints (128-bit Security, Log₁₀ Scale)"
                    defaultScale="log"
                    footnote="Groth16 and PLONK+KZG stay O(1) bytes (~192 B – 512 B); IPA grows O(log N) (~2.5 KB); FRI grows O(log² N) (~64–150 KB) but uses zero pairings and resists Shor."
                    items={[
                      { label: 'Groth16 (BN254)', sublabel: 'R1CS + QAP · Circuit SRS', value: 192, displayValue: '192 B', tone: 'ok' },
                      { label: 'PLONK + KZG', sublabel: 'Plonkish · Universal SRS', value: 512, displayValue: '~512 B', tone: 'teal' },
                      { label: 'Halo2 + IPA', sublabel: 'Transparent ECC · O(N) verify', value: 2560, displayValue: '~2.5 KB', tone: 'purple' },
                      { label: 'zk-STARK + FRI', sublabel: 'AIR + Hash IOP · Post-Quantum', value: 65536, displayValue: '~64 KB', tone: 'warn' },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How FRI verifies low-degree proximity without pairings:</strong> Prover evaluates polynomial{' '}
                <MathFormula tex="f(X)" /> on a Reed–Solomon domain <MathFormula tex="D" /> (typically{' '}
                <MathFormula tex="4\times\text{--}16\times" /> larger than degree <MathFormula tex="d" />, called the{' '}
                <em>blowup factor</em>) and commits via a Merkle tree. In each folding round, verifier sends random{' '}
                <MathFormula tex="\alpha" /> and prover folds <MathFormula tex="f(X) = f_{\text{even}}(X^2) + X \cdot f_{\text{odd}}(X^2)" />{' '}
                into <MathFormula tex="f'(Y) = f_{\text{even}}(Y) + \alpha \cdot f_{\text{odd}}(Y)" /> on a half-sized domain{' '}
                <MathFormula tex="D^2" />. After <MathFormula tex="\log_2 d" /> rounds, the polynomial reduces to a constant,
                and Merkle spot-checks along random cosets confirm proximity.
              </p>
              <p>
                <strong>How IPA (Bulletproofs / Halo2) avoids pairings:</strong> Prover folds an inner product{' '}
                <MathFormula tex="\langle \mathbf{a}, \mathbf{b} \rangle" /> in <MathFormula tex="\log_2 N" /> rounds into a
                single scalar, sending <MathFormula tex="2 \log_2 N" /> curve points—transparent, yet naive verification costs
                an <MathFormula tex="O(N)" /> MSM unless deferred via accumulation (Halo).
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
              label: 'Fast Reed-Solomon Interactive Oracle Proofs of Proximity (FRI)',
              authors: 'Ben-Sasson, Bentov, Horesh, Riabzev',
              venue: 'ICALP',
              year: 2018,
            },
          ],
        },
        {
          id: 'zkp-lab-arithmetization-pcs',
          title: 'Interactive Lab: R1CS, Under-Constrained Bugs, Frozen Heart & PCS',
          subtitle: 'Predict → Observe → Explain across circuit soundness failures and polynomial commitments',
          tag: 'Interactive Lab · Section 9.2',
          visual: <ZkpArithmetizationAndPcsLab />,
          notes: (
            <>
              <p>
                Walk through all four presets: start by locking a Step-0 prediction, then toggle the Boolean constraint{' '}
                <code>b·(b−1) === 0</code>, toggle Strong Fiat–Shamir, and slide <code>log₂(N)</code> from 12 to 24 to
                inspect how KZG, IPA, and FRI diverge at scale.
              </p>
            </>
          ),
        },
        {
          id: 'check-zkp-arithmetization-pcs',
          title: 'Retrieval Check: Arithmetization & Polynomial Commitments',
          subtitle: 'Predict → Observe → Explain on Plonkish lookups, FRI blowup, and KZG vs. IPA',
          tag: 'Check · Section 9.2',
          visual: (
            <CheckQuestion
              scenario="A team building a zk-rollup needs transparent post-quantum validity proofs for 500k SHA-256 and RISC-V steps per batch, followed by a tiny ~200-byte proof verifiable in ~200k EVM gas on Ethereum L1."
              prompt="Which two-stage architecture best matches both constraints?"
              options={[
                {
                  id: 'a',
                  label: 'Prove the RISC-V execution using an AIR/Plonkish + LogUp/FRI STARK prover, then wrap the STARK verifier inside Groth16/KZG for L1.',
                },
                {
                  id: 'b',
                  label: 'Compile SHA-256 directly to Groth16 R1CS without lookups and verify the 64 KB proof on L1 via IPA MSM.',
                },
                {
                  id: 'c',
                  label: 'Use KZG commitments for the inner RISC-V prover to obtain post-quantum security and transparent setup.',
                },
                {
                  id: 'd',
                  label: 'Use Bulletproofs IPA directly on L1 because its verifier performs only 2 bilinear pairings regardless of N.',
                },
              ]}
              correctId="a"
              explanation="An inner AIR/Plonkish STARK with LogUp lookups + FRI handles 500k SHA-256/RISC-V cycles rapidly without a circuit-specific setup and stays post-quantum at the inner layer; wrapping that STARK verifier in a final Groth16 or PLONK+KZG SNARK compresses the ~64 KB STARK proof down to ~200–500 B (~200k–300k EVM gas) for L1."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace the two competing constraints separately:
                500k SHA-256/RISC-V cycles need a fast, transparent, hash-friendly prover (an inner{' '}
                <strong>AIR/Plonkish + LogUp + FRI</strong> STARK prover), whereas Ethereum L1 needs tiny{' '}
                <code>~200 B</code> proofs cheap to verify with <code>ecPairing</code> (~220k gas). Composing both —
                proving the STARK verifier inside a final <strong>Groth16/KZG</strong> wrapper — satisfies both goals!
                Note that while the final L1 wrapper uses BN254 pairings (non-PQ), the inner rollup engine can swap out
                its wrapper once Ethereum adds post-quantum precompiles.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
