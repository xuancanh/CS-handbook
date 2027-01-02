import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { FheNoiseAndBootstrappingLab } from './labs/FheNoiseAndBootstrappingLab';

function TfheBlindRotationSvg() {
  return (
    <svg
      viewBox="0 0 840 275"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="TFHE Programmable Bootstrapping pipeline: noisy LWE ciphertext enters ModSwitch to 2N torus ticks, drives a chain of CMUX blind-rotation gates using RGSW(s_i) bootstrapping keys over test polynomial T(X) encoding a lookup table, and SampleExtract outputs a fresh low-noise LWE encryption of LUT(m)"
    >
      <defs>
        <marker id="tfhe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="255" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        TFHE Programmable Bootstrapping (PBS): Noise Refresh + Arbitrary Non-Linear LUT in ~10 ms
      </text>

      {/* Step 1 */}
      <rect x="28" y="54" width="166" height="128" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="111" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">1. Noisy LWE(m)</text>
      <text x="111" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">ct = (a₁..aₙ, b)</text>
      <text x="111" y="114" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">ModSwitch → Z_2N</text>
      <text x="111" y="132" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">φ̃ ≈ b̃ − Σ ãᵢ sᵢ</text>
      <text x="111" y="160" textAnchor="middle" fontSize="8.8" fill="var(--danger)">High error |e_in|</text>

      <line x1="194" y1="118" x2="222" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tfhe-arr)" />

      {/* Step 2 */}
      <rect x="226" y="54" width="176" height="128" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="314" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">2. Test Poly T(X)</text>
      <text x="314" y="96" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Encodes LUT(m) across</text>
      <text x="314" y="113" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">N coefficients of R_Q</text>
      <text x="314" y="134" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">ACC ← X^{'{−b̃}'} · T(X)</text>
      <text x="314" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">e.g. ReLU / Sign / S-box</text>

      <line x1="402" y1="118" x2="430" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tfhe-arr)" />

      {/* Step 3 */}
      <rect x="434" y="54" width="196" height="128" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="532" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">3. CMUX Blind Rotate</text>
      <text x="532" y="96" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">For i = 1..n (BK[i]=RGSW(sᵢ)):</text>
      <text x="532" y="116" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">CMUX(BK[i], ACC, X^{'{ãᵢ}'}ACC)</text>
      <text x="532" y="138" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Rotates by +ãᵢ·sᵢ blindly</text>
      <text x="532" y="160" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--teal)">Additive error growth only!</text>

      <line x1="630" y1="118" x2="658" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tfhe-arr)" />

      {/* Step 4 */}
      <rect x="662" y="54" width="148" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="736" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">4. SampleExtract</text>
      <text x="736" y="98" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Pull X⁰ coeff from ACC</text>
      <text x="736" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">→ LWE(LUT(m))</text>
      <text x="736" y="138" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">+ KeySwitch n_big → n</text>
      <text x="736" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Fresh floor |e_out|!</text>

      <rect x="28" y="198" width="782" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="419" y="218" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Why CMUX Uses RGSW × RLWE External Product:
      </text>
      <text x="419" y="235" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Multiplying binary secret sᵢ ∈ {'{0,1}'} (in RGSW) with RLWE ACC adds noise linearly across n ≈ 630 steps—unlike quadratic RLWE × RLWE!
      </text>
    </svg>
  );
}

export const fheBootstrappingAcceleratorsTopic: Topic = {
  id: 'fhe-bootstrapping-accelerators',
  number: '11.2',
  title: 'TFHE Programmable Bootstrapping, Compilers & GPU/ASIC Accelerators',
  summary:
    'Master Gentry bootstrapping, TFHE CMUX Blind Rotation and Programmable Bootstrapping (PBS), explore the interactive FHE lab, and survey OpenFHE, Zama Concrete/TFHE-rs, Verifiable/Threshold FHE, and 2024–2026 GPU/ASIC FHE accelerators.',
  status: 'ready',
  sections: [
    {
      id: 'fhe-tfhe-pbs-compilers',
      number: '11.3',
      title: 'Gentry Bootstrapping, TFHE CMUX Blind Rotation & Interactive Lab',
      depth: 'internals',
      summary:
        'Homomorphic Dec evaluation, why TFHE PBS beats BFV/CKKS bootstrapping for non-linear branching/ReLU/comparisons, CMUX blind rotation internals, and the interactive FHE POE lab.',
      prerequisites: ['Section 11.2 (RNS, key-switching & modulus switching)'],
      terms: [
        'Gentry Bootstrapping',
        'TFHE / CGGI',
        'CMUX Gate',
        'Blind Rotation',
        'Programmable Bootstrapping (PBS)',
        'Test Polynomial',
      ],
      slides: [
        {
          id: 'gentry-to-tfhe-pbs',
          title: 'Gentry Bootstrapping vs. TFHE CMUX Blind Rotation (PBS)',
          subtitle: 'Homomorphically running Dec(sk, ct)—and computing arbitrary non-linear functions during noise reset',
          tag: 'Stage 3–4 · TFHE Internals',
          fragments: 2,
          takeaway:
            'Gentry bootstrapping evaluates Dec(Enc(sk), ct) to reset noise; TFHE’s CMUX Blind Rotation rotates a LUT test polynomial T(X) by the noisy LWE phase in ~10 ms, resetting noise AND evaluating ReLU/sign/comparisons in one pass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TfheBlindRotationSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Derivation
                    title="CMUX(C_rgsw, d₀, d₁) = d₀ + C_rgsw ⊡ (d₁ − d₀)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: '1. Homomorphic Multiplexer Controlled by Encrypted Secret Bit sᵢ ∈ {0,1}',
                        tex: '\\text{CMUX}(\\text{RGSW}(s_i),\\, d_0,\\, d_1) = \\begin{cases} d_0 & s_i = 0 \\\\ d_1 & s_i = 1 \\end{cases}',
                        note: 'Uses RGSW external product (gadget-decomposed RLWE × RGSW) so noise grows only linearly across n ≈ 630–800 iterations!',
                      },
                      {
                        label: '2. Negacyclic Rotation in Z_Q[X]/(X^N + 1)',
                        tex: 'X^N \\equiv -1 \\implies \\text{ACC} \\cdot X^{\\tilde{\\phi}} \\text{ aligns } T(\\tilde{\\phi}) \\text{ right at coeff } X^0!',
                        note: 'Anti-cyclic symmetry imposes negacyclic LUT constraint f(x + N) = −f(x) (solved via padding bit or WoP-PBS).',
                      },
                    ]}
                  />
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      BFV/CKKS Bootstrapping vs. TFHE PBS
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>CKKS / BGV Bootstrapping:</strong> Must homomorphically evaluate Coeff-to-Slot FFTs +
                          polynomial sine approximations of modular reduction over <MathFormula tex="N = 2^{16}" /> rings
                          (~0.2–2s on CPU, amortizing across 16k slots; consumes 10+ RNS levels!).
                        </li>
                        <li>
                          <strong>TFHE PBS:</strong> ~5–20 ms per small 2–8 bit integer/LUT on CPU (sub-ms on GPU), zero
                          polynomial approximation error for ReLU, max, and <code>if/else</code> branching!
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
                <strong>Walk through the 4-stage TFHE Blind Rotation diagram left to right:</strong> Stage 1 takes a
                noisy <code>LWE(m)</code> ciphertext and scales it down to <MathFormula tex="2N" /> torus ticks. Stage 2
                loads an arbitrary non-linear <strong>LUT</strong> (<em>Lookup Table</em>, e.g., ReLU, Sign, or S-box)
                into the coefficients of test polynomial <code>T(X)</code> and shifts by <code>−b̃</code>. Stage 3 runs a
                loop of <strong>CMUX</strong> (encrypted multiplexer) gates using <code>RGSW(sᵢ)</code> bootstrapping
                keys—rotating <code>ACC</code> blindly by <code>+Σ ãᵢ sᵢ</code> so the polynomial ends up shifted by
                the exact phase <code>φ̃ = b̃ − Σ ãᵢ sᵢ</code> with only linear noise growth! Stage 4 pulls coefficient{' '}
                <code>X⁰</code> (<code>SampleExtract</code>) to output a brand-new, low-noise{' '}
                <code>LWE(LUT(m))</code>!
              </p>
              <p>
                <strong>Hybrid Scheme Switching (PEGASUS / Chimera):</strong> Modern systems combine both worlds—run
                fast <strong>CKKS</strong> SIMD linear layers, switch to <strong>TFHE PBS</strong> for exact ReLU
                activations, and pack back into CKKS!
              </p>
            </>
          ),
          references: [
            {
              label: 'TFHE: Fast Fully Homomorphic Encryption over the Torus',
              authors: 'Chillotti, Gama, Georgieva, Izabachène',
              venue: 'J. Cryptology',
              year: 2020,
            },
          ],
        },
        {
          id: 'fhe-interactive-lab',
          title: 'Interactive Lab: BFV Overflow, RNS ModSwitch, CKKS IND-CPA^D & TFHE PBS',
          subtitle: 'Predict → Observe → Explain across all three FHE families',
          tag: 'Interactive Lab · Section 11.3',
          visual: <FheNoiseAndBootstrappingLab />,
          notes: (
            <>
              <p>
                <strong>How to walk through this interactive FHE lab:</strong> Start by picking Preset 1 (BFV overflow)
                and locking a prediction on which multiplication crosses <code>q / 2t</code>. Switch to Preset 2 to
                watch <code>RNS ModSwitch</code> keep noise bounded below the ceiling. In Preset 3, toggle{' '}
                <strong>noise flooding</strong> on and off to observe CKKS <code>IND-CPA^D</code> error leakage.
                Finally, test <code>ReLU</code>, <code>Sign</code>, and <code>Sq</code> lookup tables inside TFHE
                Blind Rotation (Preset 4).
              </p>
            </>
          ),
        },
        {
          id: 'check-tfhe-pbs',
          title: 'Retrieval Check: TFHE CMUX & Programmable Bootstrapping',
          subtitle: 'Predict → Observe → Explain on why Blind Rotation stays low-noise and evaluates LUTs',
          tag: 'Check · Section 11.3',
          visual: (
            <CheckQuestion
              scenario="An encrypted decision-tree classifier needs 50 sequential threshold comparisons (x > threshold) and ReLU activations on individual 4-bit integers with zero polynomial approximation error."
              prompt="Which FHE architecture and mechanism is purpose-built for this workload?"
              options={[
                {
                  id: 'a',
                  label: 'TFHE (CGGI), using RGSW CMUX Blind Rotation over a test polynomial T(X) to evaluate exact comparison/ReLU LUTs while refreshing noise every gate.',
                },
                {
                  id: 'b',
                  label: 'CKKS with degree-3 Taylor polynomials and no bootstrapping, because CKKS executes exact integer comparisons natively.',
                },
                {
                  id: 'c',
                  label: 'Plain leveled BFV with a 60-bit modulus q, because 50 sequential comparisons consume zero noise budget.',
                },
                {
                  id: 'd',
                  label: 'Groth16 SNARKs on the untrusted cloud server, because R1CS hides the 4-bit integers from the server running the tree.',
                },
              ]}
              correctId="a"
              explanation="TFHE Programmable Bootstrapping (PBS) encodes exact non-linear functions (threshold comparisons, ReLU, branching) in a test polynomial T(X) and evaluates them via RGSW CMUX Blind Rotation—simultaneously resetting ciphertext noise so arbitrary depth works cleanly. CKKS/BFV lack exact cheap non-linear comparisons without high-degree polynomial approximations."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Match the workload to the right FHE family! Exact
                non-linear comparisons (<code>x &gt; threshold</code>) and ReLU activations on small integers are a
                terrible fit for CKKS (degree-3 Taylor fails sharply) or un-bootstrapped BFV (50 sequential levels
                explode noise). <strong>TFHE</strong> encodes those exact functions directly inside test polynomial{' '}
                <code>T(X)</code> and refreshes noise on every gate via <code>RGSW CMUX</code> Blind Rotation!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fhe-compilers-accelerators-prod',
      number: '11.4',
      title: '2024–2026 SOTA: FHE Compilers, GPU/ASIC Accelerators & Production Sizing',
      depth: 'sota',
      summary:
        'Compile programs cleanly via OpenFHE and Zama Concrete/TFHE-rs, diagnose the HBM memory-bandwidth wall, survey GPU/ASIC FHE accelerators (F1, CraterLake, BTS, ARK), and size evaluation-key RAM and Verifiable/Threshold FHE.',
      prerequisites: ['Section 11.3 (TFHE PBS & CKKS bootstrapping)'],
      terms: [
        'OpenFHE',
        'Zama Concrete / TFHE-rs',
        'HBM Bandwidth Wall',
        'FHE ASICs (F1 / CraterLake / ARK)',
        'Evaluation Key Footprint',
        'Verifiable FHE / Threshold FHE',
      ],
      slides: [
        {
          id: 'openfhe-concrete-compilers',
          title: 'FHE Compilers & Libraries: OpenFHE & Zama Concrete / TFHE-rs',
          subtitle: 'Automating 128-bit lattice parameter selection, RNS level scheduling, and PBS circuit lowering',
          tag: 'Stage 5 · FHE Compilers',
          fragments: 2,
          takeaway:
            'Production FHE relies on compilers (OpenFHE for RNS-BFV/BGV/CKKS + BinFHE; Zama Concrete / TFHE-rs for radix/PBS circuits) to select lattice-estimator-safe (N, q, σ) parameters and schedule rescaling/bootstrapping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OpenFHE (C++ / Python Reference Standard)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Unifies <strong>RNS-BGV, RNS-BFV, RNS-CKKS</strong> (with <code>FLEXIBLEAUTO</code> rescaling &amp;
                    IND-CPA^D flooding), and <strong>BinFHE/TFHE</strong> plus <strong>Threshold FHE</strong>. Automatically
                    validates <MathFormula tex="(N, \log q, \sigma)" /> against Homomorphic Encryption Standard 128-bit
                    lattice-estimator bounds (avoiding dual/BKZ attacks from Ch 8).
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Zama Concrete &amp; TFHE-rs (Rust / MLIR Compiler)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Compiles Python/NumPy or Rust integer circuits into <strong>radix/CRT shortint blocks</strong> (2–4 bit
                      chunks) with automatic carry propagation and <strong>TFHE PBS</strong> scheduling—supporting GPU CUDA
                      backends and <code>fhEVM</code> encrypted smart-contract primitives.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="research" title="Composing All Three Pillars: Verifiable FHE &amp; Threshold FHE">
                  (1) <strong>Verifiable FHE:</strong> Attach a zk-SNARK (e.g., Risc0/SP1 or custom RLWE NTT proof) proving
                  the untrusted cloud server applied circuit <MathFormula tex="f" /> faithfully on <MathFormula tex="ct" />.
                  (2) <strong>Threshold FHE:</strong> Share <MathFormula tex="sk" /> via Shamir/MPC across <MathFormula tex="n" />{' '}
                  custodians so decryption requires a <MathFormula tex="t" />-of-<MathFormula tex="n" /> partial decryption +
                  noise flooding!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two compiler stacks above:</strong> Left shows <strong>OpenFHE</strong> (C++/Python,
                unifying RNS-BGV/BFV/CKKS + BinFHE + Threshold FHE); right shows <strong>Zama Concrete / TFHE-rs</strong>{' '}
                (compiling Python/Rust into radix chunks + automated PBS). Notice the key cliff both compilers manage:
                increasing multiplicative depth <MathFormula tex="L" /> forces larger <MathFormula tex="\log_2 q" />,
                which drops lattice security unless ring degree <MathFormula tex="N" /> doubles (e.g.,{' '}
                <MathFormula tex="16384 \to 32768 \to 65536" />)—causing an abrupt 2–4× latency &amp; RAM jump!
              </p>
            </>
          ),
          references: [
            {
              label: 'OpenFHE: Open-Source Fully Homomorphic Encryption Library',
              authors: 'Al Badawi, Bates, Bergamaschi, Cousins, Erabelli, et al.',
              venue: 'WAHC / ACM CCS',
              year: 2022,
            },
          ],
        },
        {
          id: 'fhe-hardware-accelerators-hbm-wall',
          title: '2024–2026 SOTA: The HBM Bandwidth Wall & GPU/ASIC FHE Accelerators',
          subtitle: 'Why FHE is memory-bandwidth bound (<1 OP/B)—and how fused GPU kernels & SRAM ASICs close the gap',
          tag: 'Stage 5 · Silicon & Accelerators',
          fragments: 2,
          takeaway:
            'Because each RLWE ciphertext is 64 KB–2 MB and NTTs touch all coefficients with low arithmetic intensity, un-fused FHE hits the DRAM/HBM bandwidth wall; GPU fused-NTT kernels and ASICs (F1, CraterLake, BTS, ARK) keep twiddles & limbs in tens of MBs of on-chip SRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Order-of-Magnitude Latency per Encrypted Op & Bootstrapping Acceleration"
                defaultScale="log"
                footnote="Illustrative single-op orders of magnitude: plaintext CPU (~1 ns) vs. GPU/ASIC-accelerated FHE (~10–100 µs) vs. unaccelerated single-core CPU FHE (~1–50 ms)."
                items={[
                  { label: 'Plaintext CPU (64-bit)', sublabel: 'Native ALU / AVX2', value: 1, displayValue: '~1 ns (1×)', tone: 'ok' },
                  { label: 'FHE ASIC (CraterLake / ARK)', sublabel: '256+ MB on-chip SRAM + NTT arrays', value: 20000, displayValue: '~20 µs (2·10⁴×)', tone: 'teal' },
                  { label: 'FHE GPU (H100 Fused RNS-NTT)', sublabel: '3.35 TB/s HBM3 + shared SRAM', value: 80000, displayValue: '~80 µs (8·10⁴×)', tone: 'accent' },
                  { label: 'FHE CPU (Single-Core TFHE/CKKS)', sublabel: 'DDR5 bandwidth-bound', value: 5000000, displayValue: '~5 ms (5·10⁶×)', tone: 'danger' },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Roofline Bottleneck: Arithmetic Intensity &lt; 1 OP/Byte
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A naive <MathFormula tex="N = 65536" /> CKKS ciphertext with 20 RNS limbs is{' '}
                      <MathFormula tex="2 \times 20 \times 65536 \times 8\text{ B} = 20\text{ MB}" />—exceeding CPU L3
                      cache! Every key-switch streams gigabytes of <code>RelinKey</code> / <code>GaloisKeys</code> across
                      DRAM unless limbs and twiddle factors are fused on-chip.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      GPU (Phantom / OpenFHE-GPU) &amp; ASIC Silicon (F1 → CraterLake → ARK)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li><strong>GPUs:</strong> Fuse RNS basis conversion + 4-step NTT inside CUDA shared memory, achieving ~20–100× speedups over CPUs on H100/RTX 4090.</li>
                        <li><strong>Custom ASICs (F1, CraterLake, BTS, ARK, Sharp):</strong> Pack 64–512 MB on-chip SRAM scratchpads, wide 64-bit modular multipliers, and on-the-fly key-generation/streaming to hit &lt;1 ms CKKS bootstrapping.</li>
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
                <strong>Walk through the log-scale latency chart and roofline panels:</strong> Notice the 6-order-of-magnitude
                gap between plaintext CPU (~1 ns) and single-core CPU FHE (~5 ms). Fused GPU kernels (<code>HBM3</code>{' '}
                = High-Bandwidth Memory) close ~60× of that gap (~80 µs), while custom <strong>ASICs</strong>{' '}
                (<em>Application-Specific Integrated Circuits</em> with 256+ MB on-chip <strong>SRAM</strong>) reach ~20 µs!
              </p>
              <p>
                Academic architectures (<em>F1</em> [MICRO 2021], <em>CraterLake</em> [ISCA 2022], <em>BTS</em> [ISCA
                2022], <em>ARK</em> [MICRO 2022], and <em>Sharp</em> [ISCA 2023]) specifically attack the key-switching
                HBM bottleneck by compressing/streaming evaluation keys and tiling 2D NTTs inside SRAM.
              </p>
            </>
          ),
          references: [
            {
              label: 'CraterLake: A Hardware Accelerator for Efficient Unbounded Computation on Encrypted Data',
              authors: 'Samardzic, Feldmann, Krastev, Devadas, Dreslinski, Peikert, Sanchez',
              venue: 'ISCA',
              year: 2022,
            },
            {
              label: 'ARK: Fully Homomorphic Encryption Accelerator with Runtime Data Generation and Inter-Operation Key Reuse',
              authors: 'Kim, Kim, Park, Lee, Ahn',
              venue: 'MICRO',
              year: 2022,
            },
          ],
        },
        {
          id: 'fhe-production-sizing-traps',
          title: 'Production Engineering: Evaluation-Key RAM & Capacity Sizing',
          subtitle: 'Why Galois rotation keys + BootKeys consume 100 MB–2+ GB per client—and operational best practices',
          tag: 'Stage 6 · Staff Production Sizing',
          fragments: 2,
          takeaway:
            'In production FHE services, client-to-server upload bandwidth is dominated not by ciphertexts (~100 KB–2 MB) but by Evaluation Keys (RelinKey + GaloisKeys + BootKey = 100 MB–2+ GB), requiring per-tenant key caching and rotation-count minimization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Worked Sizing Example: Encrypted Embedding Search (CKKS)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Suppose <MathFormula tex="N = 32768" />, 10 RNS limbs (<MathFormula tex="\log q \approx 540" /> bits):
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                      <li><strong>1 Query Ciphertext (16,384 float slots):</strong> <MathFormula tex="2 \times 10 \times 32768 \times 8\text{ B} \approx 5.2\text{ MB}" /> (or ~100 KB if compressed/seeded!).</li>
                      <li><strong>1 Evaluation Key (RelinKey or 1 Rotation Key):</strong> <MathFormula tex="\approx 15\text{--}30\text{ MB}" />.</li>
                      <li><strong>20 Galois Rotation Keys + CKKS BootKey:</strong> <strong>~400 MB – 1.5 GB</strong> per client!</li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Four Production Optimizations
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li><strong>PRNG Seed Compression:</strong> Send a 32-byte seed for the random polynomial <MathFormula tex="a" /> in fresh ciphertexts &amp; keys—halving wire upload size!</li>
                        <li><strong>Hoisted Rotations:</strong> Run forward NTT/decomposition once on <MathFormula tex="c_1" /> and reuse across all <MathFormula tex="k" /> Galois shifts (baby-step giant-step matrix multiply).</li>
                        <li><strong>Cache Eval Keys Server-Side:</strong> Upload EvalKeys once at tenant onboarding, never per request.</li>
                        <li><strong>Minimize Rotations:</strong> Diagonal/<strong>BSGS</strong> (<em>Baby-Step Giant-Step</em>) packing cuts dot-product rotations from <MathFormula tex="O(d)" /> to <MathFormula tex="O(\sqrt{d})" />.</li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Silent Accuracy &amp; Security Traps">
                  Never share one static FHE secret key across mutually untrusted tenants (a single compromised tenant
                  decrypts everyone); use per-tenant keys (or Threshold FHE), pin <code>SecurityLevel = HEStd_128_classic</code>{' '}
                  in <code>OpenFHE</code>, and assert noise-margin telemetry in staging before serving production traffic.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Key takeaway on FHE deployment economics:</strong> For bulk encrypted cloud storage where the
                client only reads/writes its own data, standard <strong>AES-256-GCM + KMS</strong> (Ch 3 &amp; Ch 12) or{' '}
                <strong>Path ORAM</strong> (Ch 10) is 1,000,000× cheaper. Reserve <strong>FHE</strong> strictly for high-value
                blind server compute (private ML inference, private PIR/PSI, encrypted auctions/compliance) where the
                server must evaluate functions without seeing plaintexts!
              </p>
            </>
          ),
        },
        {
          id: 'check-fhe-accelerators-sizing',
          title: 'Retrieval Check: FHE Compilers, Accelerators & Key Sizing',
          subtitle: 'Predict → Observe → Explain on HBM bandwidth walls and evaluation-key memory footprints',
          tag: 'Check · Section 11.4',
          visual: (
            <CheckQuestion
              scenario="A cloud team deploys CKKS encrypted inference (N=32768, 12 RNS limbs) on multi-core CPUs, notices 90% CPU stall time waiting on DRAM, and hits 1.2 GB per-request network uploads because the client sends RelinKey + 24 GaloisKeys on every API call."
              prompt="Which engineering root-cause analysis and remediation plan fixes BOTH bottlenecks?"
              options={[
                {
                  id: 'a',
                  label: 'Switch to 1024-bit RSA moduli for CKKS and pack 1 number per ciphertext to eliminate Galois keys.',
                },
                {
                  id: 'b',
                  label: 'Eliminate RNS limbs using software BigInt arithmetic so the CPU stays compute-bound in L1D cache.',
                },
                {
                  id: 'c',
                  label: 'Replace evaluation keys with Groth16 Powers-of-Tau ceremonies so only 192 bytes upload per inference.',
                },
                {
                  id: 'd',
                  label: 'FHE NTT/key-switching is memory-bandwidth bound (fix via fused GPU/SRAM kernels + hoisted BSGS rotations) and Evaluation Keys should be seed-compressed and cached once per tenant rather than sent per query.',
                },
              ]}
              correctId="d"
              explanation="Large RNS-CKKS ciphertexts and key-switching matrices exceed L3 cache, making FHE heavily memory-bandwidth bound—solved by fused RNS-NTT GPU kernels (or SRAM-heavy ASICs) and hoisted BSGS rotations. Meanwhile, RelinKey and GaloisKeys are static per public key (not per input!) and should be uploaded once at tenant registration with PRNG seed compression."
            />
          ),
          notes: (
            <p>
              You have now completed the full privacy-enhancing cryptography trilogy: <strong>ZKP (Ch 9)</strong>,{' '}
              <strong>MPC/Threshold/PSI/PIR/ORAM (Ch 10)</strong>, and <strong>FHE (Ch 11)</strong>. Next in{' '}
              <strong>Chapter 12</strong>, we ground all 11 chapters in physical silicon side channels, compiler traps, and
              production HSM/KMS engineering.
            </p>
          ),
        },
      ],
    },
  ],
};
