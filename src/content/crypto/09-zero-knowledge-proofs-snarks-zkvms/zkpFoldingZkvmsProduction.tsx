import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

const CIRCOM_UNDERCONSTRAINED_CODE = `// VULNERABLE Circom template: <-- assigns witness WITHOUT adding an R1CS constraint!
template BadBits() {
    signal input in;
    signal output out[2];
    out[0] <-- in & 1;         // Witness generator runs in JS/C++, ZERO constraint emitted!
    out[1] <-- (in >> 1) & 1;  // Cheating prover can set out[0] = 99, out[1] = -48!
    out[0] + 2 * out[1] === in;
}

// SAFE Circom template: === / <== enforces binary domain x*(x - 1) === 0
template SafeBits() {
    signal input in;
    signal output out[2];
    out[0] <-- in & 1;
    out[1] <-- (in >> 1) & 1;
    out[0] * (out[0] - 1) === 0; // Forces out[0] ∈ {0, 1}
    out[1] * (out[1] - 1) === 0; // Forces out[1] ∈ {0, 1}
    out[0] + 2 * out[1] === in;  // Unique binary decomposition guaranteed
}`;

const TRANSCRIPT_BUG_CODE = `// VULNERABLE (Frozen Heart): omits vk_hash & public_inputs from Fiat-Shamir sponge
fn challenge_bad(commit_r: &[u8]) -> Scalar {
    let mut h = Sha256::new();
    h.update(commit_r);          // Attacker adapts R or statement Y AFTER picking (z, R)!
    Scalar::from_bytes_mod_order(h.finalize())
}

// SAFE (Strong Fiat-Shamir): domain separator + vk + ALL public inputs BEFORE prover msgs
fn challenge_good(vk_hash: &[u8], pub_inputs: &[u8], commit_r: &[u8]) -> Scalar {
    let mut t = Transcript::new(b"cs-handbook-zkp-v1");
    t.append_message(b"vk", vk_hash);
    t.append_message(b"x", pub_inputs);
    t.append_message(b"R", commit_r);
    t.challenge_scalar(b"c")
}`;

function ZkVmPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RISC-V zkVM pipeline: standard Rust compiles to RV32IM ELF, executes into sharded CPU trace segments with precompile tables and offline memory checking, proves shards in parallel with STARK/Sumcheck on GPUs, and optionally wraps into a ~200-byte Groth16 or PLONK proof for L1 verification"
    >
      <defs>
        <marker id="zkvm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        2024–2026 RISC-V zkVM Pipeline (SP1 / RISC Zero / Jolt): Unmodified Rust → Verifiable Proof
      </text>

      {/* Step 1 */}
      <rect x="28" y="54" width="150" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="103" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">1. Rust / C++</text>
      <text x="103" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">cargo build</text>
      <text x="103" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">riscv32im-elf</text>
      <text x="103" y="140" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Zero custom Circom</text>
      <text x="103" y="155" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">circuits required</text>

      <line x1="178" y1="115" x2="206" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zkvm-arr)" />

      {/* Step 2 */}
      <rect x="210" y="54" width="194" height="122" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="307" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">2. Sharded Trace + Mem</text>
      <text x="307" y="96" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Fixed-size cycle shards</text>
      <text x="307" y="113" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Offline RAM (addr, ts, val)</text>
      <text x="307" y="131" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Precompile accelerators:</text>
      <text x="307" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">SHA256 / Keccak / secp256k1</text>

      <line x1="404" y1="115" x2="432" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zkvm-arr)" />

      {/* Step 3 */}
      <rect x="436" y="54" width="186" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="529" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">3. GPU Inner Prover</text>
      <text x="529" y="96" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Small 31-bit field (BabyBear)</text>
      <text x="529" y="114" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">STARK/FRI or Lasso+Sumcheck</text>
      <text x="529" y="133" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Parallel shard recursion tree</text>
      <text x="529" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">Bounds RAM per GPU!</text>

      <line x1="622" y1="115" x2="650" y2="115" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zkvm-arr)" />

      {/* Step 4 */}
      <rect x="654" y="54" width="156" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="732" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">4. L1 SNARK Wrap</text>
      <text x="732" y="96" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Prove STARK verifier in</text>
      <text x="732" y="114" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">Groth16 / PLONK-KZG</text>
      <text x="732" y="135" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Output: ~200–300 B</text>
      <text x="732" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">~220k EVM gas</text>

      <rect x="28" y="192" width="782" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="419" y="213" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Why Sharding + Continuation Solves the Monolithic RAM Cliff:
      </text>
      <text x="419" y="231" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Splitting a 50M-cycle RISC-V run into 1M-cycle shards keeps GPU VRAM bounded (~16–24 GB/shard) while recursion trees stitch state roots S₀ → S₁ → … → S_k.
      </text>
    </svg>
  );
}

export const zkpFoldingZkvmsProductionTopic: Topic = {
  id: 'zkp-folding-zkvms-production',
  number: '9.2',
  title: 'Folding/IVC, Soundness Bugs, RISC-V zkVMs & Production Engineering',
  summary:
    'Solve monolithic RAM cliffs via Nova/HyperNova folding, dissect Frozen Heart and Circom under-constrained bugs, survey 2024–2026 RISC-V zkVMs (SP1, RISC Zero, Jolt), zkTLS, and zkEmail, and size GPU provers, L1 gas, and Powers-of-Tau ceremonies.',
  status: 'ready',
  sections: [
    {
      id: 'zkp-folding-soundness-bugs',
      number: '9.3',
      title: 'Nova/HyperNova Folding & Critical ZKP Soundness Bugs',
      depth: 'internals',
      summary:
        'Incrementally Verifiable Computation (IVC) via Nova relaxed-R1CS folding vs. monolithic FFT/MSM RAM cliffs; Frozen Heart weak Fiat–Shamir and Circom <-- under-constrained circuit exploits.',
      prerequisites: ['Section 9.2 (R1CS, Plonkish, Sumcheck)'],
      terms: [
        'IVC (Incrementally Verifiable Computation)',
        'Nova / HyperNova',
        'Cycle of Curves (Pasta / Grumpkin)',
        'Frozen Heart',
        'Under-Constrained Circuit',
        'Picus / Ecne',
      ],
      slides: [
        {
          id: 'nova-folding-ivc-ram-cliff',
          title: 'Monolithic Proving RAM Cliffs vs. Nova / HyperNova Folding (IVC)',
          subtitle: 'Replacing gigantic O(N log N) whole-program FFTs with step-by-step witness folding',
          tag: 'Stage 4 · Folding & IVC',
          fragments: 2,
          takeaway:
            'Nova folds two R1CS instances into one relaxed R1CS instance per step in O(1) curve additions (plus 1 MSM per step), eliminating the monolithic RAM cliff for long computations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    The Monolithic Proving RAM Cliff
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Unrolling <MathFormula tex="10^7" /> CPU steps into one giant QAP/Plonkish table forces multi-gigabyte
                    witness polynomials and <MathFormula tex="O(N \log N)" /> FFTs/MSMs simultaneously in RAM—quickly
                    exhausting 128 GB host memory or 80 GB H100 VRAM. Naive recursive SNARKs solve RAM by verifying a
                    SNARK inside every step, but in-circuit pairings/hashes are expensive.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Nova Folding (Kothapalli–Setty–Tzialla, CRYPTO 2022)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of verifying a proof inside the circuit, <strong>fold</strong> two instances{' '}
                      <MathFormula tex="(\mathbf{z}_1, \mathbf{z}_2)" /> into one running instance{' '}
                      <MathFormula tex="\mathbf{z}' = \mathbf{z}_1 + r \mathbf{z}_2" /> and defer the expensive SNARK to
                      the very end! Uses a <strong>Cycle of Curves</strong> (e.g., Pallas/Vesta or BN254/Grumpkin) where
                      Curve A&apos;s scalar field equals Curve B&apos;s base field—making in-circuit point additions cheap.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Derivation
                  title="Relaxed R1CS Folding & HyperNova (CCS + Sumcheck)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Relaxed R1CS Equation (Slack scalar u & Error vector E)',
                      tex: '(A\\mathbf{z}) \\circ (B\\mathbf{z}) = u \\cdot (C\\mathbf{z}) + \\mathbf{E}',
                      note: 'Cross-terms from folding two instances are absorbed cleanly into slack E and scalar u.',
                    },
                    {
                      label: '2. Random Linear Fold (With Committed Cross-Term T)',
                      tex: "\\mathbf{z}' = \\mathbf{z}_1 + r\\mathbf{z}_2, \\quad u' = u_1 + r u_2, \\quad \\mathbf{E}' = \\mathbf{E}_1 + r\\mathbf{T} + r^2\\mathbf{E}_2",
                      note: 'Verifier circuit only performs 2 elliptic-curve scalar multiplications—no pairings, no FFTs!',
                    },
                    {
                      label: '3. HyperNova (2023): Folding High-Degree Custom Gates (CCS)',
                      tex: '\\text{CCS (Customizable Constraint Systems)} + \\text{Sumcheck} \\implies \\text{Zero } \\mathbf{T} \\text{ cross-term blowup}',
                      note: 'Extends Nova from quadratic R1CS to Plonkish custom gates & lookups using multifolding via Sumcheck.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does Nova still hide the running trace?</strong> At the end of <MathFormula tex="k" /> IVC steps,
                the prover wraps the final accumulated relaxed-R1CS instance <MathFormula tex="(\mathbf{z}_k, \mathbf{E}_k)" />{' '}
                in a single zero-knowledge SNARK (e.g., Compressed Spartan + Hyrax/KZG), achieving constant proof size and
                zero-knowledge across all <MathFormula tex="k" /> steps!
              </p>
            </>
          ),
          references: [
            {
              label: 'Nova: Recursive Zero-Knowledge Arguments from Folding Schemes',
              authors: 'Kothapalli, Setty, Tzialla',
              venue: 'CRYPTO',
              year: 2022,
            },
            {
              label: 'HyperNova: Recursive Arguments for Customizable Constraint Systems',
              authors: 'Kothapalli, Setty',
              venue: 'CRYPTO',
              year: 2024,
            },
          ],
        },
        {
          id: 'frozen-heart-transcript-audit',
          title: 'Frozen Heart: Weak Fiat–Shamir Transcript Soundness Bugs',
          subtitle: 'Why omitting public inputs, verifying keys, or domain tags lets attackers forge arbitrary proofs',
          tag: 'Stage 4 · Transcript Forensics',
          fragments: 2,
          takeaway:
            'Every public parameter—domain tag, verifying key hash, public inputs x, and all prior prover commitments—must enter the Fiat–Shamir sponge before squeezing any verifier challenge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Weak vs. Strong Fiat–Shamir Transcript Construction"
                filename="transcript.rs"
                language="rust"
                code={TRANSCRIPT_BUG_CODE}
                steps={[
                  {
                    title: 'Frozen Heart anti-pattern: hashing only commitments',
                    lines: [1, 2, 3, 4, 5, 6],
                    tag: 'Soundness Collapse',
                    explanation:
                      'Disclosed across multiple production libraries (Trail of Bits, 2022: Bulletproofs, PlonK, Girault, Schnorr implementations): omitting public inputs x or public key Y lets an attacker pick (R, z) first and solve for Y* or reuse proofs across statements.',
                  },
                  {
                    title: 'Strong Fiat–Shamir: absorb domain + vk + public inputs first',
                    lines: [8, 9, 10, 11, 12, 13, 14, 15],
                    tag: 'Merlin / Safe Sponge',
                    explanation:
                      'Using a structured transcript (e.g., Merlin / STROBE / domain-tagged Keccak) with explicit length-prefixed labels prevents suffix/prefix collisions and binds x_pub before any prover commitment R is absorbed.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="pitfall" title="Subtle Sibling Bug: Non-Canonical Field Encoding">
                    If a transcript serializes field elements or curve points ambiguously (e.g., accepting{' '}
                    <MathFormula tex="x \ge p" /> or unreduced limbs), two distinct byte strings can represent the same
                    mathematical element—breaking transcript binding! Always serialize canonical little-endian reduced values.
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="production" title="Audit Checklist for Fiat–Shamir">
                    Verify in code review: (1) domain separator includes protocol + version + curve ID, (2) verifying key
                    commitments + public inputs are absorbed <em>before</em> round-1 commitments, and (3) every message
                    is length-delimited (preventing concatenation ambiguity <MathFormula tex="a \parallel bc == ab \parallel c" />).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real impact of Frozen Heart:</strong> In multi-statement protocols like Bulletproofs range proofs or
                custom PlonK verifiers, forgetting to absorb the value commitment <MathFormula tex="V" /> allowed a malicious
                prover to prove a negative or out-of-range value passed a range check—minting unbacked tokens in confidential
                asset designs before coordinated patching.
              </p>
            </>
          ),
          references: [
            {
              label: 'Coordinated Disclosure: Frozen Heart (Weak Fiat–Shamir Vulnerabilities)',
              authors: 'Trail of Bits',
              venue: 'Security Advisory',
              year: 2022,
            },
          ],
        },
        {
          id: 'under-constrained-circuits-circom',
          title: 'Under-Constrained Circuit Bugs (<-- vs. <== & Missing Binary Checks)',
          subtitle: 'The #1 real-world ZK vulnerability class: valid proofs for impossible witnesses',
          tag: 'Stage 4 & 6 · Circuit Auditing',
          fragments: 2,
          takeaway:
            'In ZK DSLs like Circom, <-- populates the honest witness without emitting algebraic constraints; omitting b*(b−1) === 0 or range checks lets malicious provers bypass honest witness generation and satisfy constraints with forged field wrap-arounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Circom Under-Constrained Bit Decomposition vs. Safe Constraint"
                filename="bit_decomp.circom"
                language="c"
                code={CIRCOM_UNDERCONSTRAINED_CODE}
                steps={[
                  {
                    title: 'Why <-- is a silent soundness trap',
                    lines: [1, 2, 3, 4, 5, 6, 7, 8],
                    tag: 'Bug Pattern',
                    explanation:
                      'A malicious prover does NOT have to run your Circom witness calculator! They can supply ANY witness vector z directly to the SNARK prover. Without out[i]*(out[i]-1) === 0, out[0]=99 and out[1]=-48 satisfies out[0] + 2*out[1] === 3!',
                  },
                  {
                    title: 'Enforce binary & range invariants algebraically',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Fix',
                    explanation:
                      'Adding out[i] * (out[i] - 1) === 0 forces each bit into {0, 1} mod p. Wait: for 254-bit BN254 decompositions, you MUST ALSO check the bit array represents a number < p (AliasCheck), or field wrap-around lets two distinct bit strings encode the same field element!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Three Classic Under-Constrained Bug Classes
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li><strong>Missing Boolean/Range Check:</strong> Omitting <MathFormula tex="x(x-1)=0" /> or missing <code>Num2Bits</code> alias check (<MathFormula tex="v \ge p" />).</li>
                        <li><strong>Unconstrained Division / Inverse:</strong> Writing <code>inv &lt;-- 1/x</code> without <code>inv * x === 1</code> (or handling <MathFormula tex="x = 0" /> via <code>IsZero</code>).</li>
                        <li><strong>Unused Template Outputs:</strong> Instantiating a <code>LessThan(32)</code> gadget without asserting <code>lt.out === 1</code>!</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="production" title="Automated Circuit Verification (Picus & Ecne)">
                    Because manual review misses subtle solver freedom, production teams run formal constraint-determinism
                    checkers like <strong>Picus</strong> (Veridise, <strong>SMT</strong> = <em>Satisfiability Modulo
                    Theories</em> solver proving witness uniqueness) and <strong>Ecne</strong> across Circom/Halo2/Noir
                    circuits in CI, alongside negative mutation tests that bypass witness generation and test forged
                    witnesses directly against the R1CS/Plonkish verifier.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real-world lessons from zkSync / Polygon / Circomlib audits:</strong> Under-constrained bugs have
                dominated ZK bug bounties (including multi-million-dollar disclosures in ZK bridges and privacy pools),
                precisely because <em>honest-input unit tests always pass</em> on under-constrained circuits! Testing a ZK
                circuit only with valid witness generation tests Completeness—never Soundness.
              </p>
            </>
          ),
          references: [
            {
              label: 'Picus: Automated Verification of Under-Constrained Bugs in ZK Circuits',
              authors: 'Pailoor, Chen, Wang, Dillig (Veridise)',
              venue: 'PLDI / Security',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-folding-soundness-bugs',
          title: 'Retrieval Check: Folding Schemes & Under-Constrained Circuits',
          subtitle: 'Predict → Observe → Explain on IVC, Frozen Heart, and Circom <--',
          tag: 'Check · Section 9.3',
          visual: (
            <CheckQuestion
              scenario="A Circom circuit computes a 2-bit selector using out <-- (sel == 1) ? a : b and checks out === sel * a + (1 - sel) * b, while unit tests pass for sel = 0 and sel = 1."
              prompt="Why can a malicious prover still forge an arbitrary output even though all unit tests pass?"
              options={[
                {
                  id: 'a',
                  label: 'Nova folding automatically relaxes the constraint with a random scalar r in the unit test runner.',
                },
                {
                  id: 'b',
                  label: 'Groth16 pairings cannot evaluate subtraction (1 - sel) inside QAP without a Phase-2 ceremony.',
                },
                {
                  id: 'c',
                  label: 'Unit tests only verify the verifier gas limit and omit Powers-of-Tau toxic waste checking.',
                },
                {
                  id: 'd',
                  label: 'Honest unit tests only check Completeness; without sel*(sel−1) === 0, a prover can pick sel ∈ F_p \\ {0,1} directly.',
                },
              ]}
              correctId="d"
              explanation="Running witness generation with sel ∈ {0, 1} only verifies Completeness. Because the circuit never constrains sel * (sel - 1) === 0, a cheating prover can bypass witness generation and choose any sel ∈ F_p (e.g., sel = (target - b) * (a - b)^(-1) mod p) to output an arbitrary forged field element!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace what a cheating prover can actually submit!
                Because the SNARK prover accepts <em>any</em> witness vector satisfying the algebraic equations—ignoring
                the Circom JS witness calculator—writing <code>out === sel * a + (1 - sel) * b</code> without{' '}
                <code>sel * (sel - 1) === 0</code> lets the prover set{' '}
                <MathFormula tex="\text{sel} = (\text{target} - b)(a - b)^{-1} \bmod p" /> to output any forged value!
                Always remember: <strong>Completeness tests do not test Soundness.</strong>
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'zkp-zkvms-zktls-production',
      number: '9.4',
      title: '2024–2026 SOTA: RISC-V zkVMs, zkTLS, zkEmail & Production Sizing',
      depth: 'sota',
      summary:
        'Unpack RISC-V zkVMs (SP1, RISC Zero, Jolt), zkTLS (DECO/TLSNotary) and zkEmail, KZG Powers-of-Tau ceremonies, and Staff-level prover GPU/RAM vs. verifier gas sizing.',
      prerequisites: ['Section 9.2 (Lookups, AIR, Sumcheck, PCS)', 'Section 9.3 (IVC & Soundness Audits)'],
      terms: [
        'RISC-V zkVM',
        'SP1',
        'RISC Zero',
        'Jolt',
        'Offline Memory Checking',
        'zkTLS (DECO / TLSNotary)',
        'zkEmail',
        'Powers of Tau',
      ],
      slides: [
        {
          id: 'riscv-zkvms-sp1-risc0-jolt',
          title: '2024–2026 SOTA: RISC-V zkVMs (SP1, RISC Zero, Jolt)',
          subtitle: 'Proving standard Rust/C++ binaries via sharded CPU traces, offline RAM checks & precompile tables',
          tag: 'Stage 5 · RISC-V zkVMs',
          fragments: 2,
          takeaway:
            'Modern zkVMs compile standard Rust to RV32IM, prove CPU transitions + offline memory consistency on 31-bit fields (SP1/RISC Zero STARKs or Jolt Lasso+Sumcheck), and wrap into ~200 B SNARKs for L1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ZkVmPipelineSvg />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    SP1 (Succinct)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Built on <strong>Plonky3</strong> over the 31-bit <strong>BabyBear</strong> field + FRI STARKs. Uses
                    cross-table <strong>LogUp</strong> lookups for <strong>precompiles</strong> (SHA-256, Keccak,
                    secp256k1/Ed25519) so crypto ops do not pay full RISC-V emulation overhead.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      RISC Zero (R0VM)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pioneered general-purpose <strong>RV32IM</strong> STARK proving with <strong>continuations</strong>{' '}
                      (fixed-size execution segments verified in a recursion tree) and STARK-to-Groth16 compression for
                      on-chain settlement.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Jolt (a16z Crypto)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Replaces monolithic CPU constraint tables with <strong>Lasso</strong> lookup singularity +{' '}
                      <strong>Sumcheck</strong> + multilinear PCS (HyperKZG/Dory): every RISC-V opcode evaluation is a
                      sparse lookup into decomposed 8/16-bit tables with minimal prover commitment cost!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 4-stage zkVM pipeline diagram left to right:</strong> Stage 1 compiles plain
                Rust/C++ straight into an <code>RV32IM ELF</code> binary—no hand-written Circom circuits! Stage 2
                executes that binary into fixed-size cycle shards, recording RAM ops as{' '}
                <code>(addr, ts, val)</code> tuples (<strong>Offline Memory Checking</strong>) and offloading heavy
                hashes/curves to precompile tables. Stage 3 proves every shard in parallel on GPUs over small 31-bit
                fields (like <code>BabyBear</code>), keeping VRAM bounded. Stage 4 wraps the final recursion root in{' '}
                <code>Groth16 / PLONK-KZG</code> (~200–300 B, ~220k EVM gas) for L1 settlement!
              </p>
              <p>
                <strong>Offline Memory Checking intuition:</strong> Sorting all <code>(addr, timestamp, value)</code>{' '}
                accesses by <code>(addr, timestamp)</code> via a LogUp permutation check proves every read returns the
                exact previous write—costing <MathFormula tex="O(T)" /> work per accessed step rather than committing to
                all 4 GB of RAM on every cycle!
              </p>
            </>
          ),
          references: [
            {
              label: 'Jolt: SNARKs for Virtual Machines via Lookups',
              authors: 'Arasu, Bowe, Setty, Thaler',
              venue: 'EUROCRYPT / ePrint 2023/1217',
              year: 2024,
            },
          ],
        },
        {
          id: 'zktls-and-zkemail',
          title: 'Proving Real-World Web & Email Data: zkTLS & zkEmail',
          subtitle: 'Bridging legacy TLS 1.3 HTTPS servers and DKIM-signed emails into zero-knowledge proofs without server changes',
          tag: 'Stage 5 · Web2 → ZK Bridges',
          fragments: 2,
          takeaway:
            'zkTLS (DECO, TLSNotary) uses 2PC/MPC to split a TLS 1.3 session key between user and notary so the user cannot forge responses while hiding secrets; zkEmail proves DKIM RSA-2048 signatures and regex extraction directly in-circuit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    zkTLS: DECO &amp; TLSNotary (MPC-TLS)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Why can&apos;t a user just prove they decrypted a TLS 1.3 packet? Because TLS 1.3 uses{' '}
                    <strong>symmetric AEAD</strong> (AES-GCM / ChaCha20-Poly1305) where the client holds the{' '}
                    <em>same</em> MAC key as the server—so a user could forge fake server responses!
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>
                        <strong>2PC Key Splitting:</strong> Client &amp; Notary run MPC (Yao/OT, Ch 10) during the TLS
                        handshake to share the AES-GCM key <MathFormula tex="K = K_C \oplus K_N" />.
                      </li>
                      <li>
                        <strong>Selective Disclosure:</strong> Client proves an assertion (e.g., &ldquo;bank balance &gt;
                        $10k&rdquo;) in ZK over the authenticated ciphertext without revealing cookies or balances to the Notary!
                      </li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      zkEmail (DKIM RSA-2048 + In-Circuit Regex)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike TLS, internet email already carries asymmetric <strong>DKIM</strong> signatures (RSA-2048 +
                      SHA-256) from providers like Gmail or GitHub:
                      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                        <li><strong>Zero Notary Needed:</strong> DNS TXT records publish the domain&apos;s public RSA key.</li>
                        <li><strong>In-Circuit Work:</strong> Verify SHA-256 body/header hash + 2048-bit RSA signature (via 64-bit limbs) + deterministic finite automaton (DFA) regex over private email bytes to prove ownership of a handle or payment receipt!</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                  <Callout kind="invariant" title="Key Trust Assumption Difference">
                    <strong>zkEmail</strong> requires zero online helper (asymmetric <strong>DKIM</strong>,{' '}
                    <em>DomainKeys Identified Mail</em>, RSA signature already exists), whereas <strong>zkTLS</strong>{' '}
                    relies on either a non-colluding MPC Notary (<code>TLSNotary</code> / <code>DECO</code>) or a{' '}
                    <strong>TEE</strong> (<em>Trusted Execution Environment</em>) proxy attestation because symmetric TLS
                    AEAD keys have no non-repudiation.
                  </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Alternative Proxy-TLS vs. MPC-TLS:</strong> Some <code>zkTLS</code> designs use an HTTP proxy
                that sees the raw TCP TLS ciphertext and attests that the TLS server certificate &amp; transcript came from
                <code>api.example.com</code>; MPC-TLS prevents even the client from knowing the symmetric{' '}
                <code>GHASH</code> / <code>Poly1305</code> authentication key until after the server commits to the ciphertext.
              </p>
            </>
          ),
          references: [
            {
              label: 'DECO: Liberating Web Data Using Decentralized Oracles for TLS',
              authors: 'Zhang, Maram, Malvai, Goldfeder, Juels',
              venue: 'ACM CCS',
              year: 2020,
            },
          ],
        },
        {
          id: 'zkp-production-sizing-ceremonies',
          title: 'Production Engineering: GPU Sizing, L1 Gas & Powers-of-Tau Ceremonies',
          subtitle: 'Capacity planning for MSM/NTT provers, on-chain verifier gas costs, and toxic-waste ceremonies',
          tag: 'Stage 6 · Staff Production Sizing',
          fragments: 2,
          takeaway:
            'Prover throughput is bottlenecked by GPU VRAM bandwidth (MSM/NTT), verifier cost is fixed on-chain (~200k–300k EVM gas for Groth16/KZG), and Powers-of-Tau ceremonies stay sound as long as at least 1 of N contributors deletes their toxic waste.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Approximate Ethereum L1 Verifier Gas Cost by ZKP System"
                defaultScale="linear"
                footnote="BN254 pairing precompile (ecPairing, EIP-197) costs ~113k + 34k per pair; native STARK verification in Solidity exceeds 1M+ gas in SHA/Poseidon + Merkle checks, motivating STARK→SNARK wrapping."
                items={[
                  { label: 'Groth16 (BN254)', sublabel: '3 pairings · ~192 B proof', value: 220000, displayValue: '~220k gas', tone: 'ok' },
                  { label: 'PLONK + KZG', sublabel: '2 pairings + linear MSM · ~512 B', value: 310000, displayValue: '~310k gas', tone: 'teal' },
                  { label: 'Naive Halo2 IPA', sublabel: 'O(N) MSM or 32-pt IPA check', value: 780000, displayValue: '~780k gas', tone: 'purple' },
                  { label: 'Raw STARK (FRI)', sublabel: 'Solidity Merkle + FRI queries', value: 1600000, displayValue: '~1.6M+ gas', tone: 'danger' },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Prover GPU/RAM Sizing &amp; Bottlenecks
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li><strong>SNARK Prover (MSM + NTT):</strong> Pippenger MSM over <MathFormula tex="2^{22}" /> BLS12-381 points needs ~12–24 GB VRAM (SRS points + buckets); PCIe H2D witness transfer can stall GPUs unless witness generation overlaps asynchronously.</li>
                        <li><strong>STARK Prover (Hashing + NTT):</strong> Dominated by Poseidon2/Keccak Merkle commitment &amp; FRI LDE; scales cleanly across multi-GPU shards (e.g., 8× L40S/H100 clusters).</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      KZG Powers-of-Tau Ceremonies (1-of-N Trust)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Sequential MPC updates <MathFormula tex="\tau = \tau_1 \cdot \tau_2 \cdots \tau_N" /> in the
                      exponent: participant <MathFormula tex="i" /> multiplies SRS powers{' '}
                      <MathFormula tex="[\tau^j]G_1" /> by <MathFormula tex="\tau_i^j" />, attaches a Schnorr/pairing proof
                      of update, and wipes <MathFormula tex="\tau_i" />. Soundness holds if <strong>even 1</strong> of{' '}
                      <MathFormula tex="N" /> participants (e.g., 141,416 in Ethereum&apos;s EIP-4844 KZG ceremony) was
                      honest! CLI inspection: <code>snarkjs powersoftau verify</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Operational CLI workflow (<code>snarkjs</code> / <code>gnark</code>):</strong> Always verify the
                Phase-1 / Phase-2 ceremony transcript hashes and pairing checks (<code>snarkjs zkey verify</code>) in CI
                before deploying a Solidity verifier, and pin exact verifying-key hashes in smart contracts so a stale
                artifact cannot silently mismatch the circuit!
              </p>
            </>
          ),
          references: [
            {
              label: 'EIP-4844 Ethereum KZG Summoning Ceremony (141,416 Contributions)',
              authors: 'Ethereum Foundation',
              venue: 'ceremony.ethereum.org',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-zkvm-production',
          title: 'Retrieval Check: zkVMs, zkTLS & Powers-of-Tau Sizing',
          subtitle: 'Predict → Observe → Explain on RISC-V zkVMs, MPC-TLS, and trusted setups',
          tag: 'Check · Section 9.4',
          visual: (
            <CheckQuestion
              scenario="A protocol team deploys a KZG-based rollup verifier using a 500-participant Powers-of-Tau ceremony where 499 participants secretly colluded, and simultaneously builds a zkTLS service claiming users can prove HTTPS API responses with zero Notary or TEE."
              prompt="Which assessment accurately evaluates BOTH claims?"
              options={[
                {
                  id: 'a',
                  label: 'The KZG setup is broken because 51% collusion breaks toxic waste, while pure client TLS 1.3 proves responses without a Notary.',
                },
                {
                  id: 'b',
                  label: 'The KZG setup remains sound if the 1 honest participant destroyed τᵢ, whereas pure client TLS 1.3 lacks non-repudiation because symmetric AEAD keys let clients forge transcripts.',
                },
                {
                  id: 'c',
                  label: 'Both claims are secure because KZG uses transparent FRI hashes and TLS 1.3 signs every HTTP response body with the server’s Ed25519 key.',
                },
                {
                  id: 'd',
                  label: 'The KZG setup leaks private witnesses unless Groth16 is replaced with DKIM, and zkTLS requires RSA-2048 email headers.',
                },
              ]}
              correctId="b"
              explanation="In a sequential Powers-of-Tau ceremony, the final trapdoor τ = Π τᵢ remains unknown to the 499 colluders as long as just 1 honest participant generated random τᵢ and deleted it (1-of-N security). Conversely, standard TLS 1.3 authenticates HTTP payloads with symmetric AEAD (AES-GCM / ChaCha20-Poly1305) whose key is held by the client—so without a Notary (MPC-TLS / DECO) or TEE, a user could forge arbitrary server responses."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Check the trust threshold of each primitive separately.
                In a sequential KZG Powers-of-Tau ceremony, every contributor multiplies in a fresh secret factor{' '}
                <MathFormula tex="\tau_i" />, so the combined trapdoor <MathFormula tex="\tau = \prod \tau_i" /> stays
                unrecoverable even if 499 of 500 participants collude—as long as <em>1</em> honest contributor deletes
                their <MathFormula tex="\tau_i" /> (1-of-N security). Conversely, TLS 1.3 authenticates HTTP responses
                with symmetric AEAD keys shared with the client, so proving a server really sent a response requires
                splitting keys with an MPC Notary (<code>TLSNotary</code> / <code>DECO</code>) or a TEE witness—unlike{' '}
                <strong>zkEmail</strong>, which already carries asymmetric DKIM RSA signatures!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
