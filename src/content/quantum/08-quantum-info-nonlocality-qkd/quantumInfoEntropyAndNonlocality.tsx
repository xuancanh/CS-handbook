import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function PvmVsPovmAndPurificationSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between projective PVM vs generalized POVM measurements and classical mixture vs purified bipartite entangled Bell state"
    >
      {/* Left: PVM vs POVM */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. PVM vs. Generalized POVM (E_m ≥ 0, Σ E_m = I)
      </text>
      <text x="32" y="51" fontSize="9.2" fill="var(--text-muted)">
        Unambiguous Discrimination of Non-Orthogonal |0⟩ vs. |+⟩
      </text>

      <rect x="32" y="66" width="350" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E₀ = α|1⟩⟨1|, E₁ = α|−⟩⟨−|, E_? = I − E₀ − E₁
      </text>
      <text x="207" y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        3 outcomes on a 2D qubit! Never mislabels |0⟩ as |+⟩
      </text>

      <rect x="32" y="132" width="350" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Naimark Dilation: Every POVM = PVM on System + Ancilla
      </text>
      <text x="207" y="168" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        E_? inconclusive rate = 1 − 1/(1+1/√2) ≈ 70.7% (optimal!)
      </text>

      {/* Right: Classical Ensemble vs Entangled Mixed */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Classical Coin vs. Bipartite Entangled Half
      </text>
      <text x="438" y="51" fontSize="9.2" fill="var(--text-muted)">
        Locally indistinguishable ρ_A = I/2, globally opposite!
      </text>

      <rect x="438" y="66" width="350" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Ensemble: ρ = ½|0⟩⟨0| + ½|1⟩⟨1| = I/2
      </text>
      <text x="613" y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Classical ignorance; zero correlation with any remote system
      </text>

      <rect x="438" y="132" width="350" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tr_B(|Φ⁺⟩⟨Φ⁺|) = I/2  while  S(|Φ⁺⟩) = 0!
      </text>
      <text x="613" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Part is maximally uncertain (S=1 bit), whole is pure (S=0)!
      </text>
    </svg>
  );
}

function ChshBellGameSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CHSH nonlocal game showing Alice and Bob choosing measurement bases on shared Bell pair |Phi+> achieving 85.4% win rate vs 75% classical LHV ceiling"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        CHSH Bell Test: Classical LHV Ceiling (|S| ≤ 2, 75% Win) vs. Tsirelson Bound (2√2 ≈ 2.828, 85.4% Win)
      </text>

      {/* Alice */}
      <rect x="34" y="54" width="220" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="144" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Alice (x ∈ {'{0, 1}'})
      </text>
      <text x="144" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        x=0 ⇒ Measure A₀ = Z
      </text>
      <text x="144" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        x=1 ⇒ Measure A₁ = X
      </text>
      <text x="144" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Outcome a ∈ {'{+1, −1}'}
      </text>

      {/* EPR Source */}
      <rect x="304" y="74" width="212" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="98" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |Φ⁺⟩_AB = (|00⟩+|11⟩)/√2
      </text>
      <text x="410" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Spacelike separated (no signal)
      </text>
      <text x="410" y="134" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Win iff a·b = (−1)^(x·y)
      </text>

      {/* Bob */}
      <rect x="566" y="54" width="220" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="676" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Bob (y ∈ {'{0, 1}'})
      </text>
      <text x="676" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        y=0 ⇒ B₀ = (Z + X)/√2
      </text>
      <text x="676" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        y=1 ⇒ B₁ = (Z − X)/√2
      </text>
      <text x="676" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Rotated ±22.5° on Bloch plane!
      </text>

      <line x1="254" y1="110" x2="304" y2="110" stroke="var(--purple)" strokeWidth="2" />
      <line x1="516" y1="110" x2="566" y2="110" stroke="var(--purple)" strokeWidth="2" />
    </svg>
  );
}

export const quantumInfoEntropyAndNonlocalityTopic: Topic = {
  id: 'quantum-info-entropy-nonlocality',
  number: '8.1',
  title: 'POVMs, Schmidt Purification, Entropy, Bell Nonlocality & Holevo’s Bound',
  summary:
    'Generalize projective measurements to POVMs, distinguish classical ensembles from entangled mixed states via Schmidt Decomposition and Purification, quantify entanglement with Von Neumann Entropy, prove Tsirelson’s 2√2 Bell violation, and establish Holevo’s n-bit communication ceiling.',
  status: 'ready',
  sections: [
    {
      id: 'povms-schmidt-purification-entropy',
      number: '8.1.1',
      title: 'POVMs, Classical Ensembles vs. Entangled States, Schmidt & Von Neumann Entropy',
      depth: 'concept',
      summary:
        'Contrast projective PVM measurements with generalized POVMs (unambiguous discrimination), separate classical ensembles from bipartite entanglement using Schmidt Decomposition and Purification, and compute Von Neumann Entropy S(ρ).',
      prerequisites: ['quantum-01-qubits', 'quantum-02-entanglement', 'quantum-04-qec'],
      terms: [
        'Positive Operator-Valued Measure (POVM)',
        'Schmidt Decomposition',
        'Purification',
        'Von Neumann Entropy',
        'Entanglement Entropy',
      ],
      slides: [
        {
          id: 'qinfo-plain-english-onramp',
          title: 'What Is Quantum Information Theory? Zero-Jargon Opening On-Ramp',
          subtitle:
            'Why textbook kets |ψ⟩ and Z-basis measurements are only half the story—and a plain-English map of POVMs, entropy & nonlocality',
          tag: 'Concept · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'Quantum information generalizes Shannon entropy, measurements, and channel capacity from classical probability distributions to density matrices ρ and entangled states—answering how much classical data qubits can carry and how strongly remote particles can correlate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">On-Canvas Vocabulary Primer</div>
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <div>
                      <strong>PVM (Projective Measurement):</strong> Standard orthogonal basis readout (like measuring{' '}
                      <MathFormula tex="\{|0\rangle, |1\rangle\}" />), capped at <MathFormula tex="d" /> outcomes for a{' '}
                      <MathFormula tex="d" />-level system.
                    </div>
                    <div style={{ marginTop: '0.32rem' }}>
                      <strong>POVM (Generalized Measurement):</strong> Positive matrices{' '}
                      <MathFormula tex="\{E_m \ge 0, \sum E_m = I\}" /> allowing <em>more</em> than{' '}
                      <MathFormula tex="d" /> outcomes (e.g., <code>0</code>, <code>1</code>, or{' '}
                      <code>inconclusive ?</code>) for optimal discrimination!
                    </div>
                    <div style={{ marginTop: '0.32rem' }}>
                      <strong>Partial Trace (<MathFormula tex="\mathrm{Tr}_B" />):</strong> Averaging out an unobserved
                      partner qubit <MathFormula tex="B" /> to compute the local density matrix{' '}
                      <MathFormula tex="\rho_A" /> visible to Alice alone.
                    </div>
                    <div style={{ marginTop: '0.32rem' }}>
                      <strong>Von Neumann Entropy (<MathFormula tex="S(\rho)" />):</strong> Quantum version of Shannon’s{' '}
                      <MathFormula tex="-\sum p\log_2 p" />: zero for pure states, <MathFormula tex="1" /> bit for a
                      maximally mixed qubit <MathFormula tex="I/2" />.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Tiny 2-Coin Intuition: Why Mixed States Matter
                  </div>
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Suppose Bob flips a fair coin and hands Alice either <MathFormula tex="|0\rangle" /> (Heads) or{' '}
                    <MathFormula tex="|1\rangle" /> (Tails). Alice’s local density matrix is:
                    <MathFormula tex="\rho_A = \frac{1}{2}|0\rangle\langle 0| + \frac{1}{2}|1\rangle\langle 1| = \frac{1}{2}I" display />
                    Now suppose instead they share Bell pair <MathFormula tex="|\Phi^+\rangle = (|00\rangle+|11\rangle)/\sqrt{2}" />{' '}
                    and Bob hides his qubit. Tracing out Bob gives the <strong>exact same</strong>{' '}
                    <MathFormula tex="\rho_A = \frac{1}{2}I" />! Every local test Alice runs looks 50/50—only joint
                    correlations (Section 8.1.2) expose entanglement and power QKD (Topic 8.2).
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title">Why This Chapter Matters: Two Unbreakable Information Ceilings</div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    1. <strong>How strong can correlations be?</strong> Bell’s CHSH inequality limits classical local
                    hidden variables to <MathFormula tex="|S| \le 2" />, while quantum entanglement hits Tsirelson’s{' '}
                    <MathFormula tex="2\sqrt{2} \approx 2.828" />—enabling certifiably unbreakable key exchange (BB84,
                    E91, DI-QKD).<br />
                    2. <strong>How much classical data fits in <MathFormula tex="n" /> qubits?</strong> Holevo’s bound
                    proves <MathFormula tex="n" /> unentangled qubits carry at most <MathFormula tex="n" /> classical
                    bits—killing "infinite-angle compression" myths forever!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <Callout kind="invariant" title="Three Pillars You Will Master in Chapter 8">
                  <strong>8.1.1</strong> generalizes measurements (POVMs) and measures entanglement (Schmidt rank &amp;
                  Von Neumann entropy). <strong>8.1.2</strong> proves nonlocality (CHSH / Tsirelson) and channel capacity
                  (Holevo). <strong>8.2</strong> turns those physics laws into production Quantum Key Distribution (QKD)
                  and finite-key security budgets!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause here and read both panels before diving into formulas. In Chapters 1–7, we mostly asked "how do we
                compute with qubits and protect them from noise?" Chapter 8 flips the lens to{' '}
                <strong>information and communication limits</strong>: what can a receiver learn from non-orthogonal
                qubits, how do we tell classical ignorance apart from true entanglement, and how do those laws guarantee
                cryptographic security?
              </p>
              <p>
                Look at the two-coin example on the right: Alice sees the exact same local density matrix{' '}
                <MathFormula tex="\rho_A = I/2" /> whether Bob handed her a random classical bit or kept half of a
                maximally entangled Bell pair. The vocabulary primer on the left gives you every symbol needed for the
                rest of the chapter—<code>PVM</code>, <code>POVM</code>, partial trace <MathFormula tex="\mathrm{Tr}_B" />,
                and Von Neumann entropy <MathFormula tex="S(\rho)" />—before Slide 2 formalizes unambiguous state
                discrimination.
              </p>
            </>
          ),
          terms: ['Positive Operator-Valued Measure (POVM)', 'Von Neumann Entropy'],
        },
        {
          id: 'povms-and-classical-vs-entangled',
          title: 'Generalized Measurements (POVMs) & Classical Ensembles vs. Entanglement',
          subtitle: 'Why Positive Operator-Valued Measures (POVMs) have more outcomes than Hilbert dimension—and why ρ = I/2 hides two totally different worlds',
          tag: 'Concept · Measurement & Mixed States',
          fragments: 2,
          takeaway:
            'A POVM {E_m ≥ 0, Σ E_m = I} generalizes orthogonal projective measurements (via Naimark ancilla dilation) to tasks like unambiguous non-orthogonal discrimination; meanwhile, a mixed local state ρ_A = I/2 can be either a classical coin or half of a pure entangled Bell pair.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PvmVsPovmAndPurificationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Unambiguous State Discrimination via POVM</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      No orthogonal projective measurement (PVM) can distinguish non-orthogonal{' '}
                      <MathFormula tex="|0\rangle" /> from <MathFormula tex="|{+}\rangle" /> without errors. A 3-element{' '}
                      <strong>POVM</strong> adds an "inconclusive" outcome{' '}
                      <MathFormula tex="E_? = I - E_0 - E_1" /> where <MathFormula tex="E_0 = \alpha|1\rangle\langle 1|" />{' '}
                      and <MathFormula tex="E_1 = \alpha|{-}\rangle\langle{-}|" /> (<MathFormula tex="\alpha = \frac{1}{1+1/\sqrt{2}}" />):
                      whenever outcome <MathFormula tex="0" /> or <MathFormula tex="1" /> fires, Alice is{' '}
                      <strong>100% certain</strong> of the state!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Classical Mixture vs. Partial Trace of Entanglement
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Alice flips a fair coin to send <MathFormula tex="|0\rangle" /> or <MathFormula tex="|1\rangle" />,
                      her density matrix is <MathFormula tex="\rho_A = I/2" />. If instead Alice and Bob share{' '}
                      <MathFormula tex="|\Phi^+\rangle_{AB} = (|00\rangle+|11\rangle)/\sqrt{2}" />, tracing out Bob also
                      yields <MathFormula tex="\rho_A = \operatorname{Tr}_B(|\Phi^+\rangle\langle\Phi^+|) = I/2" />! No
                      local measurement on <MathFormula tex="A" /> alone can tell them apart—only joint measurements reveal
                      the entanglement.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B above side by side. In Panel A, a standard orthogonal projective measurement
                (PVM) on a single qubit can only return 2 outcomes, so it must occasionally mislabel{' '}
                <MathFormula tex="|0\rangle" /> as <MathFormula tex="|+\rangle" />. Adding a third inconclusive operator{' '}
                <MathFormula tex="E_? = I - E_0 - E_1" /> eliminates false positives completely: whenever outcome{' '}
                <code>0</code> fires, the state could never have been <MathFormula tex="|0\rangle" /> (since{' '}
                <MathFormula tex="E_0 = \alpha|1\rangle\langle 1|" /> is orthogonal to <MathFormula tex="|0\rangle" />),
                certifying <MathFormula tex="|+\rangle" /> with zero error; similarly, firing <code>1</code> with{' '}
                <MathFormula tex="E_1 = \alpha|-\rangle\langle -|" /> certifies <MathFormula tex="|0\rangle" />.
              </p>
              <p>
                Notice <strong>Naimark’s Dilation Theorem</strong> underneath: every POVM <MathFormula tex="\{E_m\}" />{' '}
                on system <MathFormula tex="S" /> is physically realized by coupling <MathFormula tex="S" /> to a clean
                ancilla <MathFormula tex="|0\rangle_A" /> via a joint unitary <MathFormula tex="U_{SA}" /> and then
                performing an ordinary projective measurement on the ancilla.
              </p>
            </>
          ),
          terms: ['Positive Operator-Valued Measure (POVM)'],
        },
        {
          id: 'schmidt-purification-von-neumann-entropy',
          title: 'Schmidt Decomposition, Purification & Von Neumann Entropy',
          subtitle: 'The canonical singular-value structure of bipartite pure states and Shannon entropy’s quantum generalization',
          tag: 'Formal Theory · Entanglement & Entropy',
          fragments: 1,
          takeaway:
            'Every pure bipartite state |ψ⟩_AB admits a Schmidt Decomposition Σ √λ_k |u_k⟩|v_k⟩ whose rank r > 1 certifies entanglement, every mixed ρ_A is the partial trace of a pure purification |ψ⟩_AR, and S(ρ) = −Tr(ρ log₂ ρ) measures entanglement entropy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Schmidt Decomposition, Purification & Von Neumann Entropy S(ρ)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Schmidt Decomposition (via Matrix SVD of Amplitude Tensor C_ij)',
                    tex: '|\\psi\\rangle_{AB} = \\sum_{k=1}^{r} \\sqrt{\\lambda_k}\\,|u_k\\rangle_A \\otimes |v_k\\rangle_B, \\qquad \\lambda_k &gt; 0,\\; \\sum_k \\lambda_k = 1',
                    note: 'Both reduced states ρ_A = Tr_B(|ψ⟩⟨ψ|) and ρ_B = Tr_A(|ψ⟩⟨ψ|) share the exact same eigenvalues {λ_k}! State is separable iff Schmidt rank r = 1.',
                  },
                  {
                    label: '2. Purification (Reverse of Partial Trace)',
                    tex: '\\rho_A = \\sum_k \\lambda_k |u_k\\rangle\\langle u_k| \\implies |\\psi\\rangle_{AR} = \\sum_k \\sqrt{\\lambda_k}\\,|u_k\\rangle_A \\otimes |r_k\\rangle_R \\;\\text{ satisfies }\\; \\mathrm{Tr}_R(|\\psi\\rangle\\langle\\psi|) = \\rho_A',
                    note: 'Any noisy mixed state ρ_A can be viewed as a pure state entangled with an environment/reference R (unique up to unitaries on R)!',
                  },
                  {
                    label: '3. Von Neumann Entropy S(ρ) & Entanglement Entropy',
                    tex: 'S(\\rho) = -\\mathrm{Tr}(\\rho \\log_2 \\rho) = -\\sum_k \\lambda_k \\log_2 \\lambda_k \\in [0, \\log_2 d]',
                    note: 'For a pure state S(|ψ⟩⟨ψ|) = 0. For |Φ⁺⟩_AB, λ = {1/2, 1/2} gives S(ρ_A) = S(ρ_B) = 1 ebit while global S(ρ_AB) = 0 — violating classical Shannon monotonicity S(AB) ≥ S(A)!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Strong Subadditivity & Classical vs. Quantum Entropy">
                  In classical Shannon theory, joint entropy always satisfies <MathFormula tex="H(A,B) \ge H(A)" />. In
                  quantum mechanics, <MathFormula tex="S(\rho_{AB}) - S(\rho_A) = 0 - 1 = -1 &lt; 0" /> for a Bell pair!
                  Yet Lieb &amp; Ruskai (1973) proved <strong>Strong Subadditivity</strong>:{' '}
                  <MathFormula tex="S(ABC) + S(B) \le S(AB) + S(BC)" />, the master inequality governing quantum channel
                  capacities and holographic entanglement wedges.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Schmidt rank</strong> immediately clarifies entanglement: writing a state in an arbitrary
                basis can look deceptively complicated, yet SVD instantly collapses it to <MathFormula tex="r" /> orthogonal
                pairs. If <MathFormula tex="r = 1" />, <MathFormula tex="S(\rho_A) = 0" /> (separable product state); if{' '}
                <MathFormula tex="r &gt; 1" />, <MathFormula tex="S(\rho_A) &gt; 0" /> measures the exact number of Bell
                pairs (ebits) distilled per copy asymptotically!
              </p>
            </>
          ),
          terms: ['Schmidt Decomposition', 'Purification', 'Von Neumann Entropy', 'Entanglement Entropy'],
          references: [
            {
              label: 'Proof of the strong subadditivity of quantum-mechanical entropy',
              authors: 'Lieb, E. H. & Ruskai, M. B.',
              venue: 'Journal of Mathematical Physics, 14(12), pp. 1938–1941',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-schmidt-entropy-purification',
          title: 'Diagnostic Check: Schmidt Rank, Partial Trace & Von Neumann Entropy',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'A pure bipartite state is separable iff its Schmidt rank is 1 (S(ρ_A) = 0); an entangled Bell state has Schmidt rank 2 with S(ρ_A) = 1 bit despite global S(ρ_AB) = 0.',
          visual: (
            <CheckQuestion
              scenario="Consider two 2-qubit pure states: |ψ₁⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 and |ψ₂⟩ = (|00⟩ + |11⟩)/√2."
              prompt="What are the Schmidt rank r and subsystem Von Neumann entropy S(ρ_A) of |ψ₁⟩ vs. |ψ₂⟩?"
              options={[
                {
                  id: 'a',
                  label: 'Both |ψ₁⟩ and |ψ₂⟩ have Schmidt rank 2 and S(ρ_A) = 1 because both have multiple ket terms',
                  detail: 'Counting computational-basis kets before factoring misses separability: |ψ₁⟩ = |+⟩⊗|+⟩!',
                },
                {
                  id: 'b',
                  label: '|ψ₁⟩ = |+⟩⊗|+⟩ has Schmidt rank r = 1 and S(ρ_A) = 0, while |ψ₂⟩ = |Φ⁺⟩ has r = 2 and S(ρ_A) = 1',
                  detail: 'Correct: |ψ₁⟩ factors into a pure product state (eigenvalue {1}), whereas |ψ₂⟩ has reduced state I/2 (eigenvalues {1/2, 1/2}).',
                },
                {
                  id: 'c',
                  label: '|ψ₂⟩ has global entropy S(ρ_AB) = 2 bits because both qubits are maximally mixed',
                  detail: '|ψ₂⟩ is globally a pure state, so S(|ψ₂⟩⟨ψ₂|) = 0 even though each half has S(ρ_A) = 1.',
                },
                {
                  id: 'd',
                  label: 'S(ρ_A) for |ψ₂⟩ is 0.5 because each eigenvalue is 1/2',
                  detail: '−(1/2 log₂(1/2) + 1/2 log₂(1/2)) = −(−0.5 − 0.5) = 1.0 bit, not 0.5.',
                },
              ]}
              correctId="b"
              explanation="Factoring |ψ₁⟩ = ((|0⟩+|1⟩)/√2) ⊗ ((|0⟩+|1⟩)/√2) = |+⟩⊗|+⟩ shows Schmidt rank r = 1, so ρ_A = |+⟩⟨+| is pure with S(ρ_A) = 0. By contrast, |ψ₂⟩ = |Φ⁺⟩ has Schmidt coefficients λ₁ = λ₂ = 1/2 (rank r = 2), giving S(ρ_A) = −2·(1/2)log₂(1/2) = 1 bit while S(ρ_AB) = 0."
            />
          ),
          notes: (
            <>
              <p>
                Never judge entanglement by counting how many computational-basis terms appear in a ket string! State{' '}
                <MathFormula tex="|\psi_1\rangle" /> looks "spread out" across all four terms{' '}
                <MathFormula tex="|00\rangle, |01\rangle, |10\rangle, |11\rangle" />, yet factoring it reveals a pure
                product state <MathFormula tex="|+\rangle \otimes |+\rangle" /> with Schmidt rank <MathFormula tex="r = 1" />{' '}
                and subsystem entropy <MathFormula tex="S(\rho_A) = 0" />.
              </p>
              <p>
                Always arrange the amplitudes into a <MathFormula tex="2\times 2" /> matrix and check its singular
                values (Schmidt coefficients) or purity <MathFormula tex="\mathrm{Tr}(\rho_A^2)" />: for Bell state{' '}
                <MathFormula tex="|\Phi^+\rangle" />, the eigenvalues of <MathFormula tex="\rho_A = I/2" /> are{' '}
                <MathFormula tex="\{1/2, 1/2\}" />, giving <MathFormula tex="S(\rho_A) = 1" /> ebit even though the
                global pure state has <MathFormula tex="S(\rho_{AB}) = 0" />!
              </p>
            </>
          ),
          terms: ['Schmidt Decomposition', 'Von Neumann Entropy', 'Entanglement Entropy'],
        },
      ],
    },
    {
      id: 'chsh-tsirelson-and-holevo',
      number: '8.1.2',
      title: 'CHSH Bell Inequality, Tsirelson Bound 2√2 & Holevo’s Bound',
      depth: 'mechanism',
      summary:
        'Prove why Local Hidden Variable theories cannot exceed |S| ≤ 2 while quantum mechanics hits Tsirelson’s 2√2 without violating No-Signaling, and derive Holevo’s bound proving n qubits carry at most n classical bits.',
      prerequisites: ['povms-schmidt-purification-entropy'],
      terms: [
        'CHSH Bell Inequality',
        'Local Hidden Variable (LHV)',
        'Tsirelson Bound (2√2)',
        'Holevo’s Bound',
        'No-Signaling Theorem',
      ],
      slides: [
        {
          id: 'chsh-bell-and-tsirelson-bound',
          title: 'CHSH Bell Inequality (|S| ≤ 2) & Quantum Tsirelson Bound (2√2)',
          subtitle: 'Proving Nature forbids local realism—yet respects relativity’s No-Signaling speed limit',
          tag: 'Formal Theory · Bell Nonlocality',
          fragments: 1,
          takeaway:
            'Every Local Hidden Variable (LHV) theory obeys |S| ≤ 2 in the CHSH test; measuring |Φ⁺⟩ at 45° relative angles hits Tsirelson’s maximum S = 2√2 ≈ 2.828 while leaving local marginals completely uninformative.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ChshBellGameSvg />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Proving Classical LHV |S| ≤ 2 vs. Quantum S = 2√2 (Tsirelson’s Bound)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Local Hidden Variable (LHV) Ceiling |S| ≤ 2',
                      tex: 'S(\\lambda) = a_0(b_0 + b_1) + a_1(b_0 - b_1) = \\pm 2 \\quad \\forall\\, a_i, b_j \\in \\{\\pm 1\\} \\implies |\\mathbb{E}_\\lambda[S(\\lambda)]| \\le 2',
                      note: 'Since b₀, b₁ ∈ {+1, −1}, either b₀+b₁ = ±2 and b₀−b₁ = 0, or vice versa! Averaging over any shared hidden variable λ preserves |S| ≤ 2 (win rate ≤ 75%).',
                    },
                    {
                      label: '2. Quantum CHSH Value on |Φ⁺⟩ Hits 2√2 ≈ 2.828',
                      tex: '\\langle A_0 B_0 \\rangle = \\langle A_0 B_1 \\rangle = \\langle A_1 B_0 \\rangle = +\\tfrac{1}{\\sqrt{2}},\\; \\langle A_1 B_1 \\rangle = -\\tfrac{1}{\\sqrt{2}} \\implies S = \\tfrac{4}{\\sqrt{2}} = 2\\sqrt{2}',
                      note: 'Win rate jumps to cos²(π/8) ≈ 85.4%! Bell (1964) & Clauser–Horne–Shimony–Holt (1969) proved no local realistic theory can explain this.',
                    },
                    {
                      label: '3. Tsirelson’s Ceiling (1980): Why Quantum Stops at 2√2 < 4',
                      tex: '\\mathcal{B}_{\\text{CHSH}}^2 = 4I - [A_0, A_1][B_0, B_1] \\implies \\|\\mathcal{B}_{\\text{CHSH}}\\|^2 \\le 4 + 4 = 8 \\implies |S| \\le 2\\sqrt{2}',
                      note: 'Because ||[A₀, A₁]|| ≤ 2 and ||[B₀, B₁]|| ≤ 2, operator norm bounds |S| ≤ 2√2 even though algebraic No-Signaling "PR boxes" reach 4!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does <MathFormula tex="S = 2\sqrt{2}" /> not let Alice send faster-than-light messages to Bob? Because
                regardless of whether Alice measures <MathFormula tex="A_0 = Z" /> or <MathFormula tex="A_1 = X" />, Bob’s
                local reduced density matrix remains <MathFormula tex="\rho_B = \operatorname{Tr}_A(|\Phi^+\rangle\langle\Phi^+|) = I/2" />!
                Bob sees uniform 50/50 coin flips until Alice sends him her classical bit <MathFormula tex="a" /> at{' '}
                <MathFormula tex="\le c" /> to reveal the <MathFormula tex="85.4\%" /> correlation.
              </p>
            </>
          ),
          terms: ['CHSH Bell Inequality', 'Local Hidden Variable (LHV)', 'Tsirelson Bound (2√2)', 'No-Signaling Theorem'],
          references: [
            {
              label: 'Proposed experiment to test local hidden-variable theories',
              authors: 'Clauser, J. F., Horne, M. A., Shimony, A., & Holt, R. A.',
              venue: 'Physical Review Letters, 23(15), pp. 880–884',
              year: 1969,
            },
            {
              label: 'Quantum generalizations of Bell’s inequality',
              authors: 'Cirel’son (Tsirelson), B. S.',
              venue: 'Letters in Mathematical Physics, 4(2), pp. 93–100',
              year: 1980,
            },
          ],
        },
        {
          id: 'holevos-bound-classical-capacity',
          title: 'Holevo’s Bound: Why n Qubits Carry at Most n Classical Bits',
          subtitle: 'Continuous Hilbert amplitudes cannot beat Shannon’s classical bit limit without pre-shared entanglement',
          tag: 'Formal Theory · Information Ceiling',
          fragments: 2,
          takeaway:
            'By Holevo’s Theorem (1973), Bob’s accessible mutual information I(X:Y) from any measurement on n transmitted qubits is bounded by χ ≤ S(ρ̄) − Σ pᵢ S(ρᵢ) ≤ n bits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title">Holevo’s Theorem (1973): Accessible Information Ceiling</div>
                <MathFormula
                  display
                  tex="I(X : Y) \;\le\; \chi(\mathcal{E}) \;\equiv\; S\!\left(\sum_x p_x \rho_x\right) - \sum_x p_x S(\rho_x) \;\le\; \log_2(\dim \mathcal{H}) = n \text{ classical bits}"
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Alice encodes classical message <MathFormula tex="X \sim p_x" /> into quantum states{' '}
                  <MathFormula tex="\rho_x" /> on <MathFormula tex="n" /> qubits (<MathFormula tex="\dim = 2^n" />) and
                  Bob performs <em>any</em> POVM yielding <MathFormula tex="Y" />. Because{' '}
                  <MathFormula tex="S(\rho_x) \ge 0" /> and <MathFormula tex="S(\bar{\rho}) \le n" />, Bob can extract{' '}
                  <strong>at most n classical bits</strong>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Continuous Sphere ≠ Infinite Capacity</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even though a single qubit’s Bloch vector <MathFormula tex="(\theta, \phi)" /> specifies
                      infinitely many continuous bits, non-orthogonal states cannot be reliably distinguished by any POVM!
                      Tight packing lowers <MathFormula tex="S(\bar{\rho})" /> or forces measurement ambiguity, pinning{' '}
                      <MathFormula tex="I(X:Y) \le 1" /> bit per unentangled qubit.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Reconciling Superdense Coding (Ch 3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Why did Superdense Coding (Chapter 3) transmit <strong>2 classical bits</strong> by sending 1 qubit?
                      Because Bob already held the second half of a pre-shared Bell pair—so Bob’s final measurement acted
                      jointly on <strong>2 qubits</strong> (<MathFormula tex="\log_2 4 = 2" /> bits), obeying Holevo’s
                      bound!
                    </p>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="CHSH Bell Correlation & Communication Bounds Comparison"
                defaultScale="linear"
                items={[
                  {
                    label: 'Classical LHV Limit',
                    sublabel: 'Local hidden variables (75% CHSH win)',
                    value: 2.0,
                    displayValue: '|S| ≤ 2.000',
                    tone: 'warn',
                  },
                  {
                    label: 'Quantum Tsirelson Bound',
                    sublabel: 'Optimal entangled Bell measurement (85.4% win)',
                    value: 2.828,
                    displayValue: '|S| = 2√2 ≈ 2.828',
                    tone: 'ok',
                  },
                  {
                    label: 'Popescu–Rohrlich (PR) Box',
                    sublabel: 'Hypothetical No-Signaling algebraic ceiling (not physical)',
                    value: 4.0,
                    displayValue: '|S| = 4.000 (unphysical)',
                    tone: 'danger',
                  },
                ]}
                footnote="Note also: sending 1 unentangled qubit hits Holevo’s χ ≤ 1 bit ceiling; pre-sharing 1 ebit raises accessible joint Hilbert dimension to 4 (χ ≤ 2 bits)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Holevo’s bound is one of the deepest "conservation laws" in quantum computing: it kills naive schemes that
                try to compress gigabytes of classical data into 30 qubit amplitudes and read them back out—and simultaneously
                proves why <strong>Quantum Random Access Codes</strong> (<MathFormula tex="2 \mapsto 1" /> qubit with{' '}
                <MathFormula tex="85.4\%" /> single-bit recovery) can still succeed selectively while never beating{' '}
                <MathFormula tex="I(X:Y) \le 1" /> overall!
              </p>
            </>
          ),
          terms: ['Holevo’s Bound', 'No-Signaling Theorem'],
          references: [
            {
              label: 'Bounds for the quantity of information of a quantum communication channel',
              authors: 'Holevo, A. S.',
              venue: 'Problems of Information Transmission, 9(3), pp. 177–183',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-tsirelson-holevo-nosignaling',
          title: 'Diagnostic Check: Tsirelson’s 2√2 Bound & Holevo’s Ceiling',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Quantum mechanics violates Bell’s |S| ≤ 2 up to Tsirelson’s 2√2 without enabling FTL signaling, and Holevo’s bound restricts n transmitted qubits (without pre-shared ebits) to ≤ n classical bits.',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes encoding a 32-bit integer k cleanly into the continuous polar angle θ_k = k·(π/2³²) of a single photon qubit (|ψ_k⟩ = cos(θ_k/2)|0⟩ + sin(θ_k/2)|1⟩) so a single receiver can reliably recover all 32 bits in one transmission."
              prompt="Which theorem proves this 32-bits-per-photon compression scheme is physically impossible?"
              options={[
                {
                  id: 'a',
                  label: 'Eastin–Knill Theorem, because continuous angles cannot be fault-tolerantly compiled',
                  detail: 'Eastin–Knill restricts transversal QEC gates, not single-shot communication capacity.',
                },
                {
                  id: 'b',
                  label: 'Tsirelson’s Bound (|S| ≤ 2√2), because single photons cannot violate Bell’s inequality',
                  detail: 'Tsirelson bounds bipartite nonlocal correlations, not single-qubit message capacity.',
                },
                {
                  id: 'c',
                  label: 'Holevo’s Bound (χ ≤ S(ρ̄) − Σ p_i S(ρ_i) ≤ 1 bit for n = 1 qubit), forbidding > 1 classical bit per transmitted qubit without prior entanglement',
                  detail: 'Correct: non-orthogonal states {|ψ_k⟩} overlap strongly, capping accessible mutual information I(X:Y) ≤ log₂(2) = 1 bit.',
                },
                {
                  id: 'd',
                  label: 'Shor–Preskill 11% QBER threshold, because 32 bits exceed 11% noise',
                  detail: 'Shor–Preskill governs QKD eavesdropping tolerance, not noiseless classical information capacity.',
                },
              ]}
              correctId="c"
              explanation="By Holevo’s Theorem, sending n = 1 qubit across a quantum channel bounds Bob’s accessible classical mutual information by χ ≤ S(ρ̄) ≤ log₂(2) = 1 bit—no matter how finely Alice divides the Bloch sphere angles θ_k or what clever POVM Bob applies."
            />
          ),
          notes: (
            <>
              <p>
                Even though a single qubit can hold infinitely many continuous Bloch angles{' '}
                <MathFormula tex="(\theta, \phi)" />, <strong>Holevo’s Bound</strong> guarantees you cannot sneak
                32 bits of classical data through a single unentangled qubit: non-orthogonal states overlap and cannot
                be distinguished without errors, capping mutual information at{' '}
                <MathFormula tex="\chi \le S(\bar{\rho}) \le \log_2(2) = 1" /> bit!
              </p>
              <p>
                In Topic 8.2, we turn these exact quantum limits—no-cloning, measurement disturbance of non-orthogonal
                states, and CHSH Bell nonlocality (<MathFormula tex="|S| &gt; 2" />)—into provably secure{' '}
                <strong>Quantum Key Distribution (QKD)</strong> protocols (BB84, E91, MDI-QKD, and DI-QKD)!
              </p>
            </>
          ),
          terms: ['Holevo’s Bound', 'Tsirelson Bound (2√2)', 'CHSH Bell Inequality'],
        },
      ],
    },
  ],
};
