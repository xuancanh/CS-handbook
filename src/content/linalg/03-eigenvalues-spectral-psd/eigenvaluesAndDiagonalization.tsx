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

function EigenGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a generic vector rotating away from its line versus an eigenvector staying on its invariant line scaled by lambda, alongside trace and determinant spectral invariants"
    >
      <defs>
        <marker id="eig-geo-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="eig-geo-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="eig-geo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Generic Vector vs Eigenvector */}
      <rect x="14" y="10" width="440" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        A. Invariant Directions: Ax = λx vs. Generic Vectors
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Generic vectors turn under A; eigenvectors only stretch or flip by λ
      </text>

      {/* Axes */}
      <line x1="46" y1="162" x2="432" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="126" y1="64" x2="126" y2="196" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="126" cy="162" r="3.8" fill="var(--text)" />

      {/* Generic vector u -> Au (rotates off line) */}
      <line x1="126" y1="162" x2="210" y2="146" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#eig-geo-warn)" />
      <text x="216" y="150" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        u (generic)
      </text>
      <line x1="126" y1="162" x2="262" y2="86" stroke="var(--danger)" strokeWidth="2.3" strokeDasharray="4 2" />
      <circle cx="262" cy="86" r="4" fill="var(--danger)" />
      <text x="270" y="88" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Au (knocked off line!)
      </text>

      {/* Eigenvector v -> Av = lambda * v (stays on ray) */}
      <line x1="78" y1="186" x2="412" y2="76" stroke="var(--ok-border)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="126" y1="162" x2="232" y2="127" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#eig-geo-acc)" />
      <text x="210" y="120" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        v
      </text>
      <line x1="236" y1="126" x2="366" y2="83" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#eig-geo-ok)" />
      <text x="438" y="114" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Av = λv (invariant!)
      </text>

      <rect x="30" y="182" width="408" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="234" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ax = λx  ⇔  (A − λI)x = 0  ⇔  x ∈ N(A − λI) \ &#123;0&#125;
      </text>

      {/* Right Panel: Spectral Invariants */}
      <rect x="468" y="10" width="338" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="484" y="32" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        B. Spectral Invariants (No Solving Needed!)
      </text>
      <text x="484" y="48" fontSize="9.1" fill="var(--text-muted)">
        Sum &amp; product of all n eigenvalues (w/ multiplicity)
      </text>

      <rect x="484" y="64" width="306" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="496" y="83" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        tr(A) = Σ aᵢᵢ = λ₁ + λ₂ + … + λₙ
      </text>
      <text x="496" y="99" fontSize="9.2" fill="var(--text-secondary)">
        Coefficient of −λⁿ⁻¹ in det(A − λI) = 0
      </text>

      <rect x="484" y="116" width="306" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="496" y="135" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        det(A) = λ₁ · λ₂ · … · λₙ
      </text>
      <text x="496" y="151" fontSize="9.2" fill="var(--text-secondary)">
        Constant term at λ = 0; singular ⇔ λᵢ = 0 exists
      </text>

      <rect x="484" y="168" width="306" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="637" y="185" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shift: eig(A+cI) = &#123;λᵢ+c&#125; (same vᵢ!)
      </text>
      <text x="637" y="199" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Power: eig(Aᵏ)=&#123;λᵢᵏ&#125;, eig(A⁻¹)=&#123;1/λᵢ&#125;
      </text>
    </svg>
  );
}

function DiagonalizationPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Diagonalization pipeline A^k x = S Lambda^k S^-1 x: change to eigenbasis, scale coordinates independently, and transform back to standard coordinates"
    >
      <defs>
        <marker id="diag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="diag-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Diagonalization A = SΛS⁻¹ Decouples Matrix Powers Aᵏx = S(Λᵏ(S⁻¹x)) into Scalar Multiplies
      </text>
      <text x="28" y="49" fontSize="9.6" fill="var(--text-muted)">
        Columns of S = [v₁ … vₙ] form a linearly independent eigenbasis of ℝⁿ (exists iff Σ geometric multiplicities = n)
      </text>

      {/* Box 1: Input x */}
      <rect x="28" y="68" width="142" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="99" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x ∈ ℝⁿ
      </text>
      <text x="99" y="110" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Coupled standard
      </text>
      <text x="99" y="124" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        coordinates
      </text>

      {/* Arrow 1 */}
      <line x1="174" y1="105" x2="226" y2="105" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#diag-arr)" />
      <text x="200" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        S⁻¹
      </text>

      {/* Box 2: Eigen-coords c */}
      <rect x="232" y="68" width="152" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="308" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        c = S⁻¹x
      </text>
      <text x="308" y="110" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Weights in eigenbasis:
      </text>
      <text x="308" y="124" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x = Σ cᵢ vᵢ
      </text>

      {/* Arrow 2 */}
      <line x1="388" y1="105" x2="440" y2="105" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#diag-arr)" />
      <text x="414" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Λᵏ
      </text>

      {/* Box 3: Diagonal scaling */}
      <rect x="446" y="68" width="160" height="74" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="526" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Λᵏc = [λᵢᵏ cᵢ]
      </text>
      <text x="526" y="110" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        n decoupled 1D modes
      </text>
      <text x="526" y="124" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        (zero cross-talk!)
      </text>

      {/* Arrow 3 */}
      <line x1="610" y1="105" x2="660" y2="105" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#diag-arr-ok)" />
      <text x="635" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S
      </text>

      {/* Box 4: Output A^k x */}
      <rect x="666" y="68" width="126" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="729" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Aᵏx = SΛᵏc
      </text>
      <text x="729" y="110" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        = Σ cᵢ λᵢᵏ vᵢ
      </text>
      <text x="729" y="124" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        O(1) time in k!
      </text>

      {/* Bottom Formula Bar */}
      <rect x="28" y="152" width="764" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="169" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Same eigenbasis decomposes e^(At) = S e^(Λt) S⁻¹ for Ordinary Differential Equations (ODEs): x(t) = Σ cᵢ e^(λᵢt) vᵢ
      </text>
    </svg>
  );
}

const POWER_QR_CODE = `import numpy as np

def power_iteration(A, num_iters=40):
    n = A.shape[0]
    v = np.ones(n, dtype=np.float64) / np.sqrt(n)
    for _ in range(num_iters):
        w = A @ v                       # Stretch along dominant eigenmode
        v = w / np.linalg.norm(w)       # Renormalize to prevent overflow/underflow
    rayleigh = float(v @ (A @ v))       # Dominant eigenvalue estimate (v^T A v)
    return rayleigh, v

def pure_qr_eigenvalues(A, num_iters=60):
    Ak = np.array(A, dtype=np.float64)
    for _ in range(num_iters):
        Q, R = np.linalg.qr(Ak)         # Orthogonal QR factorization (Chapter 3)
        Ak = R @ Q                      # Orthogonal similarity: Q^T Ak Q = R Q
    return np.diag(Ak)                  # Converges to eigenvalues on diagonal!`;

export const eigenvaluesAndDiagonalizationTopic: Topic = {
  id: 'eigenvalues-and-diagonalization',
  number: '4.1',
  title: 'Eigenvalues, Characteristic Polynomial & Diagonalization',
  summary:
    'Invariant directions Ax = λx, characteristic polynomial det(A − λI) = 0, trace/determinant spectral identities, complex vs. defective matrices, similarity A = SΛS⁻¹, fast matrix powers Aᵏ = SΛᵏS⁻¹, and why production eigensolvers use Power Iteration and the QR Algorithm instead of polynomial root-finding.',
  status: 'ready',
  sections: [
    {
      id: 'eigenvalues-characteristic-poly',
      number: '4.1.1',
      title: 'Eigenvalues, Eigenvectors & Characteristic Polynomial',
      depth: 'concept',
      summary:
        'Why invariant directions turn coupled n×n matrix action into scalar multiplication, how det(A − λI) = 0 locates eigenvalues, and when complex roots or defective blocks break real diagonalization.',
      prerequisites: ['Chapter 1 (Determinants) & Chapter 2 (Nullspace, Rank–Nullity)'],
      terms: [
        'Eigenvalue',
        'Eigenvector',
        'Characteristic Polynomial',
        'Eigenspace',
        'Algebraic Multiplicity',
        'Geometric Multiplicity',
        'Defective Matrix',
      ],
      slides: [
        {
          id: 'eigenvalues-eigenvectors-geometry',
          title: 'Eigenvalues & Eigenvectors: Invariant Lines Under Linear Maps',
          subtitle: 'Every matrix rotates and shears generic vectors—except eigenvectors x ≠ 0 that stay locked on their own 1D line and scale by λ',
          tag: 'Concept · Section 4.1.1',
          fragments: 2,
          takeaway:
            'An eigenpair (λ, x) satisfies Ax = λx with x ≠ 0, turning matrix multiplication along that ray into simple scalar multiplication by λ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EigenGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Nonzero Vector, Possibly Zero Eigenvalue
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By definition <MathFormula tex="x \neq 0" /> (the zero vector <MathFormula tex="A0 = \lambda 0" /> holds
                      trivially for every <MathFormula tex="\lambda" />). Conversely,{' '}
                      <MathFormula tex="\lambda = 0" /> <em>is</em> allowed: <MathFormula tex="Ax = 0x = 0" /> simply means{' '}
                      <MathFormula tex="x \in \mathcal{N}(A)" /> and <MathFormula tex="A" /> is singular!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Trace &amp; Determinant Sanity Checks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Always verify eigencomputations with two zero-cost invariants:{' '}
                      <MathFormula tex="\operatorname{tr}(A) = \sum_{i=1}^n a_{ii} = \sum_{i=1}^n \lambda_i" /> and{' '}
                      <MathFormula tex="\det(A) = \prod_{i=1}^n \lambda_i" /> (counting algebraic multiplicities).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Check the concrete <MathFormula tex="2 \times 2" /> matrix{' '}
                <MathFormula tex="A = \begin{bmatrix} 4 &amp; 1 \\ 2 &amp; 3 \end{bmatrix}" />: pick{' '}
                <MathFormula tex="x = [1, 1]^T" /> and multiply:{' '}
                <MathFormula tex="Ax = [4+1, 2+3]^T = [5, 5]^T = 5[1, 1]^T" />! The vector never turned—it just
                stretched by <MathFormula tex="\lambda = 5" />. Notice how shifting or inverting <MathFormula tex="A" />{' '}
                acts directly on eigenvalues while preserving every eigenvector:
              </p>
              <ul>
                <li>
                  <strong>Shift:</strong> If <MathFormula tex="Ax = \lambda x" />, then{' '}
                  <MathFormula tex="(A + cI)x = (\lambda + c)x" />. Shifts move the entire spectrum by{' '}
                  <MathFormula tex="c" /> without altering eigenvectors.
                </li>
                <li>
                  <strong>Powers &amp; Inverses:</strong> <MathFormula tex="A^k x = \lambda^k x" />, and if{' '}
                  <MathFormula tex="A" /> is invertible (all <MathFormula tex="\lambda_i \neq 0" />), then{' '}
                  <MathFormula tex="A^{-1} x = \lambda^{-1} x" />.
                </li>
                <li>
                  <strong>2×2 Fast Trick:</strong> Any <MathFormula tex="2 \times 2" /> matrix has characteristic
                  polynomial <MathFormula tex="\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0" />, so you can read
                  off <MathFormula tex="\lambda_1 + \lambda_2 = \operatorname{tr}(A) = 7" /> and{' '}
                  <MathFormula tex="\lambda_1 \lambda_2 = \det(A) = 10" /> immediately (<MathFormula tex="\lambda = 5, 2" />)!
                </li>
              </ul>
            </>
          ),
          terms: ['Eigenvalue', 'Eigenvector'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 6.1: Introduction to Eigenvalues)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Linear Algebra Done Right (4th ed., Chapter 5: Eigenvalues and Eigenvectors)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'characteristic-polynomial-derivation',
          title: 'Worked Derivation: From Ax = λx to det(A − λI) = 0 & Eigenspaces',
          subtitle: 'Finding all eigenpairs via singular shifts A − λI and nullspace special solutions',
          tag: 'Mechanism · Section 4.1.1',
          fragments: 0,
          takeaway:
            'A scalar λ is an eigenvalue iff A − λI is singular (det(A − λI) = 0), and its eigenvectors are the nonzero vectors in the eigenspace N(A − λI).',
          visual: (
            <Derivation
              title="Solving for Eigenvalues & Eigenspaces of A = [[4, 1], [2, 3]]"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Rewrite as a Homogeneous Nullspace System',
                  tex: 'Ax = \\lambda x \\iff (A - \\lambda I)x = 0, \\quad x \\neq 0',
                  note: 'Because x must be nonzero, the shifted matrix A − λI cannot be invertible—it must have a nontrivial Nullspace N(A − λI).',
                },
                {
                  label: 'Set Characteristic Determinant to Zero',
                  tex: '\\det(A - \\lambda I) = \\det \\begin{bmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{bmatrix} = (4-\\lambda)(3-\\lambda) - 2 = 0',
                  note: 'Expanding gives the quadratic characteristic polynomial λ² − 7λ + 10 = 0 (confirming tr(A) = 7 and det(A) = 10).',
                },
                {
                  label: 'Factor Characteristic Polynomial for Eigenvalues',
                  tex: '\\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0 \\implies \\lambda_1 = 5,\\; \\lambda_2 = 2',
                  note: 'Each root produces a distinct singular shift matrix A − λᵢI whose nullspace is guaranteed to have dimension ≥ 1.',
                },
                {
                  label: 'Compute Eigenspace Basis N(A − λᵢI) for Each Root',
                  tex: '(A - 5I) = \\begin{bmatrix} -1 & 1 \\\\ 2 & -2 \\end{bmatrix} \\Rightarrow v_1 = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}, \\qquad (A - 2I) = \\begin{bmatrix} 2 & 1 \\\\ 2 & 1 \\end{bmatrix} \\Rightarrow v_2 = \\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix}',
                  note: 'Check: Av₁ = [5, 5]ᵀ = 5v₁ and Av₂ = [2, −4]ᵀ = 2v₂. Notice v₁ and v₂ are linearly independent (and NOT orthogonal because A ≠ Aᵀ).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four steps above carefully—every single one reuses machinery you already know from
                Chapters 1 and 2. Subtracting <MathFormula tex="\lambda I" /> changes only the <em>diagonal</em>{' '}
                entries of <MathFormula tex="A" />, and once you have a root <MathFormula tex="\lambda_i" />, finding
                its eigenspace <MathFormula tex="\mathcal{N}(A - \lambda_i I)" /> is literally solving a homogeneous
                nullspace system by row reduction! Notice that in Step 4, the two eigenvectors{' '}
                <MathFormula tex="v_1 = [1, 1]^T" /> and <MathFormula tex="v_2 = [1, -2]^T" /> are linearly independent
                (they point in different directions) yet <em>not</em> perpendicular ({' '}
                <MathFormula tex="v_1^T v_2 = -1 \neq 0" />) because <MathFormula tex="A" /> is not symmetric.
              </p>
              <Callout kind="pitfall" title="Elimination Does NOT Preserve Eigenvalues!">
                Row operations (<MathFormula tex="E A" />) preserve the nullspace <MathFormula tex="\mathcal{N}(A)" />{' '}
                (so <MathFormula tex="\lambda = 0" /> is preserved), but they <strong>destroy</strong> nonzero
                eigenvalues! For example, swapping rows of <MathFormula tex="I_2" /> changes its eigenvalues from{' '}
                <MathFormula tex="\{1, 1\}" /> to <MathFormula tex="\{1, -1\}" />. Always compute{' '}
                <MathFormula tex="\det(A - \lambda I)" /> on the original matrix <MathFormula tex="A" />, never on its
                echelon form <MathFormula tex="U" />.
              </Callout>
            </>
          ),
          terms: ['Characteristic Polynomial', 'Eigenspace'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 6.1)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'complex-eigenvalues-and-defective-matrices',
          title: 'Two Breakdowns for Real Non-Symmetric Matrices: Complex Roots & Defective Shears',
          subtitle: 'Why real rotations have no real eigenvectors—and why repeated roots can lack enough eigenvectors to span ℝⁿ',
          tag: 'Internals · Section 4.1.1',
          fragments: 2,
          takeaway:
            'Real non-symmetric matrices can have complex conjugate eigenpairs (rotations) or fewer linearly independent eigenvectors than n (defective matrices where geometric multiplicity < algebraic multiplicity).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Complex Conjugate Eigenvalues (Pure Rotation)
                    </div>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Consider a <MathFormula tex="90^\circ" /> counterclockwise rotation in{' '}
                      <MathFormula tex="\mathbb{R}^2" />:
                    </p>
                    <MathFormula
                      tex="R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} \implies \det(R - \lambda I) = \lambda^2 + 1 = 0 \implies \lambda = \pm i"
                      display
                    />
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      No nonzero real vector stays on its line after a <MathFormula tex="90^\circ" /> turn! Over{' '}
                      <MathFormula tex="\mathbb{C}^2" />, eigenvectors are{' '}
                      <MathFormula tex="[1, -i]^T" /> and <MathFormula tex="[1, i]^T" />. Because{' '}
                      <MathFormula tex="R" /> is real, complex roots always appear in conjugate pairs{' '}
                      <MathFormula tex="a \pm bi" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Defective Matrix (Algebraic &gt; Geometric Multiplicity)
                    </div>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Consider the upper-triangular shear:
                    </p>
                    <MathFormula
                      tex="J = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix} \implies (\lambda - 2)^2 = 0, \quad \operatorname{rank}(J - 2I) = 1"
                      display
                    />
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Here <strong>Algebraic Multiplicity</strong> is <MathFormula tex="\operatorname{am}(2) = 2" />,
                      but <strong>Geometric Multiplicity</strong> is{' '}
                      <MathFormula tex="\operatorname{gm}(2) = \dim \mathcal{N}(J - 2I) = 2 - 1 = 1 &lt; 2" />! Only a
                      1D eigenspace exists, so <MathFormula tex="J" /> is <strong>defective</strong> (non-diagonalizable).
                    </p>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.65rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>Fundamental Multiplicity Inequality:</strong> For every eigenvalue{' '}
                  <MathFormula tex="\lambda" /> of any square matrix <MathFormula tex="A \in \mathbb{C}^{n \times n}" />,{' '}
                  <MathFormula tex="1 \le \operatorname{gm}(\lambda) \le \operatorname{am}(\lambda)" />. Distinct
                  eigenvalues (<MathFormula tex="\lambda_1 \neq \dots \neq \lambda_k" />) always yield linearly
                  independent eigenvectors; non-diagonalizability can ONLY occur when an eigenvalue repeats with{' '}
                  <MathFormula tex="\operatorname{gm}(\lambda) &lt; \operatorname{am}(\lambda)" />.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep the plain-English meaning of both multiplicities clear when reading the two cards above:
                <strong>algebraic multiplicity</strong> counts how many times a root <MathFormula tex="\lambda" />{' '}
                repeats in the factored polynomial <MathFormula tex="\det(A - \lambda I)" />, while{' '}
                <strong>geometric multiplicity</strong> counts how many independent eigenvector directions actually live
                inside <MathFormula tex="\mathcal{N}(A - \lambda I)" />. Card 1 shows a rotation with no real invariant
                lines at all; Card 2 shows a shear where <MathFormula tex="\lambda = 2" /> repeats twice algebraically
                yet leaves only a single invariant line (<MathFormula tex="[1, 0]^T" />).
              </p>
              <p>
                In Section 4.2.1 we will prove the <strong>Spectral Theorem</strong>: when <MathFormula tex="A" /> is{' '}
                <strong>real symmetric</strong> (<MathFormula tex="A = A^T" />), <em>both</em> failures vanish forever—every
                eigenvalue is guaranteed real (zero <MathFormula tex="a \pm bi" /> rotations), and{' '}
                <MathFormula tex="\operatorname{gm}(\lambda) = \operatorname{am}(\lambda)" /> for every root (zero
                defective Jordan blocks!).
              </p>
              <Callout kind="invariant" title="Triangular Matrices Expose Eigenvalues on the Diagonal">
                For any upper- or lower-triangular matrix <MathFormula tex="T" />,{' '}
                <MathFormula tex="\det(T - \lambda I) = \prod_{i=1}^n (t_{ii} - \lambda)" />, so its eigenvalues are
                immediately its diagonal entries <MathFormula tex="t_{11}, \dots, t_{nn}" />. Careful: the eigenvectors
                are generally <em>not</em> the standard basis vectors <MathFormula tex="e_i" /> unless <MathFormula tex="T" />{' '}
                is diagonal!
              </Callout>
            </>
          ),
          terms: ['Algebraic Multiplicity', 'Geometric Multiplicity', 'Defective Matrix'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Chapter 1 & Chapter 3: Jordan Canonical Form)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-eigenvalues-char-poly',
          title: 'Diagnostic Check: Trace, Determinant & Nullspace Eigenvalue',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Trace equals the sum of eigenvalues, determinant equals their product, and λ = 0 is an eigenvalue iff A is singular (dim N(A) ≥ 1).',
          visual: (
            <CheckQuestion
              scenario="A 3 × 3 real matrix A has eigenvalues λ₁ = 4, λ₂ = −1, and λ₃ = 0."
              prompt="Which statement about tr(A), det(A), and the invertibility of A MUST be true?"
              options={[
                {
                  id: 'a',
                  label: 'tr(A) = 3, det(A) = −4, and A is invertible because λ₁ ≠ λ₂ ≠ λ₃',
                  detail: 'Distinct eigenvalues imply A has 3 independent eigenvectors and therefore nonzero determinant.',
                },
                {
                  id: 'b',
                  label: 'tr(A) = 3, det(A) = 0, and A is singular with dim N(A) = 1',
                  detail: 'Sum is 4 + (−1) + 0 = 3, product is 0, and λ₃ = 0 occurs with algebraic multiplicity 1.',
                },
                {
                  id: 'c',
                  label: 'tr(A) = 5, det(A) = 0, and A is defective because λ₃ = 0',
                  detail: 'Having a zero eigenvalue removes one dimension from the eigenbasis.',
                },
                {
                  id: 'd',
                  label: 'tr(A) = 3, det(A) = 0, and A cannot be diagonalized',
                  detail: 'Non-invertible matrices can never be written as SΛS⁻¹.',
                },
              ]}
              correctId="b"
              explanation="The trace is the sum of eigenvalues: tr(A) = 4 + (−1) + 0 = 3. The determinant is the product: det(A) = 4 · (−1) · 0 = 0, so A is singular (not invertible). Because λ₃ = 0 has algebraic multiplicity 1 and 1 ≤ gm(0) ≤ am(0) = 1, we know dim N(A) = gm(0) = 1. Furthermore, since all 3 eigenvalues are distinct, A HAS 3 linearly independent eigenvectors and IS diagonalizable (so Options C and D are false!)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two fast spectral invariants to see why <strong>Option B</strong> is uniquely true:
              </p>
              <ul>
                <li>
                  <strong>Sum &amp; Product:</strong> <MathFormula tex="\operatorname{tr}(A) = 4 + (-1) + 0 = 3" />{' '}
                  (ruling out Option C) and <MathFormula tex="\det(A) = 4(-1)(0) = 0" /> (ruling out Option A—a zero
                  eigenvalue always makes <MathFormula tex="A" /> singular!).
                </li>
                <li>
                  <strong>Invertible ≠ Diagonalizable:</strong> Option D assumes singular matrices cannot be
                  diagonalized. False! The zero matrix <MathFormula tex="0_{n\times n}" /> is diagonalizable yet
                  maximally singular; the shear <MathFormula tex="[[2, 1], [0, 2]]" /> is invertible yet defective
                  (non-diagonalizable). Because all 3 eigenvalues here are distinct, <MathFormula tex="A" /> definitely
                  has 3 independent eigenvectors and <em>is</em> diagonalizable!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'diagonalization-powers-qr',
      number: '4.1.2',
      title: 'Diagonalization (A = SΛS⁻¹), Matrix Powers & The QR Algorithm',
      depth: 'mechanism',
      summary:
        'Similarity transformations, decoupling matrix powers Aᵏ = SΛᵏS⁻¹ and Ordinary Differential Equations (ODEs) e^(At), and why numerical libraries avoid polynomials in favor of Power Iteration and the QR Algorithm.',
      prerequisites: ['Section 4.1.1 (Eigenpairs & Multiplicity)', 'Chapter 3 (QR Factorization)'],
      terms: [
        'Diagonalization',
        'Similarity Transformation',
        'Matrix Exponential',
        'Spectral Radius',
        'Power Iteration',
        'QR Algorithm',
      ],
      slides: [
        {
          id: 'diagonalization-similarity-matrix-powers',
          title: 'Similarity & Diagonalization: A = SΛS⁻¹ and Decoupled Dynamics',
          subtitle: 'When A has n linearly independent eigenvectors, changing into the eigenbasis S reduces matrix powers and Differential Equations to scalar arithmetic',
          tag: 'Mechanism · Section 4.1.2',
          fragments: 3,
          takeaway:
            'If S = [v₁ … vₙ] is invertible, A = SΛS⁻¹ gives Aᵏ = SΛᵏS⁻¹ and e^(At) = Se^(Λt)S⁻¹—and every similar matrix M⁻¹AM shares the exact same eigenvalues.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DiagonalizationPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Column Assembly AS = SΛ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Stacking <MathFormula tex="Av_i = \lambda_i v_i" /> as columns gives{' '}
                      <MathFormula tex="AS = S\Lambda" />. When <MathFormula tex="S" /> is invertible,{' '}
                      <MathFormula tex="A = S\Lambda S^{-1}" /> and <MathFormula tex="A^k = S\Lambda^k S^{-1}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Similarity Preserves Eigenvalues
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For any invertible <MathFormula tex="M" />,{' '}
                      <MathFormula tex="B = M^{-1}AM" /> satisfies{' '}
                      <MathFormula tex="\det(B - \lambda I) = \det(M^{-1}(A - \lambda I)M) = \det(A - \lambda I)" />:
                      exact same spectrum, transformed eigenvectors <MathFormula tex="M^{-1}v_i" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      3. Stability &amp; Spectral Radius ρ(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Discrete system <MathFormula tex="x^{(k)} = A^k x^{(0)} \to 0" /> for all{' '}
                      <MathFormula tex="x^{(0)}" /> iff the <strong>Spectral Radius</strong>{' '}
                      <MathFormula tex="\rho(A) = \max_i |\lambda_i| &lt; 1" />; continuous ODE{' '}
                      <MathFormula tex="x' = Ax \to 0" /> iff <MathFormula tex="\operatorname{Re}(\lambda_i) &lt; 0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three-step pipeline across the diagram above: <MathFormula tex="S^{-1}" /> translates the
                starting vector <MathFormula tex="x" /> into eigenbasis weights <MathFormula tex="c" />;{' '}
                <MathFormula tex="\Lambda^k" /> multiplies each independent weight by <MathFormula tex="\lambda_i^k" />{' '}
                with zero cross-talk; and <MathFormula tex="S" /> translates the answer back to standard coordinates.
                Two matrices <MathFormula tex="A" /> and <MathFormula tex="B = M^{-1}AM" /> are called{' '}
                <strong>similar</strong> because they represent the exact same linear map viewed in two different
                coordinate bases—which is why their eigenvalues must match!
              </p>
              <p>
                Also notice a subtle difference between <strong>discrete</strong> stability (
                <MathFormula tex="x^{(k+1)} = Ax^{(k)}" />) and <strong>continuous</strong> Ordinary Differential
                Equation (ODE) stability (<MathFormula tex="dx/dt = Ax" />):
              </p>
              <ul>
                <li>
                  Discrete dynamics scale by <MathFormula tex="\lambda_i^k" />, so decay requires{' '}
                  <MathFormula tex="|\lambda_i| &lt; 1" /> (inside the unit disk in <MathFormula tex="\mathbb{C}" />).
                </li>
                <li>
                  Continuous ODEs have solution <MathFormula tex="x(t) = e^{At}x(0) = S e^{\Lambda t} S^{-1} x(0)" />,
                  which scales each eigenmode by <MathFormula tex="e^{\lambda_i t}" />, so decay requires{' '}
                  <MathFormula tex="\operatorname{Re}(\lambda_i) &lt; 0" /> (the left half-plane).
                </li>
              </ul>
            </>
          ),
          terms: ['Diagonalization', 'Similarity Transformation', 'Matrix Exponential', 'Spectral Radius'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Sections 6.2–6.3)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Matrix Analysis (2nd ed., Section 1.3: Similarity and Diagonalization)',
              authors: 'Horn, R. A., & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'matrix-powers-worked-trace',
          title: 'Worked Trace: Computing Aᵏx⁽⁰⁾ in O(1) Scalar Powers via SΛᵏS⁻¹',
          subtitle: 'Decoupling A = [[4, 1], [2, 3]] on x⁽⁰⁾ = [3, 0]ᵀ into exact eigenmodes 5ᵏ and 2ᵏ',
          tag: 'Mechanism · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Factoring x⁽⁰⁾ = c₁v₁ + c₂v₂ once via S⁻¹x⁽⁰⁾ lets you jump straight to step k by replacing λᵢ with λᵢᵏ.',
          visual: (
            <StateTrace
              title="Exact Eigenmode Expansion: x⁽ᵏ⁾ = Aᵏx⁽⁰⁾ = SΛᵏS⁻¹x⁽⁰⁾"
              columns={['Quantity / Mode', 'Exact Value (A = [[4, 1], [2, 3]])', 'Transition']}
              steps={[
                {
                  label: '1. Eigenbasis S & S⁻¹',
                  summary:
                    'Using the eigenpairs from Section 4.1.1 (λ₁ = 5, v₁ = [1, 1]ᵀ and λ₂ = 2, v₂ = [1, −2]ᵀ), assemble S and invert the 2×2 matrix once.',
                  status: 'ok',
                  state: {
                    'Factorization A = SΛS⁻¹': 'S = [[1, 1], [1, −2]], Λ = diag(5, 2), S⁻¹ = (1/3)[[2, 1], [1, −1]]',
                    'Weights Λᵏc': 'c = S⁻¹x⁽⁰⁾ = [2, 1]ᵀ (computed once)',
                    'Mode 1 (2 · 5ᵏ v₁)': '2 · [1, 1]ᵀ = [2, 2]ᵀ',
                    'Mode 2 (1 · 2ᵏ v₂)': '1 · [1, −2]ᵀ = [1, −2]ᵀ',
                    'State x⁽ᵏ⁾ = SΛᵏc': 'x⁽⁰⁾ = [3, 0]ᵀ',
                  },
                },
                {
                  label: '2. Step k = 1 (One Multiply)',
                  summary:
                    'Scaling each eigenmode independently by λ₁ = 5 and λ₂ = 2 yields x⁽¹⁾ = [12, 6]ᵀ, matching direct multiplication Ax⁽⁰⁾ = [12, 6]ᵀ.',
                  status: 'ok',
                  state: {
                    'Factorization A = SΛS⁻¹': 'S = [[1, 1], [1, −2]], Λ = diag(5, 2), S⁻¹ = (1/3)[[2, 1], [1, −1]]',
                    'Weights Λᵏc': '[2·5¹, 1·2¹]ᵀ = [10, 2]ᵀ',
                    'Mode 1 (2 · 5ᵏ v₁)': '10 · [1, 1]ᵀ = [10, 10]ᵀ',
                    'Mode 2 (1 · 2ᵏ v₂)': '2 · [1, −2]ᵀ = [2, −4]ᵀ',
                    'State x⁽ᵏ⁾ = SΛᵏc': 'x⁽¹⁾ = [12, 6]ᵀ',
                  },
                },
                {
                  label: '3. Step k = 2 (Squared Spectrum)',
                  summary:
                    'Square λ₁ and λ₂ instead of multiplying A again: 5² = 25 and 2² = 4 give x⁽²⁾ = [50, 50]ᵀ + [4, −8]ᵀ = [54, 42]ᵀ.',
                  status: 'ok',
                  state: {
                    'Factorization A = SΛS⁻¹': 'S = [[1, 1], [1, −2]], Λ = diag(5, 2), S⁻¹ = (1/3)[[2, 1], [1, −1]]',
                    'Weights Λᵏc': '[2·5², 1·2²]ᵀ = [50, 4]ᵀ',
                    'Mode 1 (2 · 5ᵏ v₁)': '50 · [1, 1]ᵀ = [50, 50]ᵀ',
                    'Mode 2 (1 · 2ᵏ v₂)': '4 · [1, −2]ᵀ = [4, −8]ᵀ',
                    'State x⁽ᵏ⁾ = SΛᵏc': 'x⁽²⁾ = [54, 42]ᵀ',
                  },
                },
                {
                  label: '4. Closed Form for Arbitrary k',
                  summary:
                    'For large k, the (2/5)ᵏ ratio vanishes geometrically and x⁽ᵏ⁾ aligns with the dominant eigenvector v₁ = [1, 1]ᵀ—the exact principle behind Power Iteration.',
                  status: 'ok',
                  state: {
                    'Factorization A = SΛS⁻¹': 'S = [[1, 1], [1, −2]], Λ = diag(5, 2), S⁻¹ = (1/3)[[2, 1], [1, −1]]',
                    'Weights Λᵏc': '[2·5ᵏ, 1·2ᵏ]ᵀ',
                    'Mode 1 (2 · 5ᵏ v₁)': '2·5ᵏ [1, 1]ᵀ (dominant)',
                    'Mode 2 (1 · 2ᵏ v₂)': '2ᵏ [1, −2]ᵀ (ratio (2/5)ᵏ → 0)',
                    'State x⁽ᵏ⁾ = SΛᵏc': 'x⁽ᵏ⁾ = 2·5ᵏ[1, 1]ᵀ + 2ᵏ[1, −2]ᵀ',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the trace above so the matrix-power shortcut clicks concretely:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Decompose once):</strong> Check the weights <MathFormula tex="c = S^{-1} x^{(0)} = [2, 1]^T" />{' '}
                  by adding the two modes right back together:{' '}
                  <MathFormula tex="2[1, 1]^T + 1[1, -2]^T = [3, 0]^T = x^{(0)}" />.
                </li>
                <li>
                  <strong>Steps 2 &amp; 3 (Scale each mode independently):</strong> Instead of multiplying by{' '}
                  <MathFormula tex="A" /> repeatedly, we simply multiply Mode 1 by <MathFormula tex="5" /> and Mode 2 by{' '}
                  <MathFormula tex="2" /> at each step. At <MathFormula tex="k = 1" />,{' '}
                  <MathFormula tex="[10, 10]^T + [2, -4]^T = [12, 6]^T" /> (which matches direct{' '}
                  <MathFormula tex="Ax^{(0)}" />!). At <MathFormula tex="k = 2" />, squaring gives{' '}
                  <MathFormula tex="2 \cdot 25[1, 1]^T + 4[1, -2]^T = [54, 42]^T" />.
                </li>
                <li>
                  <strong>Step 4 (Dominant-mode intuition):</strong> As <MathFormula tex="k \to \infty" />, because{' '}
                  <MathFormula tex="|\lambda_1| = 5 &gt; |\lambda_2| = 2" />, the ratio{' '}
                  <MathFormula tex="(2/5)^k \to 0" />. Mode 1 completely takes over, so the normalized direction{' '}
                  <MathFormula tex="A^k x^{(0)} / \|A^k x^{(0)}\|_2" /> locks onto <MathFormula tex="v_1 / \|v_1\|_2" />{' '}
                  for any starting vector with <MathFormula tex="c_1 \neq 0" />—that is exactly why Power Iteration
                  works!
                </li>
              </ul>
            </>
          ),
          terms: ['Diagonalization', 'Power Iteration'],
        },
        {
          id: 'abel-ruffini-power-and-qr-algorithm',
          title: 'Numerical Internals: Why Solvers Never Solve det(A − λI) = 0 — Power Iteration & QR',
          subtitle: 'Abel–Ruffini impossibility (n ≥ 5) & Wilkinson’s ill-conditioned polynomial vs. orthogonal QR similarity Ak+1 = QkᵀAkQk',
          tag: 'Internals · Numerical Linear Algebra',
          fragments: 2,
          takeaway:
            'Production eigensolvers (Linear Algebra Package (LAPACK) / NumPy) never form the characteristic polynomial; they iterate orthogonal similarity transforms (Hessenberg + QR algorithm) or Power/Lanczos iterations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Iterative Eigensolvers Without Polynomial Root-Finding"
                filename="eigensolvers.py"
                language="python"
                code={POWER_QR_CODE}
                steps={[
                  {
                    title: '1. Matrix-Vector Multiply Stretches Dominant Mode',
                    lines: [6, 7],
                    tag: 'Power Iteration',
                    explanation:
                      'In Power Iteration, w = A @ v amplifies component cᵢ by λᵢ per step. No O(n³) factorization is needed—just sparse/dense matrix-vector products at O(nnz) or O(n²) cost!',
                  },
                  {
                    title: '2. Renormalization & Rayleigh Estimate',
                    lines: [8, 9],
                    tag: 'Overflow Guard',
                    explanation:
                      'Dividing by ‖w‖₂ prevents λ₁ᵏ overflow/underflow; convergence speed is |λ₂/λ₁|ᵏ. The Rayleigh quotient vᵀAv recovers λ₁ accurately.',
                  },
                  {
                    title: '3. Pure QR Iteration: Ak = Qk Rk → Ak+1 = Rk Qk',
                    lines: [14, 15],
                    tag: 'QR Algorithm',
                    explanation:
                      'Since Rk = Qkᵀ Ak, setting Ak+1 = Rk Qk = Qkᵀ Ak Qk is an ORTHOGONAL similarity transform! It preserves all eigenvalues while driving below-diagonal entries toward zero.',
                  },
                  {
                    title: '4. Diagonal Convergence to Eigenvalues',
                    lines: [16],
                    tag: 'Schur Form',
                    explanation:
                      'After Hessenberg pre-reduction and Wilkinson shifts (used in Linear Algebra Package (LAPACK) dgeev / dsyev), QR converges in O(n³) Floating-Point Operations (FLOPs) with backward stability—never touching polynomial coefficients.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Two Obstructions Against det(A − λI) = 0
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Abel–Ruffini Theorem:</strong> Degree <MathFormula tex="n \ge 5" /> polynomials have no
                      algebraic root formula, so EVERY general eigensolver must be iterative. Worse, Wilkinson (1961)
                      showed perturbing one coefficient of <MathFormula tex="\prod_{k=1}^{20}(x - k)" /> by{' '}
                      <MathFormula tex="2^{-23}" /> turns real roots into wildly wrong complex roots!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Orthogonal Similarity Preserves Conditioning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="Q_k" /> is orthogonal (<MathFormula tex="\kappa_2(Q_k) = 1" />), the QR
                      update <MathFormula tex="A_{k+1} = Q_k^T A_k Q_k" /> never amplifies IEEE 754 rounding error—unlike
                      converting <MathFormula tex="A" /> into monomial coefficients!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two functions in the code walkthrough above: <code>power_iteration</code> finds just the
                single largest-magnitude eigenpair using cheap matrix-vector products, while{' '}
                <code>pure_qr_eigenvalues</code> finds the entire spectrum by repeatedly factoring{' '}
                <MathFormula tex="A_k = Q_k R_k" /> and swapping the factors to form{' '}
                <MathFormula tex="A_{k+1} = R_k Q_k = Q_k^T A_k Q_k" />. Because every <MathFormula tex="Q_k" /> is
                orthogonal (condition number 1), IEEE-754 rounding noise never blows up—unlike expanding{' '}
                <MathFormula tex="\det(A - \lambda I)" /> into fragile polynomial coefficients!
              </p>
              <p>
                In practice, running unshifted <MathFormula tex="QR" /> directly costs <MathFormula tex="O(n^3)" />{' '}
                <em>per iteration</em>. Production Linear Algebra Package (LAPACK) routines first reduce{' '}
                <MathFormula tex="A" /> to <strong>upper Hessenberg</strong> (or <strong>tridiagonal</strong> when{' '}
                <MathFormula tex="A = A^T" />) via Householder reflectors (Chapter 3) in <MathFormula tex="O(n^3)" />{' '}
                once, dropping each shifted QR sweep to <MathFormula tex="O(n^2)" /> (or <MathFormula tex="O(n)" /> for
                symmetric tridiagonal) so all <MathFormula tex="n" /> eigenpairs finish in <MathFormula tex="\sim 10 n^3" />{' '}
                Floating-Point Operations (FLOPs).
              </p>
            </>
          ),
          terms: ['Power Iteration', 'QR Algorithm'],
          references: [
            {
              label: 'Numerical Linear Algebra (Lectures 24–28: Eigenvalues, Power Iteration & QR Algorithm)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
            {
              label: 'Matrix Computations (4th ed., Chapter 7: Unsymmetric Eigenvalue Problems)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-diagonalization-powers',
          title: 'Diagnostic Check: Similarity, Spectral Radius & Iterative Solvers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'A^k → 0 iff ρ(A) < 1, orthogonal similarity A_{k+1} = Q_kᵀ A_k Q_k preserves eigenvalues without polynomial ill-conditioning, and Power Iteration converges at rate |λ₂/λ₁|ᵏ.',
          visual: (
            <CheckQuestion
              scenario="A diagonalizable 4 × 4 matrix A has eigenvalues 0.9, −0.5, 0.2, and −0.1. An engineer computes A_{k+1} = R_k Q_k where Q_k R_k = A_k, and also runs Power Iteration starting from a random vector v⁽⁰⁾."
              prompt="Which statement accurately describes A^k as k → ∞, the QR iterates A_k, and Power Iteration?"
              options={[
                {
                  id: 'a',
                  label: 'A^k diverges because λ₁ = 0.9 > 0, QR shifts eigenvalues each step, and Power Iteration hits λ₄',
                  detail: 'Positive eigenvalues make A^k grow, while R_k Q_k alters the spectrum and Power Iteration targets −0.1.',
                },
                {
                  id: 'b',
                  label: 'A^k → 0 via ρ(A) < 1, QR solves det(A − λI) = 0 faster, and Power Iteration converges to λ₄ = −0.1',
                  detail: 'QR extracts polynomial roots and Power Iteration converges to the smallest-magnitude mode.',
                },
                {
                  id: 'c',
                  label: 'A^k → 0 only when A = Aᵀ, QR preserves det(A) alone, and Power Iteration converges at rate 0.2/0.9',
                  detail: 'Non-symmetric matrices can blow up even with |λᵢ| < 1, and λ₃/λ₁ governs Power Iteration.',
                },
                {
                  id: 'd',
                  label: 'A^k → 0 since ρ(A) < 1, QR preserves eigenvalues via Q_kᵀA_kQ_k, and Power Iteration hits v₁ at (0.5/0.9)ᵏ',
                  detail: 'All modes decay as λᵢᵏ → 0 (ρ(A) = 0.9), QR is an orthogonal similarity, and |λ₂/λ₁| = 5/9 governs convergence.',
                },
              ]}
              correctId="d"
              explanation="Since the spectral radius ρ(A) = max |λᵢ| = 0.9 < 1, every mode λᵢᵏ → 0 and therefore Aᵏ = SΛᵏS⁻¹ → 0 as k → ∞ (for any matrix, symmetric or not!). Each QR step computes A_{k+1} = R_k Q_k = Q_kᵀ (Q_k R_k) Q_k = Q_kᵀ A_k Q_k, which is an orthogonal similarity transform preserving the exact eigenvalues of A. Finally, Power Iteration converges toward the dominant eigenvector v₁ (λ₁ = 0.9) at linear rate |λ₂/λ₁| = 0.5 / 0.9 ≈ 0.556 per step."
            />
          ),
          notes: (
            <>
              <p>
                Double-check all three facts bundled in <strong>Option D</strong>:
              </p>
              <ul>
                <li>
                  <strong>Spectral radius decay:</strong> Even for non-symmetric matrices (which may grow{' '}
                  <em>transiently</em> due to ill-conditioned <MathFormula tex="S" />),{' '}
                  <MathFormula tex="\rho(A) = \max_i |\lambda_i| = 0.9 &lt; 1" /> guarantees{' '}
                  <MathFormula tex="\lim_{k\to\infty} A^k = 0" /> (Gelfand’s formula:{' '}
                  <MathFormula tex="\|A^k\|^{1/k} \to \rho(A)" />).
                </li>
                <li>
                  <strong>Why QR preserves eigenvalues:</strong> Since <MathFormula tex="A_k = Q_k R_k" />, multiplying
                  on the left by <MathFormula tex="Q_k^T" /> gives <MathFormula tex="R_k = Q_k^T A_k" />, so{' '}
                  <MathFormula tex="A_{k+1} = R_k Q_k = Q_k^T A_k Q_k" />—an orthogonal similarity transform with
                  identical eigenvalues!
                </li>
                <li>
                  <strong>Power iteration ratio:</strong> The dominant eigenvalue is <MathFormula tex="0.9" /> and the
                  second-largest in <em>magnitude</em> is <MathFormula tex="|-0.5| = 0.5" />, so error shrinks by{' '}
                  <MathFormula tex="0.5 / 0.9 \approx 0.556" /> per step.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
