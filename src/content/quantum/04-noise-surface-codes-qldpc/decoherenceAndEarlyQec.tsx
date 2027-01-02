import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function T1VsT2BlochDecaySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of T1 energy relaxation pulling the Bloch vector toward |0⟩ at the North Pole versus T2 dephasing shrinking the equatorial phase radius toward the Z-axis"
    >
      <defs>
        <marker id="dec-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dec-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left Panel: T1 Relaxation */}
      <rect x="14" y="10" width="384" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. T₁ Energy Relaxation (Amplitude Damping)
      </text>
      <text x="32" y="51" fontSize="9.8" fill="var(--text-muted)">
        Excited state |1⟩ decays toward ground state |0⟩: P(|1⟩, t) = e^(−t/T₁)
      </text>

      {/* Bloch circle left */}
      <circle cx="110" cy="128" r="56" fill="var(--bg-subtle)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="110" cy="128" rx="56" ry="15" fill="none" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <line x1="110" y1="68" x2="110" y2="188" stroke="var(--border-strong)" strokeWidth="1.1" />
      <text x="122" y="75" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |0⟩
      </text>
      <text x="122" y="189" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        |1⟩
      </text>
      <circle cx="110" cy="184" r="4" fill="var(--text-muted)" />
      <circle cx="110" cy="72" r="4.5" fill="var(--ok)" />
      <path
        d="M 118 176 Q 146 128 118 82"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        markerEnd="url(#dec-arr-danger)"
      />

      <rect x="190" y="72" width="192" height="120" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="204" y="93" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Irreversible Energy Loss
      </text>
      <text x="204" y="112" fontSize="9.5" fill="var(--text-secondary)">
        Qubit emits a microwave photon
      </text>
      <text x="204" y="126" fontSize="9.5" fill="var(--text-secondary)">
        into its cryogenic substrate.
      </text>
      <text x="204" y="149" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        z(t) → +1  (North Pole)
      </text>
      <text x="204" y="169" fontSize="9.3" fill="var(--text-muted)">
        Typical NISQ T₁ ≈ 50–300 μs
      </text>

      {/* Right Panel: T2 Dephasing */}
      <rect x="422" y="10" width="384" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="440" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. T₂ Dephasing (Phase Coherence Decay)
      </text>
      <text x="440" y="51" fontSize="9.8" fill="var(--text-muted)">
        Off-diagonal phase ρ₀₁ decays: |ρ₀₁(t)| = |ρ₀₁(0)| e^(−t/T₂)
      </text>

      {/* Bloch circle right */}
      <circle cx="518" cy="128" r="56" fill="var(--bg-subtle)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="518" cy="128" rx="56" ry="15" fill="none" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <line x1="518" y1="68" x2="518" y2="188" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="574" cy="128" r="4.5" fill="var(--purple)" />
      <text x="580" y="122" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |+⟩
      </text>
      <line x1="570" y1="128" x2="526" y2="128" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#dec-arr-purple)" />
      <circle cx="518" cy="128" r="4" fill="var(--warn)" />

      <rect x="600" y="72" width="190" height="120" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="614" y="93" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Random Phase Drift (Z-Noise)
      </text>
      <text x="614" y="112" fontSize="9.5" fill="var(--text-secondary)">
        No energy lost, yet random Z
      </text>
      <text x="614" y="126" fontSize="9.5" fill="var(--text-secondary)">
        rotations scramble (|0⟩+e^iφ|1⟩).
      </text>
      <text x="614" y="149" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x, y) → (0, 0)  (I/2 core)
      </text>
      <text x="614" y="169" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        1/T₂ = 1/(2T₁) + 1/T_φ  ⇒  T₂ ≤ 2T₁
      </text>
    </svg>
  );
}

function NoCloningVsSyndromeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing why classical repetition copying fails under No-Cloning and direct measurement destroys superposition, whereas multi-qubit parity syndrome checks project continuous errors onto discrete Pauli operators without reading the logical state"
    >
      {/* Left: Naive Classical Copy (Blocked) */}
      <rect x="14" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="140" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Classical Copy? Blocked!
      </text>
      <rect x="30" y="48" width="220" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="140" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ⟩ ↛ |ψ⟩⊗|ψ⟩⊗|ψ⟩
      </text>
      <text x="140" y="88" textAnchor="middle" fontSize="9.4" fill="var(--danger)">
        No-Cloning Theorem forbids copying
      </text>
      <rect x="30" y="110" width="220" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
        QEC Solution: Entangled Encoding
      </text>
      <text x="140" y="149" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        α|0⟩+β|1⟩ → α|000⟩+β|111⟩
      </text>
      <text x="140" y="167" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        One shared superposition, NOT 3 copies
      </text>

      {/* Middle: Direct Readout (Blocked) */}
      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Direct Measurement? Collapse!
      </text>
      <rect x="300" y="48" width="220" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Measure q₀ → collapses α, β!
      </text>
      <text x="410" y="88" textAnchor="middle" fontSize="9.4" fill="var(--warn)">
        Reading data qubits destroys phase
      </text>
      <rect x="300" y="110" width="220" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
        QEC Solution: Parity-Only Checks
      </text>
      <text x="410" y="149" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Measure Z₁Z₂ and Z₂Z₃ via ancillas
      </text>
      <text x="410" y="167" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Learns "equal or flipped", NOT α or β
      </text>

      {/* Right: Continuous Analog Noise */}
      <rect x="554" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. Continuous Noise? Discretized!
      </text>
      <rect x="570" y="48" width="220" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E = cos(ε)I + i·sin(ε)X
      </text>
      <text x="680" y="88" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Infinitesimal analog drift ε ∈ ℝ
      </text>
      <rect x="570" y="110" width="220" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Syndrome Collapse Digitizes Error
      </text>
      <text x="680" y="149" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Syndrome = +1 ⇒ I | Syndrome = −1 ⇒ X
      </text>
      <text x="680" y="167" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Only discrete Pauli flips remain!
      </text>
    </svg>
  );
}

const SHOR_SYNDROME_PYTHON = `def decode_shor_9_qubit(z_syndromes, x_syndromes):
    """
    Shor [[9,1,3]] code: 3 blocks of 3 qubits (0..2, 3..5, 6..8).
    z_syndromes: 3 pairs of bit-flip checks (Z_{3b}Z_{3b+1}, Z_{3b+1}Z_{3b+2})
    x_syndromes: 2 outer phase-flip checks (X0..X5, X3..X8) across blocks
    """
    x_corrections = []
    for block in range(3):
        s1, s2 = z_syndromes[block]   # +1 (0) or -1 (1)
        if (s1, s2) == (1, 0):
            x_corrections.append(3 * block + 0)
        elif (s1, s2) == (1, 1):
            x_corrections.append(3 * block + 1)
        elif (s1, s2) == (0, 1):
            x_corrections.append(3 * block + 2)

    z_block_corr = None
    p1, p2 = x_syndromes              # block-level X parity
    if (p1, p2) == (1, 0):
        z_block_corr = 0              # apply Z on any qubit in block 0
    elif (p1, p2) == (1, 1):
        z_block_corr = 3              # apply Z on any qubit in block 1
    elif (p1, p2) == (0, 1):
        z_block_corr = 6              # apply Z on any qubit in block 2

    return x_corrections, z_block_corr`;

export const decoherenceAndEarlyQecTopic: Topic = {
  id: 'decoherence-and-early-qec',
  number: '7.1',
  title: 'Quantum Noise, Density Matrices & Discrete Error Syndromes',
  summary:
    'Understand physical qubit decoherence (T₁ energy relaxation and T₂ dephasing), represent open-system mixed states via Density Matrices (Tr(ρ²) < 1) and Kraus channels, and see how Knill–Laflamme conditions and stabilizer syndrome measurement digitize continuous noise in 3-qubit and Shor 9-qubit codes.',
  status: 'ready',
  sections: [
    {
      id: 't1-t2-decoherence-density-matrices',
      number: '7.1.1',
      title: 'Physical Decoherence (T₁, T₂) & Density Matrix Channels',
      depth: 'concept',
      summary:
        'Contrast T₁ amplitude damping with T₂ dephasing on the Bloch sphere, and formalize open-system entanglement with the environment using Density Matrices ρ and Kraus operators.',
      prerequisites: ['quantum-01-qubits', 'quantum-02-entanglement'],
      terms: [
        'T₁ Relaxation',
        'T₂ Dephasing',
        'Density Matrix (ρ)',
        'State Purity (Tr(ρ²))',
        'Kraus Operators',
      ],
      slides: [
        {
          id: 't1-relaxation-vs-t2-dephasing',
          title: 'Why Physical Qubits Decay: T₁ Relaxation vs. T₂ Dephasing',
          subtitle: 'Before building Quantum Error Correction (QEC), we must model how noisy hardware breaks pure states',
          tag: 'Concept · Physical Noise',
          fragments: 2,
          takeaway:
            'T₁ measures energy relaxation (|1⟩ → |0⟩), while T₂ measures equatorial phase coherence (T₂ ≤ 2T₁); both shrink the Bloch vector inward before any gate completes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <T1VsT2BlochDecaySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. T₁ Relaxation &amp; T₂ Dephasing Timescales</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In today’s <strong>Noisy Intermediate-Scale Quantum (NISQ)</strong> processors, stray electromagnetic
                      fields, substrate two-level systems, and control jitter couple each qubit to its environment.
                      Energy decay (<MathFormula tex="T_1" />) pulls <MathFormula tex="|1\rangle \to |0\rangle" />, while
                      pure dephasing (<MathFormula tex="T_\phi" />) randomizes relative phase{' '}
                      <MathFormula tex="\phi" /> without energy exchange, giving total coherence{' '}
                      <MathFormula tex="1/T_2 = 1/(2T_1) + 1/T_\phi" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why T₁ Automatically Limits T₂ (T₂ ≤ 2T₁)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even with zero magnetic flux or charge jitter (<MathFormula tex="T_\phi \to \infty" />), an
                      environment photon emitted during <MathFormula tex="|1\rangle \to |0\rangle" /> reveals which-path
                      information! That entanglement destroys superposition coherence at rate{' '}
                      <MathFormula tex="1/(2T_1)" />, enforcing the hard physical ceiling{' '}
                      <MathFormula tex="T_2 \le 2T_1" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A closed qubit evolves unitarily on the surface of the Bloch Sphere (<MathFormula tex="\|r\| = 1" />). Real
                superconducting transmons, trapped ions, and neutral atoms are <em>open quantum systems</em> coupled to
                a macroscopic environment <MathFormula tex="E" />.
              </p>
              <ul>
                <li>
                  <strong><MathFormula tex="T_1" /> (Longitudinal Relaxation):</strong> Spontaneous emission flips{' '}
                  <MathFormula tex="|1\rangle \to |0\rangle" /> exponentially as <MathFormula tex="P_1(t) = e^{-t/T_1}" />.
                </li>
                <li>
                  <strong><MathFormula tex="T_2" /> (Transverse Dephasing):</strong> Off-diagonal coherence{' '}
                  <MathFormula tex="\rho_{01}" /> decays as <MathFormula tex="e^{-t/T_2}" />, shrinking the equatorial
                  projection <MathFormula tex="(x,y)" /> toward the Z-axis. Hahn spin-echo sequences refocus slow static
                  detuning (<MathFormula tex="T_2^* \to T_2" />), but cannot undo irreversible stochastic kicks.
                </li>
              </ul>
              <Callout kind="production" title="Why Gate Fidelity Needs Active QEC">
                Even if a physical 2-qubit gate takes <MathFormula tex="40\,\text{ns}" /> on a{' '}
                <MathFormula tex="T_2 = 100\,\mu\text{s}" /> chip, raw error per gate is{' '}
                <MathFormula tex="\sim 10^{-3}" />—meaning a 10,000-gate circuit fails with probability{' '}
                <MathFormula tex="1 - (0.999)^{10000} \approx 99.995\%" /> without <strong>QEC</strong>!
              </Callout>
            </>
          ),
          terms: ['T₁ Relaxation', 'T₂ Dephasing'],
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Ch. 8: Quantum Operations)',
              authors: 'Nielsen, M. A. & Chuang, I. L.',
              venue: 'Cambridge University Press (10th Anniversary Ed.)',
              year: 2010,
            },
          ],
        },
        {
          id: 'density-matrices-and-kraus-channels',
          title: 'Density Matrices (ρ), Purity Tr(ρ²) < 1 & Kraus Channels',
          subtitle: 'Extending ket vectors |ψ⟩ to statistical ensembles and open-system Completely Positive Trace-Preserving (CPTP) maps',
          tag: 'Concept · Open Quantum Systems',
          fragments: 2,
          takeaway:
            'A noisy qubit entangled with an unmeasured environment cannot be written as a ket |ψ⟩; its Density Matrix ρ = Σ pᵢ|ψᵢ⟩⟨ψᵢ| satisfies Tr(ρ²) < 1 and evolves via Kraus operators Σ Eₖ†Eₖ = I.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="From Pure Ket |ψ⟩ to Mixed Density Matrix ρ & Kraus Channels"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define the Density Operator for an ensemble {(pᵢ, |ψᵢ⟩)}',
                    tex: '\\rho = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|, \\qquad \\rho = \\rho^\\dagger,\\; \\rho \\ge 0,\\; \\mathrm{Tr}(\\rho) = 1',
                    note: 'Diagonal entries ρ₀₀, ρ₁₁ hold computational-basis probabilities; off-diagonal ρ₀₁ = ρ₁₀* hold quantum phase coherence.',
                  },
                  {
                    label: 'Distinguish Pure States from Mixed States via Purity Tr(ρ²)',
                    tex: '\\text{Pure } (\\rho = |\\psi\\rangle\\langle\\psi|):\\; \\mathrm{Tr}(\\rho^2) = 1 \\qquad\\text{vs.}\\qquad \\text{Mixed: } \\frac{1}{d} \\le \\mathrm{Tr}(\\rho^2) < 1',
                    note: 'On a single qubit, Tr(ρ²) = (1 + ||r||²)/2: pure states sit on the Bloch surface (||r||=1), while the maximally mixed state I/2 sits at the origin (Tr(ρ²) = 1/2).',
                  },
                  {
                    label: 'Compute Partial Trace over an Unobserved Environment E',
                    tex: '|\\Psi_{QE}\\rangle = \\frac{1}{\\sqrt{2}}\\big(|0\\rangle_Q|e_0\\rangle_E + |1\\rangle_Q|e_1\\rangle_E\\big) \\;\\xrightarrow{\\mathrm{Tr}_E}\\; \\rho_Q = \\begin{pmatrix} 1/2 & \\frac{1}{2}\\langle e_1|e_0\\rangle \\\\ \\frac{1}{2}\\langle e_0|e_1\\rangle & 1/2 \\end{pmatrix}',
                    note: 'When environment states become orthogonal (⟨e₁|e₀⟩ → 0), off-diagonal coherence vanishes and ρ_Q collapses to classical mixture I/2!',
                  },
                  {
                    label: 'Evolve Open-System Noise with Kraus Operator-Sum Maps',
                    tex: '\\mathcal{E}(\\rho) = \\sum_k E_k \\rho E_k^\\dagger, \\qquad \\sum_k E_k^\\dagger E_k = I \\quad (\\text{CPTP trace preservation})',
                    note: 'Phase damping (T₂) uses E₀ = √(1−p) I and E₁ = √p Z (wait: symmetric Z-flip channel), which shrinks ρ₀₁ → (1−2p)ρ₀₁ while preserving populations!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Amplitude Damping Kraus Pair (T₁)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      With decay probability <MathFormula tex="\gamma = 1 - e^{-t/T_1}" />:{' '}
                      <MathFormula tex="E_0 = \begin{pmatrix}1 & 0 \\ 0 & \sqrt{1-\gamma}\end{pmatrix}" /> and{' '}
                      <MathFormula tex="E_1 = \begin{pmatrix}0 & \sqrt{\gamma} \\ 0 & 0\end{pmatrix}" />. Notice{' '}
                      <MathFormula tex="E_1" /> jumps <MathFormula tex="|1\rangle \to |0\rangle" />, while{' '}
                      <MathFormula tex="E_0" /> shrinks <MathFormula tex="\rho_{01}" /> by{' '}
                      <MathFormula tex="\sqrt{1-\gamma} = e^{-t/(2T_1)}" />—proving <MathFormula tex="T_2 = 2T_1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Pure Superposition vs. Classical Coin Flip
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Both <MathFormula tex="|{+}\rangle\langle{+}| = \frac{1}{2}\begin{pmatrix}1 & 1\\ 1 & 1\end{pmatrix}" />{' '}
                      and <MathFormula tex="I/2 = \frac{1}{2}\begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix}" /> measure
                      50%/50% in the Z-basis. Only <MathFormula tex="|{+}\rangle\langle{+}|" /> has{' '}
                      <MathFormula tex="\mathrm{Tr}(\rho^2) = 1" /> and rotates back to <MathFormula tex="|0\rangle" /> under{' '}
                      <MathFormula tex="H" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is a single ket <MathFormula tex="|\psi\rangle" /> insufficient once noise enters? Because if qubit{' '}
                <MathFormula tex="Q" /> becomes entangled with environment <MathFormula tex="E" />, no state vector{' '}
                <MathFormula tex="|\psi_Q\rangle" /> exists for <MathFormula tex="Q" /> alone! Tracing out{' '}
                <MathFormula tex="E" /> (<MathFormula tex="\rho_Q = \mathrm{Tr}_E(|\Psi_{QE}\rangle\langle\Psi_{QE}|)" />)
                produces a Hermitian, positive-semidefinite <strong>Density Matrix</strong> <MathFormula tex="\rho" />.
              </p>
              <p>
                The <strong>Kraus representation</strong> guarantees any physically valid noisy evolution is a{' '}
                <strong>Completely Positive Trace-Preserving (CPTP)</strong> map: <MathFormula tex="\sum_k E_k^\dagger E_k = I" />{' '}
                ensures probabilities always sum to 1 (<MathFormula tex="\mathrm{Tr}(\mathcal{E}(\rho)) = 1" />).
              </p>
            </>
          ),
          terms: ['Density Matrix (ρ)', 'State Purity (Tr(ρ²))', 'Kraus Operators'],
          references: [
            {
              label: 'States, Effects, and Operations: Fundamental Notions of Quantum Theory',
              authors: 'Kraus, K.',
              venue: 'Lecture Notes in Physics, Vol. 190, Springer',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-t1-t2-density-matrix',
          title: 'Diagnostic Check: Decoherence Timescales & Density Matrix Purity',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Dephasing erases off-diagonal entries ρ₀₁ without altering Z-basis populations ρ₀₀, ρ₁₁, dropping purity Tr(ρ²) below 1.',
          visual: (
            <CheckQuestion
              scenario="A qubit is prepared in |+⟩ = (|0⟩ + |1⟩)/√2 and sits idle under pure T_φ dephasing (no T₁ energy loss) until its density matrix becomes ρ = [[0.5, 0.1], [0.1, 0.5]]."
              prompt="What is the purity Tr(ρ²) of this state, and what happens if you apply a Hadamard gate H and measure in the Z-basis?"
              options={[
                {
                  id: 'a',
                  label: 'Tr(ρ²) = 1.0 (still pure), and H maps it deterministically to |0⟩ (100%)',
                  detail: 'Ignores that off-diagonal coherence shrunk from 0.5 to 0.1.',
                },
                {
                  id: 'b',
                  label: 'Tr(ρ²) = 0.52 (< 1, mixed), and measuring after H yields P(0) = 0.60, P(1) = 0.40',
                  detail: 'Computes Tr(ρ²) = 0.5² + 0.5² + 2(0.1)² = 0.52 and P(0) = ⟨+|ρ|+⟩ = 0.5 + Re(ρ₀₁) = 0.60.',
                },
                {
                  id: 'c',
                  label: 'Tr(ρ²) = 0.50 (maximally mixed), so H yields 50% / 50% in Z',
                  detail: 'Treats ρ₀₁ = 0.1 as zero; complete dephasing happens only when ρ₀₁ → 0.',
                },
                {
                  id: 'd',
                  label: 'Tr(ρ²) = 0.25 (< 1), because dephasing flips |1⟩ to |0⟩ with probability 0.5',
                  detail: 'Confuses T₂ pure dephasing with T₁ energy relaxation and violates Tr(ρ²) ≥ 1/2.',
                },
              ]}
              correctId="b"
              explanation="For ρ = [[0.5, 0.1], [0.1, 0.5]], ρ² has diagonal entries 0.5² + 0.1² = 0.26 each, so Tr(ρ²) = 0.52 < 1 (mixed inside the Bloch sphere). Applying H rotates the X-axis onto Z, so P(0 after H) = ⟨+|ρ|+⟩ = 0.5 + 0.1 = 0.60 and P(1 after H) = ⟨−|ρ|−⟩ = 0.5 − 0.1 = 0.40."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the purity formula <MathFormula tex="\mathrm{Tr}(\rho^2) = \sum_{i,j} |\rho_{ij}|^2" />{' '}
                tracks quantum coherence without requiring eigenvalues. Here, the diagonal populations remain{' '}
                <MathFormula tex="0.5" /> and <MathFormula tex="0.5" />, so a direct <MathFormula tex="Z" />-basis
                measurement cannot detect dephasing at all—only the shrunk off-diagonal entries{' '}
                <MathFormula tex="\rho_{01} = \rho_{10} = 0.1" /> betray the noise, pulling purity down from{' '}
                <MathFormula tex="1.0" /> to <MathFormula tex="0.5^2 + 0.5^2 + 2(0.1)^2 = 0.52" />.
              </p>
              <p>
                Rotating the <MathFormula tex="X" />-axis onto <MathFormula tex="Z" /> with a Hadamard gate exposes that
                hidden phase loss immediately: <MathFormula tex="P(0) = \langle +|\rho|+\rangle = 0.5 + \mathrm{Re}(\rho_{01}) = 0.60" />{' '}
                and <MathFormula tex="P(1) = 0.40" />. As <MathFormula tex="t \gg T_2" /> drives{' '}
                <MathFormula tex="\rho_{01} \to 0" />, purity hits the 1-qubit floor <MathFormula tex="0.50" /> and all
                interference contrast vanishes to a classical <MathFormula tex="50\% / 50\%" /> coin flip.
              </p>
            </>
          ),
          terms: ['Density Matrix (ρ)', 'State Purity (Tr(ρ²))', 'T₂ Dephasing'],
        },
      ],
    },
    {
      id: 'syndrome-collapse-three-qubit-shor',
      number: '7.1.2',
      title: 'Discrete Syndrome Collapse: 3-Qubit & Shor 9-Qubit Codes',
      depth: 'mechanism',
      summary:
        'Bypass No-Cloning and direct measurement collapse using entangled parity ancillas that digitize continuous analog errors into discrete Pauli {I, X, Y, Z} faults.',
      prerequisites: ['t1-t2-decoherence-density-matrices'],
      terms: [
        'Error Discretization',
        'Syndrome Measurement',
        '3-Qubit Repetition Code',
        'Shor 9-Qubit Code',
        'Calderbank–Shor–Steane (CSS)',
      ],
      slides: [
        {
          id: 'discretizing-continuous-noise-syndrome',
          title: 'How Syndrome Collapse Digitizes Continuous Quantum Errors',
          subtitle: 'Overcoming No-Cloning, wavefunction collapse, and analog drift without measuring α or β',
          tag: 'Mechanism · Error Discretization',
          fragments: 2,
          takeaway:
            'Any continuous single-qubit error operator expands in the Pauli basis {I, X, Y, Z}; measuring multi-qubit parity syndromes projects the superposition onto one discrete Pauli fault without learning α or β.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NoCloningVsSyndromeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pauli Basis Completeness (Discretization)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The four Pauli matrices <MathFormula tex="\{I, X, Y, Z\}" /> form a basis for all{' '}
                      <MathFormula tex="2\times 2" /> matrices. Thus <em>any</em> continuous error operator{' '}
                      <MathFormula tex="E" /> on qubit <MathFormula tex="j" /> expands linearly as{' '}
                      <MathFormula tex="E|\psi_L\rangle = c_I I_j|\psi_L\rangle + c_X X_j|\psi_L\rangle + c_Y Y_j|\psi_L\rangle + c_Z Z_j|\psi_L\rangle" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Projective Syndrome Collapse Fixes Analog Drift!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because each Pauli term puts <MathFormula tex="|\psi_L\rangle" /> in a distinct orthogonal syndrome
                      subspace, measuring the ancilla syndromes collapses the continuous superposition into{' '}
                      <strong>one exact discrete Pauli term</strong> (e.g., <MathFormula tex="X_j|\psi_L\rangle" /> with
                      probability <MathFormula tex="|c_X|^2" />)—leaving <MathFormula tex="\alpha, \beta" /> untouched!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the mid-1990s, skeptics argued that quantum computers could never be error-corrected because qubits
                suffer continuous analog amplitude/phase drift rather than discrete bit flips. Peter Shor (1995) and
                Andrew Steane (1996) proved the opposite:
              </p>
              <ol>
                <li>
                  Instead of cloning <MathFormula tex="|\psi\rangle" />, an encoder unitarily maps{' '}
                  <MathFormula tex="\alpha|0\rangle + \beta|1\rangle" /> into an entangled subspace spanned by{' '}
                  <MathFormula tex="|0_L\rangle" /> and <MathFormula tex="|1_L\rangle" />.
                </li>
                <li>
                  Ancilla qubits extract parity eigenvalues (<MathFormula tex="\pm 1" />) via{' '}
                  <strong>Controlled-NOT (CNOT)</strong> gates without ever reading individual data qubits.
                </li>
                <li>
                  Quantum measurement itself snaps any tiny continuous rotation{' '}
                  <MathFormula tex="e^{-i\epsilon X} = \cos\epsilon\, I - i\sin\epsilon\, X" /> into either zero error (
                  <MathFormula tex="I" />, probability <MathFormula tex="\cos^2\epsilon" />) or a clean full bit-flip (
                  <MathFormula tex="X" />, probability <MathFormula tex="\sin^2\epsilon" />), which a single digital{' '}
                  <MathFormula tex="X" /> gate erases!
                </li>
              </ol>
              <Callout kind="invariant" title="Knill–Laflamme Exact QEC Conditions (1997)">
                A code subspace spanned by logical basis states <MathFormula tex="\{|i_L\rangle\}" /> corrects error set{' '}
                <MathFormula tex="\{E_a\}" /> iff{' '}
                <MathFormula tex="\langle i_L | E_a^\dagger E_b | j_L \rangle = C_{ab}\delta_{ij}" /> for a Hermitian
                matrix <MathFormula tex="C_{ab}" /> independent of <MathFormula tex="i, j" />: off-diagonal orthogonality (
                <MathFormula tex="i \neq j \implies 0" />) keeps distinct errors from mixing logical states, while
                state-independence (<MathFormula tex="C_{ab}" />) ensures syndromes leak zero information about{' '}
                <MathFormula tex="\alpha, \beta" />. Because linearity extends this to any{' '}
                <MathFormula tex="\sum c_a E_a" />, continuous analog noise discretizes automatically!
              </Callout>
            </>
          ),
          terms: ['Error Discretization', 'Syndrome Measurement', 'Knill–Laflamme Conditions'],
          references: [
            {
              label: 'Scheme for reducing decoherence in quantum computer memory',
              authors: 'Shor, P. W.',
              venue: 'Physical Review A, 52(4), R2493–R2496',
              year: 1995,
            },
            {
              label: 'Theory of quantum error-correcting codes',
              authors: 'Knill, E. & Laflamme, R.',
              venue: 'Physical Review A, 55(2), pp. 900–911',
              year: 1997,
            },
          ],
        },
        {
          id: 'three-qubit-bit-and-phase-flip',
          title: '3-Qubit Bit-Flip & Phase-Flip Codes: Stabilizer Parity Trace',
          subtitle: 'Separately correcting single X errors in the Z-basis and single Z errors in the Hadamard X-basis',
          tag: 'Mechanism · Repetition Codes',
          fragments: 2,
          takeaway:
            'The 3-qubit bit-flip code measures Z₁Z₂ and Z₂Z₃ to catch X errors; conjugating every qubit by Hadamard H turns Z flips into X flips to catch Z errors via X₁X₂ and X₂X₃.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Trace: Detecting & Correcting an Analog Bit-Rotation E₁ = cos(ε)I₁ + i sin(ε)X₁ on |ψ_L⟩ = α|000⟩ + β|111⟩"
                columns={['Subsystem / Check', 'State / Eigenvalue', 'Step Transition']}
                steps={[
                  {
                    label: '1. Encoded Logical State',
                    summary: 'Encode α|0⟩ + β|1⟩ via two CNOT gates into the +1 eigenspace of Z₁Z₂ and Z₂Z₃.',
                    status: 'normal',
                    state: {
                      'Data (q₀q₁q₂)': 'α|000⟩ + β|111⟩',
                      'Syndrome Z₁Z₂': '+1 (even parity)',
                      'Syndrome Z₂Z₃': '+1 (even parity)',
                      'Logical Info': 'Intact (α, β unmeasured)',
                    },
                  },
                  {
                    label: '2. Analog Noise Hits q₁',
                    summary: 'Continuous over-rotation E₁ = cos(ε)I₁ + i sin(ε)X₁ entangles q₁ error branches.',
                    status: 'fault',
                    state: {
                      'Data (q₀q₁q₂)': 'cos(ε)(α|000⟩+β|111⟩) + i·sin(ε)(α|010⟩+β|101⟩)',
                      'Syndrome Z₁Z₂': 'Superposed (+1 and −1)',
                      'Syndrome Z₂Z₃': 'Superposed (+1 and −1)',
                      'Logical Info': 'Mixed across syndrome subspaces',
                    },
                  },
                  {
                    label: '3. Syndrome Measurement',
                    summary: 'Measuring ancillas (Z₁Z₂, Z₂Z₃) yields (−1, −1) with probability sin²(ε), collapsing to pure X₁ branch!',
                    status: 'fault',
                    state: {
                      'Data (q₀q₁q₂)': 'α|010⟩ + β|101⟩  (global phase i factored)',
                      'Syndrome Z₁Z₂': '−1 (q₀ ≠ q₁)',
                      'Syndrome Z₂Z₃': '−1 (q₁ ≠ q₂)',
                      'Logical Info': 'Exact α, β preserved inside X₁ subspace!',
                    },
                  },
                  {
                    label: '4. Pauli Recovery X₁',
                    summary: 'Syndrome (−1, −1) uniquely identifies q₁; applying X₁ restores α|000⟩ + β|111⟩ with zero residual ε!',
                    status: 'ok',
                    state: {
                      'Data (q₀q₁q₂)': 'α|000⟩ + β|111⟩',
                      'Syndrome Z₁Z₂': '+1 (restored)',
                      'Syndrome Z₂Z₃': '+1 (restored)',
                      'Logical Info': '100% Fidelity Recovered',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Bit-Flip Lookup Table (Z₁Z₂, Z₂Z₃)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <span className="mono">(+1,+1) → I</span> ·{' '}
                      <span className="mono">(−1,+1) → X₀</span> ·{' '}
                      <span className="mono">(−1,−1) → X₁</span> ·{' '}
                      <span className="mono">(+1,−1) → X₂</span>. Fails if 2 bit-flips occur (e.g.{' '}
                      <MathFormula tex="X_0 X_1" /> looks like <MathFormula tex="X_2" />, causing logical{' '}
                      <MathFormula tex="X_0 X_1 X_2 = \bar{X}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Phase-Flip Dual via Hadamard (H·Z·H = X)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Encode <MathFormula tex="|0_L\rangle = |{+}{+}{+}\rangle" />,{' '}
                      <MathFormula tex="|1_L\rangle = |{-}{-}{-}\rangle" />. A phase flip <MathFormula tex="Z_1" /> turns{' '}
                      <MathFormula tex="|{+}\rangle \leftrightarrow |{-}\rangle" />, which stabilizers{' '}
                      <MathFormula tex="X_0 X_1" /> and <MathFormula tex="X_1 X_2" /> detect and fix with{' '}
                      <MathFormula tex="Z_1" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why a 3-qubit code has parameters <MathFormula tex="[[3, 1, 1]]" /> against general errors: the
                bit-flip code has distance <MathFormula tex="d_X = 3" /> against <MathFormula tex="X" /> errors, yet{' '}
                <MathFormula tex="d_Z = 1" /> against <MathFormula tex="Z" /> errors—because a single phase flip{' '}
                <MathFormula tex="Z_0" /> already flips the relative phase between <MathFormula tex="|000\rangle" /> and{' '}
                <MathFormula tex="|111\rangle" /> while commuting with <MathFormula tex="Z_0 Z_1, Z_1 Z_2" />!
              </p>
              <p>
                To protect against <em>both</em> <MathFormula tex="X" /> and <MathFormula tex="Z" /> (and hence{' '}
                <MathFormula tex="Y = iXZ" /> and any arbitrary <MathFormula tex="2\times 2" /> error), we must concatenate
                both codes together—leading directly to Shor’s 9-qubit code!
              </p>
            </>
          ),
          terms: ['3-Qubit Repetition Code', 'Syndrome Measurement'],
        },
        {
          id: 'shor-nine-qubit-concatenated-css',
          title: 'Shor’s 9-Qubit Code [[9, 1, 3]]: Correcting Any Single-Qubit Error',
          subtitle: 'Concatenating outer phase-flip protection with inner bit-flip blocks',
          tag: 'Mechanism · First Full QEC Code',
          fragments: 1,
          takeaway:
            'Shor’s [[9, 1, 3]] code nests 3-qubit bit-flip blocks inside a 3-block phase-flip code; its 8 commuting stabilizers detect arbitrary X, Z, and Y = iXZ single-qubit errors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Shor [[9,1,3]] Stabilizer Decoder (Independent X & Z Syndrome Branches)"
                filename="shor9_decoder.py"
                language="python"
                code={SHOR_SYNDROME_PYTHON}
                steps={[
                  {
                    title: '6 Inner Z-Stabilizers Catch Bit Flips (X)',
                    lines: [7, 8, 9, 10, 11, 12, 13, 14, 15],
                    tag: 'Inner Code',
                    explanation:
                      'Each 3-qubit block b ∈ {0,1,2} checks Z_{3b}Z_{3b+1} and Z_{3b+1}Z_{3b+2}, pinpointing any single X error within that block.',
                  },
                  {
                    title: '2 Outer X-Stabilizers Catch Phase Flips (Z)',
                    lines: [17, 18, 19, 20, 21, 22, 23, 24],
                    tag: 'Outer Code',
                    explanation:
                      'Measuring X₀..X₅ and X₃..X₈ compares the signs across the three blocks |000⟩±|111⟩, identifying which block suffered a Z error (applying Z to any qubit in that block fixes the block phase!).',
                  },
                  {
                    title: 'Pauli-Y = iXZ Triggers Both Branches',
                    lines: [26],
                    tag: 'CSS Property',
                    explanation:
                      'Because Z-checks and X-checks commute (even overlap = 0 or 2), a Y_j error triggers both x_corrections and z_block_corr, yielding Z·X·Y ∝ I!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Logical Codewords &amp; Calderbank–Shor–Steane (CSS) Structure
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="|0_L\rangle = \frac{1}{2\sqrt{2}}(|000\rangle + |111\rangle)^{\otimes 3}" /> and{' '}
                    <MathFormula tex="|1_L\rangle = \frac{1}{2\sqrt{2}}(|000\rangle - |111\rangle)^{\otimes 3}" />.
                    Every stabilizer is purely <MathFormula tex="Z" />-type or purely <MathFormula tex="X" />-type—the
                    defining hallmark of <strong>Calderbank–Shor–Steane (CSS)</strong> codes (Steane’s{' '}
                    <MathFormula tex="[[7,1,3]]" /> code soon shrank 9 qubits to 7!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Check the stabilizer count in Shor’s <MathFormula tex="[[9, 1, 3]]" /> code: <MathFormula tex="n = 9" />{' '}
                physical qubits carry <MathFormula tex="2^9" /> dimensions, and <MathFormula tex="8" /> independent
                commuting stabilizers (six weight-2 <MathFormula tex="ZZ" /> checks + two weight-6 <MathFormula tex="X^{\otimes 6}" />{' '}
                checks) cut the dimension in half 8 times, leaving <MathFormula tex="2^{9-8} = 2^1" /> dimensions (<MathFormula tex="k = 1" />{' '}
                logical qubit)!
              </p>
              <p>
                Notice an important subtlety: the outer phase stabilizers <MathFormula tex="X_0\cdots X_5" /> are{' '}
                <em>weight-6</em>, and 3-qubit codes cannot match the 2D planar nearest-neighbor locality of physical
                hardware. To scale fault-tolerantly on planar chips, we need local checks—which brings us to Surface
                Codes in Section 7.2.
              </p>
            </>
          ),
          terms: ['Shor 9-Qubit Code', 'Calderbank–Shor–Steane (CSS)'],
          references: [
            {
              label: 'Error Correcting Codes in Quantum Theory',
              authors: 'Steane, A. M.',
              venue: 'Physical Review Letters, 77(5), pp. 793–797',
              year: 1996,
            },
            {
              label: 'Stabilizer Codes and Quantum Error Correction',
              authors: 'Gottesman, D.',
              venue: 'Ph.D. Thesis, California Institute of Technology (quant-ph/9705052)',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-syndrome-discretization-shor',
          title: 'Diagnostic Check: Syndrome Measurement & Shor 9-Qubit Recovery',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Measuring stabilizers projects continuous noise onto discrete Pauli eigenstates without leaking α or β, and commuting X/Z checks resolve Y = iXZ independently.',
          visual: (
            <CheckQuestion
              scenario="A logical qubit encoded in Shor’s [[9, 1, 3]] code suffers a single continuous error E = cos(0.05)I₂ + i sin(0.05)Y₂ on physical qubit q₂ (the third qubit of block 0)."
              prompt="When all 8 stabilizer generators (6 inner ZZ checks and 2 outer X^{\otimes 6} checks) are measured via ancillas, what happens?"
              options={[
                {
                  id: 'a',
                  label: 'Ancilla parity measurement collapses α and β into |0⟩ or |1⟩, erasing the encoded logical state',
                  detail: 'Confuses ancilla parity syndrome readout with direct single-qubit Z measurement.',
                },
                {
                  id: 'b',
                  label: 'Shor’s [[9,1,3]] code fails because Y₂ acts as an uncorrectable weight-2 error on qubit q₂',
                  detail: 'Y₂ acts on only 1 physical qubit; CSS codes decouple X₂ and Z₂ across Z- and X-checks.',
                },
                {
                  id: 'c',
                  label: 'With probability sin²(0.05), Z₁Z₂ and X₀..X₅ flip to −1, snapping E to Y₂ fixed by X₂ and Z₀',
                  detail: 'Correct: syndrome collapse discretizes the analog rotation into I or Y₂, and decoupled X/Z recovery restores the exact state.',
                },
                {
                  id: 'd',
                  label: 'A coherent 0.05-radian residual phase drift stays uncorrectable even after applying X₂ and Z₂',
                  detail: 'Misses error discretization: projective syndrome measurement eliminates the off-branch amplitude completely.',
                },
              ]}
              correctId="c"
              explanation="Measuring Z₁Z₂ and X₀..X₅ projects the superposition cos(0.05)I + i sin(0.05)Y₂ onto either the +1 trivial syndrome (leaving I, probability cos²(0.05)) or the (−1, −1) defect syndrome (leaving pure Y₂, probability sin²(0.05)). Applying X₂ and Z₀ (or Z₂) cancels Y₂ up to a harmless stabilizer and global phase."
            />
          ),
          notes: (
            <>
              <p>
                This discretization miracle is why fault-tolerant quantum computing is physically possible at all: even
                though a physical qubit suffers continuous analog over-rotations like{' '}
                <MathFormula tex="\cos(0.05)I + i\sin(0.05)Y_2" />, measuring the ancilla stabilizer syndromes forces the
                error state to collapse cleanly onto either zero error (<MathFormula tex="I" />, probability{' '}
                <MathFormula tex="\cos^2(0.05) \approx 99.75\%" />) or one exact discrete Pauli fault (
                <MathFormula tex="Y_2" />, probability <MathFormula tex="\sin^2(0.05) \approx 0.25\%" />).
              </p>
              <p>
                Because Calderbank–Shor–Steane (CSS) codes separate <MathFormula tex="Z" />-type parity checks (catching{' '}
                <MathFormula tex="X" /> flips) from <MathFormula tex="X" />-type parity checks (catching{' '}
                <MathFormula tex="Z" /> flips), a single <MathFormula tex="Y_2 = iX_2Z_2" /> fault triggers both branches
                independently and is fully erased by applying <MathFormula tex="X_2" /> and <MathFormula tex="Z_0" />{' '}
                (or <MathFormula tex="Z_2" />)—leaving the encoded amplitudes <MathFormula tex="\alpha, \beta" /> untouched.
              </p>
            </>
          ),
          terms: ['Error Discretization', 'Shor 9-Qubit Code', 'Syndrome Measurement'],
        },
      ],
    },
  ],
};
