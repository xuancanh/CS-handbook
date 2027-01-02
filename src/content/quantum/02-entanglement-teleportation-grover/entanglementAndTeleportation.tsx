import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TensorProductHilbertSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of classical 2-bit independent state space versus 2-qubit 4-dimensional tensor product Hilbert space with product states and entangled Bell states"
    >
      {/* Left box: Classical & Product States */}
      <rect x="14" y="10" width="384" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Product State (Separable: |ψ_A⟩ ⊗ |ψ_B⟩)
      </text>
      <text x="30" y="51" fontSize="10.2" fill="var(--text-muted)">
        2 independent quantum bits (qubits): 2 + 2 = 4 local parameters
      </text>

      <rect x="30" y="68" width="160" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="110" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ_A⟩ = α₀|0⟩ + α₁|1⟩
      </text>
      <text x="110" y="110" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Qubit A state vector
      </text>

      <text x="206" y="101" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ⊗
      </text>

      <rect x="222" y="68" width="160" height="58" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="302" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ_B⟩ = β₀|0⟩ + β₁|1⟩
      </text>
      <text x="302" y="110" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Qubit B state vector
      </text>

      <rect x="30" y="142" width="352" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="164" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α₀β₀|00⟩ + α₀β₁|01⟩ + α₁β₀|10⟩ + α₁β₁|11⟩
      </text>
      <text x="206" y="183" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Factorizes cleanly: measuring A leaves B’s amplitudes untouched
      </text>

      {/* Right box: Entangled Hilbert Space */}
      <rect x="422" y="10" width="384" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Entangled State in ℂ² ⊗ ℂ² = ℂ⁴
      </text>
      <text x="614" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        2ⁿ complex amplitudes — non-factorizable
      </text>

      <rect x="438" y="68" width="352" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="614" y="91" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |Φ⁺⟩ = (1/√2)|00⟩ + 0|01⟩ + 0|10⟩ + (1/√2)|11⟩
      </text>
      <text x="614" y="111" textAnchor="middle" fontSize="9.8" fill="var(--purple)" fontWeight="600">
        Bell State: cannot write as |ψ_A⟩ ⊗ |ψ_B⟩ for ANY α, β!
      </text>

      <rect x="438" y="142" width="352" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Proof of Non-Separability: α₀β₁ = 0 ∧ α₁β₀ = 0
      </text>
      <text x="614" y="183" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Forces either α₀β₀ = 0 or α₁β₁ = 0 — contradicting 1/√2 ≠ 0!
      </text>
    </svg>
  );
}

function TeleportationVsSuperdenseSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Resource duality comparing Quantum Teleportation using 1 Bell pair and 2 classical bits to send 1 qubit versus Superdense Coding using 1 Bell pair and 1 qubit to send 2 classical bits"
    >
      <defs>
        <marker id="tel-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tel-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left Card: Quantum Teleportation */}
      <rect x="14" y="10" width="384" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Quantum Teleportation (1 EPR + 2 cbits → 1 qubit)
      </text>
      <text x="30" y="51" fontSize="10" fill="var(--text-muted)">
        Transfers unknown |ψ⟩ without physically moving a particle
      </text>

      <rect x="30" y="72" width="110" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="85" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Alice (|ψ⟩, A)
      </text>
      <text x="85" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        CNOT + H + Meas
      </text>

      <line x1="144" y1="101" x2="254" y2="101" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#tel-arr-blue)" />
      <rect x="156" y="78" width="88" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="200" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2 cbits (m₀m₁)
      </text>

      <rect x="260" y="72" width="122" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="321" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Bob (B → |ψ⟩)
      </text>
      <text x="321" y="114" textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="600">
        Applies X^m₁ Z^m₀
      </text>

      <rect x="30" y="148" width="352" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="167" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        No Faster-Than-Light (FTL) signaling!
      </text>
      <text x="206" y="183" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Until cbits m₀m₁ arrive at c, Bob’s qubit is maximally mixed (I/2)
      </text>

      {/* Right Card: Superdense Coding */}
      <rect x="422" y="10" width="384" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        2. Superdense Coding (1 EPR + 1 qubit → 2 cbits)
      </text>
      <text x="438" y="51" fontSize="9.4" fill="var(--text-muted)">
        Dual: 1 qubit + 1 Bell pair carries 2 classical bits
      </text>

      <rect x="438" y="72" width="116" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="496" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Alice (bits b₀b₁)
      </text>
      <text x="496" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Applies Z^b₀ X^b₁
      </text>

      <line x1="558" y1="101" x2="664" y2="101" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#tel-arr-purple)" />
      <rect x="570" y="78" width="84" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1 qubit (A)
      </text>

      <rect x="670" y="72" width="120" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="730" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Bob (Bell Meas)
      </text>
      <text x="730" y="114" textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="600">
        Recovers b₀b₁!
      </text>

      <rect x="438" y="148" width="352" height="46" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="614" y="167" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Holevo Bound Bypassed Only via Pre-Shared Entanglement
      </text>
      <text x="614" y="183" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1 unentangled qubit ≤ 1 bit; Bell pair adds 4 ortho states
      </text>
    </svg>
  );
}

const TELEPORT_SIM_PYTHON = `import numpy as np

# Unknown single-qubit state |psi> = alpha|0> + beta|1>
alpha, beta = np.sqrt(0.2), np.sqrt(0.8) * 1j

# 4 Bell measurement branches (m0, m1) each occur with probability 1/4:
# Bob's post-measurement unnormalized state before Pauli correction is Z^m0 X^m1 |psi>
psi = np.array([alpha, beta])
X = np.array([[0, 1], [1, 0]])
Z = np.array([[1, 0], [0, -1]])

branches = {
    "00": psi,
    "01": X @ psi,
    "10": Z @ psi,
    "11": Z @ (X @ psi),
}

# Before Alice's 2 classical bits arrive, Bob's state is the statistical mixture:
rho_bob = sum(0.25 * np.outer(s, s.conj()) for s in branches.values())

print("Bob reduced density matrix rho_B:\\n", np.round(rho_bob, 4))
# Output: [[0.5, 0.0], [0.0, 0.5]] == 0.5 * I  (ZERO dependence on alpha, beta!)`;

export const entanglementAndTeleportationTopic: Topic = {
  id: 'entanglement-teleportation',
  number: '3.1',
  title: 'Tensor Products, Bell States, No-Cloning & Teleportation',
  summary:
    'Scale from single quantum bits (qubits) to 2^n-dimensional tensor product spaces, generate maximally entangled Bell pairs, prove the No-Cloning Theorem, and execute Quantum Teleportation without Faster-Than-Light signaling.',
  status: 'ready',
  sections: [
    {
      id: 'tensor-products-bell-no-cloning',
      number: '3.1.1',
      title: 'Tensor Products, Separability, Bell States & No-Cloning',
      depth: 'concept',
      summary:
        'Compose multi-qubit Hilbert spaces via the Kronecker tensor product, distinguish separable product states from maximally entangled Bell states, and prove why unknown quantum states cannot be cloned.',
      prerequisites: ['Chapter 2 (quantum-01-qubits): Dirac ket vectors, Born rule, Hadamard and Pauli gates'],
      terms: ['Tensor Product', 'Separable State', 'Entanglement', 'Bell State', 'Controlled-NOT (CNOT)', 'No-Cloning Theorem'],
      slides: [
        {
          id: 'tensor-products-composite-hilbert-space',
          title: 'Composite Hilbert Spaces: Tensor Products & Entanglement',
          subtitle: 'Why n quantum bits (qubits) inhabit a 2ⁿ-dimensional space rather than 2n',
          tag: 'Concept · Tensor Product Space',
          fragments: 2,
          takeaway:
            'Combining two qubits forms the 4D tensor product space ℂ² ⊗ ℂ²; most vectors in this composite space are entangled and cannot be factored into |ψ_A⟩ ⊗ |ψ_B⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TensorProductHilbertSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Kronecker Product Rule</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For two independent single-qubit states <MathFormula tex="|\psi_A\rangle" /> and{' '}
                      <MathFormula tex="|\psi_B\rangle" />, the joint vector multiplies every amplitude pair:{' '}
                      <MathFormula tex="|\psi_A\rangle \otimes |\psi_B\rangle = [\alpha_0\beta_0,\, \alpha_0\beta_1,\, \alpha_1\beta_0,\, \alpha_1\beta_1]^T" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Non-Separability = Entanglement
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)" />, neither qubit
                      possesses its own individual pure state vector—the 2-qubit system has a single joint state with
                      perfectly correlated outcomes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classical <code>n</code>-bit registers have <code>2^n</code> discrete configurations, yet at any instant the
                register holds just one string requiring <code>n</code> bits to specify. By contrast, a quantum register
                of <code>n</code> quantum bits (<code>qubits</code>) holds a unit vector of{' '}
                <MathFormula tex="2^n" /> complex amplitudes: for <code>n = 300</code> qubits,{' '}
                <MathFormula tex="2^{300} \approx 2 \times 10^{90}" /> exceeds the number of atoms in the observable
                universe.
              </p>
              <Callout kind="invariant" title="Product vs. Entangled Submanifold">
                Product states form a thin <code>2n</code>-parameter manifold inside the full{' '}
                <MathFormula tex="2^n" />-dimensional Hilbert space. Entanglement is the generic property of multi-qubit
                states outside that factorizable manifold.
              </Callout>
            </>
          ),
          terms: ['Tensor Product', 'Separable State', 'Entanglement'],
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Ch. 2)',
              authors: 'Nielsen, M. A. & Chuang, I. L.',
              venue: 'Cambridge University Press (10th Anniversary Edition)',
              year: 2010,
            },
            {
              label: 'Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?',
              authors: 'Einstein, A., Podolsky, B., & Rosen, N.',
              venue: 'Physical Review, 47(10), pp. 777–780',
              year: 1935,
            },
          ],
        },
        {
          id: 'bell-states-circuit-and-correlations',
          title: 'Generating Bell States via Hadamard + Controlled-NOT (CNOT)',
          subtitle: 'Step-by-step trace from |00⟩ to the maximally entangled EPR pair |Φ⁺⟩',
          tag: 'Mechanism · Bell Basis',
          fragments: 0,
          takeaway:
            'Applying H ⊗ I followed by Controlled-NOT (CNOT) maps the 4 computational basis states |00⟩, |01⟩, |10⟩, |11⟩ into the 4 orthonormal Bell States.',
          visual: (
            <StateTrace
              title="Entangling Circuit Trace: (H ⊗ I) followed by Controlled-NOT (CNOT) on |00⟩"
              columns={['Register / Quantity', 'State / Value', 'Transition']}
              steps={[
                {
                  label: 'Init |00⟩',
                  summary: 'Both qubits start in the separable ground state |0⟩ ⊗ |0⟩.',
                  state: {
                    'Joint State |q₀q₁⟩': '1·|00⟩ + 0·|01⟩ + 0·|10⟩ + 0·|11⟩',
                    'Factorizable?': 'Yes (|0⟩ ⊗ |0⟩)',
                    'P(q₀=0), P(q₁=0)': '100%, 100%',
                  },
                },
                {
                  label: 'Apply H ⊗ I',
                  summary: 'Hadamard gate H puts control qubit q₀ into equal superposition |+⟩ = (|0⟩+|1⟩)/√2.',
                  state: {
                    'Joint State |q₀q₁⟩': '(1/√2)|00⟩ + (1/√2)|10⟩',
                    'Factorizable?': 'Yes (|+⟩ ⊗ |0⟩)',
                    'P(q₀=0), P(q₁=0)': '50%, 100%',
                  },
                },
                {
                  label: 'Apply CNOT(q₀ → q₁)',
                  summary: 'Controlled-NOT flips target q₁ if and only if control q₀ is |1⟩, locking |10⟩ → |11⟩.',
                  status: 'ok',
                  state: {
                    'Joint State |q₀q₁⟩': '|Φ⁺⟩ = (1/√2)|00⟩ + (1/√2)|11⟩',
                    'Factorizable?': 'NO — Maximally Entangled Bell State',
                    'P(q₀=0), P(q₁=0)': '50%, 50% (marginals maximally random)',
                  },
                },
                {
                  label: 'Measure q₀ = 1',
                  summary: 'Observing q₀ = 1 projects the joint state onto |11⟩, forcing q₁ = 1 with probability 1.',
                  state: {
                    'Joint State |q₀q₁⟩': '|11⟩ (collapsed)',
                    'Factorizable?': 'Yes (|1⟩ ⊗ |1⟩ post-measurement)',
                    'P(q₀=0), P(q₁=0)': '0%, 0% (outcome 11 guaranteed)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Running <code>CNOT(q₀ → q₁) · (H ⊗ I)</code> on all four computational basis inputs produces the complete
                orthonormal <strong>Bell Basis</strong>:
              </p>
              <ul>
                <li>
                  <MathFormula tex="|00\rangle \mapsto |\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}" />
                </li>
                <li>
                  <MathFormula tex="|10\rangle \mapsto |\Phi^-\rangle = \frac{|00\rangle - |11\rangle}{\sqrt{2}}" />
                </li>
                <li>
                  <MathFormula tex="|01\rangle \mapsto |\Psi^+\rangle = \frac{|01\rangle + |10\rangle}{\sqrt{2}}" />
                </li>
                <li>
                  <MathFormula tex="|11\rangle \mapsto |\Psi^-\rangle = \frac{|01\rangle - |10\rangle}{\sqrt{2}}" />
                </li>
              </ul>
              <p>
                Notice the subtle trap: before anyone tells Bob what Alice measured, Bob’s local marginal statistics for{' '}
                <MathFormula tex="q_1" /> remain 50% <code>|0⟩</code> and 50% <code>|1⟩</code>. Entanglement creates{' '}
                <em>joint correlation</em>, never controllable local probability changes!
              </p>
            </>
          ),
          terms: ['Bell State', 'Controlled-NOT (CNOT)'],
          references: [
            {
              label: 'On the Einstein Podolsky Rosen Paradox',
              authors: 'Bell, J. S.',
              venue: 'Physics Physique Fizika, 1(3), pp. 195–200',
              year: 1964,
            },
          ],
        },
        {
          id: 'no-cloning-theorem-proof',
          title: 'The No-Cloning Theorem: Why Arbitrary Qubits Cannot Be Copied',
          subtitle: 'Linearity of unitary quantum gates forbids a universal copier U(|ψ⟩|0⟩) = |ψ⟩|ψ⟩',
          tag: 'Internals · Linearity Proof',
          fragments: 0,
          takeaway:
            'A unitary gate can copy orthogonal basis states (CNOT copies |0⟩ and |1⟩), but linearity makes copying an arbitrary superposition |ψ⟩ mathematically impossible.',
          visual: (
            <Derivation
              title="Proof of the No-Cloning Theorem (Wootters & Zurek, 1982)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Assume a Universal Cloning Unitary U Exists',
                  tex: 'U(|\\psi\\rangle \\otimes |0\\rangle) = |\\psi\\rangle \\otimes |\\psi\\rangle \\quad \\forall\\, |\\psi\\rangle \\in \\mathbb{C}^2',
                  note: 'In particular, U must copy the computational basis states |0⟩ and |1⟩: U|00⟩ = |00⟩ and U|10⟩ = |11⟩.',
                },
                {
                  label: 'Step 2 — Apply U to Superposition |ψ⟩ = α|0⟩ + β|1⟩ by Linearity',
                  tex: 'U\\big((\\alpha|0\\rangle + \\beta|1\\rangle)|0\\rangle\\big) = \\alpha\\,U|00\\rangle + \\beta\\,U|10\\rangle = \\alpha|00\\rangle + \\beta|11\\rangle',
                  note: 'Every quantum gate U is linear—there are no |01⟩ or |10⟩ cross-terms in the entangled output.',
                },
                {
                  label: 'Step 3 — Expand the Desired Cloned Tensor Product |ψ⟩ ⊗ |ψ⟩',
                  tex: '|\\psi\\rangle \\otimes |\\psi\\rangle = \\alpha^2|00\\rangle + \\alpha\\beta|01\\rangle + \\alpha\\beta|10\\rangle + \\beta^2|11\\rangle',
                  note: 'Compare coefficients of |01⟩ and |10⟩ with Step 2: equality requires αβ = 0!',
                },
                {
                  label: 'Step 4 — Contradiction for Any Superposition (α ≠ 0 and β ≠ 0)',
                  tex: '\\alpha\\beta = 0 \\implies |\\psi\\rangle \\in \\{|0\\rangle, |1\\rangle\\} \\quad \\text{(no general cloner exists)}',
                  note: 'Or equivalently via inner products: ⟨φ|ψ⟩ = ⟨φ|ψ⟩² forces ⟨φ|ψ⟩ ∈ {0, 1}, so only mutually orthogonal states can be cloned.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Engineers coming from classical systems often ask: <em>"Why not just fan-out wires or run ECC replication
                like RAID?"</em> In classical digital logic, fanning out a wire copies <code>0</code> to <code>00</code>{' '}
                and <code>1</code> to <code>11</code>. When you attempt that exact circuit on a qubit using{' '}
                <code>CNOT(|ψ⟩|0⟩)</code>, you do <strong>not</strong> get two independent copies of{' '}
                <MathFormula tex="|\psi\rangle" />—you get the entangled state{' '}
                <MathFormula tex="\alpha|00\rangle + \beta|11\rangle" />!
              </p>
              <Callout kind="pitfall" title="Quantum Error Correction Without Cloning">
                Because unknown states cannot be cloned, Quantum Error Correction cannot duplicate qubits directly.
                Instead, it spreads one logical state across an entangled multi-qubit subspace (e.g.,{' '}
                <MathFormula tex="\alpha|000\rangle + \beta|111\rangle" />) and measures parity syndromes without
                collapsing <MathFormula tex="\alpha" /> or <MathFormula tex="\beta" />.
              </Callout>
            </>
          ),
          terms: ['No-Cloning Theorem'],
          references: [
            {
              label: 'A Single Quantum Cannot Be Cloned',
              authors: 'Wootters, W. K. & Zurek, W. H.',
              venue: 'Nature, 299, pp. 802–803',
              year: 1982,
            },
          ],
        },
        {
          id: 'check-bell-no-cloning',
          title: 'Diagnostic Check: Entanglement vs. Quantum Cloning',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'CNOT(|ψ⟩|0⟩) produces an entangled Bell-like superposition α|00⟩ + β|11⟩ rather than a separable clone |ψ⟩ ⊗ |ψ⟩.',
          visual: (
            <CheckQuestion
              scenario="An engineer prepares qubit A in |+⟩ = (|0⟩ + |1⟩)/√2 and qubit B in |0⟩, then applies Controlled-NOT (CNOT) with A as control and B as target."
              prompt="What 2-qubit state emerges, and did the circuit successfully clone |+⟩ onto qubit B?"
              options={[
                {
                  id: 'a',
                  label: 'It outputs |+⟩ ⊗ |+⟩, successfully cloning |+⟩ because |+⟩ is a known basis state',
                  detail: 'CNOT duplicates any state created by a single Hadamard gate.',
                },
                {
                  id: 'b',
                  label: 'It outputs the Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 — entanglement, NOT cloning',
                  detail: 'Cross-terms |01⟩ and |10⟩ are absent, so neither qubit holds |+⟩ independently.',
                },
                {
                  id: 'c',
                  label: 'It outputs (|00⟩ - |11⟩)/√2 and collapses qubit A to |0⟩ deterministically',
                  detail: 'Target |0⟩ forces a relative minus phase onto the control qubit.',
                },
                {
                  id: 'd',
                  label: 'It fails unitarity because CNOT is forbidden when control is in superposition',
                  detail: 'Controlled gates only accept classical |0⟩ or |1⟩ inputs.',
                },
              ]}
              correctId="b"
              explanation="By linearity, CNOT((|0⟩ + |1⟩)|0⟩/√2) = (CNOT|00⟩ + CNOT|10⟩)/√2 = (|00⟩ + |11⟩)/√2 = |Φ⁺⟩. A true clone |+⟩ ⊗ |+⟩ would equal (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2, which has non-zero |01⟩ and |10⟩ amplitudes."
            />
          ),
          notes: (
            <p>
              To clone <MathFormula tex="|+\rangle" />, you would need a different fixed unitary tuned specifically to the
              orthogonal pair <MathFormula tex="\{|+\rangle, |-\rangle\}" /> (for instance, Hadamard-rotated CNOT),
              which would then fail on <MathFormula tex="|0\rangle" /> and <MathFormula tex="|1\rangle" />!
            </p>
          ),
        },
      ],
    },
    {
      id: 'teleportation-superdense-no-ftl',
      number: '3.1.2',
      title: 'Quantum Teleportation, Superdense Coding & No-FTL Signaling',
      depth: 'mechanism',
      summary:
        'Teleport an unknown qubit using 1 pre-shared Einstein–Podolsky–Rosen (EPR) Bell pair plus 2 classical bits, invert the duality into Superdense Coding, and prove why Faster-Than-Light (FTL) signaling remains impossible.',
      prerequisites: ['Section 3.1.1 (Bell States & No-Cloning Theorem)'],
      terms: ['Quantum Teleportation', 'Superdense Coding', 'Einstein–Podolsky–Rosen (EPR) Pair', 'Faster-Than-Light (FTL) Signaling', 'Reduced Density Matrix'],
      slides: [
        {
          id: 'quantum-teleportation-protocol',
          title: 'Quantum Teleportation Protocol: Entanglement + 2 Classical Bits',
          subtitle: 'Transferring an unknown quantum state |ψ⟩ across space while destroying the original copy',
          tag: 'Mechanism · Teleportation Sequence',
          fragments: 0,
          takeaway:
            'Quantum Teleportation consumes 1 shared Einstein–Podolsky–Rosen (EPR) Bell pair and 2 classical bits (m₀, m₁) so Bob applies Z^m₀ X^m₁ to reconstruct |ψ⟩ without violating No-Cloning or causality.',
          visual: (
            <SequenceDiagram
              title="Quantum Teleportation Protocol (Bennett et al., 1993)"
              actors={[
                { id: 'epr', label: 'EPR Source', sublabel: 'Creates |Φ⁺⟩_AB' },
                { id: 'alice', label: 'Alice', sublabel: 'Holds |ψ⟩_Q & qubit A' },
                { id: 'bob', label: 'Bob', sublabel: 'Holds qubit B' },
              ]}
              steps={[
                {
                  from: 'epr',
                  to: 'alice',
                  label: 'Distribute entangled half A of |Φ⁺⟩_AB',
                  detail: 'An Einstein–Podolsky–Rosen (EPR) source prepares |Φ⁺⟩_AB = (|00⟩+|11⟩)/√2 and sends qubit A to Alice while qubit B goes to Bob.',
                  cost: '0 cbits',
                },
                {
                  from: 'epr',
                  to: 'bob',
                  label: 'Distribute entangled half B of |Φ⁺⟩_AB',
                  detail: 'Alice holds unknown payload |ψ⟩_Q = α|0⟩ + β|1⟩ alongside A; Bob holds B far away.',
                  cost: '1 EPR pair',
                },
                {
                  from: 'alice',
                  to: 'alice',
                  label: 'Bell-basis uncompute: CNOT(Q → A), then H(Q)',
                  detail: 'Alice entangles payload Q with A and rotates Q into Hadamard basis, rewriting the 3-qubit state into 4 equal-weight Bell branches.',
                  cost: '2 local gates',
                },
                {
                  from: 'alice',
                  to: 'alice',
                  label: 'Measure Q → m₀ and A → m₁ (collapses Alice)',
                  detail: 'Alice’s measurement destroys her copy of |ψ⟩ (preserving No-Cloning!) and projects Bob’s B onto Z^m₀ X^m₁ |ψ⟩.',
                  cost: '2 measurements',
                },
                {
                  from: 'alice',
                  to: 'bob',
                  label: 'Send classical bits (m₀, m₁) over classical link (≤ c)',
                  detail: 'Bob waits for Alice’s 2 classical bits—so NO Faster-Than-Light (FTL) information arrives before the classical message!',
                  cost: '2 classical bits',
                  kind: 'return',
                },
                {
                  from: 'bob',
                  to: 'bob',
                  label: 'Apply Pauli correction X^m₁ then Z^m₀ on B → |ψ⟩',
                  detail: 'If m₁=1 Bob applies bit-flip X; if m₀=1 Bob applies phase-flip Z. Bob’s qubit B now equals α|0⟩ + β|1⟩ identically.',
                  cost: '≤ 2 Pauli gates',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the exact ordering of Bob’s recovery gates: Alice’s Bell decomposition places{' '}
                <MathFormula tex="X^{m_1} Z^{m_0} |\psi\rangle" /> on Bob’s qubit, so to undo them Bob applies{' '}
                <MathFormula tex="Z^{m_0} X^{m_1}" /> (first <MathFormula tex="X^{m_1}" />, then{' '}
                <MathFormula tex="Z^{m_0}" />).
              </p>
              <p>
                Crucially, Alice learns <em>nothing</em> about <MathFormula tex="\alpha" /> or <MathFormula tex="\beta" />{' '}
                from her measurement outcomes <MathFormula tex="(m_0, m_1)" />: each of the four outcomes{' '}
                <code>00, 01, 10, 11</code> occurs with exact probability <code>1/4</code> regardless of{' '}
                <MathFormula tex="|\psi\rangle" />!
              </p>
            </>
          ),
          terms: ['Quantum Teleportation', 'Einstein–Podolsky–Rosen (EPR) Pair'],
          references: [
            {
              label: 'Teleporting an Unknown Quantum State via Dual Classical and Einstein-Podolsky-Rosen Channels',
              authors: 'Bennett, C. H., Brassard, G., Crépeau, C., Jozsa, R., Peres, A., & Wootters, W. K.',
              venue: 'Physical Review Letters, 70(13), pp. 1895–1899',
              year: 1993,
            },
          ],
        },
        {
          id: 'teleportation-algebra-and-superdense-duality',
          title: 'Teleportation Algebra & Superdense Coding Duality',
          subtitle: '1 EPR pair + 2 classical bits = 1 qubit, and its exact mirror: 1 EPR pair + 1 qubit = 2 classical bits',
          tag: 'Mechanism · Resource Duality',
          fragments: 2,
          takeaway:
            'Factoring |ψ⟩_Q ⊗ |Φ⁺⟩_AB in the Bell basis exposes all 4 Pauli recovery branches, while reversing the protocol yields Superdense Coding (2 classical bits per transmitted qubit).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TeleportationVsSuperdenseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Exact 3-Qubit Algebraic Identity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      After <MathFormula tex="(H \otimes I)\cdot\text{CNOT}_{QA}" />, the joint state equals{' '}
                      <MathFormula tex="\frac{1}{2}\big[|00\rangle|\psi\rangle + |01\rangle(X|\psi\rangle) + |10\rangle(Z|\psi\rangle) + |11\rangle(XZ|\psi\rangle)\big]" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Superdense Coding Symmetry
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Applying <MathFormula tex="Z^{b_0}X^{b_1}" /> to half A of <MathFormula tex="|\Phi^+\rangle" />{' '}
                      maps it to one of the 4 orthogonal Bell states; shipping just 1 qubit lets Bob distinguish all 4
                      messages via a Bell measurement.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the two protocols balance quantum resources in the diagram above.{' '}
                <strong>Quantum Teleportation</strong> (left card) spends 1 shared Einstein–Podolsky–Rosen (EPR) Bell
                pair and 2 classical bits <MathFormula tex="(m_0, m_1)" /> to transmit 1 unknown qubit{' '}
                <MathFormula tex="|\psi\rangle" /> across space. <strong>Superdense Coding</strong> (right card) runs
                the exact mirror operation: Alice applies one of four local Pauli gates (<MathFormula tex="I, X, Z, ZX" />)
                to her half of the Bell pair to encode 2 classical bits <MathFormula tex="(b_0, b_1)" />, then sends just
                1 physical qubit to Bob, who runs a Bell-basis measurement to decode both bits.
              </p>
              <ul>
                <li>
                  <strong>Teleportation:</strong> <MathFormula tex="1\text{ ebit} + 2\text{ cbits} \ge 1\text{ qubit}" />
                </li>
                <li>
                  <strong>Superdense Coding:</strong> <MathFormula tex="1\text{ ebit} + 1\text{ qubit} \ge 2\text{ cbits}" />
                </li>
              </ul>
              <p>
                Neither protocol violates causality: Alice still sends her classical bits (or her single physical qubit{' '}
                <MathFormula tex="A" />) at speed <MathFormula tex="\le c" />. Without pre-shared entanglement, Holevo’s
                bound (Chapter 8) limits 1 qubit to at most 1 classical bit; the Bell pair adds the 4 orthogonal joint
                Bell states that unlock 2 bits.
              </p>
            </>
          ),
          terms: ['Superdense Coding'],
          references: [
            {
              label: 'Communication via One- and Two-Particle Operators on Einstein-Podolsky-Rosen States',
              authors: 'Bennett, C. H. & Wiesner, S. J.',
              venue: 'Physical Review Letters, 69(20), pp. 2881–2884',
              year: 1992,
            },
          ],
        },
        {
          id: 'no-ftl-signaling-reduced-density',
          title: 'Why No Faster-Than-Light (FTL) Signaling Occurs: Reduced Density Proof',
          subtitle: 'Averaging Bob’s 4 un-corrected branches collapses to the maximally mixed state ρ_B = I/2',
          tag: 'Internals · No-Signaling Theorem',
          fragments: 0,
          takeaway:
            'Without Alice’s 2 classical bits, Bob’s qubit is an equal mixture of |ψ⟩, X|ψ⟩, Z|ψ⟩, and XZ|ψ⟩ whose density matrix is ½I—completely independent of α and β.',
          visual: (
            <CodeWalkthrough
              title="Python Verification: Bob’s Reduced Density Matrix Before Classical Bits Arrive"
              filename="teleport_no_ftl.py"
              language="python"
              code={TELEPORT_SIM_PYTHON}
              steps={[
                {
                  title: 'Prepare arbitrary payload |ψ⟩',
                  lines: [3, 4],
                  tag: 'Input State',
                  explanation:
                    'Alice chooses arbitrary complex amplitudes α and β. If Bob could detect α or β locally before receiving Alice’s bits, Faster-Than-Light (FTL) signaling would succeed.',
                },
                {
                  title: 'Enumerate the 4 post-measurement branches',
                  lines: [12, 13, 14, 15, 16, 17],
                  tag: 'Bell Branches',
                  explanation:
                    'Alice’s measurement projects her qubits into |00⟩, |01⟩, |10⟩, or |11⟩ with probability 1/4 each, leaving Bob with |ψ⟩, X|ψ⟩, Z|ψ⟩, or ZX|ψ⟩.',
                },
                {
                  title: 'Compute Bob’s reduced density matrix ρ_B',
                  lines: [20, 22, 23],
                  tag: 'No-Signaling Invariant',
                  explanation:
                    'Averaging the outer products across all 4 equally likely outcomes cancels all α and β terms identically: ρ_B = ½ I. Every measurement Bob performs yields 50/50 noise until Alice’s classical bits arrive.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This algebraic cancellation is an instance of the general <strong>No-Signaling Theorem</strong>: for any
                bipartite quantum state <MathFormula tex="\rho_{AB}" />, any local unitary or projective measurement
                performed by Alice leaves Bob’s reduced density matrix{' '}
                <MathFormula tex="\rho_B = \operatorname{Tr}_A(\rho_{AB})" /> unchanged.
              </p>
              <Callout kind="production" title="Real-World Quantum Repeaters">
                Modern long-distance quantum networks (Delft, Hefei, Fermilab/Argonne) use entanglement swapping—a
                generalization of teleportation that links two Bell pairs across an intermediate Bell-state analyzer—while
                synchronizing classical heralding messages over fiber optic Ethernet.
              </Callout>
            </>
          ),
          terms: ['Faster-Than-Light (FTL) Signaling', 'Reduced Density Matrix'],
        },
        {
          id: 'check-teleportation-ftl',
          title: 'Diagnostic Check: Quantum Teleportation & Causality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Teleportation cannot transmit information Faster-Than-Light because Bob requires Alice’s 2 classical bits to undo the random Pauli X/Z scrambling.',
          visual: (
            <CheckQuestion
              scenario="Alice and Bob share 1 Bell pair |Φ⁺⟩_AB separated by 1 light-year. Alice wants to send Bob an unknown qubit |ψ⟩ = cos(15°)|0⟩ + sin(15°)|1⟩ instantly using Quantum Teleportation."
              prompt="Why can Bob NOT measure his qubit immediately after Alice’s Bell measurement to learn the 15° angle Faster-Than-Light (FTL)?"
              options={[
                {
                  id: 'a',
                  label: 'Because Bell pair entanglement decays exponentially over 1 light-year of vacuum',
                  detail: 'Relativistic distance automatically decoheres any entangled state.',
                },
                {
                  id: 'b',
                  label: 'Because Alice’s measurement clones |ψ⟩ onto Bob only when outcome |00⟩ occurs, which never happens',
                  detail: 'The |00⟩ Bell outcome has zero probability for tilted angles.',
                },
                {
                  id: 'c',
                  label: 'Because Bob’s pre-correction state is an equal 1/4 mixture of |ψ⟩, X|ψ⟩, Z|ψ⟩, XZ|ψ⟩ (ρ_B = I/2)',
                  detail: 'Until Alice’s 2 classical bits arrive at ≤ c, Bob’s statistics are 50/50 noise independent of |ψ⟩.',
                },
                {
                  id: 'd',
                  label: 'Because Bob must physically mail his qubit B back to Alice before measurement',
                  detail: 'Teleportation requires round-trip quantum transport.',
                },
              ]}
              correctId="c"
              explanation="Each of the 4 Bell outcomes (m₀, m₁) occurs with probability 1/4, scrambling Bob’s qubit by Z^m₀ X^m₁. Averaged over unknown (m₀, m₁), Bob’s reduced density matrix is ½ I—completely independent of the 15° angle—until Alice’s 2 classical bits arrive at speed ≤ c."
            />
          ),
          notes: (
            <>
              <p>
                Notice both physical laws working together here. First, <strong>No-Signaling</strong> holds because
                Bob’s pre-correction density matrix averages equally over <MathFormula tex="|\psi\rangle" />,{' '}
                <MathFormula tex="X|\psi\rangle" />, <MathFormula tex="Z|\psi\rangle" />, and{' '}
                <MathFormula tex="ZX|\psi\rangle" />, cancelling <MathFormula tex="\alpha" /> and{' '}
                <MathFormula tex="\beta" /> identically into <MathFormula tex="\rho_B = I/2" /> until Alice’s classical
                bits <MathFormula tex="(m_0, m_1)" /> arrive at speed <MathFormula tex="\le c" />.
              </p>
              <p>
                Second, <strong>No-Cloning</strong> is strictly respected: Alice’s Bell-basis measurement permanently
                destroys her original qubit <MathFormula tex="|\psi\rangle" /> when collapsing it into two classical
                bits, so only Bob’s reconstructed copy exists once the Pauli recovery{' '}
                <MathFormula tex="Z^{m_0} X^{m_1}" /> finishes.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
