import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function RealFailureVsComplexSchurSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing why real orthogonal diagonalization fails on 2D rotations and defective shears, whereas Complex Schur triangularization A = U T U* works for every square matrix"
    >
      <defs>
        <marker id="cs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel 1: 2D Rotation */}
      <rect x="14" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="141" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Rotation R(90°) Fails Over ℝ
      </text>
      <text x="141" y="46" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        R = [[0, −1], [1, 0]] · λ² + 1 = 0
      </text>

      <circle cx="141" cy="112" r="40" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="141" y1="112" x2="181" y2="112" stroke="var(--accent)" strokeWidth="2.3" />
      <line x1="141" y1="112" x2="141" y2="72" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#cs-arr-warn)" />
      <path d="M 164 112 A 23 23 0 0 0 141 89" fill="none" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="184" y="115" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        x
      </text>
      <text x="147" y="75" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        Rx (90°)
      </text>

      <rect x="28" y="164" width="226" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="141" y="178" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zero invariant lines in ℝ²!
      </text>
      <text x="141" y="191" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Over ℂ²: λ = ±i, u = (1/√2)[1, ∓i]ᵀ
      </text>

      {/* Panel 2: Defective Shear */}
      <rect x="283" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Defective Shear Fails SΛS⁻¹
      </text>
      <text x="410" y="46" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        J = [[2, 1], [0, 2]] · am(2)=2, gm(2)=1
      </text>

      <line x1="322" y1="138" x2="494" y2="138" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#cs-arr-ok)" />
      <line x1="322" y1="138" x2="368" y2="80" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
      <line x1="322" y1="138" x2="444" y2="80" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#cs-arr-warn)" />
      <text x="466" y="152" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Only 1 eigvec e₁
      </text>
      <text x="454" y="79" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        e₂ sheared +e₁
      </text>

      <rect x="297" y="164" width="226" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="178" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Even over ℂ², S⁻¹ does NOT exist!
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Requires Jordan block or Schur T
      </text>

      {/* Panel 3: Universal Schur A = U T U* */}
      <rect x="552" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="679" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Schur Form A = UTU* (Always!)
      </text>
      <text x="679" y="46" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ∀ A ∈ ℂⁿˣⁿ: Unitary U, Triangular T
      </text>

      <rect x="576" y="64" width="206" height="86" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="679" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        U* U = I  (κ₂(U) = 1)
      </text>
      <text x="679" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        T = [ λ₁  ★  ★ ]
      </text>
      <text x="679" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}[  0  λ₂ ★ ]
      </text>
      <text x="679" y="134" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}[  0  0  λₙ ]
      </text>

      <rect x="566" y="164" width="226" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="679" y="178" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Normal (A*A=AA*) ⇒ T is Diagonal!
      </text>
      <text x="679" y="191" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Defective ⇒ T keeps upper ★ safely
      </text>
    </svg>
  );
}

function ComplexMatrixHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Taxonomy of complex matrices: General square matrices admit Schur UTU*, Normal matrices satisfy A*A = AA* and admit U Lambda U*, containing Hermitian, Skew-Hermitian, and Unitary subclasses"
    >
      {/* Outer Box: All Square Matrices C^{n x n} */}
      <rect x="14" y="10" width="792" height="188" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="32" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        All Square Matrices A ∈ ℂⁿˣⁿ — Always Admit Schur Form A = U T U* (U*U = I, T Upper Triangular)
      </text>

      {/* Normal Matrices Box */}
      <rect x="32" y="46" width="530" height="138" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="50" y="68" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Normal Matrices: A*A = AA*  ⇔  Unitarily Diagonalizable A = U Λ U*
      </text>

      {/* Subclass 1: Hermitian */}
      <rect x="48" y="82" width="156" height="88" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="126" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Hermitian
      </text>
      <text x="126" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        A* = A
      </text>
      <text x="126" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        λᵢ ∈ ℝ (real!)
      </text>
      <text x="126" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x*Ax ∈ ℝ
      </text>

      {/* Subclass 2: Skew-Hermitian */}
      <rect x="218" y="82" width="156" height="88" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="296" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Skew-Hermitian
      </text>
      <text x="296" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        A* = −A
      </text>
      <text x="296" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        λᵢ ∈ iℝ (pure imag)
      </text>
      <text x="296" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e^{'{tA}'} is Unitary!
      </text>

      {/* Subclass 3: Unitary */}
      <rect x="388" y="82" width="156" height="88" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="466" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        Unitary
      </text>
      <text x="466" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        U*U = UU* = I
      </text>
      <text x="466" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |λᵢ| = 1 (unit circle)
      </text>
      <text x="466" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ‖Ux‖₂ = ‖x‖₂
      </text>

      {/* Right Box: Non-Normal Matrices */}
      <rect x="578" y="46" width="212" height="138" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="684" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Non-Normal (A*A ≠ AA*)
      </text>
      <text x="684" y="90" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        T has non-zero ★ above diag
      </text>
      <text x="684" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Skewed eigvecs (κ(S) ≫ 1)
      </text>
      <text x="684" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Or defective Jordan blocks
      </text>
      <text x="684" y="152" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Transient growth possible!
      </text>
      <text x="684" y="168" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Jordan J exists; Schur T is safe
      </text>
    </svg>
  );
}

function SchurVsJordanVsQzSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Jordan Normal Form S J S^-1 (ill-conditioned and discontinuous), Schur Decomposition U T U* (unitarily stable), and QZ Generalized Schur Decomposition for Ax = lambda Bx"
    >
      {/* Left: Jordan */}
      <rect x="14" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="141" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        1. Jordan Form: A = S J S⁻¹
      </text>
      <text x="141" y="47" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exact algebraic canonical blocks
      </text>
      <rect x="28" y="60" width="226" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="141" y="79" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        J_k(λ) = λI + N  (1s on superdiag)
      </text>
      <text x="141" y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10⁻¹⁶ noise splits J₂(λ) into 2×1!
      </text>
      <text x="141" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Discontinuous &amp; κ₂(S) can be ∞
      </text>
      <text x="141" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Great for proofs &amp; Cayley–Hamilton
      </text>
      <text x="141" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NEVER compute numerically!
      </text>

      {/* Center: Schur */}
      <rect x="283" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        2. Schur Form: A = U T U*
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Backward-stable LAPACK workhorse
      </text>
      <rect x="297" y="60" width="226" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="79" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        U unitary (κ₂(U) = 1), T upper Δ
      </text>
      <text x="410" y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        diag(T) = eigenvalues λ₁, …, λₙ
      </text>
      <text x="410" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(A) = U f(T) U* preserves norms
      </text>
      <text x="410" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Real Schur: 1×1 &amp; 2×2 diag blocks
      </text>
      <text x="410" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        LAPACK dgees / scipy.linalg.schur
      </text>

      {/* Right: QZ Generalized */}
      <rect x="552" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="679" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        3. Generalized QZ: Ax = λBx
      </text>
      <text x="679" y="47" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Never invert ill-conditioned B!
      </text>
      <rect x="566" y="60" width="226" height="74" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="679" y="79" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        A = Q S Z* ,   B = Q T Z*
      </text>
      <text x="679" y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Q, Z unitary; S, T upper triangular
      </text>
      <text x="679" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        λᵢ = Sᵢᵢ / Tᵢᵢ  (Tᵢᵢ=0 ⇒ λ = ∞)
      </text>
      <text x="679" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Avoids forming B⁻¹A rounding cliff
      </text>
      <text x="679" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        LAPACK dgges / dggev (Moler–Stewart)
      </text>
    </svg>
  );
}

export const complexSpectralSchurAndJordanTopic: Topic = {
  id: 'complex-spectral-schur-jordan',
  number: '5.1',
  title: 'Complex Vector Spaces, Spectral/Schur Theorems & Jordan Canonical Form',
  summary:
    'See why real orthogonal diagonalization breaks on rotations and defective shears, master complex inner products and Normal/Hermitian/Unitary matrices, prove Schur Triangularization (A = UTU*) and the Complex Spectral Theorem, and connect QZ generalized eigenproblems, Sylvester Inertia, Jordan Normal Form, and Cayley–Hamilton.',
  status: 'ready',
  sections: [
    {
      id: 'complex-inner-products-normal-spectral',
      number: '5.1.1',
      title: 'Why Real Diagonalization Fails: Complex Spaces, Normal Matrices & Sylvester Inertia',
      depth: 'concept',
      summary:
        'Move from ℝⁿ to ℂⁿ via conjugate-transpose inner products ⟨x, y⟩ = x*y, classify Hermitian, Unitary, and Normal matrices (A*A = AA*), prove the Complex Spectral Theorem, and state Sylvester’s Law of Inertia.',
      prerequisites: ['Chapter 4 (linalg-03-eigen-psd): Eigenvalues, Symmetric Spectral Theorem, and Positive Semidefinite (PSD) forms'],
      terms: [
        'Conjugate Transpose (Adjoint)',
        'Hermitian Matrix',
        'Unitary Matrix',
        'Normal Matrix',
        'Complex Spectral Theorem',
        'Sylvester’s Law of Inertia',
      ],
      slides: [
        {
          id: 'why-real-orthogonal-fails',
          title: 'Why Real Orthogonal Diagonalization Fails on Rotations & Shears',
          subtitle:
            'In Chapter 4, every real symmetric matrix factored as QΛQᵀ. Step just outside A = Aᵀ—a 90° rotation or 2×2 shear—and real diagonalization breaks completely.',
          tag: 'Basics · Section 5.1.1',
          fragments: 3,
          takeaway:
            'Real matrices can lack real eigenvalues (rotations) or lack enough eigenvectors (defective shears); expanding to ℂⁿ fixes missing eigenvalues, and Schur form A = UTU* fixes defective eigenvectors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RealFailureVsComplexSchurSvg />
              <div
                style={{
                  padding: '0.58rem 0.85rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Complex Refresher:</strong>{' '}
                For <MathFormula tex="z = a + bi" /> (<MathFormula tex="i^2 = -1" />), the{' '}
                <strong>conjugate</strong> <MathFormula tex="\bar{z} = a - bi" /> flips the imaginary sign so{' '}
                <MathFormula tex="|z|^2 = \bar{z}z = a^2 + b^2 \ge 0" />. The{' '}
                <strong>conjugate transpose (adjoint)</strong> <MathFormula tex="A^* = \bar{A}^T" /> transposes and
                conjugates every entry. On <MathFormula tex="R = [[0,-1],[1,0]]" />,{' '}
                <MathFormula tex="R[1,-i]^T = [i,1]^T = i[1,-i]^T" /> and <MathFormula tex="R^*R = RR^* = I" />.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Missing Real Eigenvalues
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      The 90° rotation <MathFormula tex="R = [[0, -1], [1, 0]]" /> turns every nonzero real vector by{' '}
                      <MathFormula tex="90^\circ" />, so no ray in <MathFormula tex="\mathbb{R}^2" /> is invariant:{' '}
                      <MathFormula tex="\det(R - \lambda I) = \lambda^2 + 1 = 0" /> has only complex roots{' '}
                      <MathFormula tex="\lambda = \pm i" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Missing Eigenvectors (Defective)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      The shear <MathFormula tex="J = [[2, 1], [0, 2]]" /> has real eigenvalue{' '}
                      <MathFormula tex="\lambda = 2" /> (algebraic multiplicity 2), yet{' '}
                      <MathFormula tex="N(J - 2I) = \operatorname{span}\{e_1\}" /> has dimension 1. Even over{' '}
                      <MathFormula tex="\mathbb{C}^2" />, no invertible <MathFormula tex="S" /> satisfies{' '}
                      <MathFormula tex="J = S\Lambda S^{-1}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Two Upgrades Solve Both
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      First, by the Fundamental Theorem of Algebra, every <MathFormula tex="n \times n" /> matrix has{' '}
                      <MathFormula tex="n" /> eigenvalues in <MathFormula tex="\mathbb{C}" />. Second, relaxing diagonal{' '}
                      <MathFormula tex="\Lambda" /> to upper-triangular <MathFormula tex="T" /> makes{' '}
                      <MathFormula tex="A = U T U^*" /> hold for <em>every</em> square matrix!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Quick Complex-Number Refresher (Zero External Lookup):</strong> A complex number{' '}
                <MathFormula tex="z = a + bi" /> uses the imaginary unit <MathFormula tex="i^2 = -1" />. Its{' '}
                <strong>complex conjugate</strong> flips the sign of the imaginary part (<MathFormula tex="\bar{z} = a - bi" />),
                giving squared magnitude <MathFormula tex="|z|^2 = \bar{z} z = a^2 + b^2 \ge 0" />. The{' '}
                <strong>conjugate transpose</strong> (adjoint) <MathFormula tex="A^* = \bar{A}^T" /> both transposes
                and conjugates every entry!
              </p>
              <p>
                Now check the hand-traceable <MathFormula tex="2 \times 2" /> rotation matrix{' '}
                <MathFormula tex="R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}" /> over <MathFormula tex="\mathbb{C}^2" />:
              </p>
              <MathFormula
                tex="R \begin{bmatrix} 1 \\ -i \end{bmatrix} = \begin{bmatrix} i \\ 1 \end{bmatrix} = i \begin{bmatrix} 1 \\ -i \end{bmatrix}, \qquad R \begin{bmatrix} 1 \\ i \end{bmatrix} = \begin{bmatrix} -i \\ 1 \end{bmatrix} = -i \begin{bmatrix} 1 \\ i \end{bmatrix}."
                display
              />
              <p>
                Over <MathFormula tex="\mathbb{C}^2" />, <MathFormula tex="R" /> suddenly has two orthogonal unit
                eigenvectors! Check their complex dot product:{' '}
                <MathFormula tex="[1, i] \cdot [1, i]^T = 1(1) + i(i) = 1 - 1 = 0" /> (because we conjugate the first
                vector <MathFormula tex="[1, -i]^* = [1, +i]" />!). Why orthogonal? Because <MathFormula tex="R" /> is{' '}
                <strong>Normal</strong> (<MathFormula tex="R^* R = R R^* = I" />)—a class much larger than symmetric matrices!
              </p>
            </>
          ),
          terms: ['Complex Eigenvalue', 'Defective Matrix', 'Schur Triangularization'],
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 5 & Ch. 7: Eigenvalues and Operators on Complex Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'complex-inner-products-and-normal-classes',
          title: 'Complex Inner Products ⟨x, y⟩ = x*y, Hermitian, Unitary & Normal Matrices',
          subtitle:
            'Why positive-definite complex norms force conjugation in the inner product—and how A*A = AA* unifies symmetric, skew-symmetric, and orthogonal matrices',
          tag: 'Foundations · Section 5.1.1',
          fragments: 3,
          takeaway:
            'Defining ⟨x, y⟩ = x*y makes ‖x‖₂² = ∑|xᵢ|² ≥ 0, turns transpose Aᵀ into conjugate transpose A* = Āᵀ, and defines Normal matrices (A*A = AA*) as the exact class unitarily diagonalizable over ℂⁿ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ComplexMatrixHierarchySvg />
              <div
                style={{
                  padding: '0.55rem 0.85rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Concrete 2×2 Examples:</strong>{' '}
                <strong>Hermitian</strong> (<MathFormula tex="H^*=H" />):{' '}
                <MathFormula tex="[[2, 1-i],[1+i, 3]]" /> ·{' '}
                <strong>Unitary</strong> (<MathFormula tex="U^*U=I" />):{' '}
                <MathFormula tex="[[0,-1],[1,0]]" /> ·{' '}
                <strong>Normal</strong> (<MathFormula tex="N^*N=NN^*=2I" />):{' '}
                <MathFormula tex="[[1,-1],[1,1]]" /> (<MathFormula tex="\lambda = 1 \pm i" />) ·{' '}
                <strong>Non-Normal</strong> (<MathFormula tex="M^*M \neq MM^*" />):{' '}
                <MathFormula tex="[[1,2],[0,1]]" />.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Conjugate x*y?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Without conjugation, <MathFormula tex="[1, i][1, i]^T = 1 + i^2 = 0" /> gives a nonzero vector
                      zero length! Defining <MathFormula tex="x^* = \overline{x}^T" /> gives{' '}
                      <MathFormula tex="\langle x, y \rangle = x^* y = \sum_k \overline{x_k} y_k" />, so{' '}
                      <MathFormula tex="x^* x = \sum_k |x_k|^2 &gt; 0" /> for all <MathFormula tex="x \neq 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Hermitian &amp; Unitary
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Hermitian</strong> (<MathFormula tex="A^* = A" />) forces real diagonal entries and real
                      eigenvalues: <MathFormula tex="\lambda \|x\|_2^2 = x^* A x = (Ax)^* x = \overline{\lambda}\|x\|_2^2" />
                      . <strong>Unitary</strong> (<MathFormula tex="U^* U = I" />) preserves lengths and angles:{' '}
                      <MathFormula tex="(Ux)^*(Uy) = x^* y" /> and <MathFormula tex="|\lambda_i| = 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Normal: A*A = AA*
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Hermitian (<MathFormula tex="A^*=A" />), skew-Hermitian (<MathFormula tex="A^*=-A" />), unitary (
                      <MathFormula tex="A^*=A^{-1}" />), and circulant/Discrete Fourier Transform (DFT) matrices all
                      commute with their adjoint: <MathFormula tex="A^* A = A A^*" />. That single condition makes{' '}
                      <MathFormula tex="\|Ax\|_2 = \|A^* x\|_2" /> for every <MathFormula tex="x" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the taxonomy diagram from the outside in. Every square matrix in{' '}
                <MathFormula tex="\mathbb{C}^{n \times n}" /> sits in the outer box and always admits a Schur form{' '}
                <MathFormula tex="A = UTU^*" />. The blue inner box isolates <strong>Normal matrices</strong> (
                <MathFormula tex="A^*A = AA^*" />), where the upper triangle of <MathFormula tex="T" /> disappears and{' '}
                <MathFormula tex="A = U\Lambda U^*" /> becomes unitarily diagonalizable.
              </p>
              <p>
                Verify the complex inner product on the two normalized eigenvectors{' '}
                <MathFormula tex="u_1 = \frac{1}{\sqrt{2}}[1, -i]^T" /> and{' '}
                <MathFormula tex="u_2 = \frac{1}{\sqrt{2}}[1, i]^T" /> of the <MathFormula tex="90^\circ" /> rotation{' '}
                <MathFormula tex="R" />. Conjugating <MathFormula tex="u_1" /> flips <MathFormula tex="-i" /> to{' '}
                <MathFormula tex="+i" />:
              </p>
              <MathFormula
                tex="u_1^* u_2 = \frac{1}{2}\begin{bmatrix} 1 & +i \end{bmatrix}\begin{bmatrix} 1 \\ i \end{bmatrix} = \frac{1}{2}(1 + i^2) = 0, \qquad u_1^* u_1 = \frac{1}{2}(1 + |{-i}|^2) = 1."
                display
              />
              <p>
                Check the concrete <MathFormula tex="2\times 2" /> examples strip above by hand: for Hermitian{' '}
                <MathFormula tex="H = [[2, 1-i],[1+i, 3]]" />, transposing swaps the off-diagonals and conjugating flips
                their imaginary signs right back, giving <MathFormula tex="H^* = H" />. For non-Normal{' '}
                <MathFormula tex="M = [[1,2],[0,1]]" />, computing <MathFormula tex="M^*M = [[1,2],[2,5]]" /> versus{' '}
                <MathFormula tex="MM^* = [[5,2],[2,1]]" /> immediately exposes the mismatch—pushing <MathFormula tex="M" />{' '}
                into the orange right-hand box where transient growth and skewed eigenvectors live.
              </p>
              <Callout kind="invariant" title="Sesquilinearity Convention (Physics vs. Math)">
                In linear algebra and numerical computing (Golub &amp; Van Loan, Trefethen, NumPy/LAPACK),{' '}
                <MathFormula tex="\langle x, y \rangle = x^* y" /> is conjugate-linear in the first slot and linear in the
                second so that <MathFormula tex="\langle x, Ay \rangle = x^* A y = (A^* x)^* y = \langle A^* x, y \rangle" />
                . Note the reversal rule <MathFormula tex="(AB)^* = B^* A^*" /> and{' '}
                <MathFormula tex="(cA)^* = \overline{c} A^*" />.
              </Callout>
            </>
          ),
          terms: ['Conjugate Transpose (Adjoint)', 'Hermitian Matrix', 'Unitary Matrix', 'Normal Matrix'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Section 2.5: Normal Matrices)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'complex-spectral-and-sylvester-inertia',
          title: 'Complex Spectral Theorem (Normal ⇔ UΛU*) & Sylvester’s Law of Inertia',
          subtitle:
            'Prove when A = UΛU* holds over ℂⁿ via Schur triangularization, and see why congruence P*AP preserves the exact inertia signature (n₊, n₋, n₀)',
          tag: 'Foundations · Theorems & Invariants',
          fragments: 0,
          takeaway:
            'A matrix A ∈ ℂⁿˣⁿ is unitarily diagonalizable (A = UΛU*) if and only if A is Normal (A*A = AA*); separately, congruent transformations P*AP preserve the eigenvalue sign count (n₊, n₋, n₀) even though eigenvalues shift.',
          visual: (
            <Derivation
              title="Proof of the Complex Spectral Theorem & Sylvester’s Law of Inertia"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Schur Decomposition Gives A = UTU* (Proved in Section 5.1.2)',
                  tex: 'A = U T U^* \\quad (U^* U = I,\\; T \\text{ upper triangular})',
                  note: 'Every square matrix A ∈ ℂⁿˣⁿ is unitarily similar to an upper-triangular matrix T whose diagonal holds λ₁,…,λₙ.',
                },
                {
                  label: '2. Apply Normality A*A = AA* to Upper-Triangular T',
                  tex: 'T^* T = (U^* A^* U)(U^* A U) = U^* A^* A U = U^* A A^* U = T T^*',
                  note: 'Unitary similarity preserves normality! So upper-triangular T must also satisfy T*T = TT*.',
                },
                {
                  label: '3. Compare (1,1) Diagonal Entries of T*T and TT*',
                  tex: '|t_{11}|^2 = (T^*T)_{11} = (TT^*)_{11} = |t_{11}|^2 + \\sum_{j=2}^n |t_{1j}|^2 \\implies t_{12}=\\dots=t_{1n}=0',
                  note: 'Because sums of squared moduli are non-negative, every off-diagonal entry in row 1 vanishes! Induction across rows 2..n forces T = Λ = diag(λ₁,…,λₙ).',
                },
                {
                  label: '4. Conversely: If A = UΛU*, Check A*A = AA*',
                  tex: 'A^*A = U \\overline{\\Lambda}\\Lambda U^* = U \\Lambda \\overline{\\Lambda} U^* = A A^*',
                  note: 'Diagonal matrices commute! Thus A is unitarily diagonalizable ⇔ A is Normal (A*A = AA*).',
                },
                {
                  label: '5. Sylvester’s Law of Inertia for Hermitian Congruence P*AP',
                  tex: 'B = P^* A P \\; (\\det P \\neq 0) \\implies \\operatorname{In}(B) = (n_+, n_-, n_0) = \\operatorname{In}(A)',
                  note: 'Unlike similarity P⁻¹AP (which preserves eigenvalues), congruence P*AP changes eigenvalue magnitudes—yet preserves the exact counts of positive (n₊), negative (n₋), and zero (n₀) eigenvalues (proved via subspace dimension intersection on positive/negative eigenspaces!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Sylvester’s Law of Inertia</strong> connects to Chapter 1’s{' '}
                <MathFormula tex="L D L^*" /> factorization and optimization saddle-point counting! If{' '}
                <MathFormula tex="A" /> is Hermitian and <MathFormula tex="A = L D L^*" /> with unit lower-triangular{' '}
                <MathFormula tex="L" /> (<MathFormula tex="\det L = 1" />), then <MathFormula tex="D" /> is congruent
                to <MathFormula tex="A" />—so the signs of the cheap diagonal pivots <MathFormula tex="d_1, \dots, d_n" />{' '}
                count the exact inertia <MathFormula tex="(n_+, n_-, n_0)" /> of <MathFormula tex="A" /> in{' '}
                <MathFormula tex="O(n^3/3)" /> without ever running an <MathFormula tex="O(n^3)" /> eigensolver!
              </p>
              <Callout kind="production" title="Inertia Checking in Nonlinear Optimization (IPOPT / Saddle Detection)">
                Large-scale interior-point solvers (like IPOPT) factor KKT saddle-point systems with Bunch–Kaufman{' '}
                <MathFormula tex="P^T A P = L B L^T" /> and inspect the inertia <MathFormula tex="(n_+, n_-, n_0)" />{' '}
                directly from <MathFormula tex="B" />’s <MathFormula tex="1\times 1" /> and <MathFormula tex="2\times 2" />{' '}
                blocks to confirm second-order optimality or add Hessian regularization <MathFormula tex="\delta I" />!
              </Callout>
            </>
          ),
          terms: ['Complex Spectral Theorem', 'Normal Matrix', 'Sylvester’s Law of Inertia'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Section 4.5: Congruence and Sylvester’s Law of Inertia)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-complex-normal-sylvester',
          title: 'Diagnostic Check: Complex Inner Products, Normality & Sylvester Inertia',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Only Normal matrices (A*A = AA*) admit unitary diagonalization UΛU*, and Hermitian congruence P*AP preserves inertia (n₊, n₋, n₀) while shifting eigenvalue magnitudes.',
          visual: (
            <CheckQuestion
              scenario="Consider two complex matrices: M = [[1, 2], [0, 1]] and R = [[0, -1], [1, 0]], plus a Hermitian matrix H with eigenvalues {+5, +2, -3} transformed by congruence B = P* H P (det P ≠ 0)."
              prompt="Which statement accurately classifies M, R, and the spectrum of B = P* H P?"
              options={[
                {
                  id: 'a',
                  label: 'Both M and R are Normal (diagonalizable via UΛU*); B keeps exact eigenvalues {+5, +2, −3}',
                  detail: 'Any invertible real matrix commutes with its transpose and congruence preserves eigenvalues.',
                },
                {
                  id: 'b',
                  label: 'R is Normal (R*R = RR* = I, unitarily diagonalizable over ℂ²); M is non-Normal (M*M ≠ MM*); B has (n₊, n₋, n₀) = (2, 1, 0) though magnitudes shift',
                  detail: 'R*R = I = RR* puts λ = ±i on orthogonal complex eigenvectors; M*M = [[1,2],[2,5]] ≠ [[5,2],[2,1]] = MM*; Sylvester’s Law preserves signs under P*HP.',
                },
                {
                  id: 'c',
                  label: 'R is non-Normal because it lacks real eigenvalues; M is Normal because it is upper triangular',
                  detail: 'Upper-triangular matrices are already in Schur form so they must be Normal.',
                },
                {
                  id: 'd',
                  label: 'Neither M nor R is Normal; B can change (n₊, n₋, n₀) to (3, 0, 0) if P scales negative modes by i',
                  detail: 'Multiplying a column of P by i flips the sign of x*Hx from −3 to +3.',
                },
              ]}
              correctId="b"
              explanation="Check normality directly: RᵀR = RRᵀ = I, so R is unitary and therefore Normal—over ℂ², R = U diag(i, −i) U* with unitary U. By contrast, M*M = [[1,2],[2,5]] ≠ [[5,2],[2,1]] = MM*, so M is non-Normal (and defective). For B = P* H P, scaling a column by i multiplies (ix)*(H)(ix) = (−i)(i) x*Hx = +1·x*Hx, never flipping signs! By Sylvester’s Law of Inertia, B always retains (n₊, n₋, n₀) = (2, 1, 0)."
            />
          ),
          notes: (
            <>
              <p>
                Verify each piece of <strong>Option B</strong> by direct matrix multiplication:
              </p>
              <ul>
                <li>
                  <strong>Rotation <MathFormula tex="R" />:</strong> Because <MathFormula tex="R^*R = R^TR = I = RR^*" />,{' '}
                  <MathFormula tex="R" /> is unitary and therefore Normal—lacking <em>real</em> eigenvalues does not
                  prevent unitary diagonalization over <MathFormula tex="\mathbb{C}^2" />!
                </li>
                <li>
                  <strong>Shear <MathFormula tex="M" />:</strong> Upper triangular does <em>not</em> imply Normal. Here{' '}
                  <MathFormula tex="M^*M = [[1,2],[2,5]] \neq [[5,2],[2,1]] = MM^*" />, confirming <MathFormula tex="M" />{' '}
                  is non-Normal (and defective).
                </li>
                <li>
                  <strong>Complex inertia trap (Option D):</strong> In <MathFormula tex="P^* H P" />, scaling a column
                  by <MathFormula tex="i" /> multiplies by <MathFormula tex="\overline{i} \cdot i = (-i)(i) = +1" />,
                  NEVER <MathFormula tex="-1" />! That conjugation in <MathFormula tex="P^*" /> is precisely what
                  protects Sylvester’s Law of Inertia <MathFormula tex="(2, 1, 0)" /> over <MathFormula tex="\mathbb{C}^n" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'schur-qz-jordan-cayley-hamilton',
      number: '5.1.2',
      title: 'Schur Triangularization, QZ Generalized Eigenproblems, Jordan Form & Cayley–Hamilton',
      depth: 'mechanism',
      summary:
        'Prove Schur’s Theorem (A = UTU*) by induction, handle Ax = λBx via QZ decomposition without inverting B, unpack Jordan blocks and nilpotency, and derive the Cayley–Hamilton Theorem p(A) = 0.',
      prerequisites: ['Section 5.1.1 (Complex Inner Products & Normal Matrices)', 'Chapter 3 (QR / Orthonormal Bases)'],
      terms: [
        'Schur Decomposition',
        'Real Schur Form',
        'QZ Decomposition',
        'Jordan Normal Form',
        'Cayley–Hamilton Theorem',
        'Minimal Polynomial',
      ],
      slides: [
        {
          id: 'schur-triangularization-proof',
          title: 'Schur Triangularization (A = UTU*): Universal Existence Proof',
          subtitle:
            'Every square matrix A ∈ ℂⁿˣⁿ—even defective, skewed, or singular—is unitarily similar to an upper-triangular matrix T with eigenvalues on its diagonal',
          tag: 'Foundations · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Schur decomposition A = UTU* exists for EVERY square matrix over ℂ (proved by induction using 1 eigenvector + Gram–Schmidt extension) and stays backward-stable because κ₂(U) = 1.',
          visual: (
            <Derivation
              title="Existence Proof of Complex Schur Triangularization (A = U T U*)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Base Case n = 1 & Guarantee 1 Eigenpair Over ℂ',
                  tex: '\\det(A - \\lambda I) = 0 \\implies \\exists \\lambda_1 \\in \\mathbb{C},\\; u_1 \\in \\mathbb{C}^n:\\; A u_1 = \\lambda_1 u_1,\\; \\|u_1\\|_2 = 1',
                  note: 'By the Fundamental Theorem of Algebra, the characteristic polynomial has at least one complex root λ₁ and unit eigenvector u₁.',
                },
                {
                  label: '2. Complete u₁ to a Unitary Matrix V₁ = [u₁  W₁]',
                  tex: 'V_1 = [u_1 \\mid W_1] \\in \\mathbb{C}^{n \\times n}, \\qquad V_1^* V_1 = I_n',
                  note: 'Extend u₁ to an orthonormal basis of ℂⁿ (via Gram–Schmidt or Householder reflection, Chapter 3).',
                },
                {
                  label: '3. Block-Upper-Triangularize Under V₁* A V₁',
                  tex: 'V_1^* A V_1 = \\begin{bmatrix} u_1^* A u_1 & u_1^* A W_1 \\\\ W_1^* A u_1 & W_1^* A W_1 \\end{bmatrix} = \\begin{bmatrix} \\lambda_1 & b^* \\\\ 0 & A_1 \\end{bmatrix}',
                  note: 'Because Au₁ = λ₁u₁ and W₁*u₁ = 0 (orthogonality!), the bottom-left block W₁*(λ₁u₁) = 0 vanishes identically!',
                },
                {
                  label: '4. Apply Induction Hypothesis to (n−1) × (n−1) Submatrix A₁',
                  tex: 'A_1 = \\tilde{U} T_1 \\tilde{U}^* \\quad (\\tilde{U}^* \\tilde{U} = I_{n-1},\\; T_1 \\text{ upper triangular})',
                  note: 'By induction, the smaller subproblem A₁ admits a Schur decomposition with unitary Ũ.',
                },
                {
                  label: '5. Multiply Unitary Factors U = V₁ diag(1, Ũ)',
                  tex: 'U^* A U = \\begin{bmatrix} 1 & 0 \\\\ 0 & \\tilde{U}^* \\end{bmatrix} \\begin{bmatrix} \\lambda_1 & b^* \\\\ 0 & A_1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & \\tilde{U} \\end{bmatrix} = \\begin{bmatrix} \\lambda_1 & b^* \\tilde{U} \\\\ 0 & T_1 \\end{bmatrix} = T',
                  note: 'Products of unitary matrices remain unitary (U*U = I), and T is upper triangular with diag(T) = (λ₁,…,λₙ)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 5-step induction carefully—it is one of the cleanest proofs in all of linear algebra
                because it never assumes a full set of eigenvectors:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (Build one orthonormal frame):</strong> Over <MathFormula tex="\mathbb{C}" />, the
                  Fundamental Theorem of Algebra guarantees at least <em>one</em> eigenvalue{' '}
                  <MathFormula tex="\lambda_1" /> and unit eigenvector <MathFormula tex="u_1" />. Extending{' '}
                  <MathFormula tex="u_1" /> via Gram–Schmidt or Householder reflection creates a unitary matrix{' '}
                  <MathFormula tex="V_1 = [u_1 \mid W_1]" /> whose columns in <MathFormula tex="W_1" /> are all
                  orthogonal to <MathFormula tex="u_1" />.
                </li>
                <li>
                  <strong>Step 3 (Zero the first column below the diagonal):</strong> When we form{' '}
                  <MathFormula tex="V_1^* A V_1" />, the bottom-left block is{' '}
                  <MathFormula tex="W_1^* (A u_1) = \lambda_1 (W_1^* u_1) = 0" /> because every column of{' '}
                  <MathFormula tex="W_1" /> is perpendicular to <MathFormula tex="u_1" />. The top-left entry is{' '}
                  <MathFormula tex="u_1^* (\lambda_1 u_1) = \lambda_1" />.
                </li>
                <li>
                  <strong>Steps 4–5 (Shrink and compose):</strong> The bottom-right <MathFormula tex="(n-1)\times(n-1)" />{' '}
                  block <MathFormula tex="A_1" /> obeys the exact same theorem by induction (<MathFormula tex="A_1 = \tilde{U}T_1\tilde{U}^*" />).
                  Multiplying two unitary matrices <MathFormula tex="U = V_1 \operatorname{diag}(1, \tilde{U})" /> keeps{' '}
                  <MathFormula tex="U^*U = I" /> (so <MathFormula tex="\kappa_2(U) = 1" />!) and produces upper-triangular{' '}
                  <MathFormula tex="T" />.
                </li>
              </ul>
              <p>
                What if <MathFormula tex="A \in \mathbb{R}^{n \times n}" /> is real and we want to stay entirely in real
                arithmetic (avoiding complex floats)? By pairing each complex conjugate root pair{' '}
                <MathFormula tex="\alpha \pm i\beta" /> into a real <MathFormula tex="2 \times 2" /> diagonal block, every
                real matrix admits a <strong>Real Schur Decomposition</strong> <MathFormula tex="A = Q T Q^T" /> with{' '}
                <MathFormula tex="Q^T Q = I" /> and quasi-upper-triangular <MathFormula tex="T" /> containing{' '}
                <MathFormula tex="1 \times 1" /> blocks (real eigenvalues) and <MathFormula tex="2 \times 2" /> blocks{' '}
                <MathFormula tex="[[\alpha, \beta], [-\gamma, \alpha]]" /> (complex conjugate pairs). That is exactly
                what LAPACK’s <code>dgees</code> computes!
              </p>
            </>
          ),
          terms: ['Schur Decomposition', 'Real Schur Form'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Section 7.1 & 7.4: The Schur Decomposition)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'generalized-eigenproblems-and-qz',
          title: 'Generalized Eigenproblems (Ax = λBx) & QZ Decomposition',
          subtitle:
            'Why converting Ax = λBx into (B⁻¹A)x = λx destroys accuracy when B is singular or ill-conditioned—and how QZ triangularizes both A and B simultaneously',
          tag: 'Theory · Section 5.1.2',
          fragments: 3,
          takeaway:
            'The QZ decomposition factors A = QSZ* and B = QTZ* using two unitary matrices Q and Z, extracting generalized eigenvalues λᵢ = Sᵢᵢ/Tᵢᵢ (even λ = ∞ when Tᵢᵢ = 0) without ever inverting B.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SchurVsJordanVsQzSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why B⁻¹A Is a Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In Finite Element Method (FEM) structural vibration (<MathFormula tex="Kx = \omega^2 M x" />) or
                      Differential-Algebraic Equations (DAEs), mass matrix <MathFormula tex="B = M" /> can have{' '}
                      <MathFormula tex="\kappa_2(B) = 10^{14}" /> or zero rows (constraints). Forming{' '}
                      <MathFormula tex="B^{-1}A" /> either crashes with <code>ZeroDivision</code> or wipes out 14 digits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Generalized Schur (QZ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Moler &amp; Stewart (1973) proved every matrix pencil <MathFormula tex="(A, B)" /> admits unitary{' '}
                      <MathFormula tex="Q, Z" /> such that <MathFormula tex="Q^* A Z = S" /> and{' '}
                      <MathFormula tex="Q^* B Z = T" /> are <em>both</em> upper triangular! Then{' '}
                      <MathFormula tex="\det(A - \lambda B) = \prod (S_{ii} - \lambda T_{ii})" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Symmetric SPD Shortcut
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="A = A^*" /> and <MathFormula tex="B \succ 0" /> (Symmetric Positive
                      Definite), Cholesky <MathFormula tex="B = L L^*" /> reduces <MathFormula tex="Ax = \lambda Bx" />{' '}
                      to a symmetric standard eigenproblem <MathFormula tex="(L^{-1} A L^{-*}) y = \lambda y" /> (LAPACK{' '}
                      <code>dsygv</code>), guaranteeing real eigenvalues and <MathFormula tex="B" />-orthogonal vectors{' '}
                      <MathFormula tex="x_i^* B x_j = 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three panels of the diagram above to see how production libraries choose the right
                decomposition for each matrix problem:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Jordan, proofs only):</strong> Tiny <MathFormula tex="10^{-16}" /> rounding splits a
                  defective block <MathFormula tex="J_2(\lambda)" /> into separate diagonal entries, making Jordan form
                  discontinuous and unusable in floating point.
                </li>
                <li>
                  <strong>Panel 2 (Schur, standard <MathFormula tex="Ax = \lambda x" />):</strong> Uses a single unitary
                  similarity <MathFormula tex="U^* A U = T" /> so <MathFormula tex="\kappa_2(U) = 1" /> and diagonal
                  entries reveal all eigenvalues cleanly.
                </li>
                <li>
                  <strong>Panel 3 (QZ, generalized <MathFormula tex="Ax = \lambda Bx" />):</strong> Uses <em>two</em>{' '}
                  unitary matrices <MathFormula tex="Q, Z" /> to triangularize both <MathFormula tex="A" /> and{' '}
                  <MathFormula tex="B" /> at once (<MathFormula tex="Q^*AZ = S" />, <MathFormula tex="Q^*BZ = T" />).
                </li>
              </ul>
              <p>
                Notice why <code>scipy.linalg.eig(A, B)</code> and LAPACK <code>dggev</code> return pairs{' '}
                <MathFormula tex="(\alpha_i, \beta_i)" /> (= <MathFormula tex="(S_{ii}, T_{ii})" />) rather than
                eagerly dividing <MathFormula tex="\alpha_i / \beta_i" />: if <MathFormula tex="T_{ii} = 0" /> and{' '}
                <MathFormula tex="S_{ii} \neq 0" />, the generalized eigenvalue is genuinely{' '}
                <MathFormula tex="\lambda_i = \infty" /> (an algebraic constraint mode in a DAE, such as a rigid rod or
                Kirchhoff voltage constraint in a circuit), and if both <MathFormula tex="S_{ii} = T_{ii} = 0" />, the
                pencil <MathFormula tex="A - \lambda B" /> is singular! When <MathFormula tex="A = A^*" /> and{' '}
                <MathFormula tex="B \succ 0" />, Cholesky <MathFormula tex="B = LL^*" /> (Panel 3’s fast path,{' '}
                <code>dsygv</code>) avoids QZ altogether and guarantees real eigenvalues.
              </p>
            </>
          ),
          terms: ['QZ Decomposition', 'Matrix Pencil', 'Generalized Eigenvalue Problem'],
          references: [
            {
              label: 'An Algorithm for Generalized Matrix Eigenvalue Problems (The QZ Algorithm)',
              authors: 'Moler, C. B., & Stewart, G. W.',
              venue: 'SIAM Journal on Numerical Analysis, 10(2), 241–256',
              year: 1973,
            },
          ],
        },
        {
          id: 'jordan-normal-form-and-cayley-hamilton',
          title: 'Jordan Normal Form (A = SJS⁻¹) & Cayley–Hamilton Theorem (p(A) = 0)',
          subtitle:
            'Classify every non-diagonalizable matrix algebraically using nilpotent Jordan blocks—and prove why every matrix satisfies its own characteristic polynomial',
          tag: 'Theory · Canonical Forms',
          fragments: 0,
          takeaway:
            'Jordan Normal Form A = SJS⁻¹ decomposes any square matrix into block-diagonal Jordan blocks Jₖ(λ) = λI + N (Nᵏ = 0), proving Cayley–Hamilton p(A) = 0 and reducing high matrix powers Aᵐ or e^{At} to degree < n polynomials.',
          visual: (
            <StateTrace
              title="Concrete 3×3 Jordan Block J₃(2) & Cayley–Hamilton Polynomial Reduction"
              columns={['Property / Formula', 'Value on J₃(2)', 'Algebraic Meaning']}
              steps={[
                {
                  label: '1. Jordan Block J₃(2) = 2I + N',
                  summary:
                    'A 3×3 Jordan block with eigenvalue λ = 2 and superdiagonal 1s has algebraic multiplicity 3, geometric multiplicity 1 (only e₁ is an eigenvector), and nilpotent part N satisfying N³ = 0.',
                  status: 'normal',
                  state: {
                    'Block J₃(2)': '[[2, 1, 0], [0, 2, 1], [0, 0, 2]]',
                    'Nilpotent N = J − 2I': '[[0, 1, 0], [0, 0, 1], [0, 0, 0]]',
                    'Nilpotency Index': 'N² ≠ 0 (has 1 at (1,3)), N³ = 0',
                  },
                },
                {
                  label: '2. Generalized Eigenvectors',
                  summary:
                    'Standard eigenvectors stop at e₁; generalized eigenvectors solve (A − λI)v₂ = v₁ and (A − λI)v₃ = v₂ to form the invertible Jordan chain basis S = [v₁ | v₂ | v₃].',
                  status: 'normal',
                  state: {
                    'Chain Step 1': '(J − 2I)e₁ = 0  (true eigenvector)',
                    'Chain Step 2': '(J − 2I)e₂ = e₁ ⇒ (J − 2I)²e₂ = 0',
                    'Chain Step 3': '(J − 2I)e₃ = e₂ ⇒ (J − 2I)³e₃ = 0',
                  },
                },
                {
                  label: '3. Exact Matrix Exponential e^{Jt}',
                  summary:
                    'Because 2I commutes with N and N³ = 0, the infinite Taylor series for e^{Nt} truncates cleanly at degree 2! Polynomial factors t and t²/2 appear directly.',
                  status: 'ok',
                  state: {
                    'Commutativity': 'e^{(2I+N)t} = e^{2t} · e^{Nt} (since 2I·N = N·2I)',
                    'Truncated Series': 'e^{Nt} = I + tN + (t²/2)N²',
                    'Closed Form e^{Jt}': 'e^{2t} [[1, t, t²/2], [0, 1, t], [0, 0, 1]]',
                  },
                },
                {
                  label: '4. Cayley–Hamilton: p(A) = 0',
                  summary:
                    'Every square matrix satisfies its own characteristic equation p(λ) = det(A − λI) = 0! For J₃(2), p(λ) = (λ − 2)³ so p(J) = N³ = 0; more generally Schur T satisfies ∏(T − λᵢI) = 0.',
                  status: 'ok',
                  state: {
                    'Char Poly p(λ)': 'p(λ) = det(λI − J₃) = (λ − 2)³',
                    'Matrix Eval p(J)': '(J − 2I)³ = N³ = 0 identically!',
                    'Power Reduction': 'Aⁿ expresses as linear combo of I, A, …, Aⁿ⁻¹',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 rows of the <code>StateTrace</code> on <MathFormula tex="J_3(2)" /> by hand: squaring
                the superdiagonal shift matrix <MathFormula tex="N" /> pushes the 1s one step farther up-right (so{' '}
                <MathFormula tex="N^2" /> has a single 1 at position <MathFormula tex="(1, 3)" />), and cubing pushes
                them right off the corner so <MathFormula tex="N^3 = 0" />! Because the scalar matrix{' '}
                <MathFormula tex="2I" /> commutes with <MathFormula tex="N" />, the matrix exponential splits cleanly as{' '}
                <MathFormula tex="e^{(2I+N)t} = e^{2t}(I + tN + \tfrac{t^2}{2}N^2)" />, explaining why defective modes
                produce <MathFormula tex="t e^{\lambda t}" /> and <MathFormula tex="t^2 e^{\lambda t}" /> bumps!
              </p>
              <p>
                That same structure gives a 3-line proof of <strong>Cayley–Hamilton</strong> (
                <MathFormula tex="p(A) = 0" />) using Schur decomposition <MathFormula tex="A = U T U^*" />:
              </p>
              <MathFormula
                tex="p(A) = U \, p(T) \, U^*, \qquad p(T) = (T - \lambda_1 I)(T - \lambda_2 I)\cdots(T - \lambda_n I)."
                display
              />
              <p>
                Notice that the first column of <MathFormula tex="T - \lambda_1 I" /> is all zeros. Multiplying on the
                right by <MathFormula tex="T - \lambda_2 I" /> makes the first <em>two</em> columns zero, and by
                induction <MathFormula tex="(T - \lambda_1 I)\cdots(T - \lambda_n I) = 0" />! Thus{' '}
                <MathFormula tex="p(A) = 0" /> for every matrix over <MathFormula tex="\mathbb{C}" />! (Remember also
                the <strong>Minimal Polynomial</strong> <MathFormula tex="m(\lambda)" />: the lowest-degree monic
                polynomial with <MathFormula tex="m(A)=0" />, whose exponent for <MathFormula tex="\lambda_i" /> equals
                the size of the <em>largest</em> Jordan block for <MathFormula tex="\lambda_i" />.)
              </p>
            </>
          ),
          terms: ['Jordan Normal Form', 'Generalized Eigenvector', 'Cayley–Hamilton Theorem', 'Minimal Polynomial'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Chapter 3: Jordan Canonical Form & Section 2.4: Cayley–Hamilton)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-schur-qz-jordan-cayley',
          title: 'Diagnostic Check: Schur vs. Jordan, QZ Pencils & Cayley–Hamilton',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Every matrix admits a backward-stable Schur form A = UTU* and satisfies its own characteristic polynomial p(A) = 0, whereas QZ solves Ax = λBx without inverting singular/ill-conditioned B.',
          visual: (
            <CheckQuestion
              scenario="A 2×2 matrix A has characteristic polynomial p(λ) = λ² − 5λ + 6 = 0 (eigenvalues 2, 3), while a constrained mechanical pencil (K, M) has a singular mass matrix M with rank(M) < n."
              prompt="Which two conclusions are mathematically and numerically true?"
              options={[
                {
                  id: 'a',
                  label: 'Jordan form SJS⁻¹ is preferred in LAPACK for A, and (M⁻¹K)x = λx safely drops zero-mass rows',
                  detail: 'Inverting M drops singular modes and Jordan blocks isolate repeated roots cleanly.',
                },
                {
                  id: 'b',
                  label: 'Cayley–Hamilton gives A² − 5A + 6I = 0 (so A⁻¹ = (5I − A)/6), and QZ (K = QSZ*, M = QTZ*) handles M’s singularity cleanly via infinite eigenvalues',
                  detail: 'Rearranging p(A) = 0 yields A(5I − A)/6 = I; QZ avoids M⁻¹ and flags Tᵢᵢ = 0 as λ = ∞.',
                },
                {
                  id: 'c',
                  label: 'Cayley–Hamilton implies A = 2I or A = 3I, and Schur decomposition fails whenever A has repeated eigenvalues',
                  detail: 'Roots of p(λ) force A itself to equal a scalar multiple of I, and T requires distinct eigenvalues.',
                },
                {
                  id: 'd',
                  label: 'Schur decomposition UᵀAU = T uses orthogonal U only when A is symmetric; otherwise U⁻¹ ≠ U*',
                  detail: 'Non-symmetric matrices require non-unitary similarity S in Schur form.',
                },
              ]}
              correctId="b"
              explanation="By Cayley–Hamilton, A² − 5A + 6I = 0 ⇒ A(5I − A) = 6I ⇒ A⁻¹ = (5I − A)/6 (and every higher power Aᵏ collapses to a linear combination of I and A!). For Ax = λBx with singular B = M, forming M⁻¹K fails immediately; QZ factors K = QSZ* and M = QTZ* unitarily and reports Sᵢᵢ / Tᵢᵢ cleanly (including Tᵢᵢ = 0 ⇒ λ = ∞). Remember: Schur U is ALWAYS unitary for EVERY square matrix!"
            />
          ),
          notes: (
            <>
              <p>
                Two high-value takeaways from <strong>Option B</strong> to keep at your fingertips:
              </p>
              <ul>
                <li>
                  <strong>Cayley–Hamilton inverse trick:</strong> Because <MathFormula tex="p(A) = A^2 - 5A + 6I = 0" />,
                  rearranging gives <MathFormula tex="A(5I - A) = 6I \implies A^{-1} = \frac{1}{6}(5I - A)" />. That
                  expresses <MathFormula tex="A^{-1}" />—and any higher power <MathFormula tex="A^k" />—as a polynomial
                  of degree <MathFormula tex="\le n - 1" />, the exact foundation of Krylov iterative solvers in
                  Chapter 8!
                </li>
                <li>
                  <strong>Why QZ beats <MathFormula tex="M^{-1}K" />:</strong> When <MathFormula tex="M" /> is singular
                  (common in circuit DAEs and finite-element constraints), <MathFormula tex="M^{-1}" /> does not exist;
                  QZ uses two unitary matrices (<MathFormula tex="Q, Z" />) so <MathFormula tex="T_{ii} = 0" /> cleanly
                  flags infinite generalized eigenvalues without dividing by zero.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
