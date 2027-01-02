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
import { EigenSpectralDynamicsLab } from './labs/EigenSpectralDynamicsLab';

function SpectralTheoremSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between general non-orthogonal diagonalization S Lambda S^-1 and real symmetric Spectral Theorem Q Lambda Q^T where Q is orthogonal"
    >
      <defs>
        <marker id="spec-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="spec-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="spec-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: General Matrix S Lambda S^-1 */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        A. General Matrix: A = SΛS⁻¹ (Skewed / May Fail)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Eigenvectors can be skewed, complex (a ± bi), or defective
      </text>

      <circle cx="118" cy="134" r="3.8" fill="var(--text)" />
      {/* Non-orthogonal vectors v1, v2 at acute ~25 degree angle */}
      <line x1="118" y1="134" x2="232" y2="122" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#spec-arr-warn)" />
      <text x="238" y="126" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        v₁
      </text>
      <line x1="118" y1="134" x2="218" y2="82" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#spec-arr-acc)" />
      <text x="224" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        v₂ (θ ≠ 90°)
      </text>
      <text x="292" y="108" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        v₁ᵀv₂ ≠ 0
      </text>
      <text x="292" y="125" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Requires S⁻¹
      </text>

      <rect x="30" y="164" width="354" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="183" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Ill-conditioned S ⇒ large κ₂(S) &amp; transient growth
      </text>

      {/* Right: Real Symmetric A = Q Lambda Q^T */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="436" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Real Symmetric (A = Aᵀ): A = QΛQᵀ (Always Works!)
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        Real eigenvalues λᵢ ∈ ℝ &amp; orthonormal eigenvectors QᵀQ = I
      </text>

      {/* Orthonormal rotated axes */}
      <circle cx="520" cy="134" r="3.8" fill="var(--text)" />
      <line x1="520" y1="134" x2="604" y2="106" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#spec-arr-ok)" />
      <text x="610" y="108" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q₁
      </text>
      <line x1="520" y1="134" x2="496" y2="64" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#spec-arr-ok)" />
      <text x="498" y="61" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q₂
      </text>
      {/* Right-angle marker */}
      <path d="M 532 130 L 528 118 L 516 122" fill="none" stroke="var(--ok)" strokeWidth="1.4" />

      <rect x="652" y="72" width="138" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="721" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Rotate: Qᵀx
      </text>
      <text x="721" y="110" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Scale: Λ(Qᵀx)
      </text>
      <text x="721" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Rotate: Q(ΛQᵀx)
      </text>

      <rect x="436" y="164" width="354" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="183" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A = Σ λᵢ qᵢqᵢᵀ · Perfect conditioning κ₂(Q) = 1 ✓
      </text>
    </svg>
  );
}

function DefinitenessLandscapeSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three quadratic energy landscapes f(x) = 1/2 x^T A x: Positive Definite convex bowl, Positive Semidefinite flat valley, and Indefinite saddle"
    >
      {/* Panel 1: Positive Definite Bowl */}
      <rect x="14" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        1. Positive Definite (PD: A ≻ 0)
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        λ₁, λ₂ &gt; 0 · xᵀAx &gt; 0 (∀x ≠ 0)
      </text>
      {/* Concentric ellipses */}
      <ellipse cx="140" cy="110" rx="68" ry="38" fill="none" stroke="var(--ok)" strokeWidth="1.4" opacity="0.5" transform="rotate(-18 140 110)" />
      <ellipse cx="140" cy="110" rx="44" ry="24" fill="none" stroke="var(--ok)" strokeWidth="1.8" opacity="0.8" transform="rotate(-18 140 110)" />
      <ellipse cx="140" cy="110" rx="20" ry="11" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" transform="rotate(-18 140 110)" />
      <circle cx="140" cy="110" r="4" fill="var(--ok)" />
      <rect x="28" y="162" width="224" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="140" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Unique strict minimum (convex bowl)
      </text>

      {/* Panel 2: Positive Semidefinite Valley */}
      <rect x="284" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        2. Positive Semidefinite (PSD: A ≽ 0)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        λ₁ &gt; 0, λ₂ = 0 · xᵀAx ≥ 0
      </text>
      {/* Parallel flat valley contour lines */}
      <line x1="326" y1="142" x2="494" y2="78" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="316" y1="126" x2="484" y2="62" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="336" y1="158" x2="504" y2="94" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="410" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        N(A) flat zero-curvature trough
      </text>
      <rect x="298" y="162" width="224" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Convex valley (Gram BᵀB, singular)
      </text>

      {/* Panel 3: Indefinite Saddle */}
      <rect x="554" y="10" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        3. Indefinite Saddle
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        λ₁ &gt; 0, λ₂ &lt; 0 · sign changes
      </text>
      {/* Saddle hyperbolas */}
      <path d="M 616 74 Q 680 108 744 74" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <path d="M 616 146 Q 680 112 744 146" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <path d="M 642 66 Q 674 110 642 152" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <path d="M 718 66 Q 686 110 718 152" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="680" cy="110" r="4.5" fill="var(--danger)" />
      <text x="794" y="114" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        escape (λ₂&lt;0)
      </text>
      <rect x="568" y="162" width="224" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="680" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Not a minimum (negative eigendirection)
      </text>
    </svg>
  );
}

function MarkovPerronSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-state Markov chain transition diagram and Perron-Frobenius steady-state convergence governed by the spectral gap 1 - |lambda_2|"
    >
      <defs>
        <marker id="mkv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mkv-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: 2-State Transition Graph */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        A. Column-Stochastic Chain P (Pᵢⱼ ≥ 0, ∑ᵢ Pᵢⱼ = 1)
      </text>

      {/* State 1 & State 2 circles */}
      <circle cx="116" cy="112" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="116" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        S₁
      </text>
      <text x="116" y="124" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        π₁ = 0.6
      </text>

      <circle cx="296" cy="112" r="28" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="296" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        S₂
      </text>
      <text x="296" y="124" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        π₂ = 0.4
      </text>

      {/* Self loops */}
      <path d="M 96 88 C 72 52, 134 52, 120 83" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mkv-arr-acc)" />
      <text x="103" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0.8
      </text>
      <path d="M 292 83 C 278 52, 340 52, 316 88" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mkv-arr-acc)" />
      <text x="309" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0.7
      </text>

      {/* Cross edges */}
      <path d="M 146 98 Q 206 72 266 98" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mkv-arr-ok)" />
      <text x="206" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.2 (S₁ → S₂)
      </text>
      <path d="M 266 126 Q 206 152 146 126" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mkv-arr-ok)" />
      <text x="206" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.3 (S₂ → S₁)
      </text>

      <rect x="30" y="168" width="354" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="184" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P = [[0.8, 0.3], [0.2, 0.7]] ⇒ Pπ = π at λ₁ = 1 ✓
      </text>

      {/* Right Panel: Spectral Gap Convergence */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Perron–Frobenius Eigenexpansion &amp; Mixing Rate
      </text>

      <rect x="436" y="48" width="354" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="66" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x⁽ᵏ⁾ = Pᵏx⁽⁰⁾ = π + Σⱼ≥₂ cⱼ λⱼᵏ vⱼ
      </text>
      <text x="448" y="82" fontSize="9.2" fill="var(--text-secondary)">
        Since 1 = λ₁ &gt; |λ₂| ≥ … ≥ |λₙ|, every transient mode λⱼᵏ → 0
      </text>

      <rect x="436" y="100" width="354" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="448" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Spectral Gap = 1 − |λ₂|  (= 1 − 0.5 = 0.5)
      </text>
      <text x="448" y="134" fontSize="9.2" fill="var(--text-secondary)">
        Larger spectral gap ⇒ faster mixing: error shrinks as |λ₂|ᵏ
      </text>

      <rect x="436" y="152" width="354" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="169" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P ≠ Pᵀ ⇒ π and v₂ are NOT orthogonal!
      </text>
      <text x="613" y="183" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Right: Pπ = π (steady state) · Left: 1ᵀP = 1ᵀ (conserves mass)
      </text>
    </svg>
  );
}

const HESSIAN_CHOLESKY_CODE = `import numpy as np

def audit_loss_hessian(H, lr):
    # H must be symmetric (H == H.T) for real eigenvalues
    eigs = np.linalg.eigvalsh(H)          # O(n^3) symmetric tridiagonal QR
    lam_min, lam_max = eigs[0], eigs[-1]

    # Fast O(n^3 / 3) Positive Definite (PD) check via Cholesky H = L @ L.T
    try:
        L = np.linalg.cholesky(H)         # Succeeds iff all eigenvalues > 0
        curvature = "Strictly Convex (PD)"
    except np.linalg.LinAlgError:
        L = None
        curvature = "Flat Valley (PSD)" if lam_min >= -1e-12 else "Saddle (Indefinite)"

    # Gradient Descent (GD) stability condition: |1 - lr * lambda_i| < 1
    max_safe_lr = 2.0 / lam_max if lam_max > 0 else float("inf")
    gd_stable = (lam_min >= 0.0) and (0.0 < lr < max_safe_lr)
    return curvature, lam_min, lam_max, gd_stable, L`;

export const spectralTheoremPsdAndMarkovTopic: Topic = {
  id: 'spectral-theorem-psd-and-markov',
  number: '4.2',
  title: 'Spectral Theorem, Positive Semidefinite (PSD) Hessians & Markov Chains',
  summary:
    'The Spectral Theorem for real symmetric matrices (A = QΛQᵀ), Positive Semidefinite (PSD) equivalences and Cholesky factorization, Rayleigh Quotients and Machine Learning (ML) loss Hessians, and Stochastic Markov Perron–Frobenius steady states, PageRank, and the Graph Laplacian.',
  status: 'ready',
  sections: [
    {
      id: 'spectral-theorem-real-symmetric',
      number: '4.2.1',
      title: 'The Spectral Theorem for Real Symmetric Matrices (A = QΛQᵀ)',
      depth: 'mechanism',
      summary:
        'Why real symmetric matrices A = Aᵀ always have real eigenvalues, orthogonal eigenvectors, zero defective blocks, and an orthogonal rank-1 projection decomposition.',
      prerequisites: ['Section 4.1 (Diagonalization)', 'Chapter 3 (Orthonormal Matrices Q)'],
      terms: [
        'Spectral Theorem',
        'Real Symmetric Matrix',
        'Orthogonal Diagonalization',
        'Spectral Projection',
      ],
      slides: [
        {
          id: 'spectral-theorem-orthogonal-principal-axes',
          title: 'The Spectral Theorem: Every Real Symmetric Matrix Factors as A = QΛQᵀ',
          subtitle: 'Symmetry (A = Aᵀ) eliminates complex rotations and defective shears forever—leaving real eigenvalues and an orthonormal eigenbasis Q',
          tag: 'Mechanism · Section 4.2.1',
          fragments: 3,
          takeaway:
            'Every real symmetric matrix A = Aᵀ admits A = QΛQᵀ with real Λ and orthogonal Q (Q⁻¹ = Qᵀ), expressing Ax as independent scaling along n perpendicular principal axes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpectralTheoremSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Real Spectrum (Zero i)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every eigenvalue of a real symmetric matrix <MathFormula tex="A = A^T" /> lies strictly on{' '}
                      <MathFormula tex="\mathbb{R}" />. No oscillatory <MathFormula tex="a \pm bi" /> rotation modes can
                      occur!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Orthogonal Eigenvectors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Distinct eigenvalues produce strictly perpendicular eigenspaces:{' '}
                      <MathFormula tex="\lambda_i \neq \lambda_j \implies q_i^T q_j = 0" />. Even when an eigenvalue
                      repeats, Gram–Schmidt builds an orthonormal basis inside its eigenspace (<MathFormula tex="\operatorname{gm} = \operatorname{am}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Rank-1 Projection Sum
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Expanding <MathFormula tex="Q\Lambda Q^T" /> as outer products gives{' '}
                      <MathFormula tex="A = \sum_{i=1}^n \lambda_i (q_i q_i^T)" />—a weighted sum of mutually
                      orthogonal rank-1 projectors (<MathFormula tex="P_i P_j = \delta_{ij} P_i" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked 2×2 Symmetric Example:</strong> Let{' '}
                <MathFormula tex="A = \begin{bmatrix} 2 &amp; 1 \\ 1 &amp; 2 \end{bmatrix}" /> (notice{' '}
                <MathFormula tex="A = A^T" />). Eigenvalues: <MathFormula tex="\lambda_1 = 3,\; \lambda_2 = 1" />.
                Orthonormal eigenvectors:{' '}
                <MathFormula tex="q_1 = \frac{1}{\sqrt{2}}[1, 1]^T" /> and{' '}
                <MathFormula tex="q_2 = \frac{1}{\sqrt{2}}[1, -1]^T" /> (check:{' '}
                <MathFormula tex="q_1^T q_2 = 0" />). So{' '}
                <MathFormula tex="A = Q\Lambda Q^T = 3\,q_1 q_1^T + 1\,q_2 q_2^T" /> — rotate onto{' '}
                <MathFormula tex="(q_1, q_2)" />, stretch by <MathFormula tex="(3, 1)" />, and rotate back!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B in the diagram above: for a generic matrix <MathFormula tex="A = S\Lambda S^{-1}" />,
                you have to invert a possibly skewed <MathFormula tex="S" /> (and it can fail outright if{' '}
                <MathFormula tex="A" /> is defective). When <MathFormula tex="A = A^T" />, symmetry locks the
                eigenvectors into a rigid perpendicular frame <MathFormula tex="Q" />—so in the{' '}
                <MathFormula tex="[[2, 1], [1, 2]]" /> example on-canvas, acting on any vector simply means measuring
                its coordinates along the two diagonals <MathFormula tex="q_1, q_2" /> via <MathFormula tex="Q^T x" />,
                stretching by <MathFormula tex="3" /> and <MathFormula tex="1" />, and rotating back via{' '}
                <MathFormula tex="Q" />!
              </p>
              <ul>
                <li>
                  Inverting <MathFormula tex="Q" /> costs <strong>zero work</strong>—just transpose (<MathFormula tex="O(1)" />{' '}
                  indexing)!
                </li>
                <li>
                  Because <MathFormula tex="\|Q x\|_2 = \|x\|_2" />, changing coordinates into the eigenbasis preserves
                  all Euclidean lengths and angles (<MathFormula tex="\kappa_2(Q) = 1" />).
                </li>
                <li>
                  <strong>Sylvester’s Law of Inertia:</strong> The counts of positive, zero, and negative eigenvalues of{' '}
                  <MathFormula tex="A = A^T" /> match the signs of the pivots <MathFormula tex="D" /> in{' '}
                  <MathFormula tex="A = LDL^T" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Spectral Theorem', 'Real Symmetric Matrix', 'Orthogonal Diagonalization', 'Spectral Projection'],
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Chapter 7: Operators on Inner Product Spaces / Spectral Theorem)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 6.4: Symmetric Matrices)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'spectral-theorem-proof-derivation',
          title: 'Worked Derivation: Proving Real Eigenvalues & Orthogonal Eigenvectors',
          subtitle: 'Two short inner-product identities that unlock the entire Spectral Theorem',
          tag: 'Mechanism · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Symmetry A = Aᵀ forces λ = λ̄ (real eigenvalues) and (λ₁ − λ₂)(q₁ᵀq₂) = 0 (orthogonal eigenvectors).',
          visual: (
            <Derivation
              title="Why Real Symmetric Matrices A = Aᵀ Have Real λ and Perpendicular Eigenvectors"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Prove Eigenvalues Are Real Using Conjugate Transpose (x* = x̄ᵀ)',
                  tex: 'Ax = \\lambda x \\implies x^* A x = \\lambda (x^* x) = \\lambda \\|x\\|_2^2',
                  note: 'Allowing complex entries temporarily, take the conjugate transpose of Ax = λx: x* Aᵀ = λ̄ x*. Since A = Aᵀ is real, x* A = λ̄ x*.',
                },
                {
                  label: 'Compare Both Expressions for x*Ax',
                  tex: '\\lambda \\|x\\|_2^2 = x^* A x = \\bar{\\lambda} \\|x\\|_2^2 \\implies (\\lambda - \\bar{\\lambda})\\|x\\|_2^2 = 0',
                  note: 'Because x ≠ 0, ‖x‖₂² > 0, forcing λ = λ̄. Thus every eigenvalue lies in ℝ, and eigenvectors can be chosen real too!',
                },
                {
                  label: 'Prove Distinct Eigenpairs Are Orthogonal',
                  tex: '\\lambda_1 (q_1^T q_2) = (A q_1)^T q_2 = q_1^T A^T q_2 = q_1^T (A q_2) = \\lambda_2 (q_1^T q_2)',
                  note: 'The magic pivot step is (Aq₁)ᵀ q₂ = q₁ᵀ Aᵀ q₂ = q₁ᵀ A q₂ using A = Aᵀ.',
                },
                {
                  label: 'Factor Out (λ₁ − λ₂) and Assemble Spectral Sum',
                  tex: '(\\lambda_1 - \\lambda_2)(q_1^T q_2) = 0 \\implies q_1 \\perp q_2, \\qquad A = Q \\Lambda Q^T = \\sum_{i=1}^n \\lambda_i q_i q_i^T',
                  note: 'When λ₁ ≠ λ₂, q₁ᵀq₂ = 0 automatically. Repeating eigenvalues give orthogonal complements by induction, yielding full QΛQᵀ.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the 4-step proof above as two short symmetry tricks. In Steps 1–2, <MathFormula tex="x^* = \bar{x}^T" />{' '}
                simply means “transpose and take the complex conjugate of every entry” so that{' '}
                <MathFormula tex="x^* x = \sum |x_i|^2 = \|x\|_2^2 &gt; 0" /> even if an eigenvector temporarily has
                complex entries. Symmetry lets <MathFormula tex="A" /> slip past the transpose unchanged, forcing{' '}
                <MathFormula tex="\lambda = \bar{\lambda}" /> (purely real!). Steps 3–4 then slide{' '}
                <MathFormula tex="A" /> from <MathFormula tex="q_1" /> onto <MathFormula tex="q_2" /> via{' '}
                <MathFormula tex="A^T = A" />, forcing <MathFormula tex="q_1^T q_2 = 0" /> whenever{' '}
                <MathFormula tex="\lambda_1 \neq \lambda_2" />.
              </p>
              <p>
                Verify the outer-product sum on <MathFormula tex="A = \begin{bmatrix} 2 &amp; 1 \\ 1 &amp; 2 \end{bmatrix}" />:{' '}
                <MathFormula tex="3 q_1 q_1^T + 1 q_2 q_2^T = \frac{3}{2}\begin{bmatrix}1&amp;1\\1&amp;1\end{bmatrix} + \frac{1}{2}\begin{bmatrix}1&amp;-1\\-1&amp;1\end{bmatrix} = \begin{bmatrix}2&amp;1\\1&amp;2\end{bmatrix} = A" />.
                Even better: every scalar function <MathFormula tex="f(t)" /> defined on the eigenvalues lifts cleanly to{' '}
                <MathFormula tex="f(A) = Q \operatorname{diag}(f(\lambda_1), \dots, f(\lambda_n)) Q^T" />—matrix
                exponential <MathFormula tex="e^A" />, matrix square root <MathFormula tex="A^{1/2}" /> (for{' '}
                <MathFormula tex="\lambda_i \ge 0" />), and pseudoinverse <MathFormula tex="A^+" /> (inverting nonzero{' '}
                <MathFormula tex="\lambda_i" /> and leaving <MathFormula tex="0" /> alone)!
              </p>
            </>
          ),
          terms: ['Spectral Theorem', 'Spectral Projection'],
        },
        {
          id: 'check-spectral-theorem',
          title: 'Diagnostic Check: Symmetric Spectral Decomposition A = QΛQᵀ',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Real symmetric matrices A = Aᵀ satisfy A = QΛQᵀ with real eigenvalues, orthonormal eigenvectors (Q⁻¹ = Qᵀ), and geometric multiplicity always equal to algebraic multiplicity.',
          visual: (
            <CheckQuestion
              scenario="A 5 × 5 real symmetric matrix A = Aᵀ has eigenvalues 6, 6, 3, 0, −2."
              prompt="Which statement about A and its eigendecomposition is GUARANTEED to be true?"
              options={[
                {
                  id: 'a',
                  label: 'A is orthogonally diagonalizable as QΛQᵀ, with dim N(A − 6I) = 2 and eigenspaces pairwise orthogonal',
                  detail: 'Symmetry prevents defective Jordan blocks, forces gm(6) = am(6) = 2, and yields Q⁻¹ = Qᵀ.',
                },
                {
                  id: 'b',
                  label: 'A is non-diagonalizable because the eigenvalue λ = 6 repeats twice (am(6) = 2)',
                  detail: 'Repeated eigenvalues always reduce geometric multiplicity below algebraic multiplicity.',
                },
                {
                  id: 'c',
                  label: 'A has two eigenvectors for λ = 6 that cannot be orthogonalized against each other',
                  detail: 'Only eigenvectors from distinct eigenvalues can be made orthogonal.',
                },
                {
                  id: 'd',
                  label: 'A cannot be written as ∑ λᵢ qᵢ qᵢᵀ because λ₄ = 0 makes A singular',
                  detail: 'A zero eigenvalue breaks the spectral projection sum.',
                },
              ]}
              correctId="a"
              explanation="By the Spectral Theorem, EVERY real symmetric matrix A = Aᵀ is orthogonally diagonalizable as A = QΛQᵀ = ∑ λᵢ qᵢqᵢᵀ, regardless of whether eigenvalues repeat or equal zero! Thus dim N(A − 6I) = gm(6) = am(6) = 2, Gram–Schmidt makes the two eigenvectors inside the λ = 6 eigenspace orthonormal, and distinct eigenspaces (6, 3, 0, −2) are automatically mutually orthogonal."
            />
          ),
          notes: (
            <>
              <p>
                Check why every distractor violates the Spectral Theorem for a real symmetric matrix{' '}
                <MathFormula tex="A = A^T" />:
              </p>
              <ul>
                <li>
                  <strong>Option B (false):</strong> Repeated eigenvalues only threaten diagonalizability for{' '}
                  <em>non-symmetric</em> matrices (like a shear). Symmetry guarantees{' '}
                  <MathFormula tex="\operatorname{gm}(6) = \operatorname{am}(6) = 2" />!
                </li>
                <li>
                  <strong>Option C (false):</strong> Any two independent eigenvectors inside the 2D{' '}
                  <MathFormula tex="\lambda = 6" /> eigenspace can be orthogonalized via Gram–Schmidt (Chapter 3)
                  without changing their eigenvalue <MathFormula tex="6" />.
                </li>
                <li>
                  <strong>Option D (false):</strong> <MathFormula tex="\lambda_4 = 0" /> simply drops term 4 from{' '}
                  <MathFormula tex="\sum_{i=1}^5 \lambda_i q_i q_i^T" />, cleanly revealing{' '}
                  <MathFormula tex="\operatorname{rank}(A) = 4" /> and <MathFormula tex="q_4 \in \mathcal{N}(A)" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'psd-rayleigh-ml-hessians',
      number: '4.2.2',
      title: 'Positive Semidefinite (PSD) Matrices, Rayleigh Quotients & ML Hessians',
      depth: 'internals',
      summary:
        'Five equivalent characterizations of Positive Semidefinite (PSD) and Positive Definite (PD) matrices, Rayleigh Quotient variational bounds, Cholesky O(n³/3) checks, and Machine Learning (ML) loss Hessian curvature & Gradient Descent (GD) step-size bounds.',
      prerequisites: ['Section 4.2.1 (Spectral Theorem A = QΛQᵀ)'],
      terms: [
        'Positive Semidefinite (PSD)',
        'Positive Definite (PD)',
        'Rayleigh Quotient',
        'Courant–Fischer Theorem',
        'Cholesky Factorization',
        'Loss Hessian',
      ],
      slides: [
        {
          id: 'psd-pd-five-equivalences',
          title: 'Positive Semidefinite (PSD) & Positive Definite (PD): Five Equivalent Tests',
          subtitle: 'Connecting quadratic energy xᵀAx ≥ 0, eigenvalue signs λᵢ ≥ 0, Gram matrices BᵀB, Cholesky LLT, and principal minors',
          tag: 'Internals · Section 4.2.2',
          fragments: 3,
          takeaway:
            'For a symmetric matrix A = Aᵀ, non-negative quadratic energy (xᵀAx ≥ 0), non-negative eigenvalues (λᵢ ≥ 0), and Gram factorization (A = BᵀB) are mathematically identical.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DefinitenessLandscapeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Energy &amp; Eigenvalues (QΛQᵀ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Writing <MathFormula tex="c = Q^T x" /> turns energy into{' '}
                      <MathFormula tex="x^T A x = \sum_{i=1}^n \lambda_i c_i^2" />! Therefore{' '}
                      <MathFormula tex="x^T A x \ge 0\;\forall x \iff \text{all }\lambda_i \ge 0" /> (<strong>PSD</strong>
                      ), and <MathFormula tex="&gt; 0\;\forall x \neq 0 \iff \text{all }\lambda_i &gt; 0" /> (<strong>PD</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Gram (BᵀB) &amp; Cholesky (LLᵀ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="A \succeq 0 \iff A = B^T B" /> (since{' '}
                      <MathFormula tex="x^T B^T B x = \|Bx\|_2^2 \ge 0" />!). If <MathFormula tex="A \succ 0" />,{' '}
                      <strong>Cholesky</strong> factors <MathFormula tex="A = L L^T" /> in{' '}
                      <MathFormula tex="\frac{1}{3}n^3" /> Floating-Point Operations (FLOPs)—zero pivoting needed!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Sylvester’s Minor Criterion Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>PD (<MathFormula tex="A \succ 0" />):</strong> all <MathFormula tex="n" /> leading
                      principal minors <MathFormula tex="\det(A_{1:k,1:k}) &gt; 0" />.{' '}
                      <strong>PSD Trap:</strong> <MathFormula tex="\operatorname{diag}(0, -1)" /> has leading minors{' '}
                      <MathFormula tex="0, 0 \ge 0" /> yet is NOT PSD! PSD requires <em>all</em>{' '}
                      <MathFormula tex="2^n - 1" /> principal minors <MathFormula tex="\ge 0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Match the three energy landscapes above directly to eigenvalue signs: Panel 1 (all{' '}
                <MathFormula tex="\lambda_i &gt; 0" />) curves upward in every direction like a soup bowl (strictly
                convex, unique minimum); Panel 2 (<MathFormula tex="\lambda_i \ge 0" /> with a zero eigenvalue) has a
                flat zero-curvature trough along <MathFormula tex="\mathcal{N}(A)" />; and Panel 3 (mixed signs) lets
                you roll downhill along the negative-eigenvalue escape direction!
              </p>
              <ul>
                <li>
                  <strong>Why Cholesky beats computing eigenvalues for PD tests:</strong> Factoring{' '}
                  <MathFormula tex="A = L L^T" /> costs half the work of <MathFormula tex="LU" /> (
                  <MathFormula tex="\frac{1}{3}n^3" /> vs. <MathFormula tex="\frac{2}{3}n^3" /> FLOPs) and needs zero
                  row swaps because positive definiteness keeps every pivot strictly positive!
                </li>
                <li>
                  <strong>Free PSD matrices in ML:</strong> Every covariance matrix{' '}
                  <MathFormula tex="\Sigma = \frac{1}{m} X^T X" /> and kernel Gram matrix{' '}
                  <MathFormula tex="K_{ij} = \langle \phi(x_i), \phi(x_j) \rangle" /> is automatically PSD by the{' '}
                  <MathFormula tex="B^T B" /> rule. Remember Card 3’s trap: checking only leading minors fails for PSD
                  (<MathFormula tex="\operatorname{diag}(0, -1)" /> gives leading minors <MathFormula tex="0, 0" /> yet
                  is indefinite!).
                </li>
              </ul>
            </>
          ),
          terms: ['Positive Semidefinite (PSD)', 'Positive Definite (PD)', 'Cholesky Factorization'],
          references: [
            {
              label: 'Convex Optimization (Appendix A.5: Symmetric Positive Semidefinite Matrices)',
              authors: 'Boyd, S., & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 6.5: Positive Definite Matrices)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'rayleigh-quotient-courant-fischer',
          title: 'Rayleigh Quotients & Courant–Fischer Min-Max Theorem',
          subtitle: 'Why maximizing quadratic energy on the unit sphere recovers eigenvalues—powering Principal Component Analysis (PCA)',
          tag: 'Internals · Section 4.2.2',
          fragments: 2,
          takeaway:
            'The Rayleigh Quotient R_A(x) = (xᵀAx)/(xᵀx) is a convex combination of eigenvalues of A = QΛQᵀ, trapping it tightly inside [λ_min, λ_max].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.8rem 1rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Rayleigh Quotient Variational Identity (Symmetric A = QΛQᵀ, λ₁ ≥ λ₂ ≥ … ≥ λₙ)
                </div>
                <MathFormula
                  tex="R_A(x) \;=\; \frac{x^T A x}{x^T x} \;=\; \frac{c^T \Lambda c}{c^T c} \;=\; \frac{\sum_{i=1}^n \lambda_i c_i^2}{\sum_{i=1}^n c_i^2} \;\in\; [\lambda_n,\, \lambda_1] \qquad (c = Q^T x)"
                  display
                />
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Extremal Bounds &amp; Principal Component Analysis (PCA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\lambda_{\max} = \max_{\|u\|_2 = 1} u^T A u" /> at <MathFormula tex="u = q_1" />,
                      and <MathFormula tex="\lambda_{\min} = \min_{\|u\|_2 = 1} u^T A u" /> at <MathFormula tex="u = q_n" />.
                      Maximizing projected variance <MathFormula tex="u^T \Sigma u" /> in{' '}
                      <strong>Principal Component Analysis (PCA)</strong> is literally maximizing the Rayleigh Quotient of
                      the covariance matrix <MathFormula tex="\Sigma" />!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Courant–Fischer &amp; Eigenvalue Interlacing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <MathFormula tex="k" />-th largest eigenvalue satisfies{' '}
                      <MathFormula tex="\lambda_k = \max_{\dim V = k} \min_{x \in V \setminus \{0\}} R_A(x)" />.
                      Consequence: adding a rank-1 PSD update <MathFormula tex="A + vv^T" /> shifts eigenvalues upward
                      between old ones (Cauchy Interlacing), and <MathFormula tex="R_A(q_k + \varepsilon z) = \lambda_k + O(\varepsilon^2)" />!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Callout kind="invariant" title="Quadratic Accuracy of Rayleigh Quotients">
                Notice <MathFormula tex="R_A(q_k + \varepsilon z) = \lambda_k + O(\varepsilon^2)" />: an eigenvector error of{' '}
                <MathFormula tex="10^{-4}" /> yields an eigenvalue error of <MathFormula tex="10^{-8}" />! That is why
                Rayleigh Quotient Iteration converges <em>cubically</em> (<MathFormula tex="\varepsilon \to \varepsilon^3" />)
                in symmetric eigensolvers.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the banner formula above as a <strong>weighted average</strong>: the weights{' '}
                <MathFormula tex="w_i = c_i^2 / \sum c_j^2" /> are nonnegative and sum to <MathFormula tex="1" />, so{' '}
                <MathFormula tex="R_A(x) = \sum w_i \lambda_i" /> can never escape the interval{' '}
                <MathFormula tex="[\lambda_{\min}, \lambda_{\max}]" />! Plug in our favorite matrix{' '}
                <MathFormula tex="A = \begin{bmatrix} 2 &amp; 1 \\ 1 &amp; 2 \end{bmatrix}" /> (<MathFormula tex="\lambda = 3, 1" />):
                along <MathFormula tex="x = [1, 0]^T" />, <MathFormula tex="R_A(x) = 2" /> sits halfway between 1 and 3;
                along <MathFormula tex="q_1 = \frac{1}{\sqrt{2}}[1, 1]^T" /> it hits the ceiling <MathFormula tex="3" />;
                along <MathFormula tex="q_2 = \frac{1}{\sqrt{2}}[1, -1]^T" /> it hits the floor <MathFormula tex="1" />.
              </p>
              <p>
                That gives you an instant witness test to <em>disprove</em> PSD without computing eigenvalues: if you
                find any single vector <MathFormula tex="x" /> with <MathFormula tex="x^T A x &lt; 0" />, then{' '}
                <MathFormula tex="\lambda_{\min} \le R_A(x) &lt; 0" />. In particular, testing standard basis vector{' '}
                <MathFormula tex="x = e_i" /> returns diagonal entry <MathFormula tex="A_{ii}" />, proving every PSD
                matrix must have nonnegative diagonal entries!
              </p>
            </>
          ),
          terms: ['Rayleigh Quotient', 'Courant–Fischer Theorem'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Section 4.2: Variational Characterizations of Eigenvalues)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 27: Rayleigh Quotient and Inverse Iteration)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'ml-loss-hessians-and-gd-step-bounds',
          title: 'Machine Learning (ML) Loss Hessians & Gradient Descent (GD) Step Bounds',
          subtitle: 'How Positive Definite (PD), Positive Semidefinite (PSD), and indefinite Hessian eigenvalues govern local convexity, saddle escapes, and the η < 2/λ_max stability wall',
          tag: 'Internals · ML Optimization',
          fragments: 2,
          takeaway:
            'Near a critical point (∇L = 0), the Hessian spectrum dictates geometry (PD minimum vs. PSD flat valley vs. negative-λ saddle) and caps Gradient Descent step size at η < 2/λ_max.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Auditing a Neural Loss Hessian H = ∇²L(θ) with Cholesky & Spectral Bounds"
                filename="hessian_audit.py"
                language="python"
                code={HESSIAN_CHOLESKY_CODE}
                steps={[
                  {
                    title: '1. Symmetric Spectrum via eigvalsh',
                    lines: [5, 6],
                    tag: 'O(n³) Spectral',
                    explanation:
                      'np.linalg.eigvalsh exploits symmetry (H = Hᵀ), returning real sorted eigenvalues λ₁ ≤ … ≤ λₙ using tridiagonal QR without complex arithmetic.',
                  },
                  {
                    title: '2. Fast Cholesky Positive Definite (PD) Test',
                    lines: [9, 10, 11, 12, 13, 14],
                    tag: 'O(n³/3) Cholesky',
                    explanation:
                      'Cholesky H = L @ L.T succeeds iff H is strictly PD (all λᵢ > 0). On failure, checking λ_min separates flat PSD valleys from indefinite saddle points.',
                  },
                  {
                    title: '3. Gradient Descent (GD) Stability Wall η < 2/λ_max',
                    lines: [17, 18],
                    tag: 'Step-Size Bound',
                    explanation:
                      'For quadratic L(θ) = ½θᵀHθ, GD updates θ_{t+1} = (I − ηH)θ_t. Contraction |1 − ηλᵢ| < 1 along q_max holds iff 0 < η < 2/λ_max!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Condition Number κ(H) = λ_max / λ_min
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Capping <MathFormula tex="\eta &lt; 2/\lambda_{\max}" /> limits progress along the flattest
                      curvature <MathFormula tex="\lambda_{\min}" /> to factor{' '}
                      <MathFormula tex="1 - \frac{2}{\kappa + 1}" /> per step—explaining why anisotropic valleys slow
                      vanilla Gradient Descent (GD) and motivate momentum / Adam!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why High-Dimensional Nets Hit Saddles, Not Bad Minima
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Dauphin et al. (2014) showed most critical points with <MathFormula tex="\nabla \mathcal{L} = 0" />{' '}
                      in high-dimensional deep learning are <strong>saddle points</strong> (mixed{' '}
                      <MathFormula tex="\lambda_i" /> signs), not trapped local minima—escaped along{' '}
                      <MathFormula tex="q_{\min}" /> where <MathFormula tex="\lambda_{\min} &lt; 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three highlighted blocks in <code>audit_loss_hessian</code> above. To see why the
                stability wall is <MathFormula tex="\eta &lt; 2/\lambda_{\max}" />, picture a 1D parabola{' '}
                <MathFormula tex="L(\theta) = \frac{1}{2}\lambda \theta^2" />: each gradient descent step moves{' '}
                <MathFormula tex="\theta_{t+1} = \theta_t - \eta(\lambda \theta_t) = (1 - \eta\lambda)\theta_t" />. At{' '}
                <MathFormula tex="\eta = 1/\lambda" />, you jump straight to the minimum in one step; at{' '}
                <MathFormula tex="\eta = 2/\lambda" />, the multiplier is <MathFormula tex="-1" />, bouncing from{' '}
                <MathFormula tex="+\theta_0" /> to <MathFormula tex="-\theta_0" /> forever; and for{' '}
                <MathFormula tex="\eta &gt; 2/\lambda" />, each bounce overshoots farther and diverges!
              </p>
              <p>
                In neural network training, the same rule applies independently along every eigendirection of the
                Hessian <MathFormula tex="H" />—which explains the famous <strong>Edge of Stability</strong> phenomenon:
                when <MathFormula tex="\lambda_{\max}(H)" /> hovers near <MathFormula tex="2/\eta" />, weights
                oscillate across the sharpest canyon wall while continuing to slide smoothly down flatter directions.
              </p>
            </>
          ),
          terms: ['Loss Hessian', 'Cholesky Factorization', 'Positive Definite (PD)'],
          references: [
            {
              label: 'Optimization Methods for Large-Scale Machine Learning',
              authors: 'Bottou, L., Curtis, F. E., & Nocedal, J.',
              venue: 'SIAM Review, 60(2), pp. 223–311',
              year: 2018,
            },
            {
              label: 'Identifying and Attacking the Saddle Point Problem in High-Dimensional Non-Convex Optimization',
              authors: 'Dauphin, Y. N., Pascanu, R., Gulcehre, C., Cho, K., Ganguli, S., & Bengio, Y.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-psd-rayleigh-hessian',
          title: 'Diagnostic Check: Positive Semidefinite (PSD) Trap & Gradient Descent Step Limit',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Positive diagonal entries never guarantee PSD; check det(A) or eigenvalues—and Gradient Descent diverges along q_max whenever η ≥ 2/λ_max.',
          visual: (
            <CheckQuestion
              scenario="A Machine Learning (ML) loss Hessian at a stationary point (∇L = 0) is H = [[2, 3], [3, 2]]."
              prompt="Is H Positive Semidefinite (PSD), what is the Rayleigh Quotient range R_H(x), and what happens if you run Gradient Descent (GD) with η = 0.5?"
              options={[
                {
                  id: 'a',
                  label: 'H is Positive Definite because both diagonal entries (2, 2) > 0; GD converges for any η < 1',
                  detail: 'Positive diagonal curvature ensures every direction curves upward.',
                },
                {
                  id: 'b',
                  label: 'H is Positive Semidefinite with eigenvalues 5 and 0; R_H(x) ∈ [0, 5] and η = 0.5 is unstable',
                  detail: 'det(H) = 0 creates a flat valley with λ_max = 5.',
                },
                {
                  id: 'c',
                  label: 'H is Indefinite (NOT PSD) with λ₁ = 5, λ₂ = −1, R_H(x) ∈ [−1, 5]; it is a saddle point and η = 0.5 ≥ 2/5 = 0.4 diverges along q₁',
                  detail: 'det(H) = 4 − 9 = −5 gives λ₁=5, λ₂=−1; both the saddle direction q₂ and η ≥ 2/λ_max cause blow-up.',
                },
                {
                  id: 'd',
                  label: 'H is Indefinite with λ₁ = 3, λ₂ = −1; η = 0.5 < 2/3 converges along q₁ and escapes along q₂',
                  detail: 'The off-diagonal entry 3 adds and subtracts from diagonal 2 to give 3 and −1.',
                },
              ]}
              correctId="c"
              explanation="For H = [[2, 3], [3, 2]], tr(H) = 4 and det(H) = 4 − 9 = −5, so λ² − 4λ − 5 = (λ − 5)(λ + 1) = 0 yields λ₁ = 5 and λ₂ = −1. By the Rayleigh Quotient theorem, R_H(x) spans [−1, 5]: along q₂ = (1/√2)[1, −1]ᵀ, R_H(q₂) = −1 < 0, so H is an indefinite saddle (NOT PSD despite positive diagonal entries!). Furthermore, along q₁ = (1/√2)[1, 1]ᵀ, GD multiplies by (1 − η·5) = 1 − 2.5 = −1.5, diverging since |−1.5| > 1 (η = 0.5 exceeds the 2/λ_max = 0.4 wall)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two fast checks that expose <strong>Option C</strong> as the only valid answer:
              </p>
              <ul>
                <li>
                  <strong>Determinant PSD rule:</strong> Every PSD matrix must have{' '}
                  <MathFormula tex="\det(H) = \prod \lambda_i \ge 0" />. Here{' '}
                  <MathFormula tex="\det(H) = 2(2) - 3(3) = 4 - 9 = -5 &lt; 0" />, immediately proving one eigenvalue is
                  negative (<MathFormula tex="\lambda_2 = -1" />)—so positive diagonal entries alone (Option A) never
                  certify PSD!
                </li>
                <li>
                  <strong>GD stability wall:</strong> Along <MathFormula tex="q_1 = \frac{1}{\sqrt{2}}[1, 1]^T" /> (
                  <MathFormula tex="\lambda_1 = 5" />), gradient descent multiplies error by{' '}
                  <MathFormula tex="1 - \eta \lambda_1 = 1 - 0.5(5) = -1.5" />. Because <MathFormula tex="|-1.5| &gt; 1" />,
                  iterates explode in alternating sign instead of converging!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'markov-perron-sota-and-lab',
      number: '4.2.3',
      title: 'Stochastic Markov Chains, Perron–Frobenius, PageRank & Spectral Lab',
      depth: 'sota',
      summary:
        'Column-stochastic transition matrices, Perron–Frobenius steady states (λ₁ = 1, π > 0), Spectral Gap mixing time, Google PageRank damping, Graph Laplacian spectral clustering, and the interactive EigenSpectralDynamicsLab.',
      prerequisites: ['Section 4.1 (Diagonalization & Power Iteration)', 'Section 4.2.2 (PSD & Rayleigh Quotient)'],
      terms: [
        'Markov Matrix',
        'Perron–Frobenius Theorem',
        'Steady-State Distribution',
        'Spectral Gap',
        'Google PageRank',
        'Graph Laplacian',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'markov-chains-perron-frobenius',
          title: 'Stochastic Markov Chains & Perron–Frobenius Steady States',
          subtitle: 'Why every positive transition matrix P has dominant eigenvalue λ₁ = 1, a unique strictly positive steady state π, and mixing rate |λ₂|ᵏ',
          tag: 'Mechanism · Section 4.2.3',
          fragments: 3,
          takeaway:
            'For any positive (or primitive) column-stochastic matrix P, Perron–Frobenius guarantees λ₁ = 1 is simple with steady state π > 0, and every state converges to π at rate |λ₂|ᵏ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MarkovPerronSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Why λ₁ = 1 Always Exists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every column sums to <MathFormula tex="1" />, meaning <MathFormula tex="\mathbf{1}^T P = \mathbf{1}^T" />{' '}
                      so <MathFormula tex="P^T \mathbf{1} = 1 \cdot \mathbf{1}" />. Because <MathFormula tex="P" /> and{' '}
                      <MathFormula tex="P^T" /> share the same characteristic polynomial, <MathFormula tex="\lambda = 1" />{' '}
                      is <em>always</em> an eigenvalue of <MathFormula tex="P" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Perron–Frobenius Positivity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="P &gt; 0" /> (or <MathFormula tex="P^m &gt; 0" /> for some{' '}
                      <MathFormula tex="m \ge 1" /> — irreducible &amp; aperiodic), <MathFormula tex="\lambda_1 = 1" /> is
                      strictly larger than all other eigenvalues (<MathFormula tex="|\lambda_j| &lt; 1" /> for{' '}
                      <MathFormula tex="j \ge 2" />) with a unique steady-state probability vector{' '}
                      <MathFormula tex="\pi &gt; 0" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      3. Spectral Gap 1 − |λ₂| &amp; Mixing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Other eigenvectors have entries summing to zero (<MathFormula tex="\mathbf{1}^T v_j = 0" /> since{' '}
                      <MathFormula tex="\lambda_j \neq 1" />). Starting from any <MathFormula tex="x^{(0)}" /> with{' '}
                      <MathFormula tex="\mathbf{1}^T x^{(0)} = 1" />, <MathFormula tex="c_1 = 1" /> and{' '}
                      <MathFormula tex="\|P^k x^{(0)} - \pi\| = O(|\lambda_2|^k)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 2-state cache diagram in Panel A above: column 1 says “starting in{' '}
                <MathFormula tex="S_1" />, stay with probability <MathFormula tex="0.8" /> or move to{' '}
                <MathFormula tex="S_2" /> with probability <MathFormula tex="0.2" />”; column 2 says “from{' '}
                <MathFormula tex="S_2" />, jump back to <MathFormula tex="S_1" /> with <MathFormula tex="0.3" /> or
                stay with <MathFormula tex="0.7" />.” Check the steady state <MathFormula tex="\pi = [0.6, 0.4]^T" />:{' '}
                <MathFormula tex="P\pi = [0.8(0.6) + 0.3(0.4),\, 0.2(0.6) + 0.7(0.4)]^T = [0.60, 0.40]^T = \pi" />! Since{' '}
                <MathFormula tex="\operatorname{tr}(P) = 0.8 + 0.7 = 1.5" />, the second eigenvalue is{' '}
                <MathFormula tex="\lambda_2 = 1.5 - 1 = 0.5" />, so every step cuts distance to <MathFormula tex="\pi" />{' '}
                in half (Panel B’s spectral gap <MathFormula tex="1 - 0.5 = 0.5" />).
              </p>
              <p>
                Notice two classic edge cases where <strong>Perron–Frobenius uniqueness fails</strong> when zeros break
                connectivity or aperiodicity:
              </p>
              <ul>
                <li>
                  <strong>Reducible (Disconnected):</strong> <MathFormula tex="P = I_2" /> has{' '}
                  <MathFormula tex="\lambda = 1, 1" /> — probability never crosses between states, so every initial
                  distribution is stationary!
                </li>
                <li>
                  <strong>Periodic (Bipartite 2-Cycle):</strong> <MathFormula tex="P = [[0, 1], [1, 0]]" /> has{' '}
                  <MathFormula tex="\lambda_1 = 1, \lambda_2 = -1" /> — zero spectral gap means{' '}
                  <MathFormula tex="P^k [1, 0]^T" /> alternates between <MathFormula tex="[1, 0]^T" /> and{' '}
                  <MathFormula tex="[0, 1]^T" /> forever instead of settling down.
                </li>
              </ul>
            </>
          ),
          terms: ['Markov Matrix', 'Perron–Frobenius Theorem', 'Steady-State Distribution', 'Spectral Gap'],
          references: [
            {
              label: 'Matrix Analysis and Applied Linear Algebra (Chapter 8: Perron–Frobenius Theory)',
              authors: 'Meyer, C. D.',
              venue: 'SIAM',
              year: 2000,
            },
            {
              label: 'Markov Chains and Mixing Times (2nd ed., Chapter 12: Eigenvalues)',
              authors: 'Levin, D. A., & Peres, Y.',
              venue: 'American Mathematical Society',
              year: 2017,
            },
          ],
        },
        {
          id: 'pagerank-graph-laplacian-sota',
          title: 'State of the Art (SOTA): Google PageRank & Spectral Graph Laplacians',
          subtitle: 'How Perron–Frobenius powers web-scale PageRank ranking—and how Positive Semidefinite (PSD) Graph Laplacians L = D − W power clustering and Graph Neural Networks (GNNs)',
          tag: 'State of the Art (SOTA) · Web Graphs & Graph Machine Learning (ML)',
          fragments: 2,
          takeaway:
            'PageRank’s damping factor α = 0.85 enforces Perron–Frobenius positivity AND caps |λ₂| ≤ 0.85, while the symmetric PSD Graph Laplacian L = D − W encodes graph cuts via its Rayleigh Quotient.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="PageRank Power Iteration Residual |λ₂|ᵏ ≤ αᵏ Across Damping Factors α"
                defaultScale="log"
                items={[
                  {
                    label: 'α = 0.85 · Iteration k = 10',
                    sublabel: '0.85¹⁰ — fast early drop (standard Google damping)',
                    value: 0.1969,
                    displayValue: '1.97 × 10⁻¹',
                    tone: 'accent',
                  },
                  {
                    label: 'α = 0.85 · Iteration k = 50',
                    sublabel: '0.85⁵⁰ — machine-ready ranking in 50 sparse matvecs!',
                    value: 0.000296,
                    displayValue: '2.96 × 10⁻⁴',
                    tone: 'ok',
                  },
                  {
                    label: 'α = 0.85 · Iteration k = 100',
                    sublabel: '0.85¹⁰⁰ — deep convergence across 10¹⁰ nodes',
                    value: 0.000000087,
                    displayValue: '8.7 × 10⁻⁸',
                    tone: 'ok',
                  },
                  {
                    label: 'α = 0.99 · Iteration k = 50',
                    sublabel: '0.99⁵⁰ — tiny spectral gap (0.01) stalls convergence!',
                    value: 0.605,
                    displayValue: '6.05 × 10⁻¹ (60.5%!)',
                    tone: 'danger',
                  },
                ]}
                footnote="Brin & Page (1998): G = αP + ((1 − α)/N)11ᵀ guarantees G > 0 and provably bounds |λ₂(G)| ≤ α (Haveliwala & Kamvar, 2003)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. PageRank Teleportation Fixes Real Web Graphs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Real web graphs have dead-end sinks and disconnected clusters (<MathFormula tex="\lambda_1 = 1" />{' '}
                      repeats). Adding <MathFormula tex="(1-\alpha)/N" /> random surfer teleportation makes{' '}
                      <MathFormula tex="G &gt; 0" />, guaranteeing a unique Perron–Frobenius vector{' '}
                      <MathFormula tex="\pi" /> and bounding <MathFormula tex="|\lambda_2(G)| \le \alpha" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Graph Laplacian L = D − W &amp; Graph Neural Networks (GNNs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For undirected graphs with degree matrix <MathFormula tex="D" /> and weights{' '}
                      <MathFormula tex="W" />, <MathFormula tex="L = D - W" /> is <strong>Symmetric PSD</strong>:{' '}
                      <MathFormula tex="x^T L x = \sum_{(i,j)\in E} w_{ij}(x_i - x_j)^2 \ge 0" />! Its zero
                      eigenvalues count connected components, and <MathFormula tex="\lambda_2(L)" /> (Fiedler vector)
                      drives spectral clustering and spectral Graph Neural Networks (GNNs)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the log-scale chart above to see why Google’s classic damping choice{' '}
                <MathFormula tex="\alpha = 0.85" /> is such a sweet spot: after just 50 sparse matrix–vector multiplies,
                the error bound <MathFormula tex="0.85^{50}" /> drops below <MathFormula tex="3 \times 10^{-4}" />,
                whereas setting <MathFormula tex="\alpha = 0.99" /> leaves over <MathFormula tex="60\%" /> of the
                transient error lingering at step 50!
              </p>
              <p>
                To feel why the Graph Laplacian <MathFormula tex="L = D - W" /> is always PSD, check a single undirected
                edge of weight <MathFormula tex="1" /> connecting two nodes: <MathFormula tex="D = I_2" />,{' '}
                <MathFormula tex="W = \begin{bmatrix} 0 &amp; 1 \\ 1 &amp; 0 \end{bmatrix}" />, and{' '}
                <MathFormula tex="L = \begin{bmatrix} 1 &amp; -1 \\ -1 &amp; 1 \end{bmatrix}" />. Its quadratic energy
                is <MathFormula tex="x^T L x = (x_1 - x_2)^2 \ge 0" />—zero precisely when connected nodes share the same
                label (<MathFormula tex="x = c\mathbf{1}" />)! Thus both halves of Chapter 4 meet in graph ML:
              </p>
              <ul>
                <li>
                  Directed random walks (<MathFormula tex="P" />) are <strong>non-symmetric</strong> and live under{' '}
                  <strong>Perron–Frobenius</strong> (<MathFormula tex="\lambda_1 = 1" />, mixing rate{' '}
                  <MathFormula tex="|\lambda_2|^k" />).
                </li>
                <li>
                  Undirected graph smoothness (<MathFormula tex="L = D - W" />) is <strong>symmetric PSD</strong> and
                  lives under the <strong>Spectral Theorem</strong> &amp; <strong>Rayleigh Quotient</strong>.
                </li>
              </ul>
            </>
          ),
          terms: ['Google PageRank', 'Graph Laplacian', 'Spectral Gap'],
          references: [
            {
              label: 'The PageRank Citation Ranking: Bringing Order to the Web',
              authors: 'Page, L., Brin, S., Motwani, R., & Winograd, T.',
              venue: 'Stanford InfoLab Technical Report 1999-66',
              year: 1999,
            },
            {
              label: 'A Tutorial on Spectral Clustering',
              authors: 'von Luxburg, U.',
              venue: 'Statistics and Computing, 17(4), pp. 395–416',
              year: 2007,
            },
            {
              label: 'The Second Eigenvalue of the Google Matrix',
              authors: 'Haveliwala, T. H., & Kamvar, S. D.',
              venue: 'Stanford University Technical Report 2003-20',
              year: 2003,
            },
          ],
        },
        {
          id: 'eigen-spectral-dynamics-lab',
          title: 'Interactive Lab: Eigenvalues, Spectral Orthogonality, Positive Semidefinite (PSD) Hessians & Markov Steady States',
          subtitle: 'Run Predict–Observe–Explain (POE) at Step 0 to forecast eigenvalues, orthogonal QΛQᵀ vs. defective blocks, Rayleigh ranges, and Markov steady states',
          tag: 'Interactive Lab · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Symmetry A = Aᵀ ensures orthogonal QΛQᵀ where eigenvalue signs decide PD bowls vs. saddles, while stochastic P ≥ 0 converges along the simplex to π at rate |λ₂|ᵏ.',
          visual: <EigenSpectralDynamicsLab />,
          notes: (
            <>
              <p>
                Take your time with all four presets in <code>EigenSpectralDynamicsLab</code> above. Before clicking
                past Step 0 (<strong>Inspect &amp; Predict</strong>), try forecasting each matrix’s eigenvalues from
                its trace and determinant alone, then advance through <strong>Characteristic &amp; Eigenpairs</strong>,{' '}
                <strong>Linear Action &amp; Modes</strong>, and <strong>Trajectory &amp; Verdict</strong> to verify your
                intuition:
              </p>
              <ol>
                <li>
                  <strong>Symmetric Positive Definite (SPD) Bowl:</strong> <MathFormula tex="[[5, 2], [2, 2]]" /> has{' '}
                  <MathFormula tex="\operatorname{tr} = 7, \det = 6" />, orthogonal eigenvectors, and{' '}
                  <MathFormula tex="\lambda_1 = 6, \lambda_2 = 1 &gt; 0" />—watch the unit circle stretch cleanly into a
                  perpendicular ellipse.
                </li>
                <li>
                  <strong>Indefinite Saddle:</strong> <MathFormula tex="[[1, 2], [2, 1]]" /> has positive diagonal
                  entries yet <MathFormula tex="\det = -3 &lt; 0" />, yielding <MathFormula tex="\lambda_2 = -1" /> and
                  a downward escape direction along <MathFormula tex="q_2" />.
                </li>
                <li>
                  <strong>Defective Shear:</strong> <MathFormula tex="[[2, 1], [0, 2]]" /> has{' '}
                  <MathFormula tex="\operatorname{am}(2) = 2 &gt; \operatorname{gm}(2) = 1" />, refusing diagonalization
                  because only one invariant line survives.
                </li>
                <li>
                  <strong>Markov Perron–Frobenius:</strong> <MathFormula tex="[[0.8, 0.3], [0.2, 0.7]]" /> slides along
                  the probability simplex toward <MathFormula tex="\pi = [0.6, 0.4]^T" /> (<MathFormula tex="\lambda_1 = 1" />)
                  while shrinking error by <MathFormula tex="|\lambda_2| = 0.5" /> each step!
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Spectral Theorem',
            'Positive Semidefinite (PSD)',
            'Perron–Frobenius Theorem',
          ],
        },
        {
          id: 'check-perron-frobenius-spectral-gap',
          title: 'Diagnostic Check: Markov Steady States, Spectral Gap & Graph Laplacians',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Column-stochastic P > 0 has unique steady state π at λ₁ = 1 (with non-orthogonal eigenvectors when P ≠ Pᵀ) and mixes at rate |λ₂|ᵏ, whereas undirected Graph Laplacians L = D − W are symmetric PSD.',
          visual: (
            <CheckQuestion
              scenario="A positive column-stochastic Markov transition matrix P = [[0.9, 0.2], [0.1, 0.8]] models a 2-state cache (columns sum to 1), while an undirected 2-node weighted graph has Graph Laplacian L = D − W."
              prompt="What are the eigenvalues and steady state π of P, and how does P differ spectrally from the Graph Laplacian L?"
              options={[
                {
                  id: 'a',
                  label: 'P has λ₁ = 1 (π = [0.5, 0.5]ᵀ), λ₂ = 0.7, and orthogonal eigenvectors, while L = D − W is indefinite',
                  detail: 'Since both columns sum to 1, the steady state is uniform [0.5, 0.5]ᵀ and subtracting W yields negative modes.',
                },
                {
                  id: 'b',
                  label: 'P has λ₁ = 1 (π = [2/3, 1/3]ᵀ), λ₂ = 0.7, and non-orthogonal eigenvectors, while L is symmetric PSD',
                  detail: 'tr(P) = 1.7 forces λ₂ = 0.7 (spectral gap 0.3), Pπ = π gives 0.1π₁ = 0.2π₂, and L = D − W = Lᵀ has xᵀLx ≥ 0 with λ_min = 0.',
                },
                {
                  id: 'c',
                  label: 'P is symmetric Positive Definite because all entries > 0, while L = D − W has negative eigenvalues',
                  detail: 'Positive entries guarantee positive eigenvalues, while subtracting W makes L negative.',
                },
                {
                  id: 'd',
                  label: 'P has λ₁ = 1 (π = [1/3, 2/3]ᵀ) and λ₂ = −0.7 causing oscillation, while L is always invertible PD',
                  detail: 'Positive off-diagonals flip the sign of λ₂ each step and L has strictly positive eigenvalues.',
                },
              ]}
              correctId="b"
              explanation="Because P is column-stochastic, λ₁ = 1 is guaranteed. Using tr(P) = 0.9 + 0.8 = 1.7 = λ₁ + λ₂ immediately gives λ₂ = 0.7 (and det(P) = 0.72 − 0.02 = 0.70 confirms 1 · 0.7). Solving (P − I)π = 0 gives −0.1π₁ + 0.2π₂ = 0 ⇒ π₁ = 2π₂, so π = [2/3, 1/3]ᵀ. Because P ≠ Pᵀ, its eigenvectors π and [1, −1]ᵀ are NOT orthogonal! By contrast, the undirected Graph Laplacian L = D − W is symmetric (L = Lᵀ) and Positive Semidefinite (xᵀLx = ∑ wᵢⱼ(xᵢ − xⱼ)² ≥ 0) with orthogonal eigenvectors and λ_min = 0."
            />
          ),
          notes: (
            <>
              <p>
                Remember this 10-second trick for any <MathFormula tex="2 \times 2" /> column-stochastic Markov matrix:
              </p>
              <ul>
                <li>
                  <strong>Eigenvalues via trace:</strong> Since columns sum to 1, <MathFormula tex="\lambda_1 = 1" />{' '}
                  always. Then <MathFormula tex="\lambda_2 = \operatorname{tr}(P) - 1 = (0.9 + 0.8) - 1 = 0.7" />,
                  giving spectral gap <MathFormula tex="1 - |\lambda_2| = 0.3" /> without solving a quadratic!
                </li>
                <li>
                  <strong>Steady state:</strong> Solve <MathFormula tex="(P - I)\pi = 0 \implies -0.1\pi_1 + 0.2\pi_2 = 0 \implies \pi_1 = 2\pi_2" />.
                  Normalizing <MathFormula tex="\pi_1 + \pi_2 = 1" /> yields{' '}
                  <MathFormula tex="\pi = [\frac{2}{3}, \frac{1}{3}]^T" /> (ruling out A and D).
                </li>
                <li>
                  <strong>Why <MathFormula tex="P" /> vs. Laplacian <MathFormula tex="L" />:</strong> Because{' '}
                  <MathFormula tex="P \neq P^T" />, its eigenvectors are <em>not</em> orthogonal (check:{' '}
                  <MathFormula tex="[2/3, 1/3] \cdot [1, -1] = 1/3 \neq 0" />). By contrast, an undirected Graph
                  Laplacian <MathFormula tex="L = D - W" /> is always symmetric and PSD with{' '}
                  <MathFormula tex="x^T L x = \sum w_{ij}(x_i - x_j)^2 \ge 0" /> and <MathFormula tex="\lambda_{\min} = 0" />!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
