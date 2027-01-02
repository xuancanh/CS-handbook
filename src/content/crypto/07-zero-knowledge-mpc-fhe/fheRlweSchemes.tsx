import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function FheNoiseTrajectorySvg() {
  return (
    <svg
      viewBox="0 0 840 300"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="LWE and RLWE ciphertext noise budget trajectory comparing linear growth on addition, multiplicative blowup toward the q over 2t failure ceiling, RNS modulus switching scaling noise down per level, and bootstrapping resetting noise to a fresh floor"
    >
      <rect x="14" y="10" width="812" height="280" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        RLWE Ciphertext Noise Budget (q / 2t Ceiling vs. Leveled ModSwitch &amp; Bootstrapping)
      </text>

      {/* Ceiling */}
      <line x1="30" y1="74" x2="810" y2="74" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="6 4" />
      <text x="34" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DECRYPTION FAILURE CEILING |e| ≥ q / 2t (Noise wraps into plaintext bits!)
      </text>

      {/* Floor */}
      <line x1="30" y1="252" x2="810" y2="252" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 4" />
      <text x="34" y="270" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fresh RLWE encryption error floor |e₀| (σ ≈ 3.2)
      </text>

      {/* Boxes */}
      <rect x="34" y="202" width="118" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="93" y="219" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1. Enc(m₁)</text>
      <text x="93" y="234" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">noise = e₀</text>

      <line x1="152" y1="218" x2="180" y2="204" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="182" y="180" width="124" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="244" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">2. Add (+ ct₂)</text>
      <text x="244" y="212" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">e₁ + e₂ (linear)</text>

      <line x1="306" y1="190" x2="338" y2="152" stroke="var(--warn)" strokeWidth="1.8" />

      <rect x="340" y="128" width="132" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="406" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">3. Mul + Relin</text>
      <text x="406" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">cross-term jump + keyswitch</text>

      <line x1="472" y1="138" x2="500" y2="112" stroke="var(--danger)" strokeWidth="1.8" />

      <rect x="502" y="88" width="138" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="571" y="105" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">4. Near Ceiling</text>
      <text x="571" y="120" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">budget ≈ 0 bits left</text>

      {/* ModSwitch / Bootstrap recovery */}
      <path d="M 571 128 L 571 212 L 650 212" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <text x="579" y="170" fontSize="9.2" fontWeight="700" fill="var(--teal)">Bootstrap / PBS</text>
      <text x="579" y="184" fontSize="8.7" fill="var(--text-secondary)">(or ModSwitch ÷ p_l)</text>

      <rect x="652" y="188" width="150" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="727" y="207" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">5. Refreshed ct&apos;</text>
      <text x="727" y="223" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Ready for deeper layers</text>
    </svg>
  );
}

export const fheRlweSchemesTopic: Topic = {
  id: 'fhe-rlwe-schemes',
  number: '11.1',
  title: 'FHE Foundations: LWE/RLWE Noise, RNS Arithmetic, Key-Switching & BGV/BFV/CKKS',
  summary:
    'Synthesize ZKP (Ch 9), MPC (Ch 10), and FHE (Ch 11), build FHE intuition from noisy LWE ciphertexts and circular/IND-CPA^D security, and unpack RNS polynomial CRT limbs, SIMD slot packing, gadget relinearization, and BGV/BFV/CKKS scaling.',
  status: 'ready',
  sections: [
    {
      id: 'fhe-intuition-lwe-noise',
      number: '11.1',
      title: 'Computing Blind: ZKP/MPC/FHE Synthesis, LWE Noise & IND-CPA^D',
      depth: 'concept',
      summary:
        'Contrast ZKP vs. MPC vs. FHE, understand why LWE noise is required for homomorphic secrecy, trace BFV MSB vs. BGV LSB noise growth, and avoid circular-security & CKKS IND-CPA^D traps.',
      prerequisites: [
        'Chapter 8 (LWE, Module-LWE & NTT)',
        'Chapter 9 (ZKP verifiable integrity)',
        'Chapter 10 (MPC & threshold keys)',
      ],
      terms: [
        'Fully Homomorphic Encryption (FHE)',
        'Ring-LWE (RLWE)',
        'BFV / BGV',
        'CKKS',
        'Circular Security',
        'IND-CPA^D',
        'Noise Flooding',
      ],
      slides: [
        {
          id: 'privacy-enhancing-synthesis-fhe',
          title: 'ZKP vs. MPC vs. FHE: Completing the Privacy-Enhancing Stack',
          subtitle: 'Zero-interaction encrypted cloud computation—and why homomorphic encryption needs lattice noise',
          tag: 'Stage 1 · Bridge & Intuition',
          fragments: 2,
          takeaway:
            'ZKP (Ch 9) proves computation integrity when the prover sees secrets; MPC (Ch 10) splits trust across online peers; FHE (Ch 11) lets one untrusted cloud server compute blindly with zero client interaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Ch 9 · ZKP (Verifiable Integrity)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Prover <strong>holds all secrets</strong> <MathFormula tex="w" /> and convinces public verifiers that{' '}
                    <MathFormula tex="y = f(x, w)" /> ran honestly. Protects the <em>verifier</em> from a lying prover.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Ch 10 · MPC (Shared Trust)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="n" /> parties stay online together to compute <MathFormula tex="f(x_1, \dots, x_n)" />{' '}
                    without exposing private inputs—ideal for threshold signing and PSI, yet demands multi-party liveness.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Ch 11 · FHE (Blind Outsourcing)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Thin client uploads <MathFormula tex="\text{Enc}(x)" /> and goes <strong>offline</strong>; an
                      untrusted single server evaluates <MathFormula tex="f" /> directly on ciphertexts and returns{' '}
                      <MathFormula tex="\text{Enc}(f(x))" />!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.6rem 0.85rem' }}>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>First-Principles Toy FHE Intuition (Why Noise Is Mandatory):</strong> Suppose we encrypt bit{' '}
                    <MathFormula tex="m \in \{0, 1\}" /> with odd secret <MathFormula tex="p = 11" /> as{' '}
                    <MathFormula tex="c = p \cdot q + 2e + m" /> (e.g., <MathFormula tex="11 \cdot 4 + 2(1) + 1 = 47" />).
                    Decrypting takes <MathFormula tex="(c \bmod 11) \bmod 2 = 3 \bmod 2 = 1" />. Notice{' '}
                    <MathFormula tex="c_1 + c_2" /> and <MathFormula tex="c_1 \cdot c_2" /> preserve{' '}
                    <MathFormula tex="m_1 + m_2" /> and <MathFormula tex="m_1 m_2 \pmod 2" />—<em>only</em> while noise{' '}
                    <MathFormula tex="|2e + m| &lt; p/2" />! Without random noise <MathFormula tex="2e" />,{' '}
                    <MathFormula tex="\gcd(c_1, c_2)" /> exposes <MathFormula tex="p" /> immediately!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3-column comparison and bottom toy FHE box:</strong> Together, Chapters 9–11
                cover the three pillars of privacy-enhancing cryptography: <strong>ZKP</strong> (left) proves honest
                execution when the prover already sees secrets; <strong>MPC</strong> (middle) splits trust across
                online peers; <strong>FHE</strong> (right) lets one untrusted cloud server compute blindly while the
                client goes offline!
              </p>
              <p>
                Trace the toy odd-prime example (<code>p = 11</code>) in the bottom green bar: encrypting bit{' '}
                <code>m = 1</code> with random <code>q = 4</code> and noise <code>e = 1</code> yields{' '}
                <code>c = 11·4 + 2·1 + 1 = 47</code>. Decrypting takes <code>(47 mod 11) mod 2 = 3 mod 2 = 1</code>.
                Random noise <code>2e</code> is mandatory—without it, <code>gcd(c₁, c₂)</code> exposes secret{' '}
                <code>p = 11</code> instantly! Also remember: FHE guarantees <em>confidentiality</em>, NOT{' '}
                <em>integrity</em> (pair with a ZKP for <strong>Verifiable FHE</strong>).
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
          id: 'rlwe-bfv-bgv-noise-law',
          title: 'Ring-LWE (RLWE) Encodings & The Add vs. Multiply Noise Law',
          subtitle: 'BFV MSB scaling vs. BGV LSB scaling—and why multiplicative depth hits q / 2t',
          tag: 'Stage 2 · RLWE Ciphertext Algebra',
          fragments: 2,
          takeaway:
            'In RLWE over Z_q[X]/(X^N+1), BFV places plaintext m in MSBs (Δm + e) while BGV places m in LSBs (m + te); homomorphic additions grow noise linearly whereas multiplications compound noise toward q / 2t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FheNoiseTrajectorySvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      BFV (MSB) vs. BGV (LSB) RLWE Encodings
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Over ring <MathFormula tex="R_q = \mathbb{Z}_q[X]/(X^N + 1)" /> (extending Ch 8 LWE):
                      <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>BFV:</strong> <MathFormula tex="c_0 + c_1 s \equiv \Delta m + e \pmod q" /> where{' '}
                          <MathFormula tex="\Delta = \lfloor q/t \rfloor" /> keeps <MathFormula tex="m \in R_t" /> in the
                          upper bits and error <MathFormula tex="e" /> in the lower bits.
                        </li>
                        <li>
                          <strong>BGV:</strong> <MathFormula tex="c_0 + c_1 s \equiv m + t e \pmod q" /> keeps{' '}
                          <MathFormula tex="m" /> in the bottom <MathFormula tex="\bmod t" /> residue and scales error by{' '}
                          <MathFormula tex="t" />.
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Noise Budget Collapse on Multiplication
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>Addition:</strong> <MathFormula tex="e_{\text{add}} = e_1 + e_2" /> (grows linearly—tens
                          of thousands of additions fit easily).
                        </li>
                        <li>
                          <strong>Multiplication:</strong> In BGV, <MathFormula tex="(m_1 + t e_1)(m_2 + t e_2)" /> jumps
                          error to <MathFormula tex="\approx t e_1 e_2" />; in BFV, rescaling by <MathFormula tex="t/q" />{' '}
                          gives <MathFormula tex="\approx O(t \cdot \|s\| \cdot \max(e_1, e_2))" />. Once{' '}
                          <MathFormula tex="\|e\|_\infty \ge q / 2t" />, rounding flips MSB/LSB bits!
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
                <strong>Walk through the Noise Budget diagram left to right:</strong> Start at Box 1 (green): a fresh{' '}
                <strong>RLWE</strong> (<em>Ring Learning With Errors</em>) ciphertext sits safely near the noise floor{' '}
                <code>|e₀|</code>. Box 2 (blue): homomorphic addition adds noises linearly (<code>e₁ + e₂</code>), so
                you can run thousands of additions cheaply. Box 3 (amber): multiplication plus relinearization causes a
                sharp upward jump toward the red dashed ceiling <code>|e| ≥ q / 2t</code> (Box 4). Before noise wraps
                into plaintext bits, Box 5 either scales down via <code>ModSwitch</code> (dropping an RNS limb) or runs{' '}
                <code>Bootstrap / PBS</code> to reset noise back near the floor!
              </p>
              <p>
                <strong>Leveled vs. Pure FHE:</strong> If your circuit has a small known multiplicative depth{' '}
                <MathFormula tex="D" /> (e.g., depth 4–10 logistic regression), <em>Leveled FHE</em> picks a modulus{' '}
                <MathFormula tex="q" /> large enough to survive without bootstrapping. Note the placement difference:{' '}
                <strong>BFV</strong> stores plaintext in <strong>MSB</strong> (<em>Most Significant Bits</em>), while{' '}
                <strong>BGV</strong> stores plaintext in <strong>LSB</strong> (<em>Least Significant Bits</em>).
              </p>
            </>
          ),
          references: [
            {
              label: 'Fully Homomorphic Encryption without Bootstrapping (BGV)',
              authors: 'Brakerski, Gentry, Vaikuntanathan',
              venue: 'ITCS',
              year: 2012,
            },
            {
              label: 'Somewhat Practical Fully Homomorphic Encryption (BFV)',
              authors: 'Fan, Vercauteren',
              venue: 'IACR ePrint 2012/144',
              year: 2012,
            },
          ],
        },
        {
          id: 'circular-security-ckks-indcpad',
          title: 'Circular Security & CKKS IND-CPA^D Leakage (Li–Micciancio)',
          subtitle: 'Subtle security boundaries when releasing approximate decryptions or encrypting secret keys',
          tag: 'Stage 2 & 4 · FHE Security Assumptions',
          fragments: 2,
          takeaway:
            'Bootstrapping assumes circular security for Enc_pk(sk); meanwhile, CKKS blends RLWE error into plaintext LSBs—returning raw decrypted CKKS outputs m̃ = m + e to untrusted parties violates IND-CPA^D unless masked by 2⁴⁰× flooding noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Circular Security Assumption (Bootstrapping Keys)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Standard IND-CPA security does <em>not</em> automatically prove that publishing an encryption of your
                    own secret key <MathFormula tex="\text{BootKey} = \text{Enc}_{pk}(sk)" /> is safe! Unbounded FHE
                    relies on the <strong>Circular Security</strong> (KDM) assumption for RLWE—whereas Leveled FHE avoids
                    circular security completely.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      CKKS IND-CPA^D Key-Recovery Attack (Li–Micciancio, 2021)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <strong>CKKS</strong> (approximate complex/real FHE), decryption returns{' '}
                      <MathFormula tex="\tilde{m} = m + \frac{e}{\Delta}" /> directly without stripping <MathFormula tex="e" />.
                      If an attacker submits ciphertexts <MathFormula tex="(a, b)" /> and sees decrypted outputs{' '}
                      <MathFormula tex="\tilde{m}" />, they observe <MathFormula tex="e = b - \langle a, s \rangle - \Delta m" />{' '}
                      directly—solving for secret key <MathFormula tex="s" /> in minutes via Gaussian elimination!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Mitigating IND-CPA^D in Production CKKS (Noise Flooding)">
                  Whenever a CKKS deployment shares decrypted outputs with clients or third parties (e.g., threshold/multi-party
                  CKKS or API results), add fresh <strong>noise flooding</strong> <MathFormula tex="\eta" /> with{' '}
                  <MathFormula tex="\sigma_{\text{flood}} \ge 2^{40} \cdot \|e\|_{\max}" /> before decryption (now standard
                  in <code>OpenFHE</code> <code>FIXEDMANUAL</code>/<code>FLEXIBLEAUTO</code> IND-CPA^D modes).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two security hazards side-by-side:</strong> Left covers{' '}
                <strong>Circular Security</strong> (<code>KDM</code>, <em>Key-Dependent Message</em> security): unbounded
                bootstrapping publishes an encryption of the secret key under itself (<code>Enc_pk(sk)</code>), which
                plain IND-CPA does not cover—you must assume RLWE stays secure under that self-encryption!
              </p>
              <p>
                Right covers the 2021 <strong>CKKS IND-CPA^D attack</strong> (Li–Micciancio): unlike BFV/BGV, CKKS
                leaves noise inside the returned approximate plaintext <code>m̃ = m + e/Δ</code>. Seeing exact error{' '}
                <code>e = b − ⟨a, s⟩ − Δm</code> yields linear equations exposing secret key <code>s</code>! Adding{' '}
                <strong>noise flooding</strong> <MathFormula tex="\sigma_{\text{flood}} \ge 2^{40} \|e\|_{\max}" />{' '}
                smudges out the key-dependent error bits so statistical distance falls below <MathFormula tex="2^{-40}" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Security of Homomorphic Encryption on Approximate Numbers (IND-CPA^D)',
              authors: 'Li, Micciancio',
              venue: 'EUROCRYPT',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-fhe-foundations-indcpad',
          title: 'Retrieval Check: FHE Noise Ceilings & CKKS IND-CPA^D',
          subtitle: 'Predict → Observe → Explain on RLWE error bounds and shared decryption leaks',
          tag: 'Check · Section 11.1',
          visual: (
            <CheckQuestion
              scenario="An ML platform runs CKKS inference on encrypted user features and returns raw decrypted scores m̃ = m + e directly to a client-facing debug API so users can inspect 6 decimal digits of precision."
              prompt="Which cryptographic vulnerability does returning unflooded CKKS decryptions create?"
              options={[
                {
                  id: 'a',
                  label: 'Exposing m̃ breaks completeness of R1CS gates unless Groth16 verifies the rounding.',
                },
                {
                  id: 'b',
                  label: 'Observing exact error e = m̃ − m leaks linear equations in secret key s, allowing key recovery (IND-CPA^D break).',
                },
                {
                  id: 'c',
                  label: 'CKKS encodes plaintext in MSBs with Δ=q/2, so returning m̃ reveals the modulus primes p_i via GCD.',
                },
                {
                  id: 'd',
                  label: 'Circular security prevents CKKS from decrypting sums without first running TFHE CMUX blind rotation.',
                },
              ]}
              correctId="b"
              explanation="Unlike exact BFV/BGV (which round off e completely during decryption), CKKS returns m̃ = m + e. If an untrusted party observes m̃ and knows (or chooses) the circuit/inputs, they learn exact e = b − ⟨a, s⟩ − Δm, yielding linear equations that recover secret key s (Li–Micciancio IND-CPA^D). Always apply noise flooding before returning CKKS decryptions."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Distinguish exact schemes (BFV/BGV, which round off
                noise during decryption) from approximate CKKS, which returns <code>m̃ = m + e</code>. Whenever an
                untrusted client or third party sees unflooded <code>m̃</code> and knows inputs/circuits, subtracting{' '}
                <code>m</code> reveals linear equations in secret key <code>s</code>—breaking <code>IND-CPA^D</code>!
                (Only single-client deployments where the secret-key owner alone reads <code>m̃</code> are exempt.)
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fhe-rns-keyswitch-schemes',
      number: '11.2',
      title: 'RNS Polynomial CRT, SIMD Packing, Key-Switching & BGV/BFV/CKKS Rescaling',
      depth: 'mechanism',
      summary:
        'Execute 400-bit polynomial arithmetic on 64-bit CPUs/GPUs via RNS CRT limbs and NTT, pack thousands of numbers per ciphertext via SIMD slots, relinearize degree-2 products with gadget key-switching, and rescale noise via Modulus Switching.',
      prerequisites: ['Section 11.1 (RLWE noise & BFV/BGV/CKKS)'],
      terms: [
        'RNS (Residue Number System)',
        'SIMD Slot Packing',
        'Relinearization',
        'Gadget Key-Switching',
        'Modulus Switching',
        'CKKS Rescaling',
      ],
      slides: [
        {
          id: 'rns-crt-and-simd-packing',
          title: 'RNS Polynomial CRT Arithmetic & SIMD Slot Packing',
          subtitle: 'Fitting 400-bit moduli onto 64-bit ALUs and amortizing 16,384 operations into one NTT',
          tag: 'Stage 3 · RNS & SIMD',
          fragments: 2,
          takeaway:
            'RNS decomposes a huge modulus q = ∏ q_i into parallel 50–60 bit NTT-friendly prime limbs; CRT SIMD slot packing encodes up to N/2 values in one RLWE polynomial so one ciphertext op computes 16,384 slots in parallel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Residue Number System (RNS): No BigInt Overhead
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Leveled FHE needs <MathFormula tex="\log_2 q \approx 200\text{--}800" /> bits—which stalls on slow
                    multi-precision BigInt carries. Instead, choose distinct 50–60 bit primes{' '}
                    <MathFormula tex="q = q_0 \cdot q_1 \cdots q_{L}" /> with <MathFormula tex="q_i \equiv 1 \pmod{2N}" />:
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>By the Chinese Remainder Theorem, every polynomial lives independently mod each <MathFormula tex="q_i" />.</li>
                      <li>Each limb runs native 64-bit <strong>NTT</strong> in parallel across CPU AVX-512 / GPU warps!</li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      SIMD Slot Packing (Smart–Vercauteren, 2014)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\mathbb{Z}_t[X]/(X^N+1)" /> (or <MathFormula tex="\mathbb{C}^{N/2}" /> for CKKS),
                      polynomial factorization via <strong>CRT</strong> (<em>Chinese Remainder Theorem</em>) splits the
                      ring into <MathFormula tex="N" /> (or <MathFormula tex="N/2" />) independent{' '}
                      <strong>SIMD</strong> (<em>Single Instruction, Multiple Data</em>) slots! Adding or multiplying two
                      ciphertexts performs elementwise arithmetic on <strong>8,192–16,384 slots simultaneously</strong>—while{' '}
                      <strong>Galois automorphism keys</strong> rotate slots for matrix-vector dot products.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="Amortization Math: Why Latency ≠ Throughput in BFV/CKKS">
                  One <MathFormula tex="N = 32768" /> CKKS multiplication may take ~5 ms on CPU, yet if all 16,384 slots are
                  packed with real features, amortized cost per multiplication is just{' '}
                  <MathFormula tex="5\text{ ms} / 16384 \approx 305\text{ ns}" />! Unpacked scalar ops waste 99.99% of the
                  polynomial ring.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How do Galois keys rotate SIMD slots?</strong> Substituting <MathFormula tex="X \mapsto X^{5^k}" />{' '}
                cyclically shifts the packed slot vector by <MathFormula tex="k" /> positions, but also transforms the
                secret key from <MathFormula tex="s(X)" /> into <MathFormula tex="s(X^{5^k})" />—so a public{' '}
                <em>Galois key</em> (a key-switching encryption of <MathFormula tex="s(X^{5^k})" /> under{' '}
                <MathFormula tex="s(X)" />) rotates the ciphertext back under the original secret key!
              </p>
            </>
          ),
          references: [
            {
              label: 'Fully Homomorphic SIMD Operations',
              authors: 'Smart, Vercauteren',
              venue: 'Designs, Codes and Cryptography',
              year: 2014,
            },
          ],
        },
        {
          id: 'key-switching-relinearization',
          title: 'Tensor Multiplication, Relinearization & Gadget Key-Switching',
          subtitle: 'Collapsing 3-element degree-2 ciphertexts back to 2 elements without blowing up noise',
          tag: 'Stage 3 · Key-Switching Internals',
          fragments: 1,
          takeaway:
            'Multiplying two RLWE ciphertexts yields a 3-component ciphertext (d₀, d₁, d₂) decryptable under (1, s, s²); gadget decomposition splits d₂ into small base-B/RNS digits so multiplying by RelinKey = Enc(s²) collapses it back to 2 components with bounded noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Tensor Product → Relinearization via Gadget Decomposition"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Ciphertext Tensor Product Expands Dimension (2 → 3 Elements)',
                    tex: '(c_0 + c_1 s)(c\'_0 + c\'_1 s) = d_0 + d_1 s + d_2 s^2 \\quad (d_2 = c_1 c\'_1)',
                    note: 'Without relinearization, ciphertext size would grow 2 → 3 → 4 → ... exponentially with depth!',
                  },
                  {
                    label: '2. Why Naive d₂ · Enc(s²) Blows Up Noise',
                    tex: 'd_2 \\cdot (b_{\\text{relin}} + a_{\\text{relin}} s) \\text{ multiplies } d_2 \\in [0, q) \\text{ by } e_{\\text{relin}} \\implies O(q \\cdot e_{\\text{relin}}) \\text{ overflow!}',
                    note: 'Because d₂ is full-modulus size (~q), multiplying directly destroys the noise budget immediately.',
                  },
                  {
                    label: '3. Gadget Decomposition (Base-B / Hybrid RNS-CRT Digits)',
                    tex: 'd_2 = \\sum_{k=0}^{\\ell-1} d_2^{(k)} \\cdot B^k \\quad (|d_2^{(k)}| \\le B/2), \\qquad \\text{RelinKey}_k = \\text{Enc}_{s}(B^k s^2)',
                    note: 'Error becomes Σ d₂^(k) · e_k ≪ q/2t! Hybrid RNS key-switching (P·q extension) minimizes RelinKey size & NTTs.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Tuning the Gadget Decomposition Base (dnum)">
                  Fewer digits (larger base <MathFormula tex="B" /> or RNS digit group <code>dnum</code>) shrinks{' '}
                  <code>RelinKey</code> &amp; <code>GaloisKeys</code> memory and cuts NTT count during key-switching, at the
                  cost of slightly higher additive key-switching noise (requiring an auxiliary special prime <MathFormula tex="P" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3-step Relinearization Derivation above:</strong> Step 1 shows why multiplying
                two RLWE ciphertexts grows ciphertext length from 2 polynomials to 3 (<code>d₀ + d₁s + d₂s²</code>).
                Step 2 shows why naively multiplying <code>d₂</code> by <code>Enc(s²)</code> explodes noise immediately:
                <code>d₂</code> has full-modulus coefficients up to <code>q</code>! Step 3 (<strong>Gadget
                Decomposition</strong>) splits <code>d₂</code> into small base-<code>B</code> digits so error adds
                linearly with bounded <code>B/2</code> digits instead of multiplying by <code>q</code>.
              </p>
              <p>
                Notice how universal key-switching is: the exact same gadget trick powers{' '}
                <strong>Relinearization</strong> (<MathFormula tex="s^2 \to s" />), <strong>Galois Slot
                Rotations</strong> (<MathFormula tex="s(X^g) \to s(X)" />), and <strong>LWE↔RLWE switching</strong> in
                TFHE!
              </p>
            </>
          ),
        },
        {
          id: 'modulus-switching-and-ckks-rescaling',
          title: 'Modulus Switching (BGV/BFV) & Fixed-Point Rescaling (CKKS)',
          subtitle: 'Turning exponential B^D noise explosion into linear noise growth across RNS limbs',
          tag: 'Stage 3–4 · Level Scaling',
          fragments: 2,
          takeaway:
            'Modulus switching divides a ciphertext and its modulus q_l → q_{l−1} = q_l / p_l by an RNS prime limb, scaling noise down by p_l; CKKS uses the exact same division to rescale fixed-point factor Δ² → Δ after every multiplication.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    BGV / BFV Modulus Switching (Noise Control)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In BGV, multiplying two ciphertexts with noise <MathFormula tex="B" /> yields noise{' '}
                    <MathFormula tex="\approx t B^2" />. By dropping one RNS prime <MathFormula tex="p_l \approx B" />{' '}
                    via scaling <MathFormula tex="c' = \lfloor (q_{l-1}/q_l) \cdot c \rceil" /> (with{' '}
                    <MathFormula tex="p_l \equiv 1 \pmod t" />), the message <MathFormula tex="m \bmod t" /> stays intact
                    while noise drops back to <MathFormula tex="\approx t B^2 / p_l \approx t B" />!
                    <br />
                    <strong>Result:</strong> <MathFormula tex="L" /> multiplications require{' '}
                    <MathFormula tex="\log q \approx O(L \log p)" /> bits instead of <MathFormula tex="O(2^L)" />!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      CKKS Approximate Fixed-Point Rescaling
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CKKS scales real vector <MathFormula tex="z" /> by <MathFormula tex="\Delta \approx 2^{40}" />:{' '}
                      <MathFormula tex="m = \lfloor \Delta \cdot z \rceil" />. Multiplying two ciphertexts squares the
                      scale factor to <MathFormula tex="\Delta^2 \cdot z_1 z_2" />! Choosing RNS primes{' '}
                      <MathFormula tex="p_l \approx \Delta" /> and dividing by <MathFormula tex="p_l" /> drops both the
                      scale back to <MathFormula tex="\Delta^2 / p_l \approx \Delta" /> <em>and</em> the noise!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="pitfall" title="CKKS Level & Scale Alignment Trap">
                  You cannot directly add a Level-4 ciphertext (scale <MathFormula tex="\Delta" />, modulus{' '}
                  <MathFormula tex="q_4" />) with a Level-3 ciphertext (modulus <MathFormula tex="q_3" />). FHE compilers
                  must insert <code>ModReduce</code> / <code>Rescale</code> alignment ops along asymmetric{' '}
                  <strong>DAG</strong> (<em>Directed Acyclic Graph</em>) branches!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through BGV/BFV Modulus Switching (left) vs. CKKS Rescaling (right):</strong> Both use the
                exact same operation—dividing a ciphertext by an RNS prime limb <code>p_l</code> and dropping that
                limb from the modulus chain (<code>q_l → q_{'{l-1}'}</code>). In BGV/BFV, that divides down the
                multiplied noise so <code>L</code> layers need only <code>O(L log p)</code> modulus bits instead of{' '}
                <code>O(2^L)</code>! In CKKS, dividing by <code>p_l ≈ Δ</code> shrinks the squared scale factor{' '}
                <code>Δ² → Δ</code> back to its fixed-point target—and shrinks ciphertext size with every layer!
              </p>
            </>
          ),
          references: [
            {
              label: 'Homomorphic Encryption for Arithmetic of Approximate Numbers (CKKS)',
              authors: 'Cheon, Kim, Kim, Song',
              venue: 'ASIACRYPT',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-fhe-rns-modswitch',
          title: 'Retrieval Check: RNS, Relinearization & Modulus Switching',
          subtitle: 'Predict → Observe → Explain on gadget key-switching and CKKS rescaling',
          tag: 'Check · Section 11.2',
          visual: (
            <CheckQuestion
              scenario="An engineer implements BFV multiplication without gadget decomposition (multiplying d₂ directly by Enc(s²)) and omits CKKS rescaling after multiplying two Δ=2⁴⁰ scaled ciphertexts."
              prompt="Which failure occurs in each step?"
              options={[
                {
                  id: 'a',
                  label: 'Direct d₂·Enc(s²) shrinks noise to 0, while omitting CKKS rescaling deletes RNS prime limbs early.',
                },
                {
                  id: 'b',
                  label: 'Direct d₂·Enc(s²) causes ciphertext dimension to double, while CKKS rescaling preserves Δ² across additions.',
                },
                {
                  id: 'c',
                  label: 'Direct d₂·Enc(s²) blows up noise by O(q · e_relin) instantly, while omitting CKKS rescaling leaves scale Δ² = 2⁸⁰ so the next multiplication hits 2¹⁶⁰ overflow.',
                },
                {
                  id: 'd',
                  label: 'Both mistakes only affect SIMD slot rotations and leave exact scalar decryption unaffected.',
                },
              ]}
              correctId="c"
              explanation="Because d₂ has coefficients up to q, multiplying it directly by Enc(s²) amplifies relinearization noise by q, wiping out the noise budget immediately (gadget decomposition splits d₂ into small base-B/RNS digits). In CKKS, multiplication squares scale Δ → Δ², so omitting rescaling (÷ p_l ≈ Δ) causes exponential scale explosion across subsequent layers."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace both bugs independently. First, multiplying
                full-modulus <code>d₂</code> directly by <code>Enc(s²)</code> amplifies key-switching error by{' '}
                <code>q</code>, wiping out the noise budget on the very first multiplication (fixed by gadget
                decomposition). Second, omitting CKKS rescaling leaves the scale at <MathFormula tex="\Delta^2 = 2^{80}" />,
                causing the next multiplication to hit <MathFormula tex="2^{160}" /> and overflow the modulus! Keep the
                trio crisp: <strong>RNS</strong> splits <code>q</code> into 64-bit limbs, <strong>Gadget Relin</strong>{' '}
                collapses <code>s² → s</code>, and <strong>ModSwitch/Rescale</strong> divides by <code>p_l</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
