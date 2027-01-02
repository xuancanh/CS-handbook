import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function FeynmanHilbertScalingSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between exponential 2^n classical RAM required to store exp(-iHt)|psi> versus linear n-qubit quantum hardware simulation and continuous vs discrete quantum walks"
    >
      {/* Left: Classical Wall */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Classical Simulation: O(2ⁿ × 2ⁿ) Matrix Wall
      </text>
      <text x="32" y="51" fontSize="9.4" fill="var(--text-muted)">
        Exact time evolution |ψ(t)⟩ = e^(−iHt)|ψ₀⟩ in ℂ^(2ⁿ)
      </text>

      <rect x="32" y="66" width="350" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        n = 60 spins ⇒ 2⁶⁰ ≈ 1.15 × 10¹⁸ complex amps
      </text>
      <text x="207" y="106" textAnchor="middle" fontSize="9" fill="var(--danger)">
        &gt; 18 Exabytes RAM just to store ONE state vector!
      </text>

      <rect x="32" y="132" width="350" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Feynman’s 1982 Principle: Use Nature to Simulate Nature
      </text>
      <text x="207" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        100 logical qubits represent 2¹⁰⁰ amplitudes natively in O(n) space
      </text>

      {/* Right: Quantum Walks */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Continuous &amp; Discrete Quantum Walks
      </text>
      <text x="438" y="51" fontSize="9.4" fill="var(--text-muted)">
        Ballistic interference spread σ(t) ∝ t vs. diffusive √t
      </text>

      <rect x="438" y="66" width="350" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Continuous Walk: U(t) = exp(−i A t)
      </text>
      <text x="613" y="106" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Graph adjacency A as Hamiltonian; glued-trees exp speedup!
      </text>

      <rect x="438" y="132" width="350" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="152" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Discrete Szegedy Walk: W = R_B · R_A
      </text>
      <text x="613" y="170" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Coined/bipartite reflections give O(√(1/δ)) hitting speedup
      </text>
    </svg>
  );
}

function LcuSelectPrepareSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear Combination of Unitaries circuit showing PREPARE, controlled-SELECT, and inverse PREPARE dagger post-selected on zero ancilla"
    >
      <defs>
        <marker id="lcu-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        LCU Block-Encoding Circuit: Implementing H = Σⱼ αⱼ Uⱼ (α = Σ|αⱼ|)
      </text>

      {/* Ancilla wire */}
      <text x="36" y="84" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩^⊗a (anc)
      </text>
      <line x1="126" y1="80" x2="710" y2="80" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* Data wire */}
      <text x="36" y="144" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ⟩ (data)
      </text>
      <line x1="126" y1="140" x2="710" y2="140" stroke="var(--border-strong)" strokeWidth="1.8" />

      {/* PREPARE */}
      <rect x="150" y="58" width="124" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="212" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PREPARE
      </text>
      <text x="212" y="93" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Σ √(αⱼ/α)|j⟩
      </text>

      {/* SELECT */}
      <rect x="334" y="64" width="152" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="410" cy="80" r="6" fill="var(--accent)" />
      <line x1="410" y1="80" x2="410" y2="140" stroke="var(--accent)" strokeWidth="2" />
      <text x="410" y="114" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        SELECT
      </text>
      <text x="410" y="149" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Σ |j⟩⟨j| ⊗ Uⱼ
      </text>

      {/* PREPARE† */}
      <rect x="546" y="58" width="124" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="608" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PREPARE†
      </text>
      <text x="608" y="93" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Uncompute weights
      </text>

      {/* Output readout */}
      <rect x="704" y="58" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="746" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post |0^a⟩
      </text>
      <text x="746" y="92" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        (H/α)|ψ⟩
      </text>

      <rect x="704" y="118" width="84" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="746" y="144" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (H/α)|ψ⟩
      </text>
    </svg>
  );
}

const TROTTER_PYTHON = `import numpy as np
from scipy.linalg import expm

Z = np.array([[1, 0], [0, -1]], dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
H1 = np.kron(Z, Z)                        # ZZ interaction
H2 = 0.7 * (np.kron(X, np.eye(2)) + np.kron(np.eye(2), X))  # Transverse X
H_total = H1 + H2

t = 2.0
U_exact = expm(-1j * H_total * t)

for r in [4, 16, 64]:
    dt = t / r
    # 1st-order Lie-Trotter: S1(dt) = exp(-i*H1*dt) @ exp(-i*H2*dt)
    S1 = expm(-1j * H1 * dt) @ expm(-1j * H2 * dt)
    err_1st = np.linalg.norm(np.linalg.matrix_power(S1, r) - U_exact, ord=2)
    # 2nd-order Suzuki: S2(dt) = exp(-i*H1*dt/2) @ exp(-i*H2*dt) @ exp(-i*H1*dt/2)
    S2 = expm(-1j * H1 * dt / 2) @ expm(-1j * H2 * dt) @ expm(-1j * H1 * dt / 2)
    err_2nd = np.linalg.norm(np.linalg.matrix_power(S2, r) - U_exact, ord=2)
    print(f"r={r:2d}: 1st={err_1st:.4e}, 2nd={err_2nd:.4e}")`;

export const hamiltonianSimulationAndLcuTopic: Topic = {
  id: 'hamiltonian-simulation-trotter-lcu',
  number: '5.1',
  title: 'Hamiltonian Simulation, Trotter–Suzuki & Linear Combination of Unitaries',
  summary:
    'Formalize Richard Feynman’s exponential quantum simulation insight and quantum walks, derive Lie–Trotter–Suzuki commutator error bounds, and upgrade from product formulas to Linear Combination of Unitaries (LCU) and optimal Qubitization.',
  status: 'ready',
  sections: [
    {
      id: 'feynman-sim-walks-trotter-suzuki',
      number: '5.1.1',
      title: 'Feynman’s Simulation Vision, Quantum Walks & Lie–Trotter–Suzuki Bounds',
      depth: 'concept',
      summary:
        'See why simulating exp(−iHt) breaks classical RAM at ~50–60 qubits, contrast continuous and discrete quantum walks, and derive 1st-order Trotter and 2nd-order Suzuki commutator bounds.',
      prerequisites: ['quantum-01-qubits', 'quantum-02-entanglement'],
      terms: [
        'Hamiltonian Simulation',
        'Quantum Walk',
        'Lie–Trotter Product Formula',
        'Suzuki Higher-Order Decomposition',
        'Commutator Error Bound',
      ],
      slides: [
        {
          id: 'hamiltonian-plain-english-onramp',
          title: 'What Is a Hamiltonian? Zero-Jargon On-Ramp to Quantum Dynamics',
          subtitle:
            'Before simulating molecules or graphs, define the energy matrix H and watch a tiny 1-qubit state evolve under exp(−iHt)',
          tag: 'Concept · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'A Hamiltonian H is simply a Hermitian matrix (H† = H) encoding system energy: its eigenvalues E_k are energy levels, and U(t) = exp(−iHt) is the unitary gate that spins amplitudes smoothly forward in time.',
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
                      <strong>Hamiltonian (<MathFormula tex="H" />):</strong> A Hermitian matrix (
                      <MathFormula tex="H^\dagger = H" />, Ch 1) whose real eigenvalues{' '}
                      <MathFormula tex="E_0 \le E_1 \le \dots" /> are the allowed energies of a physical system (lowest{' '}
                      <MathFormula tex="E_0" /> = <em>ground state</em>).
                    </div>
                    <div style={{ marginTop: '0.35rem' }}>
                      <strong>Time Evolution (<MathFormula tex="e^{-iHt}" />):</strong> The matrix exponential unitary
                      solving Schrödinger’s equation <MathFormula tex="|\psi(t)\rangle = e^{-iHt}|\psi(0)\rangle" />{' '}
                      (in natural units <MathFormula tex="\hbar = 1" />).
                    </div>
                    <div style={{ marginTop: '0.35rem' }}>
                      <strong>Local Hamiltonian:</strong> A sum <MathFormula tex="H = \sum_{j=1}^m H_j" /> where each
                      term <MathFormula tex="H_j" /> touches only a few qubits (e.g., Pauli strings{' '}
                      <MathFormula tex="Z_0 Z_1" /> or <MathFormula tex="X_0" />), so <MathFormula tex="m = \mathrm{poly}(n)" />.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Tiny 1-Qubit Worked Trace: H = (ω/2)·Z
                  </div>
                  <MathFormula tex="H = \frac{\omega}{2}\begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix} \implies e^{-iHt} = \begin{pmatrix}e^{-i\omega t/2} & 0 \\ 0 & e^{+i\omega t/2}\end{pmatrix}" display />
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Plug in <MathFormula tex="\omega = 1" /> and initial state{' '}
                    <MathFormula tex="|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)" />:
                    <br />
                    <MathFormula tex="|\psi(t)\rangle = \frac{e^{-it/2}}{\sqrt{2}}\big(|0\rangle + e^{+it}|1\rangle\big)" />
                    <br />
                    At <MathFormula tex="t = \pi" />, relative phase hits <MathFormula tex="e^{i\pi} = -1" />, rotating{' '}
                    <MathFormula tex="|+\rangle" /> smoothly to <MathFormula tex="|-\rangle" /> around the Bloch equator!
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title">Why This Chapter Exists: Bridging Ch 4 (QPE/Shor) to Real-World Science</div>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    In Chapter 4, Quantum Phase Estimation (QPE) required a circuit implementing{' '}
                    <MathFormula tex="U = e^{-iHt}" /> so it could read out an eigenphase <MathFormula tex="\varphi = E_k t / (2\pi)" />.
                    This chapter answers <em>how to build <MathFormula tex="e^{-iHt}" /> efficiently</em> (Trotter, LCU,
                    Qubitization), then generalizes that machinery into <strong>QSVT</strong>—a single template unifying
                    search, linear systems, chemistry, and amplitude estimation.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <Callout kind="invariant" title="Diagonal Terms Are Easy; Non-Commuting Sums Are Hard">
                  For a single Pauli term like <MathFormula tex="H_1 = Z_0 Z_1" />, <MathFormula tex="e^{-i H_1 t}" />{' '}
                  is exact with just 2 CNOTs and 1 <MathFormula tex="R_z" /> gate. The entire algorithmic challenge of
                  quantum simulation arises when <MathFormula tex="H = H_1 + H_2" /> contains{' '}
                  <strong>non-commuting</strong> terms (<MathFormula tex="H_1 H_2 \neq H_2 H_1" />), so you cannot simply
                  exponentiate each piece independently!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two panels side by side before jumping into multi-qubit physics. On the left, a{' '}
                <strong>Hamiltonian</strong> <MathFormula tex="H" /> is nothing more mysterious than a Hermitian matrix
                (introduced in Chapter 1) whose eigenvalues label energies. Exponentiating it as{' '}
                <MathFormula tex="U(t) = e^{-iHt}" /> turns static energy levels into rotating phase angles—exactly the
                type of unitary that Chapter 4’s Quantum Phase Estimation (QPE) measures!
              </p>
              <p>
                On the right, plug in concrete numbers (<MathFormula tex="\omega = 1" />, <MathFormula tex="t = \pi" />):
                for a diagonal matrix <MathFormula tex="(\omega/2) Z" />, the matrix exponential simply exponentiates
                each diagonal entry separately, giving a smooth <MathFormula tex="R_z(\omega t)" /> rotation that turns{' '}
                <MathFormula tex="|+\rangle" /> into <MathFormula tex="|-\rangle" />. Once two terms fail to commute
                (like <MathFormula tex="Z" /> and <MathFormula tex="X" />), naive splitting fails—motivating the
                Trotter–Suzuki, LCU, and Qubitization tools across the rest of Chapter 5.
              </p>
            </>
          ),
          terms: ['Hamiltonian Simulation', 'Local Hamiltonian'],
        },
        {
          id: 'feynman-simulation-and-quantum-walks',
          title: 'Feynman’s Simulation Intuition & Continuous vs. Discrete Quantum Walks',
          subtitle: 'Simulating e^(−iHt) on a 2ⁿ-dimensional Hilbert space using O(n) qubits instead of exabytes of classical RAM',
          tag: 'Concept · Quantum Dynamics',
          fragments: 2,
          takeaway:
            'A quantum processor naturally tracks 2ⁿ evolving amplitudes of e^(−iHt)|ψ⟩ in n qubits; continuous-time walks use graph adjacency matrices directly while discrete Szegedy walks convert Markov chains into quadratic hitting speedups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FeynmanHilbertScalingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hand-Traceable 2-Qubit Spin Hamiltonian</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Consider a 2-spin transverse-field Ising model{' '}
                      <MathFormula tex="H = J\,Z_0 Z_1 + h(X_0 + X_1)" /> acting on{' '}
                      <MathFormula tex="2^2 = 4" /> basis states. Each term individually is trivial:{' '}
                      <MathFormula tex="e^{-i J t Z_0 Z_1}" /> is two CNOTs + <MathFormula tex="R_z" />, and{' '}
                      <MathFormula tex="e^{-i h t X_j}" /> is a single <MathFormula tex="R_x" /> gate. The catch is that{' '}
                      <MathFormula tex="[Z_0 Z_1, X_0] \ne 0" />, so <MathFormula tex="e^{-i(H_1+H_2)t} \ne e^{-iH_1 t}e^{-iH_2 t}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Continuous vs. Discrete Quantum Walks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replacing classical random diffusion (<MathFormula tex="\sigma \propto \sqrt{t}" />) with unitary
                      amplitude propagation (<MathFormula tex="\sigma \propto t" />) yields two walk paradigms:{' '}
                      <strong>continuous-time walks</strong> (<MathFormula tex="e^{-i A t}" />, solving Childs’
                      glued-trees graph exponentially faster than any classical algorithm) and{' '}
                      <strong>discrete Szegedy walks</strong> (alternating bipartite reflections{' '}
                      <MathFormula tex="W = R_B R_A" /> for <MathFormula tex="O(\sqrt{1/\delta})" /> spatial search).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In his famous 1982 keynote <em>"Simulating Physics with Computers"</em>, Richard Feynman asked: why does
                computing the exact dynamics of 60 interacting electrons or spins choke classical supercomputers? Because
                the joint state vector lives in <MathFormula tex="(\mathbb{C}^2)^{\otimes n}" /> of dimension{' '}
                <MathFormula tex="2^n" />.
              </p>
              <p>
                By decomposing a physical local Hamiltonian <MathFormula tex="H = \sum_{j=1}^m H_j" /> (e.g., chemistry
                Jordan–Wigner terms or lattice couplings where <MathFormula tex="m = \mathrm{poly}(n)" />), Seth Lloyd
                (1996) proved that universal quantum computers can simulate <MathFormula tex="e^{-iHt}" /> in polynomial
                time—laying the foundation for quantum chemistry, materials science, and Quantum Phase Estimation (QPE).
              </p>
            </>
          ),
          terms: ['Hamiltonian Simulation', 'Quantum Walk'],
          references: [
            {
              label: 'Simulating physics with computers',
              authors: 'Feynman, R. P.',
              venue: 'International Journal of Theoretical Physics, 21(6/7), pp. 467–488',
              year: 1982,
            },
            {
              label: 'Universal quantum simulators',
              authors: 'Lloyd, S.',
              venue: 'Science, 273(5278), pp. 1073–1078',
              year: 1996,
            },
          ],
        },
        {
          id: 'lie-trotter-suzuki-bounds',
          title: 'Lie–Trotter–Suzuki Product Formulas & Commutator Error Bounds',
          subtitle: 'Splitting non-commuting Hamiltonians into tiny time slices Δt = t/r and cancelling leading commutator errors symmetrically',
          tag: 'Formal Theory · Product Formulas',
          fragments: 1,
          takeaway:
            '1st-order Trotter incurs error O(||[H₁,H₂]|| t² / r), forcing r = O(t²/ε) slices; symmetric 2nd-order Suzuki cancels O(Δt²) terms to shrink error to O(t³/r²) and step count to O(t^{3/2}/√ε).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Lie–Trotter Commutator Error via Baker–Campbell–Hausdorff (BCH)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Expand exact evolution vs. split step over slice Δt = t/r',
                    tex: 'e^{-i(H_1+H_2)\\Delta t} = I - i(H_1+H_2)\\Delta t - \\frac{1}{2}(H_1^2 + H_1 H_2 + H_2 H_1 + H_2^2)\\Delta t^2 + \\mathcal{O}(\\Delta t^3)',
                    note: 'The exact exponential treats H₁H₂ and H₂H₁ symmetrically in its Δt² term.',
                  },
                  {
                    label: 'Compare against 1st-order Trotter slice S₁(Δt) = e^(−iH₁Δt) e^(−iH₂Δt)',
                    tex: 'S_1(\\Delta t) - e^{-i(H_1+H_2)\\Delta t} = -\\frac{1}{2}[H_1, H_2]\\Delta t^2 + \\mathcal{O}(\\Delta t^3)',
                    note: 'Order-1 error per slice scales with the commutator norm ||[H₁, H₂]|| · (t/r)²!',
                  },
                  {
                    label: 'Accumulate over r slices & symmetrize (2nd-Order Suzuki)',
                    tex: '\\|S_1(t/r)^r - e^{-iHt}\\| \\le \\frac{\\|[H_1,H_2]\\| t^2}{2r} \\implies r_1 = \\mathcal{O}\\!\\left(\\frac{\\|[H_1,H_2]\\| t^2}{\\epsilon}\\right), \\quad S_2(\\Delta t) = e^{-iH_1\\frac{\\Delta t}{2}}e^{-iH_2\\Delta t}e^{-iH_1\\frac{\\Delta t}{2}} \\implies r_2 = \\mathcal{O}\\!\\left(\\frac{t^{3/2}}{\\epsilon^{1/2}}\\right)',
                    note: 'Sandwiching H₂ symmetrically cancels the Δt² commutator term identically! Higher 2k-th order Suzuki formulas reach r = O(t^{1+1/(2k)} / ε^{1/(2k)}).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Verifying 1st-Order Trotter vs. 2nd-Order Suzuki Convergence (2-Spin Ising)"
                  filename="trotter_suzuki_error.py"
                  language="python"
                  code={TROTTER_PYTHON}
                  steps={[
                    {
                      title: 'Define Non-Commuting ZZ and X Terms',
                      lines: [4, 5, 6, 7, 8],
                      tag: 'Ising H',
                      explanation:
                        'Because [Z₀Z₁, X₀] = 2i Y₀Z₁ ≠ 0, splitting H₁ = ZZ and H₂ = 0.7(X₀+X₁) introduces commutator error.',
                    },
                    {
                      title: 'Evaluate 1st-Order Trotter Slice S₁(Δt)',
                      lines: [14, 15, 16],
                      tag: 'O(1/r) Error',
                      explanation:
                        'Multiplying r = 4 → 16 → 64 slices by 4× shrinks 1st-order spectral-norm error by 4× per factor.',
                    },
                    {
                      title: 'Evaluate Symmetric 2nd-Order Suzuki S₂(Δt)',
                      lines: [18, 19, 20],
                      tag: 'O(1/r²) Error',
                      explanation:
                        'Half-step H₁, full-step H₂, half-step H₁ cancels O(Δt²): increasing r by 4× drops error by 16×!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a remarkable subtlety discovered by Childs et al. (2021): worst-case spectral-norm bounds scale with
                the sum of norms <MathFormula tex="\|H_j\|" />, whereas tighter <strong>commutator scaling</strong>{' '}
                depends only on nested commutators <MathFormula tex="\|[H_j, H_k]\|" />. For spatially local lattice
                models where almost all terms commute, Trotter formulas remain surprisingly competitive in practice—even
                against asymptotically optimal algorithms!
              </p>
            </>
          ),
          terms: ['Lie–Trotter Product Formula', 'Suzuki Higher-Order Decomposition', 'Commutator Error Bound'],
          references: [
            {
              label: 'Theory of Trotter Error with Commutator Scaling',
              authors: 'Childs, A. M., Su, Y., Tran, M. C., Wiebe, N., & Zhu, S.',
              venue: 'Physical Review X, 11(1), 011020',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-trotter-commutator-scaling',
          title: 'Diagnostic Check: Lie–Trotter Error & Commutator Scaling',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            '1st-order Trotter steps scale as O(||[H₁,H₂]|| t² / ε), collapsing to r = 1 when terms commute and dropping to O(t^{3/2}/√ε) under symmetric 2nd-order Suzuki.',
          visual: (
            <CheckQuestion
              scenario="An engineer simulates H = H₁ + H₂ for time t = 10 using 1st-order Lie–Trotter slicing and gets spectral-norm error 0.04 with r = 100 steps. They now need error ≤ 0.001 (40× tighter) at the same time t = 10."
              prompt="How many 1st-order Trotter steps r are needed, and what happens if [H₁, H₂] = 0?"
              options={[
                {
                  id: 'a',
                  label: 'r ≈ 400 steps (scales as 1/√ε), and [H₁, H₂] = 0 still needs r = 100 steps',
                  detail: 'Confuses 1st-order scaling (1/ε) with 2nd-order scaling (1/√ε) and misses zero commutator.',
                },
                {
                  id: 'b',
                  label: 'r ≈ 4,000 steps (40× more since err ∝ ||[H₁,H₂]|| t²/r), while [H₁, H₂] = 0 makes r = 1 exact!',
                  detail: 'Correct: 1st-order Trotter error scales linearly in 1/r, and commuting terms satisfy exp(A+B) = exp(A)exp(B) with zero error.',
                },
                {
                  id: 'c',
                  label: 'r ≈ 160,000 steps (scales as 1/ε²) because quantum errors add incoherently',
                  detail: 'Coherent product-formula error scales as O(t²/r), not O(t²/ε²).',
                },
                {
                  id: 'd',
                  label: 'r drops to 25 steps because smaller Δt amplifies interference constructively',
                  detail: 'Tightening ε always increases, never decreases, required Trotter slices r.',
                },
              ]}
              correctId="b"
              explanation="For 1st-order Lie–Trotter, global error scales as ||[H₁,H₂]|| t² / (2r). Tightening ε by 40× demands 40× more slices (100 → 4,000). Conversely, whenever H₁ and H₂ commute ([H₁, H₂] = 0), every Baker–Campbell–Hausdorff commutator vanishes and e^{-i(H₁+H₂)t} = e^{-iH₁t} e^{-iH₂t} holds exactly at r = 1!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the error formula dictates step count: for 1st-order Lie–Trotter, global error scales
                as <MathFormula tex="\|[H_1, H_2]\| t^2 / (2r)" /> — inversely proportional to <MathFormula tex="r" />.
                Demand <MathFormula tex="40\times" /> tighter accuracy (<MathFormula tex="0.04 \to 0.001" />) and you
                must multiply slices by <MathFormula tex="40\times" /> (<MathFormula tex="100 \to 4{,}000" />). If the
                terms commute (<MathFormula tex="[H_1, H_2] = 0" />), every error term vanishes identically and{' '}
                <MathFormula tex="r = 1" /> slice is already exact!
              </p>
              <p>
                Because fixed-order Trotter formulas always pay <MathFormula tex="\mathrm{poly}(1/\epsilon)" />{' '}
                multiplicative overhead at tight fault-tolerant precision, Section 5.1.2 introduces{' '}
                <strong>Linear Combination of Unitaries (LCU)</strong> and <strong>Qubitization</strong> to shrink
                precision scaling exponentially down to <MathFormula tex="\log(1/\epsilon)/\log\log(1/\epsilon)" />!
              </p>
            </>
          ),
          terms: ['Lie–Trotter Product Formula', 'Commutator Error Bound'],
        },
      ],
    },
    {
      id: 'lcu-and-optimal-qubitization',
      number: '5.1.2',
      title: 'Linear Combination of Unitaries (LCU) & Optimal Qubitization',
      depth: 'mechanism',
      summary:
        'Implement non-unitary sums of unitaries via PREPARE/SELECT ancillas, truncate Taylor series to achieve logarithmic precision scaling, and reach the additive O(αt + log(1/ε)/loglog(1/ε)) lower bound via Qubitization.',
      prerequisites: ['feynman-sim-walks-trotter-suzuki'],
      terms: [
        'Linear Combination of Unitaries (LCU)',
        'PREPARE / SELECT Oracles',
        'Qubitization',
        'Query Complexity Lower Bound',
      ],
      slides: [
        {
          id: 'lcu-plain-english-two-term-warmup',
          title: 'Why LCU? Adding Two Non-Commuting Gates With One Ancilla Qubit',
          subtitle:
            'A tiny 2-term worked example H = (X + Z)/2 showing how ancilla interference executes a sum instead of a product',
          tag: 'Concept · LCU Intuition',
          fragments: 1,
          takeaway:
            'The sum of two unitary gates (like X + Z) is not generally unitary—but entangling a 1-qubit ancilla |+⟩ with controlled-X and controlled-Z, then measuring |+⟩, applies (X + Z)/2 directly onto the data qubit!',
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
                  <div className="panel-box-title">The Problem: Sums Break Unitarity</div>
                  <MathFormula tex="X + Z = \begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix} = \sqrt{2}\,H" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Notice <MathFormula tex="X + Z" /> has norm <MathFormula tex="\sqrt{2} &gt; 1" />, and in general{' '}
                    <MathFormula tex="U_0 + U_1" /> isn’t even proportional to a unitary! Quantum circuits only let us{' '}
                    <em>multiply</em> unitaries (<MathFormula tex="U_1 U_0" />)—so how do we <em>add</em> terms in a
                    Hamiltonian or Taylor series <MathFormula tex="I - iHt - \frac{1}{2}H^2t^2 + \dots" />?
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The 1-Ancilla Trick: H_anc · SELECT · H_anc
                  </div>
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Set <MathFormula tex="\alpha = 1 + 1 = 2" /> so <MathFormula tex="H/\alpha = \frac{1}{2}(X + Z)" />:
                    <br />
                    1. <strong>PREPARE (H):</strong> <MathFormula tex="|0\rangle|\psi\rangle \mapsto \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)|\psi\rangle" />
                    <br />
                    2. <strong>SELECT:</strong> Apply <MathFormula tex="X" /> if anc=0, <MathFormula tex="Z" /> if anc=1
                    <br />
                    3. <strong>PREPARE† (H):</strong> Recombine branches onto <MathFormula tex="|0\rangle" />:
                    <br />
                    <MathFormula tex="\frac{1}{2}|0\rangle(X+Z)|\psi\rangle + \frac{1}{2}|1\rangle(X-Z)|\psi\rangle" />
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Plug In |ψ⟩ = |0⟩ to Verify!">
                  Since <MathFormula tex="X|0\rangle = |1\rangle" /> and <MathFormula tex="Z|0\rangle = |0\rangle" />,
                  measuring the ancilla as <code>0</code> projects the data qubit onto{' '}
                  <MathFormula tex="\frac{1}{2}(|0\rangle + |1\rangle) = \frac{1}{\sqrt{2}}|+\rangle" /> (which occurs
                  with probability <MathFormula tex="\| \frac{1}{\sqrt{2}}|+\rangle \|^2 = 50\%" />!). Dividing by the{' '}
                  <strong>1-norm</strong> <MathFormula tex="\alpha = \sum |\alpha_j|" /> guarantees every output has norm{' '}
                  <MathFormula tex="\le 1" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This tiny 2-qubit trick is the exact foundation of <strong>LCU</strong>, <strong>block-encoding</strong>,
                and <strong>QSVT</strong>! Classical linear algebra takes matrix addition <MathFormula tex="A + B" /> for
                granted; quantum hardware only provides matrix multiplication. Adding a single helper (ancilla) qubit in
                superposition creates parallel branches—applying <MathFormula tex="U_0" /> on branch{' '}
                <MathFormula tex="|0\rangle" /> and <MathFormula tex="U_1" /> on branch <MathFormula tex="|1\rangle" />—so
                a final Hadamard (or <MathFormula tex="\mathrm{PREPARE}^\dagger" />) literally <em>adds</em> the two
                operators inside the <MathFormula tex="|0\rangle" /> post-selected subspace!
              </p>
              <p>
                Next, slide 2 scales this identical 3-step template (<code>PREPARE → SELECT → PREPARE†</code>) to
                arbitrary weighted sums <MathFormula tex="H = \sum_j \alpha_j U_j" />.
              </p>
            </>
          ),
          terms: ['Linear Combination of Unitaries (LCU)', 'PREPARE / SELECT Oracles'],
        },
        {
          id: 'lcu-prepare-select-mechanics',
          title: 'Linear Combination of Unitaries (LCU): PREPARE & SELECT Internals',
          subtitle: 'How ancilla interference turns a weighted sum of Pauli strings H = Σ αⱼ Uⱼ into an exact sub-normalized operator',
          tag: 'Mechanism · LCU Block Encoding',
          fragments: 1,
          takeaway:
            'PREPARE encodes coefficient weights √(αⱼ/α) into an ancilla register, SELECT applies controlled-Uⱼ onto data, and PREPARE† leaves (H/α)|ψ⟩ whenever the ancilla returns to |0^a⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LcuSelectPrepareSvg />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Algebraic Trace: LCU Implementing H = α₀U₀ + α₁U₁ (with α₀, α₁ > 0, α = α₀ + α₁)"
                  columns={['Circuit Stage', 'Joint Ancilla ⊗ Data State', 'Physical Role']}
                  steps={[
                    {
                      label: '1. Initial Register',
                      status: 'normal',
                      summary: 'Start with a-qubit index ancilla in |0^a⟩ and arbitrary data state |ψ⟩.',
                      state: {
                        'Joint State': '|0⟩ ⊗ |ψ⟩',
                        'Sub-normalization α': 'α = Σ |αⱼ| (1-norm)',
                      },
                    },
                    {
                      label: '2. PREPARE on Ancilla',
                      status: 'normal',
                      summary: 'Map |0⟩ → √(α₀/α)|0⟩ + √(α₁/α)|1⟩ (absorbing signs into Uⱼ if αⱼ < 0).',
                      state: {
                        'Joint State': '(√(α₀/α)|0⟩ + √(α₁/α)|1⟩) ⊗ |ψ⟩',
                        'Sub-normalization α': 'Amplitudes encode √(αⱼ/α)',
                      },
                    },
                    {
                      label: '3. Controlled-SELECT',
                      status: 'normal',
                      summary: 'Apply U₀ when ancilla is |0⟩ and U₁ when ancilla is |1⟩.',
                      state: {
                        'Joint State': '√(α₀/α)|0⟩⊗U₀|ψ⟩ + √(α₁/α)|1⟩⊗U₁|ψ⟩',
                        'Sub-normalization α': 'Entangles index j with Uⱼ|ψ⟩',
                      },
                    },
                    {
                      label: '4. PREPARE† Projection',
                      status: 'ok',
                      summary: 'Because ⟨0|PREPARE† = ∑ √(αⱼ/α)⟨j|, projecting ancilla onto |0⟩ sums terms linearly!',
                      state: {
                        'Joint State': '|0⟩ ⊗ (H/α)|ψ⟩ + |⊥⟩_garbage',
                        'Success Prob': '‖(H/α)|ψ⟩‖² (amplified via Oblivious AA)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the key breakthrough of <strong>LCU</strong> (Childs &amp; Wiebe, 2012; Berry et al., 2015):
                quantum gates must be unitary, yet we can still apply a <em>non-unitary</em> sum{' '}
                <MathFormula tex="H = \sum_j \alpha_j U_j" /> by embedding <MathFormula tex="H/\alpha" /> inside the{' '}
                <MathFormula tex="|0^a\rangle\langle 0^a|" /> corner of a larger unitary!
              </p>
              <p>
                By expanding each short time slice{' '}
                <MathFormula tex="e^{-iH\Delta t} \approx \sum_{k=0}^K \frac{(-i\Delta t)^k}{k!} H^k" /> as an LCU
                truncated Taylor series of degree <MathFormula tex="K = O(\frac{\log(1/\epsilon)}{\log\log(1/\epsilon)})" />,
                Berry et al. achieved exponentially better precision scaling <MathFormula tex="\tilde{O}(\alpha t \frac{\log(\alpha t/\epsilon)}{\log\log(\alpha t/\epsilon)})" />{' '}
                than any Trotter–Suzuki product formula!
              </p>
            </>
          ),
          terms: ['Linear Combination of Unitaries (LCU)', 'PREPARE / SELECT Oracles'],
          references: [
            {
              label: 'Simulating Hamiltonian dynamics with a truncated Taylor series',
              authors: 'Berry, D. W., Childs, A. M., Cleve, R., Kothari, R., & Somma, R. D.',
              venue: 'Physical Review Letters, 114(9), 090502',
              year: 2015,
            },
          ],
        },
        {
          id: 'qubitization-optimal-query-complexity',
          title: 'Qubitization: Optimal O(αt + log(1/ε)/loglog(1/ε)) Simulation',
          subtitle: 'Decomposing an LCU walk operator into decoupled 2D SU(2) eigen-subspaces to hit the additive quantum lower bound',
          tag: 'Mechanism · Optimal Query Bound',
          fragments: 1,
          takeaway:
            'Qubitization interleaves SELECT with ancilla reflections to map every eigenstate |λ_k⟩ into an invariant 2D qubit subspace rotating by θ_k = arccos(λ_k/α), reaching the additive O(αt + log(1/ε)/loglog(1/ε)) lower bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title">Low &amp; Chuang (2019) Qubitization Walk Operator</div>
                <MathFormula
                  display
                  tex="W = (2|G\rangle\langle G| - I)\cdot \mathrm{SELECT} \;\implies\; W \text{ decomposes into } 2\times 2 \text{ rotations } \exp\!\big(\pm i\arccos(\lambda_k/\alpha)\,Y_k\big)"
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="|G\rangle = \mathrm{PREPARE}|0^a\rangle" />. On each eigenstate{' '}
                  <MathFormula tex="|\lambda_k\rangle" />, <MathFormula tex="W" /> acts strictly inside a 2D{' '}
                  <MathFormula tex="\mathrm{SU}(2)" /> "qubit" plane spanned by{' '}
                  <MathFormula tex="|G\rangle|\lambda_k\rangle" /> and an orthogonal partner—allowing direct phase
                  synthesis without Taylor-series post-selection failure!
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Query Scaling Comparison for Hamiltonian Simulation (α = 10, t = 25, ε = 10⁻⁶)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Qubitization / QSVT (Optimal)',
                      sublabel: 'Additive O(αt + log(1/ε)/loglog(1/ε))',
                      value: 260,
                      displayValue: '~260 queries',
                      tone: 'ok',
                    },
                    {
                      label: 'Truncated Taylor LCU',
                      sublabel: 'Multiplicative O(αt · log(αt/ε) / loglog)',
                      value: 1800,
                      displayValue: '~1,800 queries',
                      tone: 'accent',
                    },
                    {
                      label: '2nd-Order Suzuki Trotter',
                      sublabel: 'Polynomial O(t^{3/2} / √ε)',
                      value: 125000,
                      displayValue: '~1.25 × 10⁵ steps',
                      tone: 'warn',
                    },
                    {
                      label: '1st-Order Lie–Trotter',
                      sublabel: 'Quadratic-in-t, linear-in-1/ε O(t² / ε)',
                      value: 625000000,
                      displayValue: '~6.25 × 10⁸ steps',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Log₁₀ scale. By the no-fast-forwarding theorem, Ω(αt) is an unbreakable lower bound for generic Hamiltonians, and Ω(log(1/ε)/loglog(1/ε)) is required for precision—Qubitization matches BOTH additively!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Qubitization</strong> (Low &amp; Chuang, <em>Quantum</em> 2019) is provably optimal in
                the black-box query model:
              </p>
              <ul>
                <li>
                  <strong>No-Fast-Forwarding Theorem (Berry et al., 2007):</strong> Generic sparse Hamiltonians require{' '}
                  <MathFormula tex="\Omega(\alpha t)" /> queries—you cannot skip past linear time evolution in general.
                </li>
                <li>
                  <strong>Additive Error Term:</strong> Splitting time dependence <MathFormula tex="\alpha t" /> from
                  precision <MathFormula tex="\frac{\log(1/\epsilon)}{\log\log(1/\epsilon)}" /> saves an order of
                  magnitude in FTQC <code>Toffoli</code>/<code>T</code>-gate counts over Taylor LCU and many orders over
                  Trotter!
                </li>
              </ul>
            </>
          ),
          terms: ['Qubitization', 'Query Complexity Lower Bound'],
          references: [
            {
              label: 'Hamiltonian Simulation by Qubitization',
              authors: 'Low, G. H. & Chuang, I. L.',
              venue: 'Quantum, 3, 163',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-lcu-vs-qubitization',
          title: 'Diagnostic Check: LCU Sub-Normalization & Optimal Qubitization',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'LCU embeds H/α into an ancilla block via PREPARE/SELECT, while Qubitization maps each eigenstate into a 2D SU(2) rotation to reach optimal additive O(αt + log(1/ε)/loglog(1/ε)) complexity.',
          visual: (
            <CheckQuestion
              scenario="A quantum chemist compares simulation methods for a large molecular Hamiltonian H = Σ αⱼ Pⱼ (1-norm α = Σ|αⱼ|) for target evolution time t and precision ε = 10⁻⁷."
              prompt="Why does Qubitization outperform both 1st-order Trotter and truncated-Taylor LCU at high precision ε = 10⁻⁷?"
              options={[
                {
                  id: 'a',
                  label: 'Qubitization completely eliminates the linear time dependence αt, running in O(log t) queries',
                  detail: 'Violates the No-Fast-Forwarding Theorem: generic Hamiltonian simulation still requires Ω(αt) queries.',
                },
                {
                  id: 'b',
                  label: 'Qubitization avoids all ancilla qubits and implements non-unitary operators without sub-normalization',
                  detail: 'Qubitization still uses block-encoding ancillas with 1-norm sub-normalization α.',
                },
                {
                  id: 'c',
                  label: '1st-order Trotter achieves additive O(t + log(1/ε)) scaling once Pauli strings are sorted',
                  detail: '1st-order Trotter scales polynomially as O(t²/ε), blowing up at ε = 10⁻⁷.',
                },
                {
                  id: 'd',
                  label: 'Qubitization turns the block-encoding into 2D SU(2) eigen-rotations, achieving additive O(αt + log(1/ε)/loglog(1/ε)) queries rather than multiplicative O(αt·log) or O(t²/ε)',
                  detail: 'Correct: Qubitization decouples time αt and precision log(1/ε)/loglog(1/ε) additively, matching both information-theoretic lower bounds.',
                },
              ]}
              correctId="d"
              explanation="Trotter scales polynomially in 1/ε (O(t²/ε) at 1st order), while truncated-Taylor LCU multiplies αt by O(log(αt/ε)/loglog). Qubitization transforms the LCU walk operator W = (2|G⟩⟨G|−I)·SELECT into 2×2 SU(2) rotations of angle ±arccos(λ_k/α), enabling additive O(αt + log(1/ε)/loglog(1/ε)) query complexity—provably optimal."
            />
          ),
          notes: (
            <>
              <p>
                Keep the exact intuition crisp: Trotter formulas scale polynomially in <MathFormula tex="1/\epsilon" />{' '}
                (so demanding <MathFormula tex="\epsilon = 10^{-7}" /> multiplies slice counts massively), and
                truncated-Taylor LCU still multiplies time <MathFormula tex="\alpha t" /> by{' '}
                <MathFormula tex="\log(\alpha t/\epsilon)" />.
              </p>
              <p>
                <strong>Qubitization</strong> improves both by transforming the LCU walk operator{' '}
                <MathFormula tex="W" /> into decoupled <MathFormula tex="2\times 2" /> <MathFormula tex="\mathrm{SU}(2)" />{' '}
                eigen-rotations of angle <MathFormula tex="\pm\arccos(\lambda_k/\alpha)" />, cleanly separating time
                and precision additively as <MathFormula tex="O(\alpha t + \log(1/\epsilon)/\log\log(1/\epsilon))" />.
                In Topic 5.2, we generalize those 2D subspaces to arbitrary rectangular matrices via{' '}
                <strong>Quantum Singular Value Transformation (QSVT)</strong>!
              </p>
            </>
          ),
          terms: ['Qubitization', 'Linear Combination of Unitaries (LCU)', 'Query Complexity Lower Bound'],
        },
      ],
    },
  ],
};
