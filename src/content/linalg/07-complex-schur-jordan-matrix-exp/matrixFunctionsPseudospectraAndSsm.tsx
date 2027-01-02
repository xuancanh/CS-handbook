import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SchurMatrixExpLab } from './labs/SchurMatrixExpLab';

function PolarAndSqrtSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Polar decomposition A = U P splitting any invertible square matrix into Hermitian Positive Definite stretch P = (A*A)^(1/2) followed by Unitary rotation U, derived from SVD or Denman-Beavers iteration"
    >
      <defs>
        <marker id="pol-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1: Input A */}
      <rect x="14" y="12" width="222" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="125" y="34" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. Matrix A ∈ ℂⁿˣⁿ
      </text>
      <text x="125" y="50" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mixes rotation + stretch
      </text>
      <circle cx="125" cy="110" r="34" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <ellipse
        cx="125"
        cy="110"
        rx="44"
        ry="22"
        transform="rotate(-24 125 110)"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <text x="125" y="172" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A = U P  (Polar Form)
      </text>

      <line x1="242" y1="103" x2="274" y2="103" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#pol-arr)" />

      {/* Step 2: Hermitian PSD Stretch P */}
      <rect x="280" y="12" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="406" y="34" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        2. Pure Stretch P = (A*A)¹/²
      </text>
      <text x="406" y="50" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hermitian PSD (P* = P ≽ 0)
      </text>
      <rect x="296" y="64" width="220" height="80" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="406" y="84" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P = V Σ V*  (principal square root)
      </text>
      <text x="406" y="103" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Unique PSD X solving X² = A*A
      </text>
      <text x="406" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Axes stretch along vᵢ by σᵢ ≥ 0
      </text>
      <text x="406" y="172" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Like |z| in z = e^{'{iθ}'} · r!
      </text>

      <line x1="538" y1="103" x2="570" y2="103" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#pol-arr)" />

      {/* Step 3: Unitary Factor U */}
      <rect x="576" y="12" width="230" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="691" y="34" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        3. Pure Rotation U = W V*
      </text>
      <text x="691" y="50" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unitary (U*U = I, κ₂(U) = 1)
      </text>
      <rect x="592" y="64" width="198" height="80" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="691" y="84" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Nearest Unitary Matrix to A!
      </text>
      <text x="691" y="103" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        min ‖A − Q‖_F over Q*Q = I
      </text>
      <text x="691" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Newton Polar: Uₖ₊₁=½(Uₖ+Uₖ⁻*)
      </text>
      <text x="691" y="172" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Like e^{'{iθ}'} in z = e^{'{iθ}'} · r!
      </text>
    </svg>
  );
}

function FrancisQrSchurPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LAPACK dgees and dgeev Francis implicit double-shift QR pipeline: Householder Hessenberg reduction followed by O(n^2)-per-sweep QR bulge chasing to Real Schur T, then optional back-substitution for eigenvectors"
    >
      <defs>
        <marker id="fq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: Hessenberg */}
      <rect x="14" y="12" width="246" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="137" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Hessenberg (dgehrd)
      </text>
      <text x="137" y="50" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Q₀ᵀ A Q₀ = H  (10/3 n³ FLOPs)
      </text>
      <rect x="28" y="64" width="218" height="74" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="137" y="84" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Householder zeros below 1st subdiag
      </text>
      <text x="137" y="102" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cannot zero subdiag directly in 1 pass
      </text>
      <text x="137" y="120" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Cuts QR step cost O(n³) → O(n²)!
      </text>
      <text x="137" y="166" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        H preserved under QR iteration!
      </text>

      <line x1="264" y1="101" x2="288" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fq-arr)" />

      {/* Stage 2: Francis Double-Shift QR */}
      <rect x="292" y="12" width="262" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="423" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        2. Francis QR → Schur (dgees)
      </text>
      <text x="423" y="50" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Qᵀ A Q = T  (~10n³–25n³ FLOPs)
      </text>
      <rect x="306" y="64" width="234" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="423" y="84" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Implicit Double-Shift Bulge Chasing
      </text>
      <text x="423" y="102" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tracks conjugate shifts in ℝ (no ℂ!)
      </text>
      <text x="423" y="120" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        T: 1×1 real &amp; 2×2 complex blocks
      </text>
      <text x="423" y="166" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Backward stable: ‖QᵀAQ − T‖ ≤ c·ε‖A‖
      </text>

      <line x1="558" y1="101" x2="582" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fq-arr)" />

      {/* Stage 3: Optional Eigenvectors */}
      <rect x="586" y="12" width="220" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="696" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        3. Eigenvectors (dtrevc/dgeev)
      </text>
      <text x="696" y="50" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Optional step if S needed
      </text>
      <rect x="600" y="64" width="192" height="74" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="696" y="84" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Solve (T − λᵢI) yᵢ = 0
      </text>
      <text x="696" y="102" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Triangular back-substitution
      </text>
      <text x="696" y="120" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Recover xᵢ = Q yᵢ
      </text>
      <text x="696" y="166" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Skip for e^{'{At}'} when T suffices!
      </text>
    </svg>
  );
}

function PseudospectraVsUnitarySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Normal matrix epsilon-pseudospectrum staying within exact epsilon disks around eigenvalues versus non-normal matrix whose epsilon-pseudospectrum bulges across Re(lambda)=0 causing transient growth"
    >
      {/* Left: Normal Matrix */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="208" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        A. Normal Matrix (A*A = AA*): Tight ε-Disks
      </text>
      <text x="208" y="47" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ‖(zI − A)⁻¹‖₂ = 1 / dist(z, Λ(A))  ·  Kreiss K(A) = 1
      </text>

      {/* Axes */}
      <rect x="34" y="60" width="190" height="86" fill="var(--ok-soft)" fillOpacity="0.22" />
      <line x1="34" y1="103" x2="310" y2="103" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="224" y1="60" x2="224" y2="146" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="230" y="72" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Re=0
      </text>
      <circle cx="150" cy="86" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="150" cy="86" r="4" fill="var(--ok)" />
      <circle cx="150" cy="120" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="150" cy="120" r="4" fill="var(--ok)" />
      <text x="330" y="98" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        ‖e^{'{At}'}‖₂ ≤ e^{'{αt}'}
      </text>
      <text x="330" y="114" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero surge!
      </text>

      <rect x="30" y="156" width="356" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="208" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Λ_ε(A) = ∪ B(λᵢ, ε): Eigenvalues tell the WHOLE truth ✓
      </text>

      {/* Right: Non-Normal Matrix */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        B. Non-Normal Matrix (κ₂(S) ≫ 1): ε-Bulge!
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ‖(zI − A)⁻¹‖₂ ≥ 1/ε even far from Λ(A) · Kreiss K(A) ≫ 1
      </text>

      <rect x="438" y="60" width="186" height="86" fill="var(--ok-soft)" fillOpacity="0.18" />
      <line x1="438" y1="103" x2="714" y2="103" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="624" y1="60" x2="624" y2="146" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="630" y="72" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Re=0
      </text>
      {/* Large bulge spilling past Re=0 */}
      <ellipse cx="596" cy="103" rx="58" ry="30" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 2" />
      <circle cx="576" cy="103" r="4" fill="var(--accent)" />
      <circle cx="596" cy="103" r="4" fill="var(--accent)" />
      <text x="742" y="96" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Protrudes
      </text>
      <text x="742" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Re(z) &gt; 0!
      </text>

      <rect x="434" y="156" width="356" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="612" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        sup‖e^{'{At}'}‖₂ ≥ K(A) ≫ 1: Massive transient surge!
      </text>
    </svg>
  );
}

const PADE_SCALING_SQUARING_CODE = `import numpy as np
from scipy.linalg import schur, expm

def expm_pade13_sketch(A: np.ndarray) -> np.ndarray:
    """Higham (2005/2009) Scaling-and-Squaring Pade(13,13) structure."""
    theta_13 = 5.371920351148152  # exact Pade(13,13) backward-error threshold
    norm_1 = np.linalg.norm(A, ord=1)
    s = max(0, int(np.ceil(np.log2(norm_1 / theta_13)))) if norm_1 > 0 else 0
    B = A * (2.0 ** (-s))         # Step 1: Scale so ||B||_1 <= theta_13

    # Step 2: Pade [13/13] rational approximation r_13(B) = D^{-1} N
    # Evaluates even/odd matrix powers B^2, B^4, B^6 with only 6 matmuls!
    # (In production SciPy/BLAS, scipy.linalg.expm executes this in C/Fortran)
    R = expm(B)                   # accurate to ~1e-16 since ||B||_1 <= 5.37

    # Step 3: Repeatedly square s times: exp(A) = (exp(A / 2^s))^(2^s)
    for _ in range(s):
        R = R @ R
    return R

# Schur vs. Naive Diagonalization on a near-defective non-normal matrix
A = np.array([[-0.2, 8.0], [0.0, -0.200001]])
T, U = schur(A, output="real")    # Backward-stable: kappa_2(U) = 1
E_schur = U @ expm(T) @ U.T       # Safe! Never inverts skewed S`;

export const matrixFunctionsPseudospectraAndSsmTopic: Topic = {
  id: 'matrix-functions-pseudospectra-ssm',
  number: '5.2',
  title: 'Matrix Functions (e^(At)), Non-Normal Pseudospectra, SSMs & Production Systems',
  summary:
    'Compute matrix exponentials e^{At}, square roots A^{1/2}, and Polar Decomposition A = UP via Scaling-and-Squaring Padé and LAPACK dgees/dgeev Francis QR, diagnose non-normal transient growth via ε-pseudospectra, connect to 2024–2026 S4/HiPPO/Mamba and RoPE, and explore SchurMatrixExpLab.',
  status: 'ready',
  sections: [
    {
      id: 'matrix-functions-pade-polar-lapack',
      number: '5.2.1',
      title: 'Computing Matrix Functions: Padé Scaling-and-Squaring, Polar A = UP & LAPACK dgees/dgeev',
      depth: 'mechanism',
      summary:
        'Factor any invertible matrix into unitary rotation times Hermitian PSD stretch (Polar A = UP) and A^{1/2}, compute e^{At} accurately with Higham’s Scaling-and-Squaring Padé(13,13), and trace LAPACK Francis QR in dgees/dgeev.',
      prerequisites: ['Section 5.1.2 (Schur Decomposition A = UTU*)', 'Chapter 3 (Householder Reflectors)'],
      terms: [
        'Matrix Exponential',
        'Matrix Square Root',
        'Polar Decomposition',
        'Scaling-and-Squaring Padé',
        'Hessenberg Form',
        'Francis Double-Shift QR',
      ],
      slides: [
        {
          id: 'matrix-sqrt-and-polar-decomposition',
          title: 'Matrix Square Root A¹/² & Polar Decomposition A = UP',
          subtitle:
            'Factor every square matrix into a pure unitary rotation U and a pure Hermitian Positive Semidefinite (PSD) stretch P = (A*A)¹/²—just like z = e^(iθ)r',
          tag: 'Mechanism · Section 5.2.1',
          fragments: 3,
          takeaway:
            'Polar decomposition A = UP generalizes polar coordinates z = e^{iθ}r to matrices: P = (A*A)¹/² is the unique Hermitian PSD square root and U = WV* is the nearest unitary matrix to A in Frobenius norm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolarAndSqrtSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Principal Square Root <MathFormula tex="A^{1/2}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="A" /> has no eigenvalues on <MathFormula tex="(-\infty, 0]" />, there is a
                      unique <strong>principal square root</strong> <MathFormula tex="X = A^{1/2}" /> solving{' '}
                      <MathFormula tex="X^2 = A" /> with all <MathFormula tex="\operatorname{Re}(\lambda(X)) &gt; 0" />.
                      Computed stably via Björck–Hammarling recursion directly on Schur form <MathFormula tex="T" /> (
                      <code>scipy.linalg.sqrtm</code>)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Polar Decomposition <MathFormula tex="A = UP" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Given SVD <MathFormula tex="A = W \Sigma V^*" /> (Chapter 6), insert <MathFormula tex="V^* V = I" />
                      :{' '}
                      <MathFormula tex="A = (W V^*)(V \Sigma V^*) = U P" />! Here <MathFormula tex="P = (A^* A)^{1/2}" />{' '}
                      is Hermitian PSD and <MathFormula tex="U = W V^*" /> is unitary (when <MathFormula tex="A" /> is
                      invertible).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Orthogonal Procrustes &amp; Muon
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Polar factor <MathFormula tex="U" /> minimizes <MathFormula tex="\|A - Q\|_F" /> over all unitary{' '}
                      <MathFormula tex="Q" /> (used in 3D rigid alignment / Orthogonal Procrustes and Newton–Schulz
                      orthogonalization inside 2024–2025 <strong>Muon</strong> optimizers!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three panels of the Polar Decomposition diagram from left to right using the exact scalar
                analogy <MathFormula tex="z = r e^{i\theta}" /> (where <MathFormula tex="r = |z| = \sqrt{\bar{z}z} \ge 0" />{' '}
                is the pure stretch and <MathFormula tex="e^{i\theta}" /> is the pure rotation on the unit circle):
              </p>
              <ul>
                <li>
                  <strong>Concrete <MathFormula tex="2\times 2" /> check:</strong> Take{' '}
                  <MathFormula tex="A = [[0, -3], [1, 0]]" /> (a <MathFormula tex="90^\circ" /> rotation combined with a{' '}
                  <MathFormula tex="3\times" /> horizontal stretch). First form{' '}
                  <MathFormula tex="A^* A = \operatorname{diag}(1, 9)" />. Its unique Positive Semidefinite (PSD)
                  square root is <MathFormula tex="P = \operatorname{diag}(1, 3)" /> (Panel 2), and dividing out gives
                  the unitary factor <MathFormula tex="U = A P^{-1} = [[0, -1], [1, 0]]" /> (Panel 3). Multiply back:{' '}
                  <MathFormula tex="UP = [[0,-1],[1,0]][[1,0],[0,3]] = A" /> ✓!
                </li>
                <li>
                  <strong>Principal square root <MathFormula tex="A^{1/2}" /> vs. Polar <MathFormula tex="P = (A^*A)^{1/2}" />:</strong>{' '}
                  The matrix <MathFormula tex="P" /> is always Hermitian PSD (real non-negative eigenvalues), while{' '}
                  <MathFormula tex="A^{1/2}" /> applies to general non-Hermitian matrices with no eigenvalues on the
                  negative real axis <MathFormula tex="(-\infty, 0]" />.
                </li>
                <li>
                  <strong>Fast iterative computation (no SVD needed):</strong> Starting from{' '}
                  <MathFormula tex="X_0 = A" />, <strong>Newton’s Polar Iteration</strong>{' '}
                  <MathFormula tex="X_{k+1} = \frac{1}{2}(X_k + X_k^{-*})" /> converges quadratically to{' '}
                  <MathFormula tex="U" />. To avoid matrix inversion on GPUs, <strong>Newton–Schulz</strong>{' '}
                  <MathFormula tex="X_{k+1} = \frac{1}{2} X_k (3I - X_k^* X_k)" /> uses only matrix multiplications once{' '}
                  <MathFormula tex="\|X_0\|_2 &lt; \sqrt{3}" />—the exact kernel inside Muon optimizers on Tensor Cores!
                </li>
              </ul>
            </>
          ),
          terms: ['Matrix Square Root', 'Polar Decomposition', 'Orthogonal Procrustes'],
          references: [
            {
              label: 'Functions of Matrices: Theory and Computation (Ch. 6 & Ch. 8: Square Root and Polar Decomposition)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2008,
            },
          ],
        },
        {
          id: 'scaling-and-squaring-pade',
          title: 'Scaling-and-Squaring Padé(13,13) for Matrix Exponential e^(At)',
          subtitle:
            'Why Taylor series and S e^(Λt) S⁻¹ fail numerically—and how Higham’s Scaling-and-Squaring Padé algorithm achieves ~10⁻¹⁶ backward accuracy in ~6–10 matmuls',
          tag: 'Internals · Matrix Exponential',
          fragments: 0,
          takeaway:
            'Scaling-and-Squaring scales B = A / 2^s until ‖B‖₁ ≤ θ₁₃ ≈ 5.37, evaluates the [13/13] rational Padé approximant r₁₃(B) = D⁻¹N with 6 matrix multiplications, and squares s times via R ← R².',
          visual: (
            <CodeWalkthrough
              title="Higham (2005/2009) Scaling-and-Squaring Padé(13,13) & Schur Safety"
              filename="expm_pade_schur.py"
              language="python"
              code={PADE_SCALING_SQUARING_CODE}
              steps={[
                {
                  title: '1. Scale by Power of 2 to Cap Norm ≤ θ₁₃',
                  lines: [6, 7, 8, 9],
                  tag: 'Scaling',
                  explanation:
                    'When ||A|| is large, truncated Taylor series cancel huge + and − terms (Moler & Van Loan’s "Dubious Way #1"). Dividing by 2^s guarantees ||B||₁ ≤ θ₁₃ ≈ 5.372 so Padé(13,13) error is strictly below IEEE float64 machine epsilon 1.1e-16.',
                },
                {
                  title: '2. Evaluate [13/13] Rational Padé Approximant',
                  lines: [11, 12, 13, 14],
                  tag: 'Padé(13,13)',
                  explanation:
                    'A diagonal Padé rational approximation r₁₃(B) = q₁₃(-B)^{-1} q₁₃(B) matches Taylor terms through degree 26! Paterson–Stockmeyer evaluation uses only B², B⁴, B⁶ (just 6 matmuls + 1 LU solve).',
                },
                {
                  title: '3. Repeatedly Square s Times',
                  lines: [16, 17, 18, 19],
                  tag: 'Squaring',
                  explanation:
                    'Since exp(2B) = exp(B) @ exp(B), squaring s times recovers exp(A) in O(log ||A||) matrix multiplications rather than O(||A||).',
                },
                {
                  title: '4. Schur-Parlett Option for Arbitrary f(A)',
                  lines: [21, 22, 23, 24],
                  tag: 'Schur Safety',
                  explanation:
                    'Notice on near-defective A (eigenvalues −0.2 and −0.200001), Schur U has κ₂(U) = 1. Evaluating f(T) on upper-triangular T avoids inverting a catastrophic eigenvector matrix S.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four highlighted steps of <code>expm_pade13_sketch</code> above to see why every piece
                is necessary:
              </p>
              <ol>
                <li>
                  <strong>Scaling (lines 6–9):</strong> Dividing <MathFormula tex="A" /> by a power of two{' '}
                  <MathFormula tex="2^s" /> is exact in IEEE binary floating point (it only subtracts{' '}
                  <MathFormula tex="s" /> from the exponent bits—zero mantissa rounding!). Choosing{' '}
                  <MathFormula tex="\|B\|_1 \le \theta_{13} \approx 5.372" /> brings the matrix into the sweet spot where
                  rational approximation error drops below machine epsilon (<MathFormula tex="1.1 \times 10^{-16}" />).
                </li>
                <li>
                  <strong>Padé(13,13) rational approximant (lines 11–14):</strong> Instead of truncating a raw polynomial
                  Taylor series, a diagonal Padé approximant forms a ratio of two degree-13 polynomials{' '}
                  <MathFormula tex="r_{13}(B) = q_{13}(-B)^{-1} q_{13}(B)" /> that matches the true Taylor expansion
                  through degree 26! Using Paterson–Stockmeyer grouping, evaluating both numerator and denominator needs
                  only 6 matrix multiplications plus 1 LU solve.
                </li>
                <li>
                  <strong>Repeated squaring (lines 16–19):</strong> By the exponent law{' '}
                  <MathFormula tex="\exp(2B) = \exp(B)\exp(B)" />, squaring <MathFormula tex="s" /> times undoes the
                  division by <MathFormula tex="2^s" /> in only <MathFormula tex="O(\log \|A\|_1)" /> matmuls.
                </li>
                <li>
                  <strong>Schur safety (lines 21–24):</strong> When eigenvalues sit dangerously close (like{' '}
                  <MathFormula tex="-0.2" /> and <MathFormula tex="-0.200001" />), factoring{' '}
                  <MathFormula tex="A = UTU^T" /> keeps orthogonal <MathFormula tex="U" /> at{' '}
                  <MathFormula tex="\kappa_2(U) = 1" /> instead of inverting a near-singular eigenvector matrix{' '}
                  <MathFormula tex="S" />.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why Taylor Series e^A ≈ ∑ Aᵏ/k! Fails on Negative Large Norms">
                Try computing <MathFormula tex="e^{-40}" /> via Taylor series in <code>float64</code>: the intermediate
                term <MathFormula tex="(-40)^{40}/40! \approx +10^{16}" /> and <MathFormula tex="(-40)^{39}/39! \approx -10^{16}" />{' '}
                wipe out ALL 16 decimal digits before converging to <MathFormula tex="4.2 \times 10^{-18}" />! Scaling by{' '}
                <MathFormula tex="2^s" /> shrinks the exponent before Padé evaluation, eliminating catastrophic
                cancellation. (Note: when squaring <MathFormula tex="s" /> is huge, subtle overscaling rounding can
                still occur for non-normal matrices—Higham 2009 improved <MathFormula tex="\theta_{13}" /> bounds using
                triangular Schur preprocessing.)
              </Callout>
            </>
          ),
          terms: ['Scaling-and-Squaring Padé', 'Matrix Exponential', 'Schur Decomposition'],
          references: [
            {
              label: 'The Scaling and Squaring Method for the Matrix Exponential Revisited',
              authors: 'Higham, N. J.',
              venue: 'SIAM Journal on Matrix Analysis and Applications, 26(4), 1179–1193',
              year: 2005,
            },
            {
              label: 'Nineteen Dubious Ways to Compute the Exponential of a Matrix, Twenty-Five Years Later',
              authors: 'Moler, C., & Van Loan, C.',
              venue: 'SIAM Review, 45(1), 3–49',
              year: 2003,
            },
          ],
        },
        {
          id: 'lapack-francis-qr-dgees-dgeev',
          title: 'LAPACK Non-Symmetric Internals: dgees / dgeev & Francis Double-Shift QR',
          subtitle:
            'How SciPy and NumPy compute eigenvalues and Real Schur forms in O(n³) backward-stable real arithmetic without touching roots of polynomials',
          tag: 'Internals · LAPACK Pipeline',
          fragments: 3,
          takeaway:
            'LAPACK first reduces A to upper Hessenberg H in (10/3)n³ FLOPs, then runs Francis implicit double-shift QR bulge-chasing (dgees) to reach Real Schur form T in ~10n³–25n³ FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FrancisQrSchurPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Hessenberg First?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      One QR step on a dense <MathFormula tex="n \times n" /> matrix costs <MathFormula tex="O(n^3)" />,
                      making <MathFormula tex="O(n)" /> iterations cost <MathFormula tex="O(n^4)" />! Reducing to upper
                      Hessenberg <MathFormula tex="H" /> (zero below first subdiagonal) via Householder reflections
                      cuts each QR sweep to <MathFormula tex="O(n^2)" /> Givens rotations!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Francis Implicit Bulge-Chasing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      To stay in real arithmetic when eigenvalues are complex conjugates{' '}
                      <MathFormula tex="\alpha \pm i\beta" />, Francis’s 1961 algorithm forms the real degree-2 shift
                      polynomial from the trailing <MathFormula tex="2 \times 2" /> block of <MathFormula tex="H" />,
                      introduces a tiny bulge at column 1, and chases it down the diagonal with Householder reflectors!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. dgees vs. dgeev
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>dgees</code> (<code>scipy.linalg.schur</code>) stops at Step 2, returning unitary{' '}
                      <MathFormula tex="Q" /> and Real Schur <MathFormula tex="T" />—always well-conditioned.{' '}
                      <code>dgeev</code> (<code>np.linalg.eig</code>) goes on to call <code>dtrevc</code> for
                      eigenvectors <MathFormula tex="S" />, which can suffer <MathFormula tex="\kappa_2(S) \gg 1" /> on
                      non-normal inputs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three stages of the LAPACK pipeline diagram from left to right to see how{' '}
                <code>np.linalg.eig</code> and <code>scipy.linalg.schur</code> actually run in C/Fortran:
              </p>
              <ul>
                <li>
                  <strong>Stage 1 (Hessenberg reduction, <code>dgehrd</code>):</strong> A single orthogonal similarity
                  cannot zero the first subdiagonal in one pass, so LAPACK zeroes everything <em>below</em> the first
                  subdiagonal via Householder reflections in <MathFormula tex="\frac{10}{3}n^3" /> FLOPs. That upfront
                  investment shrinks every later QR iteration from <MathFormula tex="O(n^3)" /> down to{' '}
                  <MathFormula tex="O(n^2)" />!
                </li>
                <li>
                  <strong>Stage 2 (Francis implicit double-shift QR, <code>dgees</code>):</strong> Think of a “bulge”
                  as a tiny <MathFormula tex="2\times 1" /> nonzero triangle temporarily introduced below the subdiagonal
                  at the top-left corner using the trailing <MathFormula tex="2\times 2" /> block’s eigenvalues as an
                  implicit shift. A sequence of <MathFormula tex="3\times 3" /> Householder reflections chases that
                  bulge off the bottom-right corner—restoring Hessenberg form while keeping all arithmetic strictly real!
                  When a subdiagonal entry shrinks below machine epsilon, it deflates to zero, revealing either a{' '}
                  <MathFormula tex="1\times 1" /> real eigenvalue or a <MathFormula tex="2\times 2" /> complex-conjugate
                  block.
                </li>
                <li>
                  <strong>Stage 3 (Optional eigenvectors, <code>dtrevc</code> / <code>dgeev</code>):</strong> Only
                  run if you explicitly ask for eigenvectors <MathFormula tex="S" />. For matrix functions like{' '}
                  <MathFormula tex="e^{At}" />, stopping at Stage 2 (<code>dgees</code>) avoids any risk of{' '}
                  <MathFormula tex="\kappa_2(S) \gg 1" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Abel–Ruffini Impossibility Theorem & Iterative Eigensolvers">
                Remember why <strong>every</strong> eigensolver for <MathFormula tex="n \ge 5" /> MUST be iterative (like
                Francis QR): by the Abel–Ruffini Theorem, no finite radical formula exists for roots of degree{' '}
                <MathFormula tex="\ge 5" /> polynomials! And even for <MathFormula tex="n = 20" />, Wilkinson’s famous
                polynomial <MathFormula tex="\prod_{k=1}^{20}(\lambda - k)" /> proves that forming characteristic
                polynomial coefficients destroys roots under <MathFormula tex="10^{-16}" /> rounding—so LAPACK NEVER
                computes <MathFormula tex="\det(A - \lambda I)" />!
              </Callout>
            </>
          ),
          terms: ['Hessenberg Form', 'Francis Double-Shift QR', 'Real Schur Form'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Section 7.5: The Practical QR Algorithm)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-pade-polar-lapack',
          title: 'Diagnostic Check: Padé Scaling-and-Squaring, Polar A = UP & LAPACK dgees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Scaling-and-Squaring caps ‖A/2^s‖₁ ≤ θ₁₃ before Padé(13,13), Polar A = UP extracts the nearest unitary factor U = WV* and PSD stretch P = (A*A)¹/², and LAPACK dgees uses Hessenberg + Francis QR.',
          visual: (
            <CheckQuestion
              scenario="You need to compute (1) exp(A) for a 200×200 matrix with ||A||₁ = 640 and (2) the Polar Decomposition A = U P of a full-rank 200×200 matrix whose SVD is A = W Σ V*."
              prompt="Which numerical pipeline is backward-stable and mathematically exact?"
              options={[
                {
                  id: 'a',
                  label: 'Compute exp(A) by expanding 30 Taylor terms of A directly, and set U = W and P = Σ V*',
                  detail: '30 Taylor terms converge cleanly without scaling, and SVD already puts U = W.',
                },
                {
                  id: 'b',
                  label: 'Form characteristic polynomial coefficients det(A − λI) for LAPACK, then diagonalize S exp(Λ) S⁻¹',
                  detail: 'Characteristic polynomial roots are the fastest path to exp(A) in IEEE float64.',
                },
                {
                  id: 'c',
                  label: 'Scale B = A/2⁷ (‖B‖₁ = 5.0 ≤ θ₁₃), evaluate Padé(13,13), square 7 times; for Polar, set U = WV* (unitary) and P = VΣV* (Hermitian PSD)',
                  detail: '640/128 = 5.0 ≤ 5.372 keeps Padé(13,13) accurate to ~1e-16 before 7 squarings; A = (WV*)(VΣV*) = WΣV* with P* = P ≽ 0.',
                },
                {
                  id: 'd',
                  label: 'Use dgees to get Real Schur T, then invert T via Jordan blocks before computing U = V W*',
                  detail: 'Schur triangularization requires inverting T into Jordan canonical form first.',
                },
              ]}
              correctId="c"
              explanation="Dividing ||A||₁ = 640 by 2⁷ = 128 gives ||B||₁ = 5.0 ≤ θ₁₃ ≈ 5.372, keeping Padé(13,13) backward-accurate to IEEE float64 precision before squaring 7 times. For Polar Decomposition A = U P, inserting V*V = I into SVD A = W Σ V* gives U = W V* (product of unitary matrices is unitary!) and P = V Σ V* = (A*A)^{1/2} (Hermitian Positive Definite!)."
            />
          ),
          notes: (
            <>
              <p>
                Verify both parts of <strong>Option C</strong> step by step:
              </p>
              <ul>
                <li>
                  <strong>Scaling-and-Squaring:</strong> With <MathFormula tex="\|A\|_1 = 640" />, dividing by{' '}
                  <MathFormula tex="2^7 = 128" /> brings the norm down to <MathFormula tex="5.0 \le \theta_{13} \approx 5.372" />,
                  where Padé(13,13) hits full IEEE float64 accuracy. Squaring the result 7 times recovers{' '}
                  <MathFormula tex="(\exp(A/128))^{128} = \exp(A)" /> without catastrophic Taylor cancellation!
                </li>
                <li>
                  <strong>Why <MathFormula tex="U = W V^*" /> (not <MathFormula tex="W" />):</strong> Inserting{' '}
                  <MathFormula tex="V^* V = I" /> into the SVD gives{' '}
                  <MathFormula tex="A = W \Sigma V^* = (W V^*)(V \Sigma V^*)" />. That makes{' '}
                  <MathFormula tex="U = W V^*" /> unitary and <MathFormula tex="P = V \Sigma V^*" /> genuinely Hermitian
                  PSD (<MathFormula tex="P^* = P \succeq 0" />)!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'pseudospectra-nonnormal-and-ssm-sota',
      number: '5.2.2',
      title: 'Non-Normal Transient Growth, ε-Pseudospectra & 2024–2026 SOTA (Mamba / S4 / RoPE)',
      depth: 'internals',
      summary:
        'Explain why eigenvalues Re(λ) < 0 fail to bound transient growth on non-normal matrices using Trefethen’s ε-pseudospectra and Kreiss bounds, avoid S e^{Λt} S⁻¹ blowups via Schur safety, and examine 2024–2026 State-Space Models (S4/HiPPO/Mamba) and Rotary Position Embeddings (RoPE).',
      prerequisites: ['Section 5.2.1 (Matrix Exponential & Schur Form)', 'Section 5.1.1 (Normal Matrices)'],
      terms: [
        'ε-Pseudospectrum',
        'Transient Growth',
        'Kreiss Matrix Theorem',
        'State-Space Model (SSM)',
        'Zero-Order Hold (ZOH)',
        'Rotary Position Embedding (RoPE)',
      ],
      slides: [
        {
          id: 'transient-growth-and-pseudospectra',
          title: 'Non-Normal Transient Growth & ε-Pseudospectra (Trefethen) vs. Unitary Stability',
          subtitle:
            'Why all eigenvalues having Re(λ) < 0 guarantees decay as t → ∞—yet allows 10×–10⁴× transient explosion in finite time when eigenvectors are non-orthogonal',
          tag: 'Advanced · Section 5.2.2',
          fragments: 3,
          takeaway:
            'For Normal matrices, ‖e^{At}‖₂ = e^{α(A)t} and Λ_ε(A) is exact ε-disks; for non-normal matrices, Λ_ε(A) bulges past Re(z) = 0, forcing transient growth bounded below by the Kreiss constant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PseudospectraVsUnitarySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. What Is <MathFormula tex="\Lambda_\varepsilon(A)" />?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Trefethen’s <strong><MathFormula tex="\varepsilon" />-pseudospectrum</strong> is the set{' '}
                      <MathFormula tex="\Lambda_\varepsilon(A) = \{ z \in \mathbb{C} : \|(zI - A)^{-1}\|_2 \ge \varepsilon^{-1} \}" />
                      —equivalently, all eigenvalues of <MathFormula tex="A + E" /> with{' '}
                      <MathFormula tex="\|E\|_2 \le \varepsilon" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Normal &amp; Unitary Safety
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="A" /> is Normal (<MathFormula tex="A^*A = AA^*" />),{' '}
                      <MathFormula tex="\Lambda_\varepsilon(A)" /> is the union of exact <MathFormula tex="\varepsilon" />
                      -disks around <MathFormula tex="\lambda_i" />, and{' '}
                      <MathFormula tex="\|e^{At}\|_2 = \max_i e^{\operatorname{Re}(\lambda_i) t}" /> monotonically! If{' '}
                      <MathFormula tex="A^* = -A" />, <MathFormula tex="\|e^{At}\|_2 = 1" /> forever.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Kreiss Lower Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="A" /> is non-normal, <MathFormula tex="\Lambda_\varepsilon(A)" /> protrudes
                      across <MathFormula tex="\operatorname{Re}(z) = 0" /> by distance <MathFormula tex="\alpha_\varepsilon" />.
                      The <strong>Kreiss Matrix Theorem</strong> proves{' '}
                      <MathFormula tex="\sup_{t \ge 0} \|e^{At}\|_2 \ge \sup_{\operatorname{Re}(z) &gt; 0} \operatorname{Re}(z)\|(zI-A)^{-1}\|_2" />
                      !
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the left and right panels of the pseudospectra diagram: on the left, Normal matrices have
                orthogonal eigenvectors, so perturbing <MathFormula tex="A" /> by <MathFormula tex="\|E\|_2 \le \varepsilon" />{' '}
                can only move each eigenvalue inside a tight circle of radius <MathFormula tex="\varepsilon" />—nothing
                crosses the imaginary axis <MathFormula tex="\operatorname{Re}(z) = 0" />, so{' '}
                <MathFormula tex="\|e^{At}\|_2" /> decays smoothly with zero surge.
              </p>
              <p>
                On the right, think intuitively about why skewed eigenvectors produce transient growth even when every
                mode decays: if <MathFormula tex="v_1" /> and <MathFormula tex="v_2" /> are nearly parallel (
                <MathFormula tex="0.7^\circ" /> apart as in Preset 3 of our lab!), then writing unit vector{' '}
                <MathFormula tex="x(0) = [0, 1]^T" /> as a combination of <MathFormula tex="v_1" /> and{' '}
                <MathFormula tex="v_2" /> requires <MathFormula tex="x(0) = 80 v_1 - 80 v_2" />! At{' '}
                <MathFormula tex="t = 0" />, the two <MathFormula tex="80" />-unit vectors cancel cleanly. Once{' '}
                <MathFormula tex="v_2" /> decays slightly faster (<MathFormula tex="e^{-0.3t}" />) than{' '}
                <MathFormula tex="v_1" /> (<MathFormula tex="e^{-0.2t}" />), the cancellation breaks and{' '}
                <MathFormula tex="\|x(t)\|_2" /> surges to <MathFormula tex="11.85" /> before both eventually decay!
                In the complex plane, that exact sensitivity appears as the dashed red bulge crossing{' '}
                <MathFormula tex="\operatorname{Re}(z) = 0" />.
              </p>
            </>
          ),
          terms: ['ε-Pseudospectrum', 'Transient Growth', 'Kreiss Matrix Theorem'],
          references: [
            {
              label: 'Spectra and Pseudospectra: The Behavior of Nonnormal Matrices and Operators',
              authors: 'Trefethen, L. N., & Embree, M.',
              venue: 'Princeton University Press',
              year: 2005,
            },
          ],
        },
        {
          id: 'naive-diag-blowup-vs-schur-safety',
          title: 'Trade-Off: Naive Diagonalization S e^(Λt) S⁻¹ Blowup vs. Schur Safety',
          subtitle:
            'Why Moler & Van Loan warn against S e^(Λt) S⁻¹ in floating-point systems—and how Schur-Parlett keeps condition number κ₂(U) = 1',
          tag: 'Trade-Off · Numerical Stability',
          fragments: 0,
          takeaway:
            'Using S e^{Λt} S⁻¹ amplifies floating-point rounding by κ₂(S) and explodes when eigenvalues coalesce, whereas Schur decomposition A = UTU* keeps κ₂(U) = 1 and evaluates f(T) stably via Parlett / Padé.',
          visual: (
            <MetricChart
              title="Float64 Relative Error in exp(A) for Near-Defective A = [[−1, 10], [0, −1 + δ]] as δ → 0"
              defaultScale="log"
              items={[
                {
                  label: 'Schur + Padé (scipy.linalg.expm) · δ = 10⁻¹²',
                  sublabel: 'κ₂(U) = 1; never forms S⁻¹ or divides by δ',
                  value: 2.2e-16,
                  displayValue: '2.2 × 10⁻¹⁶ (machine ε!)',
                  tone: 'ok',
                },
                {
                  label: 'Naive S exp(Λ) S⁻¹ · δ = 10⁻⁴',
                  sublabel: 'κ₂(S) ≈ 2 × 10⁵; loses 5 digits subtracting huge modes',
                  value: 4.1e-11,
                  displayValue: '4.1 × 10⁻¹¹ (~5 digits lost)',
                  tone: 'warn',
                },
                {
                  label: 'Naive S exp(Λ) S⁻¹ · δ = 10⁻⁸',
                  sublabel: 'κ₂(S) ≈ 2 × 10⁹; loses 9 digits in float64',
                  value: 3.7e-7,
                  displayValue: '3.7 × 10⁻⁷ (~9 digits lost)',
                  tone: 'warn',
                },
                {
                  label: 'Naive S exp(Λ) S⁻¹ · δ = 10⁻¹²',
                  sublabel: 'κ₂(S) ≈ 2 × 10¹³; catastrophic cancellation / total garbage!',
                  value: 0.008,
                  displayValue: '~8 × 10⁻³ (13+ digits lost!)',
                  tone: 'danger',
                },
              ]}
              footnote="Moler & Van Loan (2003) 'Dubious Way #14': S exp(Λ) S⁻¹ fails catastrophically as κ₂(S) grows; Schur-Parlett / Scaling-and-Squaring Padé stays backward-stable."
            />
          ),
          notes: (
            <>
              <p>
                Read the log-scale chart from top to bottom as the eigenvalue gap <MathFormula tex="\delta" /> shrinks
                toward zero (making the two eigenvectors nearly parallel):
              </p>
              <ul>
                <li>
                  <strong>Top bar (Schur + Padé at <MathFormula tex="\delta = 10^{-12}" />):</strong> Holds steady at{' '}
                  <MathFormula tex="2.2 \times 10^{-16}" /> (full IEEE 754 float64 precision) because orthogonal{' '}
                  <MathFormula tex="U" /> always satisfies <MathFormula tex="\kappa_2(U) = 1" />.
                </li>
                <li>
                  <strong>Bottom three bars (naive <MathFormula tex="S e^{\Lambda t} S^{-1}" />):</strong> Every four
                  orders of magnitude that <MathFormula tex="\delta" /> shrinks inflates{' '}
                  <MathFormula tex="\kappa_2(S) \approx 20/\delta" /> by <MathFormula tex="10^4" />—steadily eating 5,
                  then 9, then 13+ decimal digits!
                </li>
              </ul>
              <p>
                The exact algebraic culprit sits inside the upper-right entry of <MathFormula tex="e^{A}" /> for{' '}
                <MathFormula tex="A = \begin{bmatrix} -1 & 10 \\ 0 & -1 + \delta \end{bmatrix}" />:
              </p>
              <MathFormula
                tex="(e^A)_{12} = 10\,\frac{e^{-1+\delta} - e^{-1}}{\delta} = 10\, e^{-1 + \delta/2}\,\frac{\sinh(\delta/2)}{\delta/2}."
                display
              />
              <p>
                Naive diagonalization evaluates the left-hand fraction by subtracting two nearly identical floats and
                dividing by tiny <MathFormula tex="\delta" /> (catastrophic cancellation). By contrast,{' '}
                <strong>Parlett’s Schur recurrence</strong> uses the right-hand <MathFormula tex="\operatorname{sinhc}(\delta/2)" />{' '}
                identity (which smoothly approaches <MathFormula tex="1" /> as <MathFormula tex="\delta \to 0" />), and{' '}
                <strong>Padé Scaling-and-Squaring</strong> operates directly on matrix powers without ever dividing by{' '}
                <MathFormula tex="\delta" />—preserving all 16 digits even at the defective limit{' '}
                <MathFormula tex="\delta = 0" />!
              </p>
            </>
          ),
          terms: ['Schur Decomposition', 'Condition Number', 'Scaling-and-Squaring Padé'],
          references: [
            {
              label: 'A Schur–Parlett Algorithm for Computing Matrix Functions',
              authors: 'Davies, P. I., & Higham, N. J.',
              venue: 'SIAM Journal on Matrix Analysis and Applications, 25(2), 464–485',
              year: 2003,
            },
          ],
        },
        {
          id: 'sota-mamba-s4-hippo-and-rope',
          title: '2024–2026 SOTA: State-Space Models (S4 / HiPPO / Mamba) & Unitary RoPE',
          subtitle:
            'How continuous-time matrix exponentials exp(ΔA) power linear-time sequence models—and why Rotary Position Embeddings (RoPE) are 2×2 unitary Schur blocks',
          tag: 'SOTA · 2024–2026 Sequence Models',
          fragments: 3,
          takeaway:
            'S4, HiPPO, and Mamba discretize continuous ODEs h′ = Ah + Bx via Zero-Order Hold Ā = exp(ΔA) (diagonalized over ℂ or DPLR), while RoPE applies 2×2 orthogonal rotation blocks whose inner product depends only on relative offset m − n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="From Continuous HiPPO ODE to Mamba / Mamba-2 & Unitary RoPE (2024–2026)"
                columns={['Model / Transform', 'Matrix Structure', 'Why Complex / Schur / exp Matters']}
                steps={[
                  {
                    label: '1. HiPPO & S4 (DPLR)',
                    summary:
                      'Gu et al. initialize A with non-normal HiPPO-LegS matrices (optimal online polynomial memory) and decompose A = VΛV* − PQ* (Diagonal-Plus-Low-Rank over ℂ) so (I − Δ/2 A)⁻¹ and exp(ΔA) run in O(N log N) FFTs.',
                    status: 'normal',
                    state: {
                      'Continuous ODE': 'h′(t) = A h(t) + B x(t)',
                      'DPLR Trick': 'Normal diag Λ ∈ ℂⁿ + rank-1 correction',
                      'Stability Guard': 'Clamp Re(λᵢ) < 0 so |exp(Δλᵢ)| < 1',
                    },
                  },
                  {
                    label: '2. Mamba (S6 Selective ZOH)',
                    summary:
                      'Gu & Dao (2023/2024) make step size Δ_t input-dependent and diagonalize A ∈ ℝ^{N} (or complex) for fast GPU parallel associative scans: Ā_t = exp(Δ_t A), avoiding full n×n Padé per token!',
                    status: 'ok',
                    state: {
                      'ZOH Discretization': 'Ā_t = exp(Δ_t A),  B̄_t = (Δ_t A)⁻¹(exp(Δ_t A) − I)·Δ_t B',
                      'Euler vs ZOH': 'ZOH exp(Δ_t A) stays inside |z| < 1 for ALL Δ_t > 0!',
                      'Complexity': 'O(L · d · N) linear time vs O(L²) Attention',
                    },
                  },
                  {
                    label: '3. Mamba-2 State Space Duality',
                    summary:
                      'Dao & Gu (ICML 2024) connect scalar-times-identity SSMs A_t = a_t I (a_t ∈ (0,1)) to causal Semiseparable Structured Masked Attention, unlocking Tensor Core matmul hardware efficiency.',
                    status: 'ok',
                    state: {
                      'Scalar-Identity A': 'Ā_t = exp(Δ_t a_t) I  (normal & isotropic)',
                      'Hardware Path': 'Blocked matrix multiplication on Tensor Cores',
                      'Memory': 'O(1) per-token state size during decoding',
                    },
                  },
                  {
                    label: '4. Unitary Rotary Pos (RoPE)',
                    summary:
                      'Su et al. (RoFormer) & modern LLMs (Llama-3, DeepSeek, Qwen) apply block-diagonal 2×2 real-Schur rotations R_{Θ,m} = exp(m · Ω) where Ω is skew-symmetric (Ωᵀ = −Ω), preserving norms and relative offsets.',
                    status: 'ok',
                    state: {
                      'Generator Ω': 'Block-diag [[0, −θᵢ], [θᵢ, 0]] (Skew-symmetric!)',
                      'Exponential R_m': 'exp(m Ω) = block-diag R(m θᵢ)  (Unitary!)',
                      'Relative Law': '(R_m q)ᵀ (R_n k) = qᵀ R_{n−m} k  (R_mᵀ R_n = R_{n−m})',
                    },
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why ZOH Beats Euler in SSMs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a selective SSM learns a large step <MathFormula tex="\Delta_t" /> to reset memory or bridge a
                      long gap, Forward Euler <MathFormula tex="I + \Delta_t A" /> jumps outside the unit disk{' '}
                      <MathFormula tex="|z| &lt; 1" /> and explodes; <MathFormula tex="\exp(\Delta_t A)" /> maps{' '}
                      <MathFormula tex="\operatorname{Re}(\lambda) &lt; 0" /> unconditionally to{' '}
                      <MathFormula tex="|e^{\Delta_t \lambda}| &lt; 1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Complex/Real-Schur <MathFormula tex="A" /> Matters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Real diagonal <MathFormula tex="A" /> can only decay monotonically (<MathFormula tex="e^{\lambda t}" />
                      ). Complex conjugate eigenvalues <MathFormula tex="\alpha \pm i\omega" />—or <MathFormula tex="2\times 2" />{' '}
                      Real Schur blocks—add oscillatory phase memory <MathFormula tex="e^{\alpha t} \cos(\omega t)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. RoPE Is Unitary Lie Group Action
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Viewing <MathFormula tex="(q_{2i}, q_{2i+1})" /> as <MathFormula tex="q_{2i} + i q_{2i+1} \in \mathbb{C}" />
                      , RoPE simply multiplies by <MathFormula tex="e^{i m \theta_i}" />! Unitarity preserves{' '}
                      <MathFormula tex="\|q\|_2" />, and <MathFormula tex="\overline{e^{im\theta_i}} e^{in\theta_i} = e^{i(n-m)\theta_i}" />{' '}
                      encodes pure relative distance.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the progression across all four rows of the <code>StateTrace</code> above—every modern long-context
                model relies on Chapter 5’s complex/Schur exponential geometry to stay numerically stable over 128K+
                tokens:
              </p>
              <ul>
                <li>
                  <strong>HiPPO / S4 (Row 1):</strong> Decomposes a non-normal continuous memory matrix into Diagonal Plus
                  Low Rank over <MathFormula tex="\mathbb{C}" />, letting the solver evaluate the matrix exponential and
                  resolvent in <MathFormula tex="O(N \log N)" /> time via FFTs instead of dense{' '}
                  <MathFormula tex="O(N^3)" /> Padé.
                </li>
                <li>
                  <strong>Mamba &amp; Mamba-2 (Rows 2–3):</strong> Mamba swaps dense matrices for diagonal{' '}
                  <MathFormula tex="\bar{A}_t = \exp(\Delta_t A)" /> inside a parallel GPU scan; because{' '}
                  <MathFormula tex="\exp" /> maps the entire left half-plane <MathFormula tex="\operatorname{Re}(\lambda) &lt; 0" />{' '}
                  strictly inside the unit disk <MathFormula tex="|z| &lt; 1" />, large learned step sizes{' '}
                  <MathFormula tex="\Delta_t" /> reset memory smoothly without exploding like Forward Euler. Mamba-2
                  simplifies <MathFormula tex="A_t" /> further to a scalar-times-identity decay factor so the recurrence
                  runs directly on Tensor Cores.
                </li>
                <li>
                  <strong>RoPE (Row 4):</strong> Rotary Position Embeddings are literally the{' '}
                  <MathFormula tex="2\times 2" /> Real Schur matrix exponential <MathFormula tex="\exp(m\Omega)" /> of a
                  skew-symmetric generator <MathFormula tex="\Omega^T = -\Omega" />. Because{' '}
                  <MathFormula tex="R_m^T R_n = R_{n-m}" />, attention dot products depend only on relative token offset{' '}
                  <MathFormula tex="n - m" /> while keeping query/key norms unchanged!
                </li>
              </ul>
            </>
          ),
          terms: ['State-Space Model (SSM)', 'Zero-Order Hold (ZOH)', 'Rotary Position Embedding (RoPE)'],
          references: [
            {
              label: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
              authors: 'Gu, A., & Dao, T.',
              venue: 'COLM / arXiv:2312.00752',
              year: 2024,
            },
            {
              label: 'Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality (Mamba-2)',
              authors: 'Dao, T., & Gu, A.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2024,
            },
            {
              label: 'Efficiently Modeling Long Sequences with Structured State Spaces (S4)',
              authors: 'Gu, A., Goel, K., & Ré, C.',
              venue: 'ICLR',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-pseudospectra-and-ssm-zoh',
          title: 'Diagnostic Check: ε-Pseudospectra Transient Growth & Mamba ZOH exp(ΔA)',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Non-normal matrices with Re(λ) < 0 can surge by ≥ Kreiss constant when Λ_ε(A) crosses Re(z) = 0, and ZOH exp(ΔA) keeps discrete SSM eigenvalues inside |z| < 1 for any Δ > 0.',
          visual: (
            <CheckQuestion
              scenario="A continuous linear system has A = [[-0.2, 8], [0, -0.3]] (eigenvalues −0.2, −0.3), while a Mamba/S4 layer discretizes continuous stable mode λ = −0.5 + 2i using step Δ = 0.8."
              prompt="Which pair correctly explains (1) the transient behavior of e^{At}, and (2) ZOH exp(ΔA) vs. Forward Euler I + ΔA?"
              options={[
                {
                  id: 'a',
                  label: '‖e^{At}‖₂ decays monotonically from 1 because both eigenvalues < 0; both ZOH and Euler have |z| < 1',
                  detail: 'Negative eigenvalues guarantee monotonic norm decay and Δ = 0.8 is small enough for Euler.',
                },
                {
                  id: 'b',
                  label: 'e^{At} oscillates forever due to complex eigenvalues; ZOH exp(ΔA) is unstable while Euler stays unitary',
                  detail: 'Large off-diagonal 8 creates imaginary eigenvalues and Euler preserves unit modulus.',
                },
                {
                  id: 'c',
                  label: 'Naive S e^{Λt} S⁻¹ is backward-stable here because eigenvalues are distinct; ZOH doubles step error',
                  detail: 'Whenever eigenvalues are distinct, κ₂(S) = 1 and diagonalization beats Schur.',
                },
                {
                  id: 'd',
                  label: 'Non-normal coupling (κ₂(S) ≈ 160) causes ~11.85× transient surge and Λ_ε(A) spills across Re(z)=0; ZOH gives |e^{Δλ}| = e^{-0.4} ≈ 0.67 < 1 whereas Euler gives |1 + Δλ| ≈ 1.71 > 1 (blowup)',
                  detail: 'Nearly parallel eigenvectors amplify intermediate differences before decaying; ZOH maps Re(λ) < 0 strictly inside |z| < 1.',
                },
              ]}
              correctId="d"
              explanation="Although both eigenvalues −0.2 and −0.3 are strictly negative, eigenvectors [1,0]ᵀ and ∝[80,−1]ᵀ sit only 0.72° apart (κ₂(S_norm) ≈ 160). Thus Λ_ε(A) bulges into Re(z) > 0 and ‖e^{At}x(0)‖₂ surges to 11.85 before decaying! For the SSM step Δ = 0.8 on λ = −0.5 + 2i, ZOH yields |e^{0.8(-0.5+2i)}| = e^{-0.4} ≈ 0.670 < 1 (stable), whereas Forward Euler yields |1 + 0.8(−0.5 + 2i)| = |0.6 + 1.6i| = √2.92 ≈ 1.709 > 1 (exponential blowup!)."
            />
          ),
          notes: (
            <>
              <p>
                Verify both parts of <strong>Option D</strong> by quick hand calculation:
              </p>
              <ul>
                <li>
                  <strong>Non-normal transient growth:</strong> Although eigenvalues <MathFormula tex="-0.2" /> and{' '}
                  <MathFormula tex="-0.3" /> are both negative, the second eigenvector satisfies{' '}
                  <MathFormula tex="(-0.2 + 0.3)x_1 + 8x_2 = 0 \implies [80, -1]^T" />—sitting only{' '}
                  <MathFormula tex="\arctan(1/80) \approx 0.72^\circ" /> from <MathFormula tex="[1, 0]^T" />! That{' '}
                  <MathFormula tex="\kappa_2(S) \approx 160" /> skew causes initial cancellation to unravel into an{' '}
                  <MathFormula tex="11.85\times" /> transient surge.
                </li>
                <li>
                  <strong>SSM ZOH vs. Forward Euler at <MathFormula tex="\Delta = 0.8" />:</strong> On{' '}
                  <MathFormula tex="\lambda = -0.5 + 2i" />, ZOH takes magnitude{' '}
                  <MathFormula tex="|e^{0.8(-0.5+2i)}| = |e^{-0.4} \cdot e^{1.6i}| = e^{-0.4} \approx 0.670 &lt; 1" />{' '}
                  (strictly decaying!). Forward Euler takes{' '}
                  <MathFormula tex="|1 + 0.8(-0.5 + 2i)| = |0.6 + 1.6i| = \sqrt{0.36 + 2.56} = \sqrt{2.92} \approx 1.709 &gt; 1" />{' '}
                  (exponential blowup!).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-production-ctmc-control-dft-lab',
      number: '5.2.3',
      title: 'Staff Production Systems (CTMC, Control, Unitary DFT) & SchurMatrixExpLab',
      depth: 'sota',
      summary:
        'Apply complex spectra and e^{At} to Continuous-Time Markov Chains P(t) = e^{Qt}, linear control stability criteria, and unitary DFT Vandermonde kernels, then test all four regimes interactively in SchurMatrixExpLab.',
      prerequisites: ['Section 5.2.2 (Pseudospectra & ZOH Discretization)', 'Chapter 4 (Discrete Markov Chains)'],
      terms: [
        'Continuous-Time Markov Chain (CTMC)',
        'Generator Matrix Q',
        'Hurwitz Stability',
        'Discrete Fourier Transform (DFT)',
        'Vandermonde Matrix',
      ],
      slides: [
        {
          id: 'staff-ctmc-control-dft-vandermonde',
          title: 'Staff Production Systems: CTMC P(t) = e^(Qt), Linear Control & Unitary DFT Kernels',
          subtitle:
            'How continuous-time Markov reliability, feedback control stability, and O(n log n) FFT convolutions all reduce to complex eigenvalues and matrix exponentials',
          tag: 'Production · Section 5.2.3',
          fragments: 3,
          takeaway:
            'CTMC transition matrices satisfy P(t) = exp(Qt) (uniformization / Padé), Hurwitz control stability requires Re(λ) < 0 (plus small Kreiss constant), and the unitary DFT Vandermonde matrix F diagonalizes every circulant convolution in O(n log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Three Production Domains Powered by Complex Eigenvalues & e^{Qt}"
                columns={['Production Domain', 'Core Operator & Spectrum', 'Sizing / Failure Mode & Fix']}
                steps={[
                  {
                    label: '1. Continuous-Time Markov (CTMC)',
                    summary:
                      'Models random state jumps in continuous time (queueing SLAs, microservice failover, reliability). Evolves via dp/dt = p(t)Q where off-diagonal jump rates qᵢⱼ ≥ 0 (i≠j) and diagonal exit rates satisfy qᵢᵢ = −∑_{j≠i} qᵢⱼ (so every row sums to 0).',
                    status: 'ok',
                    state: {
                      'Transition Matrix P(t)': 'P(t) = exp(Q t)  (Pᵢⱼ(t) = Pr(X(t)=j | X(0)=i) ≥ 0, rows sum to 1)',
                      'Spectrum of Q': 'λ₁ = 0 (steady state πQ = 0); all other Re(λᵢ) < 0',
                      'Prod Sizing / Fix': 'Use Scaling-and-Squaring or Uniformization (Jensen) e^{-γt}∑(γt)ᵏPᵏ/k! so rounding never yields negative probabilities!',
                    },
                  },
                  {
                    label: '2. Linear Control (Hurwitz / LQR)',
                    summary:
                      'Aerospace, robotics, and datacenter cooling loops evolve as x′ = (A − BK)x + Gw (LQR = Linear-Quadratic Regulator optimal feedback). Asymptotic decay requires Hurwitz spectrum Re(λᵢ) < 0 (discrete: |zᵢ| < 1).',
                    status: 'normal',
                    state: {
                      'Stability Margin': 'Abscissa α(A) = max Re(λᵢ) < 0 (decay time ~ 1/|α|)',
                      'Non-Normal Trap': 'Check Λ_ε(A) & Kreiss K(A) — large transient overshoot saturates actuators!',
                      'Prod Tooling': 'scipy.linalg.expm / control.ss / Schur Riccati (CARE) solvers',
                    },
                  },
                  {
                    label: '3. Unitary DFT Vandermonde Kernels',
                    summary:
                      'The n×n unitary Discrete Fourier Transform F_{jk} = (1/√n) ω^{jk} (ω = e^{-2πi/n}) places Vandermonde nodes on the complex unit circle. F*F = I and F diagonalizes every circulant matrix C (shifted rows = cyclic convolution).',
                    status: 'ok',
                    state: {
                      'Unitary Parseval': 'F* F = I_n ⇒ κ₂(F) = 1, ‖Fx‖₂ = ‖x‖₂',
                      'Circulant Law': 'C = F* diag(√n F c) F (eigenvalues = FFT of col 0!)',
                      'Prod Kernel': 'cuFFT / FlashFFTConv computes C x in O(n log n) instead of O(n²)!',
                    },
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. CTMC Uniformization Safety
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In large reliability CTMCs (<MathFormula tex="n = 10^5" /> states), Padé subtraction can produce tiny{' '}
                      <MathFormula tex="-10^{-17}" /> probabilities. Defining{' '}
                      <MathFormula tex="\gamma = \max_i |q_{ii}|" /> and <MathFormula tex="P = I + Q/\gamma \ge 0" />{' '}
                      gives <MathFormula tex="e^{Qt} = e^{-\gamma t} \sum_{k=0}^\infty \frac{(\gamma t)^k}{k!} P^k" />—a
                      sum of purely non-negative terms!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Vandermonde Conditioning Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Evaluating a Vandermonde matrix at <em>real</em> nodes <MathFormula tex="t_j \in [-1, 1]" /> yields
                      exponentially ill-conditioned <MathFormula tex="\kappa_2(V) \sim 2^n" />! Placing nodes on the{' '}
                      <strong>complex unit circle</strong> <MathFormula tex="\omega^j = e^{-2\pi i j/n}" /> turns{' '}
                      <MathFormula tex="V/\sqrt{n}" /> into the unitary DFT <MathFormula tex="F" /> with{' '}
                      <MathFormula tex="\kappa_2(F) = 1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Control Forensics Checklist
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a PID/LQR controller rings or saturates despite <MathFormula tex="\operatorname{Re}(\lambda) &lt; 0" />
                      : (1) compute Schur <MathFormula tex="Q T Q^T" /> (<code>dgees</code>), (2) check{' '}
                      <MathFormula tex="\|e^{At}\|_2" /> across <MathFormula tex="t \in [0, 10/|\alpha|]" />, and (3)
                      inspect <MathFormula tex="\Lambda_\varepsilon(A)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the production table to see how Chapter 5’s tools show up in real
                engineering systems without any hidden prerequisites:
              </p>
              <ul>
                <li>
                  <strong>CTMC (Continuous-Time Markov Chain):</strong> Unlike Chapter 4’s discrete-step matrix{' '}
                  <MathFormula tex="P" /> (whose rows sum to 1 and top eigenvalue is <MathFormula tex="1" />), a
                  continuous generator <MathFormula tex="Q" /> stores jump <em>rates</em> (whose rows sum to 0 and top
                  eigenvalue is <MathFormula tex="0" />). Exponentiating <MathFormula tex="P(t) = e^{Qt}" /> maps{' '}
                  <MathFormula tex="0 \mapsto e^0 = 1" /> and keeps every row a valid probability distribution; for huge
                  sparse models, uniformization avoids Padé subtraction so no tiny negative probabilities appear.
                </li>
                <li>
                  <strong>Linear Control (Hurwitz &amp; LQR):</strong> Having every eigenvalue in the left half-plane (
                  <MathFormula tex="\operatorname{Re}(\lambda_i) &lt; 0" />) only guarantees decay as{' '}
                  <MathFormula tex="t \to \infty" />. Checking <MathFormula tex="\|e^{At}\|_2" /> via Schur form{' '}
                  <code>dgees</code> catches non-normal transient overshoot before it saturates physical motors or valves.
                </li>
                <li>
                  <strong>Unitary DFT &amp; Circulant Convolution:</strong> A circulant matrix shifts its first column
                  cyclically to represent wrap-around convolution. Evaluating a Vandermonde matrix at the complex roots
                  of unity gives an orthonormal eigenbasis for <em>every</em> circulant matrix simultaneously!
                </li>
              </ul>
              <Callout kind="production" title="Why DFT Beats Real Polynomials (κ₂ = 1 vs. 2ⁿ)">
                Notice why Chapter 5’s move to <MathFormula tex="\mathbb{C}^n" /> unlocks fast signal processing and
                long-context convolutions: on the real line, polynomial Vandermonde matrices become unusable past degree
                30; on the complex unit circle, the roots of unity form an exact <strong>unitary basis</strong>{' '}
                <MathFormula tex="F^* F = I" /> whose butterfly factorization (Cooley–Tukey FFT) drops complexity from{' '}
                <MathFormula tex="O(n^2)" /> to <MathFormula tex="O(n \log n)" /> with optimal <MathFormula tex="\kappa_2(F) = 1" />!
              </Callout>
            </>
          ),
          terms: [
            'Continuous-Time Markov Chain (CTMC)',
            'Generator Matrix Q',
            'Hurwitz Stability',
            'Discrete Fourier Transform (DFT)',
            'Vandermonde Matrix',
          ],
          references: [
            {
              label: 'Introduction to Probability Models (12th ed., Ch. 6: Continuous-Time Markov Chains)',
              authors: 'Ross, S. M.',
              venue: 'Academic Press',
              year: 2019,
            },
            {
              label: 'Matrix Computations (4th ed., Section 1.4 & 4.8: Circulant Matrices & FFT)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'schur-matrix-exp-lab',
          title: 'Interactive Lab: Complex Spectrum, Schur Form, ε-Pseudospectra & e^(At)',
          subtitle:
            'Run Predict–Observe–Explain (POE) at Step 0 to forecast unitary rotations, defective Jordan bumps, non-normal surges, and Mamba ZOH exp(ΔA) stability',
          tag: 'Interactive Lab · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Normal/unitary matrices keep Λ_ε(A) inside exact ε-disks and ‖e^{At}‖₂ bounded, whereas defective and non-normal matrices bulge past Re(λ)=0 and require Schur/Padé safety.',
          visual: <SchurMatrixExpLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in <code>SchurMatrixExpLab</code> starting at Step 0:
              </p>
              <ol>
                <li>
                  <strong>Normal Rotation:</strong> <MathFormula tex="[[0,-1],[1,0]]" /> has{' '}
                  <MathFormula tex="\lambda = \pm i" />, unitary <MathFormula tex="e^{At}" />, and{' '}
                  <MathFormula tex="\|x(t)\|_2 = 1" /> forever.
                </li>
                <li>
                  <strong>Defective Jordan:</strong> <MathFormula tex="[[-1,4],[0,-1]]" /> cannot be diagonalized yet
                  yields exact Schur exponential <MathFormula tex="e^{-t}(I + 4t N)" /> with a <MathFormula tex="1.52\times" />{' '}
                  transient bump.
                </li>
                <li>
                  <strong>Non-Normal Surge:</strong> <MathFormula tex="[[-0.2,8],[0,-0.3]]" /> has distinct negative
                  eigenvalues yet <MathFormula tex="\kappa_2(S) \approx 160" /> produces an <MathFormula tex="11.85\times" />{' '}
                  amplitude spike and <MathFormula tex="\Lambda_\varepsilon(A)" /> bulge across{' '}
                  <MathFormula tex="\operatorname{Re}(\lambda) = 0" />.
                </li>
                <li>
                  <strong>Mamba ZOH <MathFormula tex="\exp(\Delta A)" />:</strong> With <MathFormula tex="\Delta = 0.8" />,
                  ZOH stays inside <MathFormula tex="|z| = 0.67 &lt; 1" /> while Forward Euler jumps to{' '}
                  <MathFormula tex="|z| = 1.71 &gt; 1" /> and blows up!
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)', 'Schur Decomposition', 'ε-Pseudospectrum', 'Matrix Exponential'],
        },
        {
          id: 'check-ctmc-dft-control-synthesis',
          title: 'Diagnostic Check: CTMC e^(Qt), Control Stability & Unitary DFT Kernels',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'CTMC P(t) = exp(Qt) requires λ₁ = 0 and Re(λ_{i>1}) < 0 (safely computed via uniformization or Padé), control loops require both Hurwitz Re(λ) < 0 and small non-normal transient amplification, and unitary DFT F diagonalizes circulant convolutions with κ₂(F) = 1.',
          visual: (
            <CheckQuestion
              scenario="You are auditing three production subsystems: (1) a 2-state failover Continuous-Time Markov Chain (CTMC) with generator Q = [[-2, 2], [3, -3]], (2) a linear feedback loop with Re(λ) < 0, and (3) a circulant convolution kernel C = F* diag(ĉ) F."
              prompt="Which statement is completely accurate across all three subsystems?"
              options={[
                {
                  id: 'a',
                  label: 'Q has λ₁ = 0 and λ₂ = −5 (so P(t) = exp(Qt) → π = [0.6, 0.4] as t → ∞); control Re(λ) < 0 still needs Schur/pseudospectra check against non-normal overshoot; DFT F is unitary (F*F = I, κ₂ = 1)',
                  detail: 'Row sums 0 give λ₁ = 0, tr(Q) = −5 gives λ₂ = −5, πQ = 0 gives 2π₁ = 3π₂ ⇒ [0.6, 0.4]; Re(λ) < 0 does not prevent non-normal transient growth; F is unitary Vandermonde.',
                },
                {
                  id: 'b',
                  label: 'Q must have λ₁ = 1 like discrete Markov P; control Re(λ) < 0 guarantees ‖e^{At}‖₂ ≤ 1 for all t ≥ 0; DFT F has κ₂(F) ~ 2ⁿ like real Vandermonde',
                  detail: 'Continuous generators mirror discrete stochastic eigenvalues, negative real parts prevent overshoot, and Vandermonde matrices are always ill-conditioned.',
                },
                {
                  id: 'c',
                  label: 'P(t) = I + Qt holds for all t > 0; control stability requires Hermitian Q only; DFT F is non-Normal because it is complex',
                  detail: 'First-order Euler matches exp(Qt) exactly for CTMCs and complex matrices cannot be Normal.',
                },
                {
                  id: 'd',
                  label: 'Q has λ₁ = 0 and λ₂ = +5 (blowing up probabilities); DFT F*F = nI so κ₂(F) = n',
                  detail: 'Off-diagonal rates add to trace positively and unnormalized DFT scales condition number by n.',
                },
              ]}
              correctId="a"
              explanation="For a CTMC generator Q (rows sum to 0), Q·1 = 0 guarantees λ₁ = 0, and tr(Q) = −2 + (−3) = −5 immediately yields λ₂ = −5! Solving πQ = 0 gives −2π₁ + 3π₂ = 0 ⇒ π = [0.6, 0.4] (exponentially approached as e^{-5t}). In control, Re(λ) < 0 ensures asymptotic decay as t → ∞, NOT absence of finite-time transient surges when A is non-normal (always check ‖e^{At}‖₂ or Λ_ε(A) via Schur form). Finally, the unitary DFT Vandermonde matrix F has F*F = I and κ₂(F) = 1, diagonalizing circulant convolutions in O(n log n)."
            />
          ),
          notes: (
            <>
              <p>
                Connect all three subsystems in <strong>Option A</strong> back to the theorems of Chapters 4 and 5:
              </p>
              <ul>
                <li>
                  <strong>CTMC vs. Discrete Markov:</strong> In Chapter 4, discrete <MathFormula tex="P^k" /> had{' '}
                  <MathFormula tex="\lambda_1 = 1" />. Here the continuous generator <MathFormula tex="Q" /> has rows
                  summing to 0, so <MathFormula tex="\lambda_1 = 0" /> and <MathFormula tex="\lambda_2 = \operatorname{tr}(Q) = -5" />.
                  Taking <MathFormula tex="e^{Qt}" /> maps <MathFormula tex="0 \mapsto e^0 = 1" /> and{' '}
                  <MathFormula tex="-5 \mapsto e^{-5t} \to 0" />, converging to <MathFormula tex="\pi = [0.6, 0.4]" />!
                </li>
                <li>
                  <strong>Control &amp; DFT:</strong> Hurwitz eigenvalues (<MathFormula tex="\operatorname{Re}(\lambda) &lt; 0" />)
                  do not prevent non-normal transient overshoot (always inspect <MathFormula tex="\|e^{At}\|_2" /> via
                  Schur form). Meanwhile the normalized DFT matrix <MathFormula tex="F" /> satisfies{' '}
                  <MathFormula tex="F^* F = I" />, giving perfect conditioning <MathFormula tex="\kappa_2(F) = 1" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
