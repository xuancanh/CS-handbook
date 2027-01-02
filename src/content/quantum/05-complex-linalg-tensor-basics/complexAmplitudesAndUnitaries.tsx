import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ClassicalVsQuantumPathsSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of classical non-negative probability addition versus quantum complex amplitude interference where opposite phases cancel to zero"
    >
      <defs>
        <marker id="cvq-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cvq-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left panel: Classical Probability */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--warn)">
        A. Classical Probabilities (p ∈ [0, 1], Real ≥ 0)
      </text>
      <text x="32" y="52" fontSize="10.2" fill="var(--text-muted)">
        Two routes to target outcome: weights can only add
      </text>

      <rect x="34" y="72" width="146" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="107" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path 1: p₁ = +0.50
      </text>

      <rect x="34" y="118" width="146" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="107" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path 2: p₂ = +0.50
      </text>

      <line x1="184" y1="90" x2="232" y2="108" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#cvq-arr-warn)" />
      <line x1="184" y1="136" x2="232" y2="118" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#cvq-arr-warn)" />

      <rect x="238" y="84" width="144" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="310" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P = p₁ + p₂ = 1.00
      </text>
      <text x="310" y="128" textAnchor="middle" fontSize="9.8" fill="var(--warn)">
        Never cancels (p ≥ 0)
      </text>

      <rect x="32" y="168" width="350" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="189" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-secondary)">
        Adding a second open path NEVER lowers detection odds
      </text>

      {/* Right panel: Quantum Complex Amplitudes */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        B. Quantum Amplitudes (z = a + bi ∈ ℂ)
      </text>
      <text x="438" y="52" fontSize="10.2" fill="var(--text-muted)">
        Sum amplitudes FIRST, square magnitude SECOND: P = |z₁ + z₂|²
      </text>

      <rect x="440" y="72" width="152" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="516" y="94" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path 1: z₁ = +1/√2
      </text>

      <rect x="440" y="118" width="152" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="516" y="140" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path 2: z₂ = −1/√2
      </text>

      <line x1="596" y1="90" x2="640" y2="108" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cvq-arr-ok)" />
      <line x1="596" y1="136" x2="640" y2="118" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cvq-arr-ok)" />

      <rect x="646" y="84" width="144" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="718" y="108" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |z₁ + z₂|² = |0|² = 0
      </text>
      <text x="718" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Destructive cancel!
      </text>

      <rect x="438" y="168" width="350" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="189" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--ok)">
        Wave interference powers quantum search &amp; factoring speedups
      </text>
    </svg>
  );
}

function ArgandPlaneSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Argand complex plane illustrating Cartesian z = a + bi, Polar Euler form r*e^(i*theta), and complex conjugate reflection z* = a - bi"
    >
      <defs>
        <marker id="arg-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="arg-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Argand Diagram */}
      <rect x="14" y="10" width="390" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="32" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Argand Plane (Real Re vs. Imaginary Im)
      </text>

      {/* Coordinate axes centered at (160, 122) */}
      <line x1="48" y1="122" x2="352" y2="122" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="160" y1="44" x2="160" y2="196" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="360" y="126" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Re(z)
      </text>
      <text x="168" y="54" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Im(z)
      </text>

      {/* Unit circle dashed */}
      <circle cx="160" cy="122" r="76" fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />

      {/* z = r e^{i pi/3} -> cos(60)=0.5 -> +38px, sin(60)=0.866 -> -65.8px */}
      <line x1="160" y1="122" x2="198" y2="56" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#arg-arr-acc)" />
      <line x1="198" y1="56" x2="198" y2="122" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 2" />
      <text x="208" y="60" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        z = a + bi = r·e^(iθ)
      </text>
      <text x="180" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        θ
      </text>

      {/* Conjugate z* -> (198, 188) */}
      <line x1="160" y1="122" x2="198" y2="188" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#arg-arr-pur)" />
      <line x1="198" y1="122" x2="198" y2="188" stroke="var(--purple)" strokeWidth="1.1" strokeDasharray="3 2" />
      <text x="208" y="188" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        z* = a − bi = r·e^(−iθ)
      </text>

      {/* Right: Worked Identities Box */}
      <rect x="420" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        Worked Example: z = 0.5 + (√3/2)i = e^(iπ/3)
      </text>

      <rect x="438" y="48" width="350" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="450" y="66" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Modulus r = |z| = √(0.5² + 0.866²) = 1.00
      </text>
      <text x="450" y="83" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Phase θ = atan2(√3/2, 0.5) = π/3 rad (60°)
      </text>

      <rect x="438" y="102" width="350" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="450" y="120" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Gate rotation multiplies phases: z₁ · z₂ = r₁r₂·e^(i(θ₁+θ₂))
      </text>
      <text x="450" y="137" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Applying e^(iπ/3) three times: (e^(iπ/3))³ = e^(iπ) = −1
      </text>

      <rect x="438" y="156" width="350" height="40" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="450" y="180" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Born Probability: |z|² = z*·z = r·e^(−iθ)·r·e^(iθ) = r²
      </text>
    </svg>
  );
}

function OrthonormalBasesSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Orthonormal computational basis |0⟩, |1⟩ rotated by 45 degrees into Hadamard basis |+⟩, |-⟩ showing Cauchy-Schwarz inner product overlap"
    >
      <defs>
        <marker id="ob-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ob-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Panel A: Geometry */}
      <rect x="14" y="10" width="366" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="32" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Two Orthonormal Bases in Real Plane Slice
      </text>

      {/* Origin at (154, 146) */}
      <line x1="154" y1="146" x2="262" y2="146" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#ob-arr-acc)" />
      <text x="270" y="150" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |0⟩ = [1, 0]ᵀ
      </text>

      <line x1="154" y1="146" x2="154" y2="54" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#ob-arr-acc)" />
      <text x="164" y="58" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |1⟩ = [0, 1]ᵀ
      </text>

      {/* |+> at 45 deg up-right: (154+76, 146-76) = (230, 70) */}
      <line x1="154" y1="146" x2="230" y2="70" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#ob-arr-teal)" />
      <text x="238" y="74" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |+⟩ = (|0⟩+|1⟩)/√2
      </text>

      {/* |-> at 45 deg up-left: (154-76, 146-76) = (78, 70) */}
      <line x1="154" y1="146" x2="78" y2="70" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#ob-arr-teal)" />
      <text x="28" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |-⟩
      </text>

      <text x="197" y="176" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ⟨0|1⟩ = 0 (90° apart) &amp; ⟨+|−⟩ = 0 (90° apart)
      </text>

      {/* Panel B: Inner product rules */}
      <rect x="398" y="10" width="408" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="416" y="33" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Conjugate Inner Product ⟨ψ|φ⟩ &amp; Cauchy–Schwarz
      </text>

      <rect x="416" y="48" width="372" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="428" y="65" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨ψ|φ⟩ = ψ₀*φ₀ + ψ₁*φ₁  (Conjugate the LEFT bra!)
      </text>
      <text x="428" y="81" fontSize="9.8" fill="var(--text-secondary)">
        Without conjugation, [1, i]ᵀ would have norm² = 1² + i² = 0!
      </text>

      <rect x="416" y="98" width="372" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="428" y="115" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |⟨ψ|φ⟩| ≤ ||ψ||·||φ||  (Cauchy–Schwarz Inequality)
      </text>
      <text x="428" y="131" fontSize="9.8" fill="var(--text-secondary)">
        For unit kets, transition overlap |⟨+|0⟩|² = (1/√2)² = 0.50 ∈ [0, 1]
      </text>

      <rect x="416" y="146" width="372" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="602" y="169" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-secondary)">
        Orthogonal states (⟨ψ|φ⟩ = 0) are 100% distinguishable by measurement
      </text>
    </svg>
  );
}

const NUMPY_UNITARY_CODE = `import numpy as np

# 1. Define Hadamard H and Phase S in FP64 complex128
inv_sqrt2 = 1.0 / np.sqrt(2.0)
H = np.array([[inv_sqrt2,  inv_sqrt2],
              [inv_sqrt2, -inv_sqrt2]], dtype=np.complex128)
S = np.array([[1.0, 0.0],
              [0.0, 1.0j]], dtype=np.complex128)

def is_unitary(U: np.ndarray, tol: float = 1e-12) -> bool:
    U_dag = U.conj().T          # MUST conjugate + transpose!
    return bool(np.allclose(U_dag @ U, np.eye(U.shape[0]), atol=tol))

assert is_unitary(H) and is_unitary(S)
assert not np.allclose(S.T @ S, np.eye(2))  # S.T @ S = Z != I!

# 2. Evolve |0> through H -> S -> H and verify Born norm
ket_0 = np.array([1.0, 0.0], dtype=np.complex128)
psi = H @ S @ H @ ket_0
probs = np.abs(psi) ** 2        # |alpha|^2, |beta|^2
assert np.isclose(np.sum(probs), 1.0, atol=1e-12)
print("Output ket:", np.round(psi, 4), "P(|0>, |1>):", np.round(probs, 4))`;

export const complexAmplitudesAndUnitariesTopic: Topic = {
  id: 'complex-amplitudes-and-unitaries',
  number: '1.1',
  title: 'Complex Amplitudes, Inner Products, Unitary Operators & Observables',
  summary:
    'Bridge standard programming intuition into quantum linear algebra: complex amplitudes z = r·e^(iθ), Born probability |z|², Dirac inner products ⟨ψ|φ⟩, Unitary conservation U†U = I, and Hermitian observables O† = O.',
  status: 'ready',
  sections: [
    {
      id: 'complex-numbers-polar-argand',
      number: '1.1.1',
      title: 'Complex Amplitudes, Polar Phase & Interference',
      depth: 'concept',
      summary:
        'Introduce complex amplitudes z = a + bi = r·e^(iθ) as 2D probability phasors, distinguish Born magnitude |z|² from polar phase θ, and trace constructive vs. destructive interference.',
      terms: [
        'Complex Amplitude',
        'Argand Plane',
        'Euler Formula',
        'Born Rule',
        'Destructive Interference',
      ],
      slides: [
        {
          id: 'complex-amplitudes-motivation',
          title: 'Why Probabilities Need a Complex Square Root',
          subtitle:
            'Classical probabilities p ∈ [0, 1] can only add; quantum amplitudes z = a + bi carry phase so paths can cancel',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Quantum mechanics replaces non-negative probabilities with complex amplitudes z ∈ ℂ whose squared magnitude |z|² yields probability only at measurement.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ClassicalVsQuantumPathsSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                  <div className="panel-box-title">The Core Algebraic Shift: Complex Numbers, Dirac Kets &amp; Born Rule</div>
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                    A <strong>complex number</strong> <MathFormula tex="z = a + bi \in \mathbb{C}" /> pairs two real numbers{' '}
                    <MathFormula tex="a, b \in \mathbb{R}" /> using the imaginary unit <MathFormula tex="i^2 = -1" />.
                    In <strong>Dirac ket notation</strong>, a column vector is written inside a vertical bar and angle
                    bracket: <MathFormula tex="|0\rangle = [1, 0]^T" /> (classical bit <code>0</code>),{' '}
                    <MathFormula tex="|1\rangle = [0, 1]^T" /> (bit <code>1</code>), and a general single-qubit{' '}
                    <strong>superposition</strong> is <MathFormula tex="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle = [\alpha, \beta]^T" />{' '}
                    with complex amplitudes <MathFormula tex="\alpha, \beta \in \mathbb{C}" />.
                    When measured, the <strong>Born Rule</strong> turns amplitudes into probabilities:{' '}
                    <MathFormula tex="P(0) = |\alpha|^2 = a^2 + b^2" /> and <MathFormula tex="P(1) = |\beta|^2" />,
                    always normalized so <MathFormula tex="|\alpha|^2 + |\beta|^2 = 1" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why Real Negative Numbers Are Not Enough">
                  You might ask: why not just allow signed real weights <MathFormula tex="[-1, 1]" /> instead of{' '}
                  <MathFormula tex="\mathbb{C}" />? Two physical symmetries force complex numbers: (1) continuous{' '}
                  <em>phase rotation</em> <MathFormula tex="e^{i\theta}" /> requires a 2D plane so intermediate gates
                  like the square-root-of-NOT (<MathFormula tex="\sqrt{X}" />) exist; and (2) composing two independent
                  qubits via tensor products preserves exact degree-of-freedom counting only over <MathFormula tex="\mathbb{C}" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read Panel A on the left first: in classical randomized algorithms (Monte Carlo simulation or Markov
                chains), state transitions carry non-negative real weights <MathFormula tex="p_k \ge 0" /> summing to{' '}
                <MathFormula tex="\sum p_k = 1" /> (an <MathFormula tex="L_1" /> norm). When Path 1 (<MathFormula tex="0.50" />)
                and Path 2 (<MathFormula tex="0.50" />) both lead to the target outcome, their weights can only add up
                to <MathFormula tex="1.00" /> — opening an extra classical path can never lower detection odds.
              </p>
              <p>
                Now contrast Panel B on the right: quantum states are column vectors written in <strong>Dirac ket
                notation</strong> (<MathFormula tex="|\psi\rangle = [\alpha, \beta]^T" />) weighted by an{' '}
                <MathFormula tex="L_2" /> norm (<MathFormula tex="|\alpha|^2 + |\beta|^2 = 1" />). Here, the two
                incoming complex amplitudes <MathFormula tex="+1/\sqrt{2}" /> and <MathFormula tex="-1/\sqrt{2}" />{' '}
                sum linearly <em>before</em> squaring: <MathFormula tex="|(+1/\sqrt{2}) + (-1/\sqrt{2})|^2 = |0|^2 = 0" />.
                That destructive interference steers probability away from wrong answers and toward correct ones.
              </p>
            </>
          ),
          references: [
            {
              label: 'Zur Quantenmechanik der Stoßvorgänge (Origin of the Born Probability Rule)',
              authors: 'Born, M.',
              venue: 'Zeitschrift für Physik, 37(12), pp. 863–867',
              year: 1926,
            },
            {
              label: 'Quantum Computation and Quantum Information (Ch. 1 & 2)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press (10th Anniversary ed.)',
              year: 2010,
            },
          ],
        },
        {
          id: 'polar-euler-argand-plane',
          title: 'Cartesian vs. Polar Form: Euler’s Formula z = r·e^(iθ)',
          subtitle:
            'Addition happens in Cartesian (a, b); quantum gate phase rotations multiply cleanly in Polar (r, θ)',
          tag: 'Formal Theory · Complex Plane',
          fragments: 2,
          takeaway:
            'Complex conjugation z* = r·e^(−iθ) reflects z across the Real axis so that |z|² = z*·z = r² always strips phase into a real non-negative probability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ArgandPlaneSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Euler’s Polar Conversion</div>
                    <MathFormula tex="z = a + bi = r(\cos\theta + i\sin\theta) = r e^{i\theta}" display />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Radius <MathFormula tex="r = \sqrt{a^2 + b^2}" /> sets measurement odds (<MathFormula tex="r^2" />);
                      angle <MathFormula tex="\theta = \operatorname{atan2}(b, a)" /> sets interference phase.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Rotation by Multiplication</div>
                    <MathFormula tex="(r_1 e^{i\theta_1})(r_2 e^{i\theta_2}) = (r_1 r_2)\,e^{i(\theta_1 + \theta_2)}" display />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A quantum phase gate (<MathFormula tex="Z, S, T" />) multiplies <MathFormula tex="|1\rangle" /> by{' '}
                      <MathFormula tex="e^{i\phi}" />, rotating its phasor counterclockwise by <MathFormula tex="\phi" /> without changing <MathFormula tex="r" />.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Avoid the Naive Square z² Trap">
                  In real arithmetic, squaring <MathFormula tex="x" /> gives <MathFormula tex="x^2 \ge 0" />. In complex
                  arithmetic, <MathFormula tex="(i)^2 = -1" /> is <em>negative</em>, which cannot be a probability! You
                  must always multiply by the <strong>complex conjugate</strong>{' '}
                  <MathFormula tex="z^* = a - bi = r e^{-i\theta}" /> so that{' '}
                  <MathFormula tex="|z|^2 = z^* z = a^2 + b^2 \ge 0" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a complex amplitude <MathFormula tex="z = r e^{i\theta}" /> as a tiny 2D clock hand (phasor) of
                length <MathFormula tex="r" /> pointing at angle <MathFormula tex="\theta" />. Multiplying two unit-length
                complex numbers (<MathFormula tex="r_1 = r_2 = 1" />) is purely a 2D rotation by <MathFormula tex="\theta_1 + \theta_2" />.
              </p>
              <p>
                Notice how convenient both representations are: software simulators store <MathFormula tex="(a, b)" /> in
                memory (e.g., two 64-bit Double-Precision Floating Point (FP64) values) because vector addition is{' '}
                <MathFormula tex="(a_1 + a_2) + (b_1 + b_2)i" />, whereas gate designers reason in polar angles{' '}
                <MathFormula tex="\theta" /> because phase gates add angles modulo <MathFormula tex="2\pi" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 1 & 4: Complex Vector Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'interference-worked-derivation',
          title: 'Worked Derivation: How Relative Phase Drives Interference',
          subtitle:
            'Trace an arbitrary relative phase θ through a Hadamard recombination step by step',
          tag: 'Mechanism · Worked Proof',
          fragments: 0,
          takeaway:
            'Relative phase θ between |0⟩ and |1⟩ converts directly into measurable probability cos²(θ/2) vs. sin²(θ/2) after a Hadamard gate.',
          visual: (
            <Derivation
              title="Tracing Relative Phase θ Through Hadamard Interference"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Prepare Equal Superposition With Relative Phase θ',
                  tex: '|\\psi(\\theta)\\rangle = \\frac{1}{\\sqrt{2}}|0\\rangle + \\frac{e^{i\\theta}}{\\sqrt{2}}|1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ e^{i\\theta} \\end{pmatrix}',
                  note: 'Before recombination, measuring |ψ(θ)⟩ directly yields P(0) = |1/√2|² = 0.5 and P(1) = |e^(iθ)/√2|² = 0.5 for EVERY θ.',
                },
                {
                  label: 'Apply Hadamard Matrix H to Mix Computational Paths',
                  tex: 'H|\\psi(\\theta)\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} \\cdot \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ e^{i\\theta} \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 1 + e^{i\\theta} \\\\ 1 - e^{i\\theta} \\end{pmatrix}',
                  note: 'Each basis state receives two interfering amplitude contributions: sum (1 + e^(iθ)) on |0⟩ and difference (1 − e^(iθ)) on |1⟩.',
                },
                {
                  label: 'Factor Half-Angle Phase e^(iθ/2) Using Euler’s Identity',
                  tex: '1 + e^{i\\theta} = e^{i\\theta/2}\\left(e^{-i\\theta/2} + e^{i\\theta/2}\\right) = 2 e^{i\\theta/2}\\cos\\!\\left(\\frac{\\theta}{2}\\right)',
                  note: 'Similarly, 1 − e^(iθ) = −2i·e^(iθ/2)·sin(θ/2). Factoring e^(iθ/2) isolates a unit-modulus global factor.',
                },
                {
                  label: 'Compute Born Probabilities P(0) and P(1)',
                  tex: 'P(0) = \\left|e^{i\\theta/2}\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\right|^2 = \\cos^2\\!\\left(\\frac{\\theta}{2}\\right), \\qquad P(1) = \\sin^2\\!\\left(\\frac{\\theta}{2}\\right)',
                  note: 'At θ = 0: P(0) = 1, P(1) = 0 (constructive on |0⟩). At θ = π: P(0) = 0, P(1) = 1 (destructive on |0⟩). Note P(0) + P(1) = 1 always.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This four-line derivation is the beating heart of almost every quantum algorithm—from Mach–Zehnder optical
                interferometers to Grover search and Quantum Fourier Transform phase readouts.
              </p>
              <p>
                Notice that in Step 1, <MathFormula tex="\theta" /> is completely invisible if you measure immediately.
                Only after applying <MathFormula tex="H" /> to make the <MathFormula tex="|0\rangle" /> and{' '}
                <MathFormula tex="|1\rangle" /> branches collide does the relative phase <MathFormula tex="\theta" />{' '}
                translate into a probability swing <MathFormula tex="\cos^2(\theta/2)" />.
              </p>
            </>
          ),
        },
        {
          id: 'check-complex-phase-interference',
          title: 'Diagnostic Check: Orthogonal Phasor Interference',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Complex Interference',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Suppose a qubit is in state |ψ(π/2)⟩ = (1/√2)|0⟩ + (e^(iπ/2)/√2)|1⟩, where e^(iπ/2) = i. We apply one Hadamard gate H and then measure in {|0⟩, |1⟩}."
              prompt="What is the resulting probability P(0) of observing outcome 0?"
              options={[
                {
                  id: 'a',
                  label: 'P(0) = 0.50 (50%)',
                  detail: '|(1 + i) / 2|² = (1² + 1²) / 4 = 2/4 = 0.50',
                },
                {
                  id: 'b',
                  label: 'P(0) = 1.00 (100%)',
                  detail: 'Assumes amplitudes add constructively regardless of 90° phase',
                },
                {
                  id: 'c',
                  label: 'P(0) = 0.00 (0%)',
                  detail: 'Assumes any nonzero phase causes complete destructive cancellation',
                },
                {
                  id: 'd',
                  label: 'P(0) = 0.25 (25%)',
                  detail: 'Mistakenly computes |1/2|² without adding the imaginary i component',
                },
              ]}
              correctId="a"
              explanation="Using H|ψ(π/2)⟩ = [(1 + i)/2, (1 − i)/2]ᵀ, the amplitude on |0⟩ is (1 + i)/2. Taking squared modulus gives |1 + i|² / 4 = (1² + 1²)/4 = 0.50 (equivalently cos²(π/4) = 0.50). Because 1 and i are 90° apart in the Argand plane, their magnitudes combine by Pythagoras rather than reinforcing or canceling."
            />
          ),
          notes: (
            <p>
              Orthogonal complex phasors (<MathFormula tex="\theta = \pi/2" />) neither constructively double nor
              destructively cancel—they add at right angles in the Argand plane, giving{' '}
              <MathFormula tex="|1 + i| = \sqrt{2}" /> and <MathFormula tex="P(0) = 0.50" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'inner-products-unitaries-hermitian',
      number: '1.1.2',
      title: 'Inner Products, Adjoints, Unitary Matrices & Hermitian Observables',
      depth: 'mechanism',
      summary:
        'Formalize Dirac inner products ⟨ψ|φ⟩, Cauchy–Schwarz bounds, conjugate-transpose adjoints (A†), Unitary norm preservation (U†U = I), and Hermitian observables (O† = O) with real eigenvalues.',
      prerequisites: ['Section 1.1.1 (Complex Amplitudes & Polar Phase)'],
      terms: [
        'Dirac Inner Product',
        'Cauchy–Schwarz Inequality',
        'Adjoint (Conjugate Transpose)',
        'Unitary Matrix',
        'Hermitian Observable',
        'Spectral Theorem',
      ],
      slides: [
        {
          id: 'inner-product-cauchy-schwarz',
          title: 'Dirac Inner Products ⟨ψ|φ⟩, Orthogonality & Cauchy–Schwarz',
          subtitle:
            'Why the left vector must be conjugated—and how |⟨ψ|φ⟩|² bounds quantum state similarity',
          tag: 'Formal Theory · Hilbert Space',
          fragments: 2,
          takeaway:
            'The conjugate-linear inner product ⟨ψ|φ⟩ = ∑ ψᵢ*φᵢ guarantees positive vector norms ||ψ||² ≥ 0 and bounds transition probabilities via Cauchy–Schwarz: |⟨ψ|φ⟩|² ≤ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OrthonormalBasesSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Formal Properties in ℂᵈ</div>
                    <MathFormula tex="\langle\psi|\phi\rangle = \sum_{k=0}^{d-1} \psi_k^* \phi_k = \langle\phi|\psi\rangle^*" display />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Swapping bra and ket conjugates the scalar result. Positive-definiteness:{' '}
                      <MathFormula tex="\langle\psi|\psi\rangle = \sum |\psi_k|^2 \ge 0" /> with equality iff{' '}
                      <MathFormula tex="|\psi\rangle = 0" />.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Cauchy–Schwarz &amp; State Fidelity</div>
                    <MathFormula tex="|\langle\psi|\phi\rangle| \le \|\psi\|\,\|\phi\| \implies |\langle\psi|\phi\rangle|^2 \in [0, 1]" display />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For normalized kets, <MathFormula tex="F(|\psi\rangle, |\phi\rangle) = |\langle\psi|\phi\rangle|^2" />{' '}
                      is <strong>pure-state fidelity</strong>: <MathFormula tex="1" /> iff identical up to global phase,{' '}
                      <MathFormula tex="0" /> iff orthogonal.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Distinguishability Theorem">
                  Two quantum states <MathFormula tex="|\psi\rangle" /> and <MathFormula tex="|\phi\rangle" /> can be
                  distinguished with 100% certainty in a single measurement <strong>if and only if</strong> they are
                  orthogonal (<MathFormula tex="\langle\psi|\phi\rangle = 0" />). Non-orthogonal states such as{' '}
                  <MathFormula tex="|0\rangle" /> and <MathFormula tex="|+\rangle" /> (<MathFormula tex="|\langle+|0\rangle|^2 = 0.5" />)
                  cannot be reliably separated in one shot—the geometric root of quantum key distribution security.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In standard real Euclidean geometry, the dot product <MathFormula tex="u \cdot v = \sum u_k v_k" /> is
                symmetric. In complex Hilbert spaces (<MathFormula tex="\mathbb{C}^d" />), symmetry breaks positive
                definiteness: <MathFormula tex="[1, i] \cdot [1, i] = 1^2 + i^2 = 0" /> for a nonzero vector!
              </p>
              <p>
                Dirac’s bra-ket convention solves this cleanly: turning a ket <MathFormula tex="|\psi\rangle" /> (column)
                into a bra <MathFormula tex="\langle\psi| = (|\psi\rangle)^\dagger" /> (conjugate-transpose row) restores
                positive lengths <MathFormula tex="\langle\psi|\psi\rangle = \sum |\psi_k|^2" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'A new notation for quantum mechanics',
              authors: 'Dirac, P. A. M.',
              venue: 'Mathematical Proceedings of the Cambridge Philosophical Society, 35(3), pp. 416–418',
              year: 1939,
            },
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 6: Inner Product Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'adjoint-and-unitary-matrices',
          title: 'The Adjoint (A†) & Unitary Operators (U†U = I)',
          subtitle:
            'Why closed quantum evolution must preserve the L₂ unit sphere—and why S.T @ S ≠ I is a classic simulator bug',
          tag: 'Mechanism · Unitary Invariant',
          fragments: 2,
          takeaway:
            'A matrix U is Unitary (U†U = UU† = I) iff it preserves inner products and Born probabilities ||U|ψ⟩||² = |||ψ⟩||² = 1 for every quantum state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">Adjoint (Conjugate Transpose) A†</div>
                  <MathFormula tex="(A^\dagger)_{jk} = A_{kj}^*, \qquad (AB)^\dagger = B^\dagger A^\dagger" display />
                  <div style={{ fontSize: '0.83rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Moving an operator from ket to bra flips its order and takes its adjoint:{' '}
                    <MathFormula tex="\langle\phi| (A|\psi\rangle) = (A^\dagger|\phi\rangle)^\dagger |\psi\rangle" />.
                  </div>
                </div>

                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Unitary Conservation Theorem
                  </div>
                  <MathFormula tex="\langle U\psi | U\psi \rangle = \langle\psi | U^\dagger U | \psi\rangle = \langle\psi | \psi\rangle = 1" display />
                  <div style={{ fontSize: '0.83rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    For this norm identity to hold for <em>every</em> ket <MathFormula tex="|\psi\rangle" />, we must have{' '}
                    <MathFormula tex="U^\dagger U = I \iff U^{-1} = U^\dagger" />.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">Worked Check: Pauli-Y and Phase-S Require Conjugation</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                    <div>
                      <strong>Pauli-Y:</strong>{' '}
                      <MathFormula tex="Y = \begin{pmatrix}0 & -i \\ i & 0\end{pmatrix}" /> &nbsp;⇒&nbsp;{' '}
                      <MathFormula tex="Y^T = \begin{pmatrix}0 & i \\ -i & 0\end{pmatrix} = -Y" />, while{' '}
                      <MathFormula tex="Y^\dagger = (Y^T)^* = \begin{pmatrix}0 & -i \\ i & 0\end{pmatrix} = Y" /> &nbsp;⇒&nbsp;{' '}
                      <MathFormula tex="Y^\dagger Y = I_2" /> ✓
                    </div>
                    <div>
                      <strong>Phase-S:</strong>{' '}
                      <MathFormula tex="S = \begin{pmatrix}1 & 0 \\ 0 & i\end{pmatrix}" /> &nbsp;⇒&nbsp;{' '}
                      <MathFormula tex="S^T S = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix} = Z \neq I_2" /> ✗, whereas{' '}
                      <MathFormula tex="S^\dagger S = \begin{pmatrix}1 & 0 \\ 0 & -i\end{pmatrix}\begin{pmatrix}1 & 0 \\ 0 & i\end{pmatrix} = I_2" /> ✓
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Silent Bug in Custom Quantum Simulators: .T Instead of .conj().T">
                  A classic bug when writing quantum state-vector simulators in Python/NumPy or C++ is calling plain
                  matrix transpose (<code>U.T</code>) instead of conjugate transpose (<code>U.conj().T</code>) when
                  computing inverse circuits <MathFormula tex="U^\dagger" /> or expectation values{' '}
                  <MathFormula tex="\langle\psi|O|\psi\rangle" />. Because real gates (<MathFormula tex="X, Z, H" />) pass
                  unit tests under <code>.T</code>, the bug hides until complex gates (<MathFormula tex="Y, S, T, R_x" />)
                  quietly invert phases and corrupt algorithm output!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Four equivalent characterizations of a <MathFormula tex="d \times d" /> Unitary matrix{' '}
                <MathFormula tex="U" /> appear constantly in quantum engineering interviews:
              </p>
              <ol>
                <li>
                  <strong>Algebraic:</strong> <MathFormula tex="U^\dagger U = U U^\dagger = I_d" /> (so{' '}
                  <MathFormula tex="U^{-1} = U^\dagger" /> at zero matrix-inversion cost!).
                </li>
                <li>
                  <strong>Geometric:</strong> <MathFormula tex="U" /> preserves all inner products{' '}
                  <MathFormula tex="\langle U\phi | U\psi \rangle = \langle\phi|\psi\rangle" /> and norms.
                </li>
                <li>
                  <strong>Basis Columns:</strong> The columns (and rows) of <MathFormula tex="U" /> form an orthonormal
                  basis of <MathFormula tex="\mathbb{C}^d" />.
                </li>
                <li>
                  <strong>Eigenvalues:</strong> Every eigenvalue of <MathFormula tex="U" /> has modulus{' '}
                  <MathFormula tex="|\lambda_k| = 1" />, i.e., <MathFormula tex="\lambda_k = e^{i\phi_k}" /> on the unit
                  circle (hence <MathFormula tex="|\det U| = 1" />).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'hermitian-observables-spectral',
          title: 'Hermitian Observables (O† = O) & Spectral Decomposition',
          subtitle:
            'Why physical measurements correspond to self-adjoint operators—and how Hermitian Hamiltonians generate Unitary gates',
          tag: 'Advanced Trade-Offs · Observables',
          fragments: 2,
          takeaway:
            'Hermitian operators (O† = O) guarantee real measurement outcomes λ ∈ ℝ and orthogonal eigenspaces, and generate Unitary time evolution via U(t) = exp(−iHt/ℏ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Hermitian Invariant: O = O†
                  </div>
                  <MathFormula tex="O = O^\dagger \implies \lambda_k \in \mathbb{R}, \quad \langle v_j | v_k \rangle = \delta_{jk}" display />
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Proof that eigenvalues are real: <MathFormula tex="\lambda \langle v|v\rangle = \langle v|O|v\rangle = \langle v|O^\dagger|v\rangle = \lambda^* \langle v|v\rangle \implies \lambda = \lambda^*" />.
                    Every Pauli matrix (<MathFormula tex="X, Y, Z" />) is both <strong>Hermitian AND Unitary</strong>{' '}
                    with eigenvalues <MathFormula tex="\pm 1" />!
                  </div>
                </div>

                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Spectral Decomposition &amp; Expectation Value
                  </div>
                  <MathFormula tex="O = \sum_{k} \lambda_k |v_k\rangle\langle v_k|, \qquad \langle O \rangle_\psi = \langle\psi|O|\psi\rangle = \sum_k \lambda_k |\langle v_k|\psi\rangle|^2" display />
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Expectation <MathFormula tex="\langle\psi|O|\psi\rangle" /> is the exact weighted average of
                    real outcomes <MathFormula tex="\lambda_k" /> under Born probabilities{' '}
                    <MathFormula tex="|\langle v_k|\psi\rangle|^2" />.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">Stone’s Bridge: How Hermitian Energy H Generates Unitary Gates U(t)</div>
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    In closed quantum hardware (superconducting transmons, trapped ions), a physical microwave or laser
                    pulse implements a <strong>Hermitian Hamiltonian</strong> <MathFormula tex="H = H^\dagger" /> over
                    duration <MathFormula tex="t" />, evolving the state via the matrix exponential{' '}
                    <MathFormula tex="U(t) = e^{-i H t / \hbar}" />. Because <MathFormula tex="H^\dagger = H" />,{' '}
                    <MathFormula tex="U(t)^\dagger = e^{+i H t / \hbar} = U(t)^{-1}" /> automatically—proving why
                    Schrödinger’s equation guarantees Unitary computation!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Staff Engineering Note: Measuring Non-Z Observables in Production">
                  Real Quantum Processing Units (QPUs) natively measure only in the computational <MathFormula tex="Z" />{' '}
                  basis. To estimate a Hermitian cost function (e.g., molecular Hamiltonian in Variational Quantum
                  Eigensolver (VQE) workloads), compilers decompose <MathFormula tex="O" /> into weighted Pauli strings
                  (<MathFormula tex="X, Y, Z" />) and prepend basis-change Unitary rotations (<MathFormula tex="H" /> for{' '}
                  <MathFormula tex="X" />, <MathFormula tex="H S^\dagger" /> for <MathFormula tex="Y" />) before readout.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the clean division of labor in quantum mechanics:
              </p>
              <ul>
                <li>
                  <strong>States</strong> are unit-norm vectors <MathFormula tex="|\psi\rangle \in \mathbb{C}^{2^n}" />.
                </li>
                <li>
                  <strong>Gates (Evolution)</strong> are <em>Unitary</em> matrices (<MathFormula tex="U^\dagger U = I" />)
                  that rotate states reversibly without losing probability.
                </li>
                <li>
                  <strong>Measurements (Observables)</strong> are <em>Hermitian</em> matrices (<MathFormula tex="O^\dagger = O" />)
                  whose real eigenvalues label physical detector readings and whose orthonormal eigenvectors form the
                  measurement basis.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Ch. 2.1–2.2: Postulates & Operators)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press',
              year: 2010,
            },
          ],
        },
        {
          id: 'complex-numpy-walkthrough',
          title: 'Code Walkthrough: Verifying Unitarity & Born Conservation in Python',
          subtitle:
            'Using 64-bit Double-Precision Floating Point (FP64) complex128 arithmetic to catch conjugate-transpose bugs',
          tag: 'Practice · NumPy Verification',
          fragments: 0,
          takeaway:
            'Always use .conj().T (never .T alone) for quantum adjoints and assert ∑|ψᵢ|² = 1.0 to 1e-12 floating-point tolerance.',
          visual: (
            <CodeWalkthrough
              title="unitary_and_born_check.py — Adjoint & Norm Verification"
              filename="unitary_and_born_check.py"
              language="python"
              code={NUMPY_UNITARY_CODE}
              steps={[
                {
                  title: 'Allocate Complex128 Operators',
                  lines: [3, 4, 5, 6, 7, 8],
                  tag: 'FP64 Complex',
                  explanation:
                    'Each complex128 entry stores two IEEE-754 64-bit Double-Precision Floating Point (FP64) numbers (16 bytes total: 8 B real + 8 B imaginary).',
                },
                {
                  title: 'Compute Exact Adjoint (.conj().T)',
                  lines: [10, 11, 12],
                  tag: 'U†U = I',
                  explanation:
                    'U.conj().T flips the sign of every imaginary component AND transposes rows/columns, testing U†U == I within floating-point tolerance 1e-12.',
                },
                {
                  title: 'Catch the Transpose-Only Trap',
                  lines: [14, 15],
                  tag: 'Bug Guard',
                  explanation:
                    'Notice S.T @ S equals Pauli-Z ([[1, 0], [0, -1]]), NOT the identity matrix I₂! Only S.conj().T @ S cancels i*(-i) = +1.',
                },
                {
                  title: 'Evolve State & Assert Born Norm = 1',
                  lines: [17, 18, 19, 20, 21, 22],
                  tag: 'Born Conservation',
                  explanation:
                    'Applying H @ S @ H to |0⟩ produces [(1+i)/2, (1-i)/2]ᵀ. Squaring moduli np.abs(psi)**2 yields [0.5, 0.5], summing to 1.0.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the four numbered steps in the code listing above from top to bottom. In lines 3–8, each{' '}
                <code>complex128</code> entry stores two IEEE-754 64-bit floating-point numbers (16 bytes total: 8 B real
                plus 8 B imaginary) to represent the Hadamard gate <MathFormula tex="H" /> and Phase gate{' '}
                <MathFormula tex="S" />. Lines 10–12 implement the exact adjoint check{' '}
                <code>U.conj().T @ U == I</code> rather than plain transpose <code>U.T</code>.
              </p>
              <p>
                Lines 14–15 demonstrate why that distinction is critical: for the complex gate <MathFormula tex="S" />,{' '}
                <code>S.T @ S</code> evaluates to Pauli-<MathFormula tex="Z" /> instead of the identity matrix{' '}
                <MathFormula tex="I_2" />, silently flipping phase signs in custom simulators! Finally, lines 17–22
                multiply right-to-left on <MathFormula tex="|0\rangle = [1, 0]^T" /> (<MathFormula tex="H|0\rangle = [1/\sqrt{2}, 1/\sqrt{2}]^T" />,
                then <MathFormula tex="S" /> multiplies the bottom entry by <MathFormula tex="i" />, then the second{' '}
                <MathFormula tex="H" /> recombines them into <MathFormula tex="[(1+i)/2, (1-i)/2]^T" />), verifying that
                Born probabilities <code>np.abs(psi)**2 = [0.5, 0.5]</code> sum cleanly to <MathFormula tex="1.0" />.
              </p>
            </>
          ),
        },
        {
          id: 'check-unitary-hermitian',
          title: 'Diagnostic Check: Properties of Unitary Matrices',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Unitary Invariants',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer implements a custom 2×2 complex gate U in a quantum simulator and wants to verify that it represents a valid closed-system quantum gate."
              prompt="Which property MUST hold for EVERY valid Unitary matrix U?"
              options={[
                {
                  id: 'a',
                  label: 'U must equal its own adjoint (U = U†)',
                  detail: 'That defines Hermitian matrices, not general Unitary gates (e.g., S† ≠ S and T† ≠ T)',
                },
                {
                  id: 'b',
                  label: 'The columns of U form an orthonormal basis (U†U = I)',
                  detail: 'Guarantees ||U|ψ⟩||² = ⟨ψ|U†U|ψ⟩ = |||ψ⟩||² = 1 and reversibility U⁻¹ = U†',
                },
                {
                  id: 'c',
                  label: 'All eigenvalues of U must be real numbers (±1)',
                  detail: 'Unitary eigenvalues satisfy |λ| = 1 on the complex unit circle (e.g., S has eigenvalue +i)',
                },
                {
                  id: 'd',
                  label: 'All matrix entries of U must be real (no imaginary i)',
                  detail: 'Complex phase gates such as S, T, and Pauli-Y require imaginary or complex entries',
                },
              ]}
              correctId="b"
              explanation="Unitarity (U†U = UU† = I) is equivalent to having orthonormal columns (and rows). Gates like S and T are Unitary without being Hermitian (U ≠ U†), have complex eigenvalues (+i, e^(iπ/4)), and use complex matrix entries—yet they always preserve inner products and Born probability norms."
            />
          ),
          notes: (
            <>
              <p>
                The key distinction here is between the two core matrix families you just met: <strong>Unitary</strong>{' '}
                matrices (<MathFormula tex="U^\dagger U = I" />) describe reversible closed-system <em>gates</em> whose
                columns form an orthonormal basis, so they preserve vector length and guarantee Born probabilities sum to{' '}
                <MathFormula tex="1" />. <strong>Hermitian</strong> matrices (<MathFormula tex="O^\dagger = O" />)
                describe physical <em>observables</em> whose eigenvalues are real numbers labeled on a detector.
              </p>
              <p>
                Gates such as <MathFormula tex="S = \mathrm{diag}(1, i)" /> and <MathFormula tex="T = \mathrm{diag}(1, e^{i\pi/4})" />{' '}
                are strictly Unitary without being Hermitian: they have complex eigenvalues on the unit circle (
                <MathFormula tex="|\lambda| = 1" />) and satisfy <MathFormula tex="U^\dagger \neq U" />. Only special
                self-inverse involutions like <MathFormula tex="X, Y, Z" /> and <MathFormula tex="H" /> happen to belong
                to both families simultaneously.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
