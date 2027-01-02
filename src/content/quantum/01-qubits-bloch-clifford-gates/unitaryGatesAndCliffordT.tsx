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
import { BlochGateStateLab } from './labs/BlochGateStateLab';

function UnitaryRotationSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unitary gate evolution U preserving the unit sphere norm and acting as an invertible 3D rotation on the Bloch Sphere"
    >
      <defs>
        <marker id="uni-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="uni-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Input Ket */}
      <rect x="14" y="20" width="192" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="110" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Input State |ψ⟩
      </text>
      <rect x="30" y="58" width="160" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="110" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α|0⟩ + β|1⟩
      </text>
      <text x="110" y="97" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        || |ψ⟩ ||² = 1
      </text>
      <text x="110" y="132" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Unit vector on surface
      </text>
      <text x="110" y="149" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        of Bloch Sphere (r)
      </text>

      {/* Arrow U */}
      <line x1="206" y1="90" x2="278" y2="90" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#uni-arr)" />
      <text x="242" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        U |ψ⟩
      </text>

      {/* Center: Unitary Operator Box */}
      <rect x="284" y="16" width="252" height="170" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="410" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2×2 Unitary Group U(2): U†U = I₂
      </text>
      <rect x="302" y="56" width="216" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="410" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        U†U = UU† = I₂
      </text>
      <text x="410" y="93" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invertible: U⁻¹ = U† (reversible!)
      </text>
      <rect x="302" y="114" width="216" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="134" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Special Unitary SU(2) (3-dimensional rotation):
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        R_n̂(θ) = exp(-i (θ/2) n̂·σ)
      </text>

      {/* Arrow Output */}
      <line x1="536" y1="90" x2="608" y2="90" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#uni-arr-ok)" />
      <text x="572" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |ψ′⟩
      </text>

      {/* Right: Output Ket */}
      <rect x="614" y="20" width="192" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="710" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Output State |ψ′⟩
      </text>
      <rect x="630" y="58" width="160" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="710" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α′|0⟩ + β′|1⟩
      </text>
      <text x="710" y="97" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⟨ψ|U†U|ψ⟩ = 1 ✓
      </text>
      <text x="710" y="132" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Rotated Bloch vector r′
      </text>
      <text x="710" y="149" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        (no probability lost!)
      </text>
    </svg>
  );
}

function CliffordVsUniversalSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between the finite 6-pole Clifford stabilizer octahedron reachable with H, S, Pauli gates and dense universal SU(2) coverage unlocked by adding the non-Clifford T gate"
    >
      {/* Left: Clifford Stabilizer Octahedron */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--teal)">
        A. Clifford Gates {'{H, S, X, Y, Z}'} — Finite Octahedron
      </text>
      <text x="32" y="51" fontSize="10" fill="var(--text-muted)">
        24 single-qubit rotations mapping ±X, ±Y, ±Z axes to each other
      </text>

      {/* Octahedron schematic */}
      <circle cx="116" cy="126" r="56" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="3 3" />
      <polygon
        points="116,74 162,126 116,178 70,126"
        fill="var(--teal-soft)"
        stroke="var(--teal)"
        strokeWidth="1.8"
      />
      <line x1="70" y1="126" x2="162" y2="126" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="2 2" />
      <line x1="116" y1="74" x2="116" y2="178" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="116" cy="74" r="4" fill="var(--teal)" />
      <circle cx="116" cy="178" r="4" fill="var(--teal)" />
      <circle cx="70" cy="126" r="4" fill="var(--teal)" />
      <circle cx="162" cy="126" r="4" fill="var(--teal)" />
      <text x="116" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩
      </text>
      <text x="116" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |1⟩
      </text>

      {/* Explanation box on right side of Panel A */}
      <rect x="192" y="70" width="192" height="122" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="288" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Gottesman–Knill Theorem
      </text>
      <text x="288" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Starting from |0⟩, Clifford
      </text>
      <text x="288" y="127" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        circuits only visit 6 poles!
      </text>
      <text x="288" y="149" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        With Controlled-NOT (CNOT):
      </text>
      <text x="288" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Classical sim: O(n²) / poly!
      </text>

      {/* Right: Clifford + T */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Adding T Gate {'{H, S, T}'} — Dense SU(2) Universality
      </text>
      <text x="438" y="51" fontSize="10" fill="var(--text-muted)">
        T rotates by π/4 (45°) around Z, escaping the 6-pole octahedron
      </text>

      <circle cx="522" cy="126" r="56" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      {/* Off-axis dense points */}
      <circle cx="502" cy="92" r="3" fill="var(--purple)" />
      <circle cx="548" cy="102" r="3" fill="var(--purple)" />
      <circle cx="486" cy="144" r="3" fill="var(--purple)" />
      <circle cx="556" cy="148" r="3" fill="var(--purple)" />
      <circle cx="528" cy="116" r="3" fill="var(--purple)" />
      <circle cx="512" cy="158" r="3" fill="var(--purple)" />
      <line x1="522" y1="126" x2="548" y2="102" stroke="var(--purple)" strokeWidth="2" />
      <text x="522" y="196" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        Dense coverage to ε
      </text>

      <rect x="598" y="70" width="192" height="122" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="694" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Clifford + T Universality
      </text>
      <text x="694" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        {`H·T·H = R_x(π/4) creates`}
      </text>
      <text x="694" y="127" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        irrational rotation angles!
      </text>
      <text x="694" y="149" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Approximates ANY U ∈ SU(2)
      </text>
      <text x="694" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Hard to simulate classically
      </text>
    </svg>
  );
}

const PYTHON_GATE_SIM = `import numpy as np

I = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]], dtype=complex)
T = np.array([[1, 0], [0, np.exp(1j * np.pi / 4)]], dtype=complex)

ket0 = np.array([1.0, 0.0], dtype=complex)
psi = H @ T @ H @ ket0                     # Apply H -> T -> H right-to-left
probs = np.abs(psi) ** 2                   # Born probabilities [P(0), P(1)]
bloch_z = np.real(psi.conj() @ Z @ psi)    # Expectation value <Z> = cos(pi/4)`;

export const unitaryGatesAndCliffordTTopic: Topic = {
  id: 'unitary-gates-and-clifford-t',
  number: '2.2',
  title: 'Unitary Gates, Pauli / Hadamard / Phase / T & Clifford + T Universality',
  summary:
    'Connect unitarity (U†U = I) to Bloch Sphere rotations, master the canonical single-qubit gate set (X, Y, Z, H, S, T), and understand why Clifford circuits are classically simulable (Gottesman–Knill) while Clifford + T unlocks universal quantum computation.',
  status: 'ready',
  sections: [
    {
      id: 'unitary-single-qubit-gates',
      number: '2.2.1',
      title: 'Unitary Operators, Pauli X/Y/Z, Hadamard H, Phase S & T Gates',
      depth: 'mechanism',
      summary:
        'Prove why probability conservation forces U†U = I, trace Pauli X/Y/Z bit and phase flips, master Hadamard, Phase (S), and T (π/8) rotations, and run them in a Python statevector simulator.',
      prerequisites: ['Section 2.1.2 (Bloch Sphere & Relative Phase)'],
      terms: [
        'Unitary Operator',
        'Pauli Gates (X, Y, Z)',
        'Hadamard Gate (H)',
        'Phase Gate (S)',
        'T Gate (π/8 Gate)',
      ],
      slides: [
        {
          id: 'why-gates-are-unitary',
          title: 'Why Quantum Gates Must Be Unitary (U†U = I)',
          subtitle: 'Closed quantum evolution preserves probability norms, guarantees reversibility, and rotates the Bloch Sphere',
          tag: 'Mechanism · Unitary Postulate',
          fragments: 2,
          takeaway:
            'Every noiseless single-qubit gate is a 2×2 unitary matrix U ∈ U(2) satisfying U†U = I₂, preserving ||U|ψ⟩|| = 1 and acting as a 3D rotation in Special Unitary group SU(2) modulo global phase.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UnitaryRotationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Norm Conservation Forces U†U = I₂</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="|\psi'\rangle = U|\psi\rangle" /> must stay normalized for <em>every</em>{' '}
                      input <MathFormula tex="|\psi\rangle" />, then{' '}
                      <MathFormula tex="\langle\psi'| \psi'\rangle = \langle\psi| U^\dagger U |\psi\rangle = \langle\psi|\psi\rangle" />{' '}
                      forces <MathFormula tex="U^\dagger U = I_2" /> in the <strong>2×2 Unitary group (U(2))</strong>.
                      Irreversible classical gates like <code>AND</code> or <code>RESET</code> are forbidden inside
                      unitary circuits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Arbitrary Bloch Axis Rotation in SU(2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Factoring out global phase leaves the <strong>Special Unitary group of degree 2 (SU(2))</strong>{' '}
                      (<MathFormula tex="\det U = 1" />). Any single-qubit gate is a rotation by angle{' '}
                      <MathFormula tex="\alpha" /> around unit axis <MathFormula tex="\hat{n} = (n_x, n_y, n_z)" />:{' '}
                      <MathFormula tex="R_{\hat{n}}(\alpha) = \cos(\alpha/2)I - i\sin(\alpha/2)(n_x X + n_y Y + n_z Z)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Schrödinger’s equation <MathFormula tex="i\hbar \frac{d}{dt}|\psi(t)\rangle = H_{\text{op}}|\psi(t)\rangle" />,
                a time-independent Hermitian Hamiltonian <MathFormula tex="H_{\text{op}} = H_{\text{op}}^\dagger" />{' '}
                evolves a state over duration <MathFormula tex="t" /> via matrix exponential{' '}
                <MathFormula tex="U(t) = e^{-i H_{\text{op}} t / \hbar}" />. Because <MathFormula tex="H_{\text{op}}" />{' '}
                is Hermitian, <MathFormula tex="U(t)" /> is guaranteed to be unitary!
              </p>
              <p>
                Notice also what unitarity implies for hardware debugging: <strong>every</strong> quantum gate is
                mathematically invertible by its conjugate transpose <MathFormula tex="U^{-1} = U^\dagger" />. You can
                never "delete" a bit inside a unitary circuit without either routing it to an ancilla qubit or performing
                an explicit non-unitary projective measurement + reset.
              </p>
              <Callout kind="invariant" title="Matrix Order vs. Circuit Diagram Order">
                In a quantum circuit wire drawn left-to-right (<code>|0⟩ ─ [H] ─ [Z] ─ [H]</code>), the state first
                passes through <code>H</code>, then <code>Z</code>, then <code>H</code>. In linear algebra notation, the
                first gate sits closest to the ket on the right: <MathFormula tex="H Z H |0\rangle" />!
              </Callout>
            </>
          ),
          terms: ['Unitary Operator'],
        },
        {
          id: 'pauli-gates-and-trace',
          title: 'The Pauli Matrices (X, Y, Z): Bit Flip, Phase Flip & Anticommutation',
          subtitle: 'The three Hermitian, unitary generators of all single-qubit rotations and quantum error channels',
          tag: 'Mechanism · Pauli Algebra',
          fragments: 2,
          takeaway:
            'Pauli-X flips |0⟩ ↔ |1⟩ (180° around X), Pauli-Z flips relative phase |+⟩ ↔ |−⟩ (180° around Z), and Pauli-Y = iXZ performs both; all three square to I and pairwise anticommute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Tracing Sequential Pauli Actions Starting From |+⟩ = (|0⟩ + |1⟩)/√2"
                columns={['Property / Coordinate', 'Current Value', 'Step Change']}
                steps={[
                  {
                    label: 'Init |+⟩',
                    summary: 'Start on the +X pole of the Bloch Sphere with Bloch vector (+1, 0, 0).',
                    state: {
                      'Dirac Ket': '(1/√2)(|0⟩ + |1⟩)',
                      'Bloch (x, y, z)': '(+1, 0, 0)',
                      'Z-Basis P(0), P(1)': '50%, 50%',
                      'Gate Invariant': 'Eigenstate of X (+1)',
                    },
                  },
                  {
                    label: 'Apply Z',
                    summary: 'Pauli-Z = diag(1, -1) flips the sign of |1⟩, rotating 180° around Z to |-⟩.',
                    state: {
                      'Dirac Ket': '(1/√2)(|0⟩ − |1⟩)',
                      'Bloch (x, y, z)': '(-1, 0, 0)',
                      'Z-Basis P(0), P(1)': '50%, 50%',
                      'Gate Invariant': 'X-axis eigenvalue flipped!',
                    },
                  },
                  {
                    label: 'Apply X',
                    summary: 'Pauli-X swaps |0⟩ ↔ |1⟩, yielding (|1⟩ − |0⟩)/√2 = −|−⟩ (global phase -1 only!).',
                    status: 'ok',
                    state: {
                      'Dirac Ket': '-(1/√2)(|0⟩ − |1⟩)',
                      'Bloch (x, y, z)': '(-1, 0, 0)',
                      'Z-Basis P(0), P(1)': '50%, 50%',
                      'Gate Invariant': '|-⟩ is X eigenstate (-1)',
                    },
                  },
                  {
                    label: 'Apply Y',
                    summary: 'Pauli-Y = [[0,-i],[i,0]] flips both bit and phase, rotating 180° around Y back to +X!',
                    status: 'ok',
                    state: {
                      'Dirac Ket': '-i(1/√2)(|0⟩ + |1⟩)',
                      'Bloch (x, y, z)': '(+1, 0, 0)',
                      'Z-Basis P(0), P(1)': '50%, 50%',
                      'Gate Invariant': 'Returned to +X (global -i)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Explicit Pauli Matrices</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="X = \begin{pmatrix}0&1\\1&0\end{pmatrix}" /> (quantum NOT),{' '}
                      <MathFormula tex="Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}" />,{' '}
                      <MathFormula tex="Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}" />. Every Pauli matrix is both{' '}
                      <strong>Hermitian</strong> (<MathFormula tex="P^\dagger = P" />) and{' '}
                      <strong>involutory</strong> (<MathFormula tex="P^2 = I" />), so its eigenvalues are{' '}
                      <MathFormula tex="\pm 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Cyclic Multiplication &amp; Anticommutation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="XY = iZ,\; YZ = iX,\; ZX = iY" />, while swapping order flips sign:{' '}
                      <MathFormula tex="XZ = -ZX" /> (<MathFormula tex="\{P_j, P_k\} = 2\delta_{jk}I" />). That
                      anticommutation is why you cannot simultaneously know <MathFormula tex="X" /> and{' '}
                      <MathFormula tex="Z" /> with zero uncertainty—and why Quantum Error Correction (Chapter 7) detects
                      bit flips with <MathFormula tex="Z" />-checks and phase flips with <MathFormula tex="X" />-checks!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do the Pauli matrices appear everywhere in quantum computing—from single-qubit gates to Hamiltonian
                simulation and error-correcting codes?
              </p>
              <ol>
                <li>
                  <strong>Basis for all 2×2 matrices:</strong> <MathFormula tex="\{I, X, Y, Z\}" /> forms an orthogonal
                  basis for all <MathFormula tex="2\times 2" /> complex matrices under the Hilbert–Schmidt inner product.
                  Every error channel can be discretized into <MathFormula tex="I, X, Y, Z" /> Pauli errors!
                </li>
                <li>
                  <strong>Continuous axis rotations:</strong> Exponentiating each Pauli produces continuous rotations{' '}
                  <MathFormula tex="R_x(\theta) = e^{-i\theta X/2}" />,{' '}
                  <MathFormula tex="R_y(\theta) = e^{-i\theta Y/2}" />,{' '}
                  <MathFormula tex="R_z(\theta) = e^{-i\theta Z/2}" />. At <MathFormula tex="\theta = \pi" />,{' '}
                  <MathFormula tex="R_x(\pi) = -iX" />, <MathFormula tex="R_y(\pi) = -iY" />,{' '}
                  <MathFormula tex="R_z(\pi) = -iZ" /> (each is a <MathFormula tex="180^\circ" /> rotation on the Bloch
                  Sphere up to global phase <MathFormula tex="-i" />).
                </li>
              </ol>
            </>
          ),
          terms: ['Pauli Gates (X, Y, Z)'],
        },
        {
          id: 'hadamard-s-t-gates',
          title: 'Hadamard (H), Phase (S) & T (π/8) Gates in Algebra & Python',
          subtitle: 'Creating superposition, turning phase into amplitude, and stepping around the Bloch equator by 90° and 45°',
          tag: 'Mechanism · Gate Toolkit',
          fragments: 2,
          takeaway:
            'Hadamard (H) swaps X and Z axes (HZH = X, HXH = Z); Phase (S) rotates 90° around Z (S² = Z); and T rotates 45° around Z (T² = S), providing the non-Clifford angle needed for universality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Exact Single-Qubit Statevector Simulation in Python (NumPy)"
                filename="single_qubit_gates.py"
                language="python"
                code={PYTHON_GATE_SIM}
                steps={[
                  {
                    title: '1. Define Pauli X, Y, Z Matrices',
                    lines: [3, 4, 5, 6],
                    tag: 'Pauli Basis',
                    explanation:
                      'X swaps amplitudes, Y adds ±i phases while swapping, and Z negates the |1⟩ amplitude.',
                  },
                  {
                    title: '2. Hadamard (H), Phase (S) & T Gates',
                    lines: [7, 8, 9],
                    tag: 'Superposition & Z-Phase',
                    explanation:
                      'H = (X + Z)/√2 is a 180° rotation about the diagonal (X+Z)/√2 axis. S = diag(1, i) rotates 90° around Z (S² = Z). T = diag(1, e^{iπ/4}) rotates 45° around Z (T² = S).',
                  },
                  {
                    title: '3. Apply H → T → H Right-to-Left',
                    lines: [11, 12],
                    tag: 'Matrix Product',
                    explanation:
                      'Starting from |0⟩ = [1, 0]ᵀ, H maps to |+⟩, T tilts relative phase to 45°, and the final H turns that phase into unequal Z-basis amplitudes: H·T·H = R_x(π/4) up to global phase.',
                  },
                  {
                    title: '4. Born Probabilities & Bloch Expectation ⟨Z⟩',
                    lines: [13, 14],
                    tag: 'Readout',
                    explanation:
                      'Squaring amplitude moduli gives P(0) = cos²(π/8) ≈ 85.4% and P(1) = sin²(π/8) ≈ 14.6%. The Z expectation value ⟨ψ|Z|ψ⟩ = cos(π/4) ≈ 0.707 matches the Bloch vector z-coordinate.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hadamard Conjugation Identities</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="H^\dagger = H" /> and <MathFormula tex="H^2 = I" />, conjugating by{' '}
                      <MathFormula tex="H" /> swaps bit flips and phase flips: <MathFormula tex="H Z H = X" />,{' '}
                      <MathFormula tex="H X H = Z" />, and <MathFormula tex="H Y H = -Y" />. Visually,{' '}
                      <MathFormula tex="H" /> swaps the <MathFormula tex="Z" /> and <MathFormula tex="X" /> poles of the
                      Bloch Sphere!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why T Is Historically Called the "π/8 Gate"
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Factoring out global phase <MathFormula tex="e^{i\pi/8}" /> writes{' '}
                      <MathFormula tex="T = e^{i\pi/8}\begin{pmatrix}e^{-i\pi/8}&0\\0&e^{+i\pi/8}\end{pmatrix} = e^{i\pi/8}R_z(\pi/4)" />.
                      Its diagonal exponents are <MathFormula tex="\pm i\pi/8" />, even though on the Bloch Sphere it
                      rotates the relative phase <MathFormula tex="\phi" /> by <MathFormula tex="\pi/4 = 45^\circ" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize the action of <MathFormula tex="H, S, T" /> on the computational and Hadamard bases—these
                appear constantly across every remaining chapter:
              </p>
              <ul>
                <li>
                  <MathFormula tex="H|0\rangle = |+\rangle" />, <MathFormula tex="H|1\rangle = |-\rangle" />, and since{' '}
                  <MathFormula tex="H^2 = I" />, <MathFormula tex="H|+\rangle = |0\rangle" /> and{' '}
                  <MathFormula tex="H|-\rangle = |1\rangle" />.
                </li>
                <li>
                  <MathFormula tex="S|+\rangle = |+i\rangle" />, <MathFormula tex="S|+i\rangle = |-\rangle" />,{' '}
                  <MathFormula tex="S|-\rangle = |-i\rangle" />, <MathFormula tex="S|-i\rangle = |+\rangle" /> (a
                  clean <MathFormula tex="90^\circ" /> counter-clockwise walk around the Bloch equator!).
                </li>
                <li>
                  Notice <MathFormula tex="S^2 = Z" /> and <MathFormula tex="T^2 = S" />, so{' '}
                  <MathFormula tex="T^4 = Z" /> and <MathFormula tex="T^8 = I" />. Notice also that{' '}
                  <MathFormula tex="S^\dagger = S^3 = \mathrm{diag}(1, -i)" /> and{' '}
                  <MathFormula tex="T^\dagger = \mathrm{diag}(1, e^{-i\pi/4})" /> (since neither <MathFormula tex="S" />{' '}
                  nor <MathFormula tex="T" /> is Hermitian!).
                </li>
              </ul>
            </>
          ),
          terms: ['Hadamard Gate (H)', 'Phase Gate (S)', 'T Gate (π/8 Gate)'],
        },
        {
          id: 'check-unitary-gate-identities',
          title: 'Diagnostic Check: Gate Composition & Basis Conjugation',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Conjugating Z by H turns a phase flip into a bit flip (HZH = X), and S maps |+⟩ to |+i⟩.',
          visual: (
            <CheckQuestion
              scenario="A single qubit starts in |0⟩ and passes left-to-right through the circuit: H → S → H (algebraically H·S·H|0⟩)."
              prompt="What is the exact Born probability P(1) of measuring |1⟩ in the computational Z-basis after H·S·H|0⟩?"
              options={[
                {
                  id: 'a',
                  label: 'P(1) = 0% (returns |0⟩ identically)',
                  detail: 'Assumes S commutes with H so H·S·H = S|0⟩ = |0⟩.',
                },
                {
                  id: 'b',
                  label: 'P(1) = 100% (flips |0⟩ to |1⟩)',
                  detail: 'Confuses S with Z in the identity H·Z·H = X.',
                },
                {
                  id: 'c',
                  label: 'P(1) = 50% (lands on the -Y pole |-i⟩ up to global phase)',
                  detail: 'H|0⟩ = |+⟩, S|+⟩ = |+i⟩, and H|+i⟩ = e^(iπ/4)|−i⟩ has |α|² = |β|² = 1/2.',
                },
                {
                  id: 'd',
                  label: 'P(1) ≈ 14.6% (sin²(π/8))',
                  detail: 'Applies a 45° T rotation instead of a 90° S rotation.',
                },
              ]}
              correctId="c"
              explanation="Step by step: H|0⟩ = (|0⟩ + |1⟩)/√2 = |+⟩. Next, S|+⟩ = (|0⟩ + i|1⟩)/√2 = |+i⟩. Finally, applying H gives (1/2)[(1+i)|0⟩ + (1-i)|1⟩] = e^(iπ/4)(|0⟩ − i|1⟩)/√2 = e^(iπ/4)|−i⟩. Since |1 ± i|² / 4 = 2/4 = 1/2, P(0) = P(1) = 50%."
            />
          ),
          notes: (
            <>
              <p>
                Geometrically, since <MathFormula tex="H" /> swaps the <MathFormula tex="Z" /> and{' '}
                <MathFormula tex="X" /> axes, <MathFormula tex="H S H = R_x(\pi/2)" /> (up to global phase)! Rotating{' '}
                <MathFormula tex="|0\rangle" /> (<MathFormula tex="+Z" />) by <MathFormula tex="90^\circ" /> around{' '}
                <MathFormula tex="+X" /> moves it onto the equator at <MathFormula tex="-Y" /> (<MathFormula tex="|-i\rangle" />),
                giving exact <MathFormula tex="50\% / 50\%" /> probabilities in the <MathFormula tex="Z" />-basis.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'clifford-t-gottesman-knill-sota',
      number: '2.2.2',
      title: 'Clifford + T Universality, Gottesman–Knill & Lab',
      depth: 'sota',
      summary:
        'Separate classically simulable Clifford circuits (Gottesman–Knill theorem) from universal Clifford + T computation (Solovay–Kitaev and Ross–Selinger synthesis), explore BlochGateStateLab, and inspect fault-tolerant State of the Art (SOTA) overheads.',
      prerequisites: ['Section 2.2.1 (Pauli, Hadamard, Phase S & T Gates)'],
      terms: [
        'Clifford Group',
        'Gottesman–Knill Theorem',
        'Clifford + T Universality',
        'Solovay–Kitaev Theorem',
        'Magic State',
      ],
      slides: [
        {
          id: 'clifford-group-and-gottesman-knill',
          title: 'The Clifford Group & Gottesman–Knill Classical Simulability',
          subtitle: 'Why {H, S, CNOT} circuits stay inside a finite stabilizer algebra—and run in O(n²) classical time',
          tag: 'Internals · Stabilizer Theory',
          fragments: 2,
          takeaway:
            'Clifford gates normalize the Pauli group (preserving stabilizer states on ±X, ±Y, ±Z axes); by the Gottesman–Knill theorem, any Clifford + Z-measurement circuit is efficiently classically simulable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CliffordVsUniversalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Normalizer Property: U P U† ∈ Pauli</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A gate <MathFormula tex="U" /> belongs to the <strong>Clifford Group</strong> iff conjugating any
                      Pauli operator yields another signed Pauli: <MathFormula tex="H X H^\dagger = Z" />,{' '}
                      <MathFormula tex="S X S^\dagger = Y" />, <MathFormula tex="S Z S^\dagger = Z" />. On 1 qubit,
                      modulo global phase, there are only <strong>24 Clifford rotations</strong> (symmetries of the
                      cube/octahedron)! On <MathFormula tex="n" /> qubits, adding 2-qubit{' '}
                      <strong>Controlled-NOT (CNOT)</strong> generates the full <MathFormula tex="n" />-qubit Clifford
                      group.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Gottesman–Knill Theorem &amp; CHP Simulator
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of storing <MathFormula tex="2^n" /> complex amplitudes, track <MathFormula tex="n" /> Pauli
                      stabilizer generators <MathFormula tex="g_i" /> (satisfying <MathFormula tex="g_i|\psi\rangle = |\psi\rangle" />)
                      in a <MathFormula tex="2n \times (2n+1)" /> binary tableau! The Aaronson–Gottesman{' '}
                      <strong>CNOT–Hadamard–Phase (CHP)</strong> simulator updates each Clifford gate in{' '}
                      <MathFormula tex="O(n)" /> time and each measurement in <MathFormula tex="O(n^2)" /> time—simulating
                      millions of entangled Clifford qubits on a classical laptop!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge conceptual payoff here: <strong>superposition and entanglement alone do NOT guarantee
                quantum speedup</strong>! Multi-qubit Clifford circuits made of <code>H</code>, <code>S</code>, and{' '}
                <code>CNOT</code> can create massive maximally entangled Bell and Greenberger–Horne–Zeilinger (GHZ) states across thousands of qubits,
                yet Daniel Gottesman (1998) proved they contain zero computational advantage over a classical computer
                running stabilizer tableau updates.
              </p>
              <p>
                Why does the <code>T</code> gate break classical tableau simulation? Because{' '}
                <MathFormula tex="T X T^\dagger = \frac{X + Y}{\sqrt{2}}" /> is a <em>sum</em> of two Paulis, not a
                single Pauli! Each <code>T</code> gate splits a stabilizer term into two branches; with{' '}
                <MathFormula tex="t" /> non-Clifford <code>T</code> gates, stabilizer-rank simulators scale exponentially
                in <MathFormula tex="t" /> (roughly <MathFormula tex="O(2^{0.396 t})" /> in Bravyi–Gosset decompositions)
                rather than <MathFormula tex="n" />.
              </p>
              <Callout kind="research" title="Why Clifford Simulation Powers Quantum Error Correction">
                Even though Clifford circuits cannot deliver universal speedup, nearly all{' '}
                <strong>Quantum Error Correction (QEC)</strong> syndrome circuits (Surface Codes, Chapter 7) are pure
                Clifford circuits—meaning researchers can benchmark million-qubit QEC decoders classically using fast CHP
                / Stim simulators!
              </Callout>
            </>
          ),
          terms: ['Clifford Group', 'Gottesman–Knill Theorem'],
          references: [
            {
              label: 'The Heisenberg Representation of Quantum Computers',
              authors: 'Gottesman, D.',
              venue: 'Group22: Proceedings of the XXII International Colloquium on Group Theoretical Methods in Physics, pp. 32–43',
              year: 1998,
            },
            {
              label: 'Improved simulation of stabilizer circuits',
              authors: 'Aaronson, S. & Gottesman, D.',
              venue: 'Physical Review A, 70(5), 052328',
              year: 2004,
            },
          ],
        },
        {
          id: 'clifford-t-universality-and-synthesis',
          title: 'Clifford + T Universality, Solovay–Kitaev & Optimal Synthesis',
          subtitle: 'How a finite discrete gate set approximates every continuous rotation in SU(2) to arbitrary precision ε',
          tag: 'Internals · Gate Compilation',
          fragments: 1,
          takeaway:
            'Combining H and T produces irrational-angle rotations whose finite products cover SU(2) densely: Solovay–Kitaev compiles any gate in O(log^{3.97}(1/ε)) gates, while Ross–Selinger achieves the optimal ~3 log₂(1/ε) T-count.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Why {H, T} Generates a Dense Subgroup of SU(2)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Form two non-commuting π/4 rotations around Z and X',
                    tex: 'T \\propto R_z(\\pi/4) = \\cos\\!\\left(\\frac{\\pi}{8}\\right)I - i\\sin\\!\\left(\\frac{\\pi}{8}\\right)Z, \\qquad HTH \\propto R_x(\\pi/4) = \\cos\\!\\left(\\frac{\\pi}{8}\\right)I - i\\sin\\!\\left(\\frac{\\pi}{8}\\right)X',
                    note: 'Up to global phase e^(iπ/8), T and HTH are 45° rotations about two orthogonal Bloch axes (Z and X).',
                  },
                  {
                    label: 'Multiply them to obtain a skew-axis rotation R_n̂(α)',
                    tex: 'R_z(\\pi/4)R_x(\\pi/4) = \\cos^2\\!\\left(\\frac{\\pi}{8}\\right)I - i\\sin\\!\\left(\\frac{\\pi}{8}\\right)\\cos\\!\\left(\\frac{\\pi}{8}\\right)(Z + X) - i\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)Y',
                    note: 'Using ZX = iY, the rotation angle α satisfies cos(α/2) = cos²(π/8) = (2 + √2)/4.',
                  },
                  {
                    label: 'Irrational angle guarantees dense coverage of SU(2)',
                    tex: '\\alpha / \\pi \\notin \\mathbb{Q} \\implies \\overline{\\langle H, T \\rangle} = \\mathrm{SU}(2)',
                    note: 'Because α is an irrational multiple of 2π, repeating R_n̂(α) never closes into a finite cycle, and conjugating by H produces two dense non-parallel rotation circles that generate all of SU(2).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="T-Gate Count to Approximate an Arbitrary R_z(θ) Gate to Precision ε = 10⁻¹⁰"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Ross–Selinger (2016)',
                      sublabel: 'Optimal ancilla-free (~3 log₂(1/ε))',
                      value: 100,
                      displayValue: '~100 T gates',
                      tone: 'ok',
                    },
                    {
                      label: 'Solovay–Kitaev (2006)',
                      sublabel: 'General recursive commutator O(log^{3.97}(1/ε))',
                      value: 80000,
                      displayValue: '~8×10⁴ gates',
                      tone: 'warn',
                    },
                    {
                      label: 'Brute-force Breadth-First Search (BFS)',
                      sublabel: 'Exponential in word length without algebraic structure',
                      value: 10000000,
                      displayValue: '>10⁷ nodes',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Log₁₀ scale compares synthesis gate counts for ε = 10⁻¹⁰: algebraic number-theoretic synthesis (Ross–Selinger over Z[1/√2, i]) shrinks T-count by ~800× over generic Solovay–Kitaev."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do quantum compilers care about discrete sets like <code>Clifford + T</code> instead of executing{' '}
                <MathFormula tex="R_z(\theta)" /> directly for arbitrary <MathFormula tex="\theta" />? Because analog
                continuous rotation angles cannot be fault-tolerantly error-corrected directly! In fault-tolerant
                quantum computing (Chapter 7), logical qubits only support a tiny discrete set of protected gates—such as{' '}
                <code>H, S, CNOT</code> plus <code>T</code>—so every continuous rotation in Shor’s or chemistry algorithms
                must be compiled into a discrete <code>Clifford + T</code> word.
              </p>
              <p>
                The <strong>Solovay–Kitaev Theorem</strong> (Kitaev 1997; Dawson &amp; Nielsen 2006) was the first
                polylogarithmic guarantee: <em>any</em> dense universal gate set approximates any target{' '}
                <MathFormula tex="U \in \mathrm{SU}(2)" /> to operator-norm error <MathFormula tex="\epsilon" /> using{' '}
                <MathFormula tex="O(\log^{c}(1/\epsilon))" /> gates (<MathFormula tex="c \approx 3.97" />). Modern
                compilers improve on Solovay–Kitaev using cyclotomic rings <MathFormula tex="\mathbb{Z}[e^{i\pi/4}, 1/\sqrt{2}]" />{' '}
                (Ross–Selinger, 2016) to hit the information-theoretic lower bound <MathFormula tex="\sim 3\log_2(1/\epsilon)" />{' '}
                <code>T</code> gates!
              </p>
            </>
          ),
          terms: ['Clifford + T Universality', 'Solovay–Kitaev Theorem'],
          references: [
            {
              label: 'The Solovay-Kitaev algorithm',
              authors: 'Dawson, C. M. & Nielsen, M. A.',
              venue: 'Quantum Information & Computation, 6(1), pp. 81–95',
              year: 2006,
            },
            {
              label: 'Optimal ancilla-free Clifford+T approximation of z-rotations',
              authors: 'Ross, N. J. & Selinger, P.',
              venue: 'Quantum Information & Computation, 16(11–12), pp. 901–953',
              year: 2016,
            },
          ],
        },
        {
          id: 'sota-nisq-vs-ftqc-magic-states',
          title: 'State of the Art (SOTA): Noisy Intermediate-Scale Quantum (NISQ) Pulses vs. Fault-Tolerant Quantum Computing (FTQC)',
          subtitle: 'How physical hardware executes single-qubit gates today versus error-corrected Magic-State T-factories',
          tag: 'State of the Art (SOTA) · Hardware Bridge',
          fragments: 2,
          takeaway:
            'NISQ processors execute continuous R_z(θ) virtually in software and √X pulses physically; Fault-Tolerant Quantum Computing (FTQC) gets Cliffords cheaply and spends most qubits on Magic-State Distillation for T gates.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Noisy Intermediate-Scale Quantum (NISQ) Era</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Today’s un-corrected superconducting &amp; trapped-ion QPUs compile <strong>Open Quantum Assembly
                    Language (OpenQASM)</strong> gates down to hardware-native primitives:
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Virtual Z-gates (R_z(θ)):</strong> Zero physical pulse! Simply shifts the microwave
                      local-oscillator phase frame in classical control firmware—zero duration, ~100% fidelity.
                    </div>
                    <div>
                      <strong>√X / SX microwave pulse:</strong> A calibrated ~20–35 ns pulse rotates{' '}
                      <MathFormula tex="90^\circ" /> around X; any <MathFormula tex="U \in \mathrm{SU}(2)" /> decomposes
                      into <MathFormula tex="R_z(\phi_1)\,\sqrt{X}\,R_z(\phi_2)\,\sqrt{X}\,R_z(\phi_3)" />!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Fault-Tolerant Quantum Computing (FTQC) Cost Cliff
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Once we encode logical qubits in <strong>Quantum Error Correction (QEC)</strong> codes (Ch 7):
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Eastin–Knill No-Go Theorem:</strong> No QEC code can implement a <em>universal</em> gate
                      set purely transversally! On Surface Codes, Clifford gates are cheap, while <code>T</code> is not.
                    </div>
                    <div>
                      <strong>Magic-State Distillation (Bravyi–Kitaev 2005):</strong> Dedicated "T-factories" prepare
                      noisy <MathFormula tex="|A\rangle = T|+\rangle" /> <strong>Magic States</strong>, purify them
                      15-to-1, and inject <MathFormula tex="T" /> via Clifford teleportation—making{' '}
                      <strong>T-count</strong> the primary bottleneck of FTQC!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dramatic inversion between <strong>NISQ</strong> (today’s noisy physical qubits) and{' '}
                <strong>FTQC</strong> (future logical error-corrected qubits):
              </p>
              <ul>
                <li>
                  On a NISQ superconducting chip, <code>S</code> and <code>T</code> are both "free" virtual{' '}
                  <code>R_z</code> frame updates in classical control electronics, while <code>H</code> requires physical
                  microwave pulses (<code>R_z(π/2) · √X · R_z(π/2)</code>).
                </li>
                <li>
                  On an error-corrected logical Surface Code qubit, <code>H, S, CNOT</code> are native Clifford
                  operations, whereas a single logical <code>T</code> gate consumes noisy magic states distilled by
                  hundreds to thousands of physical ancilla qubits! That is why quantum compilers aggressively optimize{' '}
                  <strong>T-count</strong> and <strong>T-depth</strong>.
                </li>
              </ul>
            </>
          ),
          terms: ['Magic State', 'Clifford + T Universality'],
          references: [
            {
              label: 'Universal quantum computation with ideal Clifford gates and noisy ancillas',
              authors: 'Bravyi, S. & Kitaev, A.',
              venue: 'Physical Review A, 71(2), 022316',
              year: 2005,
            },
          ],
        },
        {
          id: 'bloch-gate-state-lab',
          title: 'Interactive Lab: Bloch Sphere & Single-Qubit Unitary Evolution',
          subtitle: 'Predict at Step 0, apply X/Y/Z/H/S/T gates, watch the Bloch trajectory, and sample Born measurements',
          tag: 'Interactive Lab · Bloch & Gates',
          takeaway:
            'Clifford gates permute the 6 stabilizer poles (±X, ±Y, ±Z), whereas non-Clifford T gates tilt the Bloch vector off-axis into universal SU(2) rotations.',
          visual: <BlochGateStateLab />,
          notes: (
            <>
              <p>
                Explore all four Step-0 Predict–Observe–Explain presets plus the free-play custom circuit sandbox:
              </p>
              <ol>
                <li>
                  <strong>H → Z → H Interference:</strong> Watch <MathFormula tex="H" /> move{' '}
                  <MathFormula tex="|0\rangle" /> to <MathFormula tex="|+\rangle" />, <MathFormula tex="Z" /> flip the
                  relative phase to <MathFormula tex="|-\rangle" />, and the second <MathFormula tex="H" /> interfere
                  constructively onto <MathFormula tex="|1\rangle" />.
                </li>
                <li>
                  <strong>H → T → T → H (S = T²):</strong> Observe two <MathFormula tex="45^\circ" />{' '}
                  <MathFormula tex="T" /> steps combine into a <MathFormula tex="90^\circ" /> Clifford{' '}
                  <MathFormula tex="S" /> gate, keeping the state on the 6-pole stabilizer octahedron.
                </li>
                <li>
                  <strong>H → T → H (Magic Tilt):</strong> A single <MathFormula tex="T" /> gate tilts the Bloch vector{' '}
                  <MathFormula tex="45^\circ" /> off-axis to <MathFormula tex="(0, -0.71, +0.71)" /> with{' '}
                  <MathFormula tex="P(0) = \cos^2(\pi/8) \approx 85.4\%" />—leaving the stabilizer polytope!
                </li>
                <li>
                  <strong>Global vs. Relative Phase:</strong> Starting at <MathFormula tex="|+\rangle" />,{' '}
                  <MathFormula tex="Z" /> and <MathFormula tex="S" /> move the vector around the equator to{' '}
                  <MathFormula tex="|-i\rangle" />, while the final <MathFormula tex="Y" /> multiplies by global phase{' '}
                  <MathFormula tex="-1" /> and leaves the Bloch vector stationary at <MathFormula tex="-Y" />.
                </li>
              </ol>
            </>
          ),
          terms: ['Bloch Sphere', 'Clifford Group', 'T Gate (π/8 Gate)'],
        },
        {
          id: 'check-clifford-t-gottesman-knill',
          title: 'Diagnostic Check: Gottesman–Knill vs. Clifford + T Universality',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Clifford circuits (H, S, CNOT) normalize Pauli operators and simulate in O(n²) classical time; adding non-Clifford T gates creates dense SU(2) rotations outside stabilizer simulation.',
          visual: (
            <CheckQuestion
              scenario="A 500-qubit quantum circuit starts in |0⟩^⊗500, applies 20,000 Hadamard (H), Phase (S), and Controlled-NOT (CNOT) gates to create massive multi-qubit entanglement, and measures all 500 qubits in the Z-basis. A second circuit swaps just 40 of those S gates for T gates."
              prompt="How does classical simulability differ between the two circuits—and why?"
              options={[
                {
                  id: 'a',
                  label: 'Both circuits demand O(2⁵⁰⁰) classical memory because both generate 500-qubit entanglement',
                  detail: 'Assumes entanglement alone prevents efficient classical simulation.',
                },
                {
                  id: 'b',
                  label: 'Neither circuit is universal because the {H, T, CNOT} gate set lacks the Pauli-X bit flip',
                  detail: 'Forgets that X = H·Z·H and Z = T⁴ are already generated by H and T.',
                },
                {
                  id: 'c',
                  label: 'The T-gate circuit simulates faster classically because T is diagonal in the Z-basis',
                  detail: 'Assumes diagonal gates never increase classical simulation complexity.',
                },
                {
                  id: 'd',
                  label: '{H, S, CNOT} simulates in O(n²) via Gottesman–Knill, while T breaks stabilizer structure',
                  detail: 'Clifford gates map single Paulis to single Paulis in an O(n²) tableau, whereas T maps X to (X+Y)/√2, branching exponentially in T-count.',
                },
              ]}
              correctId="d"
              explanation="By the Gottesman–Knill theorem, any circuit composed exclusively of Clifford gates (H, S, CNOT) and Z-basis measurements on |0⟩^⊗n can be tracked in a binary Pauli stabilizer tableau in polynomial O(n²) classical time—even across 500 maximally entangled qubits. Replacing S with non-Clifford T gates conjugates X into (X+Y)/√2, causing stabilizer decompositions to branch exponentially in the number of T gates while unlocking universal quantum computation."
            />
          ),
          notes: (
            <>
              <p>
                Look closely at Option C’s subtle trap: even though the <MathFormula tex="T" /> gate matrix{' '}
                <code>diag(1, e^(iπ/4))</code> is diagonal in the computational <MathFormula tex="Z" />-basis, sandwiching
                it between Hadamard gates (<code>H T H</code>) rotates around the orthogonal <MathFormula tex="X" />-axis
                and splits single Pauli stabilizer terms into linear combinations (<MathFormula tex="TXT^\dagger = (X+Y)/\sqrt{2}" />).
              </p>
              <p>
                That branching is why replacing just 40 <code>S</code> gates with 40 <code>T</code> gates breaks the
                polynomial <MathFormula tex="O(n^2)" /> Gottesman–Knill stabilizer tableau simulation while simultaneously
                unlocking dense universal quantum computation over <MathFormula tex="\mathrm{SU}(2)" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
