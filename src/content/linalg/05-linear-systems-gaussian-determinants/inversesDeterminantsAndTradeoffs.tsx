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
import { GaussianEliminationLuLab } from './labs/GaussianEliminationLuLab';

function DeterminantVolumeSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric meaning of determinant as signed area scaling: positive area scaling (+3), orientation flip (-3), and singular collapse to 1D line (0)"
    >
      <defs>
        <marker id="det-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="det-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="det-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel 1: Positive Det (+3) */}
      <rect x="14" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        1. Positive Scaling (det A = +3)
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        a₁ = [2, 1]ᵀ, a₂ = [1, 2]ᵀ (CCW)
      </text>

      {/* Origin (70, 152), scale 26 */}
      <line x1="36" y1="152" x2="178" y2="152" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="70" y1="66" x2="70" y2="168" stroke="var(--border-strong)" strokeWidth="1.1" />
      <rect x="70" y="126" width="26" height="26" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
      <polygon points="70,152 122,126 148,74 96,100" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="70" y1="152" x2="122" y2="126" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#det-arr-acc)" />
      <text x="128" y="136" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">a₁</text>
      <line x1="70" y1="152" x2="96" y2="100" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#det-arr-teal)" />
      <text x="86" y="95" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a₂</text>

      <rect x="164" y="100" width="90" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="209" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Area = 3
      </text>
      <text x="209" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Same orient.
      </text>
      <text x="140" y="188" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        det([[2,1],[1,2]]) = 4 − 1 = +3
      </text>

      {/* Panel 2: Orientation Flip (-3) */}
      <rect x="284" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        2. Orientation Flip (det A = −3)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Columns swapped: a₁=[1,2]ᵀ, a₂=[2,1]ᵀ
      </text>

      {/* Origin (340, 152), scale 26 */}
      <line x1="306" y1="152" x2="448" y2="152" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="340" y1="66" x2="340" y2="168" stroke="var(--border-strong)" strokeWidth="1.1" />
      <rect x="340" y="126" width="26" height="26" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
      <polygon points="340,152 366,100 418,74 392,126" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <line x1="340" y1="152" x2="366" y2="100" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#det-arr-acc)" />
      <text x="356" y="95" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">a₁</text>
      <line x1="340" y1="152" x2="392" y2="126" stroke="var(--teal)" strokeWidth="2.2" markerEnd="url(#det-arr-teal)" />
      <text x="398" y="136" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a₂</text>

      <rect x="434" y="100" width="90" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="479" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Area = 3
      </text>
      <text x="479" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reflected (−)
      </text>
      <text x="410" y="188" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Swap flips sign: 1 − 4 = −3
      </text>

      {/* Panel 3: Singular Collapse (0) */}
      <rect x="554" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        3. Singular Collapse (det A = 0)
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Collinear cols: a₁ = 2·a₂
      </text>

      {/* Origin (610, 152), scale 26 */}
      <line x1="576" y1="152" x2="718" y2="152" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="610" y1="66" x2="610" y2="168" stroke="var(--border-strong)" strokeWidth="1.1" />
      <rect x="610" y="126" width="26" height="26" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="610" y1="152" x2="662" y2="100" stroke="var(--danger)" strokeWidth="3.5" strokeLinecap="round" markerEnd="url(#det-arr-danger)" />
      <circle cx="636" cy="126" r="3.5" fill="var(--teal)" />
      <text x="642" y="136" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a₂</text>
      <text x="668" y="96" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">a₁=2a₂</text>

      <rect x="698" y="100" width="96" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="746" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Area = 0
      </text>
      <text x="746" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1D line (no A⁻¹)
      </text>
      <text x="680" y="188" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        det(A) = 0 ⇔ A is singular
      </text>
    </svg>
  );
}

export const inversesDeterminantsAndTradeoffsTopic: Topic = {
  id: 'inverses-determinants-and-tradeoffs',
  number: '1.2',
  title: 'Matrix Inverses, Determinants & Numerical Trade-Offs',
  summary:
    'Elementary row matrices and Gauss–Jordan inversion, why inv(A) @ b is 3× slower and less accurate than solve(A, b), geometric signed-volume determinants, O(n³) LU pivot products vs. O(n!) cofactor traps, and log-determinant (slogdet) stability in Modern AI.',
  status: 'ready',
  sections: [
    {
      id: 'elementary-matrices-and-gauss-jordan',
      number: '1.2.1',
      title: 'Elementary Row Matrices, Gauss–Jordan Inverse & Why You Never Solve via inv(A)',
      depth: 'mechanism',
      summary:
        'Compute exact matrix inverses via Gauss–Jordan elimination [A | I] → [I | A⁻¹], unify invertibility conditions, and prove why numerical code solves Ax = b via PA = LU instead of inv(A) @ b.',
      prerequisites: ['Section 1.1.3 (Partial Pivoting PA = LU)'],
      terms: [
        'Elementary Matrix',
        'Gauss–Jordan Elimination',
        'Matrix Inverse',
        'Invertible Matrix Theorem',
        'Condition Number κ(A)',
      ],
      slides: [
        {
          id: 'gauss-jordan-elementary-ops',
          title: 'Elementary Matrices & Gauss–Jordan Elimination: [A | Iₙ] → [Iₙ | A⁻¹]',
          subtitle: 'Every row operation multiplies A on the left by an invertible elementary matrix; applying the exact same sequence to Iₙ builds A⁻¹ column-by-column',
          tag: 'Mechanism · Inversion',
          fragments: 2,
          takeaway:
            'Gauss–Jordan applies left-multiplication E_total[A | Iₙ] = [Iₙ | E_total], directly synthesizing A⁻¹ = E_total whenever A has n nonzero pivots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Exact 2×2 Gauss–Jordan Inverse: A = [[1, 2], [3, 8]]"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Augment A With Identity I₂',
                    tex: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 3 & 8 & 0 & 1 \\end{array}\\right]',
                    note: 'Left block is A; right block records all elementary row matrices applied to I₂.',
                  },
                  {
                    label: 'Eliminate Downward: E₂₁ (−3 R₁ + R₂)',
                    tex: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 2 & -3 & 1 \\end{array}\\right], \\quad E_{21} = \\begin{bmatrix} 1 & 0 \\\\ -3 & 1 \\end{bmatrix}',
                    note: 'Left-multiplying by E₂₁ subtracts 3·Row 1 from Row 2 in both blocks.',
                  },
                  {
                    label: 'Normalize Pivot 2: D₂ (½ R₂)',
                    tex: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 1 & -\\tfrac{3}{2} & \\tfrac{1}{2} \\end{array}\\right]',
                    note: 'Scales Row 2 so its leading pivot becomes 1.',
                  },
                  {
                    label: 'Eliminate Upward to Reduced Row Echelon Form (RREF): R₁ − 2 R₂',
                    tex: '\\left[\\begin{array}{cc|cc} 1 & 0 & 4 & -1 \\\\ 0 & 1 & -\\tfrac{3}{2} & \\tfrac{1}{2} \\end{array}\\right] \\implies A^{-1} = \\begin{bmatrix} 4 & -1 \\\\ -1.5 & 0.5 \\end{bmatrix}',
                    note: 'Verify A · A⁻¹ = [[1,2],[3,8]] · [[4,-1],[-1.5,0.5]] = [[1,0],[0,1]] = I₂ ✓',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Three Elementary Row Matrices
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      (a) <strong>Elimination <MathFormula tex="E_{ij}" />:</strong> adds{' '}
                      <MathFormula tex="-\ell R_j" /> to <MathFormula tex="R_i" />; (b){' '}
                      <strong>Permutation <MathFormula tex="P_{ij}" />:</strong> swaps <MathFormula tex="R_i \leftrightarrow R_j" />;
                      (c) <strong>Scaling <MathFormula tex="D_i(c)" />:</strong> scales <MathFormula tex="R_i" /> by{' '}
                      <MathFormula tex="c \neq 0" />. Every elementary matrix is invertible!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Equivalent Invertibility Conditions (n × n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An inverse <MathFormula tex="A^{-1}" /> (matrix satisfying{' '}
                      <MathFormula tex="A^{-1}A = AA^{-1} = I_n" />) exists iff:{' '}
                      <MathFormula tex="\operatorname{rank}(A) = n" /> <MathFormula tex="\iff" /> Reduced Row Echelon
                      Form (RREF) is <MathFormula tex="I_n" /> <MathFormula tex="\iff" />{' '}
                      <MathFormula tex="\mathcal{N}(A) = \{0\}" /> <MathFormula tex="\iff" />{' '}
                      <MathFormula tex="\mathcal{C}(A) = \mathbb{R}^n" /> <MathFormula tex="\iff" />{' '}
                      <MathFormula tex="\det(A) \neq 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Reading the 4-step Gauss–Jordan derivation above, notice that finding <MathFormula tex="A^{-1}" />{' '}
                means simultaneously solving <MathFormula tex="n" /> systems <MathFormula tex="A x_j = e_j" /> (for the{' '}
                <MathFormula tex="n" /> standard basis columns <MathFormula tex="e_1, \dots, e_n" /> of{' '}
                <MathFormula tex="I_n" />). By running row reduction on the augmented block{' '}
                <MathFormula tex="[A \mid I_n]" />, the left side transforms into <MathFormula tex="I_n" /> via the
                product of elementary matrices <MathFormula tex="E_{\text{total}} A = I_n" />, so the right side
                automatically collects <MathFormula tex="E_{\text{total}} I_n = A^{-1}" />.
              </p>
              <p>
                Double-check the final <MathFormula tex="2 \times 2" /> product by hand: row 1 of{' '}
                <MathFormula tex="A" /> times col 1 of <MathFormula tex="A^{-1}" /> is{' '}
                <MathFormula tex="1(4) + 2(-1.5) = 1" />; row 1 times col 2 is{' '}
                <MathFormula tex="1(-1) + 2(0.5) = 0" />; row 2 times col 1 is{' '}
                <MathFormula tex="3(4) + 8(-1.5) = 0" />; row 2 times col 2 is{' '}
                <MathFormula tex="3(-1) + 8(0.5) = 1" />.
              </p>
              <Callout kind="invariant" title="Reverse-Order Rule for Product Inverses">
                For invertible <MathFormula tex="n \times n" /> matrices <MathFormula tex="A, B" />,{' '}
                <MathFormula tex="(AB)^{-1} = B^{-1} A^{-1}" /> (put on socks then shoes; take off shoes then socks!)
                and <MathFormula tex="(A^T)^{-1} = (A^{-1})^T" />.
              </Callout>
            </>
          ),
          terms: ['Elementary Matrix', 'Gauss–Jordan Elimination', 'Matrix Inverse', 'Invertible Matrix Theorem'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 2.5: Inverse Matrices)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'never-invert-a-matrix',
          title: 'Why Production Code Never Calls inv(A) @ b (Speed & Accuracy)',
          subtitle: 'Comparing Floating-Point Operations (FLOPs) and numerical stability across Permutation–Lower–Upper (PA = LU) solve, explicit inv(A) @ b, and normal-equation inversion',
          tag: 'Internals · Numerical Trade-Offs',
          fragments: 2,
          takeaway:
            'Explicitly forming A⁻¹ performs 3× more FLOPs than PA = LU solve (2n³ vs. 2/3 n³), allocates an extra n×n matrix, and degrades residual backward stability by κ(A).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Compute Cost (FLOPs) to Solve Ax = b for Dense n × n System (n = 1000)"
                defaultScale="linear"
                items={[
                  {
                    label: '1. np.linalg.solve(A, b)  [PA = LU + 1 forward/back]',
                    sublabel: '(2/3)n³ + 2n² FLOPs · backward stable in IEEE 754',
                    value: 669,
                    displayValue: '0.67B FLOPs (1.0× baseline)',
                    tone: 'ok',
                  },
                  {
                    label: '2. Orthogonal–Triangular (QR) Solve  [Householder QR]',
                    sublabel: '(4/3)n³ + 2n² FLOPs · ideal for rectangular least squares',
                    value: 1335,
                    displayValue: '1.34B FLOPs (2.0×)',
                    tone: 'accent',
                  },
                  {
                    label: '3. np.linalg.inv(A) @ b  [PA = LU + n triangular solves]',
                    sublabel: '(2/3)n³ + (4/3)n³ = 2n³ FLOPs · weaker residual bound!',
                    value: 2002,
                    displayValue: '2.00B FLOPs (3.0× slower!)',
                    tone: 'danger',
                  },
                ]}
                footnote="Explicit matrix inversion solves n full right-hand sides (columns of Iₙ) just to discard n−1 of them—tripling compute and hurting ill-conditioned residuals."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Exact 3× FLOP Penalty (2n³ vs. 2/3 n³)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even though <code>inv(A)</code> starts with the exact same <MathFormula tex="(2/3)n^3" />{' '}
                      <MathFormula tex="PA = LU" /> factorization, it then performs <MathFormula tex="n" /> forward
                      solves and <MathFormula tex="n" /> back-solves for <MathFormula tex="I_n" />—adding{' '}
                      <MathFormula tex="(4/3)n^3" /> extra FLOPs for a total of <MathFormula tex="2n^3" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Backward Stability Loss Under κ(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>solve(A, b)</code> achieves tiny backward error{' '}
                      <MathFormula tex="\|A\hat{x} - b\| \le c\,\epsilon \|A\|\|\hat{x}\|" /> even when{' '}
                      <MathFormula tex="\kappa(A) = 10^8" />. By contrast, <code>inv(A) @ b</code> multiplies two
                      inversion errors so residual error degrades by <MathFormula tex="\kappa(A)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                When <em>do</em> you actually need an explicit inverse <MathFormula tex="A^{-1}" />? Almost never for
                solving <MathFormula tex="Ax = b" />! Valid exceptions are rare: e.g., extracting explicit diagonal entries{' '}
                <MathFormula tex="(A^{-1})_{ii}" /> for statistical covariance uncertainty bands—and even then, many
                modern libraries compute selected inverse diagonals without forming full <MathFormula tex="A^{-1}" />.
              </p>
              <Callout kind="pitfall" title="Double Trap: Normal Equations (AᵀA)⁻¹Aᵀb">
                Writing <code>np.linalg.inv(A.T @ A) @ A.T @ b</code> for least squares commits two sins at once: it
                explicitly inverts AND squares the condition number from <MathFormula tex="\kappa(A)" /> to{' '}
                <MathFormula tex="\kappa(A)^2" />! Always use <code>np.linalg.lstsq</code> (Orthogonal–Triangular QR or
                Singular Value Decomposition) instead.
              </Callout>
            </>
          ),
          terms: ['Condition Number κ(A)', 'Matrix Inverse', 'Backward Stability'],
          references: [
            {
              label: 'Accuracy and Stability of Numerical Algorithms (2nd ed., Chapter 14: Matrix Inversion)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2002,
            },
            {
              label: 'Matrix Computations (4th ed., Section 3.4: Solving Linear Systems)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-inv-vs-solve',
          title: 'Diagnostic Check: Explicit Matrix Inversion vs. LU Triangular Solve',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Replacing np.linalg.solve(A, b) with np.linalg.inv(A) @ b triples FLOPs (2n³ vs. 2/3 n³) and weakens residual accuracy on ill-conditioned systems.',
          visual: (
            <CheckQuestion
              scenario="An engineer replaces x = np.linalg.solve(A, b) with A_inv = np.linalg.inv(A); x = A_inv @ b on a dense 2000 × 2000 stiffness matrix A with condition number κ(A) ≈ 10⁸ in 64-bit Floating-Point (FP64)."
              prompt="What happens to runtime FLOPs and numerical residual accuracy compared to np.linalg.solve(A, b)?"
              options={[
                {
                  id: 'a',
                  label: 'Same FLOPs and identical accuracy, since both call PA = LU under the hood',
                  detail: 'Inversion and direct solve are algebraically equivalent in IEEE 754.',
                },
                {
                  id: 'b',
                  label: '3× faster runtime, because matrix-vector multiply A_inv @ b is O(n²)',
                  detail: 'Computing inv(A) takes only O(n²) via Gauss–Jordan elimination.',
                },
                {
                  id: 'c',
                  label: '3× more FLOPs, but BETTER accuracy since inv(A) cancels forward roundoff',
                  detail: 'Extra triangular sweeps average out rounding errors.',
                },
                {
                  id: 'd',
                  label: '≈3× more FLOPs (2n³ vs. 2/3 n³) AND worse residual accuracy proportional to κ(A)',
                  detail: 'Forming A⁻¹ runs n extra solves and sacrifices LU’s tiny residual backward error.',
                },
              ]}
              correctId="d"
              explanation="np.linalg.inv(A) factors PA = LU in (2/3)n³ FLOPs and then executes n full forward/back solves (another (4/3)n³ FLOPs), totaling 2n³ FLOPs—3× slower than np.linalg.solve(A, b) at (2/3)n³ + 2n². Worse, whereas solve(A, b) guarantees tiny residual ||A x̂ − b|| ≤ O(ε ||A|| ||x̂||), inv(A) @ b only bounds the residual up to a factor of κ(A) = 10⁸, losing up to 8 digits of residual precision!"
            />
          ),
          notes: (
            <>
              <p>
                Remember why <strong>Option D</strong> is right and why the other three options are common traps:
              </p>
              <ul>
                <li>
                  <strong>Why Option B is backwards:</strong> <code>A_inv @ b</code> itself is{' '}
                  <MathFormula tex="O(n^2)" />, but only <em>after</em> you paid <MathFormula tex="2n^3" /> FLOPs to
                  build <code>A_inv</code>. Even if you solve for many right-hand sides <MathFormula tex="b" />,{' '}
                  <code>lu_factor</code> + <code>lu_solve</code> still beats <code>inv(A)</code> by 3× upfront AND
                  preserves backward stability.
                </li>
                <li>
                  <strong>Why Options A &amp; C are wrong:</strong> Although <code>inv(A)</code> starts with{' '}
                  <MathFormula tex="PA = LU" />, it runs <MathFormula tex="n" /> full triangular solves for{' '}
                  <MathFormula tex="I_n" /> instead of 1 solve for <MathFormula tex="b" />. Those extra sweeps do not
                  cancel rounding error—instead, multiplying by the approximate inverse degrades the residual bound{' '}
                  <MathFormula tex="\|A\hat{x} - b\|" /> by up to <MathFormula tex="\kappa(A) = 10^8" />!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'determinants-geometry-cofactors-lu',
      number: '1.2.2',
      title: 'Determinants: Signed Volume Scaling, O(n!) Cofactor Trap & O(n³) LU Pivot Product',
      depth: 'internals',
      summary:
        'Understand det(A) geometrically as signed area/volume scaling, master its 3 defining axioms and algebraic rules, and replace exponential O(n!) Laplace cofactor expansion with O(n³) Lower–Upper (LU) pivot products.',
      prerequisites: ['Section 1.2.1 (Gauss–Jordan Inverse & Solve Trade-Offs)'],
      terms: [
        'Determinant',
        'Signed Volume',
        'Cofactor Expansion',
        'Permutation Sign (−1)ˢ',
        'Singular Matrix',
      ],
      slides: [
        {
          id: 'determinant-signed-volume',
          title: 'Geometric Meaning of det(A): Signed Area & Volume Scaling',
          subtitle: 'Every square linear map A ∈ ℝⁿˣⁿ scales n-dimensional volumes by |det(A)| and flips orientation whenever det(A) < 0',
          tag: 'Internals · Geometry & Axioms',
          fragments: 2,
          takeaway:
            'det(A) measures signed n-dimensional volume scaling of the unit hypercube; det(A) = 0 means columns are linearly dependent and squash space onto a lower-dimensional subspace.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DeterminantVolumeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Three Defining Axioms of det(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      (1) <strong>Normalization:</strong> <MathFormula tex="\det(I_n) = 1" />. (2){' '}
                      <strong>Alternating:</strong> swapping any two rows flips sign (<MathFormula tex="\det \to -\det" />
                      ). (3) <strong>Multilinear:</strong> linear in each row individually (so scaling 1 row by{' '}
                      <MathFormula tex="c" /> scales <MathFormula tex="\det" /> by <MathFormula tex="c" />, giving{' '}
                      <MathFormula tex="\det(cA) = c^n \det(A)" />!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Core Algebraic Identities
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Volume scaling composes multiplicatively:{' '}
                      <MathFormula tex="\det(AB) = \det(A)\det(B)" />! Consequently{' '}
                      <MathFormula tex="\det(A^{-1}) = 1 / \det(A)" />,{' '}
                      <MathFormula tex="\det(A^T) = \det(A)" />, and subtracting row multiples leaves{' '}
                      <MathFormula tex="\det" /> unchanged (shearing preserves area!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look across the three parallelograms in the SVG above: each panel plots the two columns{' '}
                <MathFormula tex="a_1, a_2" /> of a <MathFormula tex="2 \times 2" /> matrix starting from the dashed
                unit square (area 1).
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (<MathFormula tex="\det = +3" />):</strong> Moving from <MathFormula tex="a_1" /> to{' '}
                  <MathFormula tex="a_2" /> sweeps counter-clockwise (same orientation as <MathFormula tex="e_1 \to e_2" />
                  ), and the shaded parallelogram has area <MathFormula tex="2(2) - 1(1) = 3" />.
                </li>
                <li>
                  <strong>Panel 2 (<MathFormula tex="\det = -3" />):</strong> Swapping the two columns keeps area 3
                  but flips orientation clockwise—hence the minus sign!
                </li>
                <li>
                  <strong>Panel 3 (<MathFormula tex="\det = 0" />):</strong> Parallel columns flatten the 2D square onto
                  a 1D line of zero area. Because infinitely many points collapse onto the same line, no inverse{' '}
                  <MathFormula tex="A^{-1}" /> can recover what was lost.
                </li>
              </ul>
              <p>
                And why does row elimination (<MathFormula tex="R_i \leftarrow R_i - \ell R_j" />) leave{' '}
                <MathFormula tex="\det(A)" /> unchanged? By multilinearity and the alternating rule:
              </p>
              <MathFormula
                tex="\det(\dots, r_i - \ell r_j, \dots) = \det(\dots, r_i, \dots) - \ell \underbrace{\det(\dots, r_j, \dots, r_j, \dots)}_{=\,0 \text{ (two equal rows!)}} = \det(A)."
                display
              />
              <p>
                Geometrically, adding a multiple of one vector to another performs a <strong>shear</strong>—sliding the
                top edge parallel to its base while keeping base × height identical!
              </p>
            </>
          ),
          terms: ['Determinant', 'Signed Volume', 'Singular Matrix'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 5.1–5.2: Properties & Permutations of Determinants)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'cofactor-trap-vs-lu-pivots',
          title: 'Algorithmic Cliff: O(n!) Laplace Cofactor Expansion vs. O(n³) LU Pivot Product',
          subtitle: 'Why naive recursive cofactor expansion explodes past n = 12, while Lower–Upper (LU) elimination evaluates det(A) in O(n³) via (−1)ˢ ∏ Uᵢᵢ',
          tag: 'Internals · Algorithmic Complexity',
          fragments: 2,
          takeaway:
            'Laplace cofactor expansion takes O(n!) operations (catastrophic beyond n ≈ 12); Partial-Pivoting LU gives det(A) = (−1)ˢ ∏ Uᵢᵢ in (2/3)n³ FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Operations to Compute det(A) for n = 15 Matrix (Logarithmic Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Partial-Pivoting PA = LU Pivot Product  [(2/3)n³ FLOPs]',
                    sublabel: 'det(A) = (−1)ˢ · U₁₁ · U₂₂ · … · U₁₅,₁₅ (nanoseconds!)',
                    value: 2250,
                    displayValue: '2,250 FLOPs (O(n³))',
                    tone: 'ok',
                  },
                  {
                    label: 'Naive Laplace Cofactor Expansion  [n! recursive minors]',
                    sublabel: '15 · 14 · 13 · … · 1 = 15! determinant subproblems',
                    value: 1307674368000,
                    displayValue: '1.31 × 10¹² ops (580M× slower!)',
                    tone: 'danger',
                  },
                ]}
                footnote="By n = 25, n! ≈ 1.55 × 10²⁵ operations exceeds the age of the universe in nanoseconds; PA = LU takes ~10,400 FLOPs."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Cofactor Trap: Useful Only for 2×2 / 3×3 Proofs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Expanding along row 1 writes{' '}
                      <MathFormula tex="\det(A) = \sum_{j=1}^n (-1)^{1+j} A_{1j} \det(M_{1j})" />—spawning{' '}
                      <MathFormula tex="n" /> sub-determinants of size <MathFormula tex="n-1" />. Great for{' '}
                      <MathFormula tex="2\times 2" /> (<MathFormula tex="ad - bc" />) or symbolic Cramer’s rule,
                      disastrous in numerical code!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Exact PA = LU Formula: (−1)ˢ ∏ Uᵢᵢ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Taking <MathFormula tex="\det" /> of <MathFormula tex="PA = LU" /> gives{' '}
                      <MathFormula tex="\det(P)\det(A) = \det(L)\det(U)" />. Since <MathFormula tex="\det(L) = 1" />{' '}
                      (unit diagonal), <MathFormula tex="\det(U) = \prod U_{ii}" />, and{' '}
                      <MathFormula tex="\det(P) = (-1)^s" /> (<MathFormula tex="s" /> row swaps),{' '}
                      <MathFormula tex="\det(A) = (-1)^s \prod_{i=1}^n U_{ii}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the logarithmic bar chart above—this is one of the steepest algorithmic cliffs in all of
                computer science. Even for a tiny <MathFormula tex="15 \times 15" /> matrix, naive{' '}
                <strong>Laplace cofactor expansion</strong> (Panel 1) takes{' '}
                <MathFormula tex="15! \approx 1.31 \times 10^{12}" /> operations, which is{' '}
                <strong>580 million times slower</strong> than reading the pivot product off{' '}
                <MathFormula tex="PA = LU" /> (<MathFormula tex="\approx \frac{2}{3}(15)^3 = 2{,}250" /> FLOPs)! By{' '}
                <MathFormula tex="n = 25" />, <MathFormula tex="25! \approx 1.55 \times 10^{25}" /> operations outlasts
                the universe, while LU still finishes in microseconds (~10,400 FLOPs).
              </p>
              <p>
                Why does Panel 2’s formula work with zero extra cost? Take <MathFormula tex="\det" /> of both sides of{' '}
                <MathFormula tex="PA = LU" /> using multiplicativity (<MathFormula tex="\det(XY) = \det(X)\det(Y)" />):
              </p>
              <ul>
                <li>
                  <MathFormula tex="\det(P) = (-1)^s" />, because every row swap multiplies the determinant by{' '}
                  <MathFormula tex="-1" /> (<MathFormula tex="s" /> is the total number of swaps).
                </li>
                <li>
                  <MathFormula tex="\det(L) = 1" />, because <MathFormula tex="L" /> is unit lower-triangular (all
                  diagonal entries equal <MathFormula tex="1" />).
                </li>
                <li>
                  <MathFormula tex="\det(U) = \prod_{i=1}^n U_{ii}" />, because the determinant of any triangular
                  matrix is simply the product of its diagonal pivots!
                </li>
              </ul>
              <p>
                Dividing by <MathFormula tex="(-1)^s" /> (its own reciprocal) yields{' '}
                <MathFormula tex="\det(A) = (-1)^s \prod_{i=1}^n U_{ii}" />. Check it on our exact{' '}
                <MathFormula tex="3\times 3" /> matrix from Section 1.1.2:
              </p>
              <MathFormula
                tex="A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 4 \\ -1 & 0 & 5 \end{bmatrix} \xrightarrow{s=0} U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 2 \end{bmatrix} \implies \det(A) = (-1)^0 (1 \cdot 1 \cdot 2) = +2."
                display
              />
              <p>
                Confirm via <MathFormula tex="3\times 3" /> cofactor expansion along row 1:{' '}
                <MathFormula tex="1(25 - 0) - 2(10 - (-4)) + 1(0 - (-5)) = 25 - 28 + 5 = +2" />! Both agree to the
                last digit, yet <MathFormula tex="PA = LU" /> scales effortlessly to{' '}
                <MathFormula tex="n = 10{,}000" />.
              </p>
            </>
          ),
          terms: ['Cofactor Expansion', 'Permutation Sign (−1)ˢ', 'Determinant'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Section 3.2: Triangular Systems & LU Determinants)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-determinant-properties',
          title: 'Diagnostic Check: Determinant Pivot Products, Row Swaps & Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Under PA = LU, det(A) = (−1)ˢ ∏ Uᵢᵢ tracks swap parity s, while det(c A⁻¹) = cⁿ / det(A) scales by cⁿ across all n rows.',
          visual: (
            <CheckQuestion
              scenario="A 4 × 4 matrix A undergoes Partial-Pivoting PA = LU with s = 3 row swaps and produces upper-triangular diagonal pivots U₁₁ = 2, U₂₂ = −2, U₃₃ = 1, U₄₄ = 2."
              prompt="What is the exact value of det(2 A⁻¹)?"
              options={[
                {
                  id: 'a',
                  label: '−2',
                  detail: 'Product of pivots is −8, giving det(A⁻¹) = −1/8 and 2⁴·(−1/8) = −2.',
                },
                {
                  id: 'b',
                  label: '+2',
                  detail: 's = 3 swaps gives det(P) = (−1)³ = −1, so det(A) = (−1)(−8) = +8 and 2⁴/8 = 2.',
                },
                {
                  id: 'c',
                  label: '+1/4',
                  detail: 'det(A) = +8, so det(2 A⁻¹) = 2 · (1/8) = 1/4.',
                },
                {
                  id: 'd',
                  label: '+128',
                  detail: 'det(2 A⁻¹) scales as 2⁴ · det(A) = 16 · 8 = 128.',
                },
              ]}
              correctId="b"
              explanation="First compute det(A) = (−1)ˢ · ∏ Uᵢᵢ = (−1)³ · (2 · (−2) · 1 · 2) = (−1)(−8) = +8. Next use det(A⁻¹) = 1 / det(A) = 1/8. Finally, scaling an n × n matrix (n = 4) by c = 2 scales every one of its 4 rows by 2, so det(2 A⁻¹) = 2⁴ · det(A⁻¹) = 16 / 8 = +2!"
            />
          ),
          notes: (
            <>
              <p>
                Check why every single factor in <MathFormula tex="\det(2 A^{-1}) = 2^4 / \det(A)" /> matters:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Row swap sign):</strong> <MathFormula tex="s = 3" /> swaps is odd, so{' '}
                  <MathFormula tex="\det(P) = (-1)^3 = -1" />. The pivot product is{' '}
                  <MathFormula tex="2 \cdot (-2) \cdot 1 \cdot 2 = -8" />, so{' '}
                  <MathFormula tex="\det(A) = (-1)(-8) = +8" /> (Option A forgets <MathFormula tex="(-1)^3" />!).
                </li>
                <li>
                  <strong>Step 2 (Inverse rule):</strong> <MathFormula tex="\det(A^{-1}) = 1 / \det(A) = 1/8" />{' '}
                  (Option D multiplies by <MathFormula tex="8" /> instead of dividing!).
                </li>
                <li>
                  <strong>Step 3 (Row-by-row scaling):</strong> Multiplying a <MathFormula tex="4 \times 4" /> matrix
                  by <MathFormula tex="2" /> multiplies all <strong>4 rows</strong> by <MathFormula tex="2" />, so{' '}
                  <MathFormula tex="\det(2 A^{-1}) = 2^4 \cdot \frac{1}{8} = \frac{16}{8} = +2" /> (Option C pulls out
                  only <MathFormula tex="2^1" />!).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'slogdet-sota-and-lab',
      number: '1.2.3',
      title: 'Log-Determinants (slogdet), 2024–2026 Normalizing Flows & Gaussian Elimination Lab',
      depth: 'sota',
      summary:
        'Prevent IEEE 754 overflow/underflow with Signed Log-Determinant (slogdet), apply log-determinants & triangular solves in Gaussian Negative Log-Likelihoods (NLL) and 2024–2026 Normalizing Flows, and run the Predict–Observe–Explain (POE) GaussianEliminationLuLab.',
      prerequisites: ['Section 1.2.2 (Determinants & LU Pivot Product)'],
      terms: [
        'Signed Log-Determinant (slogdet)',
        'Negative Log-Likelihood (NLL)',
        'Normalizing Flows',
        'Symmetric Positive Definite (SPD)',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'slogdet-normalizing-flows-sota',
          title: 'Overflow, Underflow & slogdet: Log-Determinants in Normalizing Flows & Gaussian Likelihoods',
          subtitle: 'Why Machine Learning (ML) & Scientific Computing never multiply raw ∏ Uᵢᵢ in 64-bit Floating-Point (FP64)—computing Signed Log-Determinant (slogdet) in log-space instead',
          tag: 'SOTA · 2024–2026 ML & Production',
          fragments: 3,
          takeaway:
            'Raw products ∏ Uᵢᵢ overflow (+Infinity) or underflow (0.0) in IEEE 754 FP64 beyond ~10±308; production libraries evaluate slogdet(A) = Σ ln|Uᵢᵢ| directly in log-space.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Why det() Crashes High-Dimensional ML — & How slogdet() / Cholesky Fix It"
                filename="slogdet_normalizing_flow.py"
                language="python"
                code={`import torch

# Matrix J (512 x 512) with pivot magnitudes ~ 0.2 -> true det ~ 0.2^512 ~ 10^-358
# IEEE 754 FP64 min normal is ~ 2.225e-308 -> raw det(J) UNDERFLOWS to 0.0!
bad_logdet = torch.log(torch.abs(torch.det(J)))   # returns -inf -> NaN grads!

# 1. PRODUCTION: Signed Log-Determinant (slogdet) sums logs of LU pivots
sign, logabsdet = torch.linalg.slogdet(J)         # sum(log(|U_ii|)) ~ -824.0 ✓
# sign = (-1)^s * prod(sign(U_ii)), zero underflow or overflow!

# 2. MULTIVARIATE GAUSSIAN NLL (Symmetric Positive Definite covariance Sigma):
# Never invert Sigma! Factor Sigma = L @ L.T via Cholesky (O(d^3/3), s = 0 swaps)
L = torch.linalg.cholesky(Sigma)
log_det_sigma = 2.0 * torch.sum(torch.log(torch.diagonal(L)))
whitened = torch.linalg.solve_triangular(L, (x - mu).unsqueeze(-1), upper=False)`}
                steps={[
                  {
                    title: '1. Raw det(J) Underflows to 0.0 (or Overflows to Infinity)',
                    lines: [3, 4, 5],
                    tag: 'IEEE 754 Cliff',
                    explanation:
                      'In 64-bit Floating-Point (FP64), values below ~2.225e-308 underflow to 0.0 and values above ~1.797e308 overflow to Infinity (Inf). Taking log(0.0) produces -inf and Not-a-Number (NaN) gradients in backpropagation!',
                  },
                  {
                    title: '2. slogdet Sums ln|Uᵢᵢ| From PA = LU Directly in Log-Space',
                    lines: [7, 8, 9],
                    tag: 'slogdet',
                    explanation:
                      'torch.linalg.slogdet (and np.linalg.slogdet) computes PA = LU and accumulates sum(log(|U_ii|)) instead of multiplying U_ii—converting a 10^-358 underflow into the well-behaved float -824.0!',
                  },
                  {
                    title: '3. Gaussian Likelihoods Use Cholesky L + solve_triangular',
                    lines: [11, 12, 13, 14, 15],
                    tag: 'No inv(Σ)!',
                    explanation:
                      'For a Symmetric Positive Definite (SPD) covariance Σ, Cholesky Σ = L Lᵀ runs in (1/3)d³ FLOPs (half the cost of LU, zero row swaps!), yields log|det Σ| = 2·Σ ln L_ii, and computes (x−μ)ᵀΣ⁻¹(x−μ) = ||L⁻¹(x−μ)||² via triangular solve!',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Gaussian Negative Log-Likelihood (NLL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Probabilistic models minimize{' '}
                      <MathFormula tex="\frac{1}{2}(x-\mu)^T\Sigma^{-1}(x-\mu) + \frac{1}{2}\log|\det\Sigma|" />:
                      every Kalman filter, Gaussian Process, and Variational Autoencoder relies on stable{' '}
                      <code>slogdet</code> / Cholesky solves!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Normalizing Flows (2024–2026)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Invertible layers <MathFormula tex="z = f(x)" /> compute exact density{' '}
                      <MathFormula tex="\ln p_X(x) = \ln p_Z(f(x)) + \ln|\det J_f(x)|" />. Parameterizing{' '}
                      <MathFormula tex="J_f" /> as <strong>LU / triangular</strong> (e.g., Glow, TarFlow) cuts{' '}
                      <MathFormula tex="\ln|\det J_f|" /> from <MathFormula tex="O(d^3)" /> to{' '}
                      <MathFormula tex="O(d)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Finite Element Method (FEM) &amp; Robotics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Physics engines &amp; Finite Element Method (FEM) solvers verify{' '}
                      <MathFormula tex="\det(\partial \mathbf{x} / \partial \boldsymbol{\xi}) &gt; 0" /> on every mesh
                      element so tetrahedra never turn inside-out, while Continuous Normalizing Flows (CNFs) trace
                      Jacobians via divergence <MathFormula tex="\operatorname{tr}(J)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the code snippet above line by line: the first line computes the full product of 512
                diagonal entries around <MathFormula tex="0.2" /> inside FP64, which drops below{' '}
                <MathFormula tex="2.225 \times 10^{-308}" /> and silently rounds to <code>0.0</code>. Taking{' '}
                <code>log(0.0)</code> then injects <code>-inf</code> and <code>NaN</code> straight into gradient
                descent. Calling <code>torch.linalg.slogdet(J)</code> never multiplies the pivots—it runs{' '}
                <MathFormula tex="PA = LU" /> and adds <MathFormula tex="\sum \ln |U_{ii}|" /> in log-space, landing
                cleanly at <MathFormula tex="-824.0" />.
              </p>
              <p>
                <strong>Why triangular structure is the secret weapon of modern Normalizing Flows (2024–2026):</strong>{' '}
                a <MathFormula tex="1 \times 1" /> invertible convolution applies the same learnable{' '}
                <MathFormula tex="C \times C" /> mixing matrix to every pixel’s channel vector. Factoring that matrix
                as <MathFormula tex="W = P L U" /> (Kingma &amp; Dhariwal 2018) puts the diagonal strictly in{' '}
                <MathFormula tex="U" />, so any triangular-Jacobian layer reduces log-determinant cost from{' '}
                <MathFormula tex="O(d^3)" /> down to a single linear pass:
              </p>
              <MathFormula
                tex="\log |\det J_f(x)| = \sum_{i=1}^d \log \left|\frac{\partial f_i}{\partial x_i}\right| \quad \text{in } O(d) \text{ time instead of } O(d^3)!"
                display
              />
            </>
          ),
          terms: [
            'Signed Log-Determinant (slogdet)',
            'Negative Log-Likelihood (NLL)',
            'Normalizing Flows',
            'Symmetric Positive Definite (SPD)',
          ],
          references: [
            {
              label: 'Glow: Generative Flow with Invertible 1x1 Convolutions (LU-parameterized determinants)',
              authors: 'Kingma, D. P. & Dhariwal, P.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2018,
            },
            {
              label: 'Normalizing Flows for Probabilistic Modeling and Inference',
              authors: 'Papamakarios, G., Nalisnick, E., Rezende, D. J., Mohamed, S., & Lakshminarayanan, B.',
              venue: 'Journal of Machine Learning Research (JMLR), 22(57), pp. 1–64',
              year: 2021,
            },
            {
              label: 'IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)',
              authors: 'IEEE Computer Society',
              venue: 'IEEE',
              year: 2019,
            },
          ],
        },
        {
          id: 'gaussian-elimination-lu-lab',
          title: 'Interactive Lab: Gaussian Elimination, Partial Pivoting (PA = LU) & 2D Determinant Area',
          subtitle: 'Run Predict–Observe–Explain (POE) at Step 0 to trace 3×3 pivots, catch ε = 10⁻¹⁶ IEEE 754 swamping without pivoting, verify PA = LU solves, and inspect 2D area scaling |det(A)|',
          tag: 'Interactive Lab · Section 1.2.3',
          fragments: 0,
          takeaway:
            'Partial Pivoting (PA = LU) bounds multipliers |ℓᵢⱼ| ≤ 1 to stop tiny-pivot IEEE 754 swamping, while (−1)ˢ ∏ Uᵢᵢ directly links row-swap elimination to signed geometric volume.',
          visual: <GaussianEliminationLuLab />,
          notes: (
            <>
              <p>
                Step through all four presets starting at Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>Pivot &amp; Eliminate</strong> → <strong>LU &amp; Determinant</strong> →{' '}
                <strong>Solve &amp; Verdict</strong>):
              </p>
              <ol>
                <li>
                  <strong>3×3 Exact LU:</strong> Tracks pivots <MathFormula tex="(1, 1, 2)" />, multipliers in{' '}
                  <MathFormula tex="L" />, <MathFormula tex="\det(A) = +2" />, and exact solve{' '}
                  <MathFormula tex="x = [1, 1, 1]^T" />.
                </li>
                <li>
                  <strong>No Pivoting (<MathFormula tex="\epsilon = 10^{-16}" />):</strong> Demonstrates 100% relative
                  error on <MathFormula tex="x_1 = 0.0" /> despite <MathFormula tex="|\det A| = 1" />.
                </li>
                <li>
                  <strong>Partial Pivoting <MathFormula tex="PA = LU" />:</strong> One swap (<MathFormula tex="s = 1" />)
                  bounds <MathFormula tex="|\ell_{21}| = 10^{-16} \le 1" />, yields{' '}
                  <MathFormula tex="\det(A) = (-1)^1 \cdot 1 = -1" />, and recovers{' '}
                  <MathFormula tex="x = [1.0, 1.0]^T" />.
                </li>
                <li>
                  <strong>Area Collapse (<MathFormula tex="\det = 0" />):</strong> Collinear columns collapse the unit
                  square to a 1D line (<MathFormula tex="U_{22} = 0" />), halting back-substitution at{' '}
                  <MathFormula tex="0 \cdot x_2 = 0.5" />.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Partial Pivoting (PA = LU)',
            'Lower–Upper (LU) Factorization',
            'Signed Volume',
          ],
        },
        {
          id: 'check-slogdet-and-lu',
          title: 'Diagnostic Check: IEEE 754 Underflow & Log-Determinant Stability',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.3',
          fragments: 0,
          takeaway:
            'High-dimensional products of pivots underflow/overflow IEEE 754 FP64 exponentially in d; slogdet sums ln|Uᵢᵢ| directly in log-space without ever materializing det(J).',
          visual: (
            <CheckQuestion
              scenario="While training a 512-dimensional Normalizing Flow in 64-bit Floating-Point (FP64), a Jacobian J has all 512 singular/pivot magnitudes around 0.2. Calling torch.log(torch.abs(torch.det(J))) outputs -inf and triggers Not-a-Number (NaN) gradients."
              prompt="Why did log(abs(det(J))) return -inf, and how do you fix it without calling inv(J)?"
              options={[
                {
                  id: 'a',
                  label: '0.2⁵¹² ≈ 10⁻³⁵⁸ underflows IEEE 754 FP64 (min ~2.2×10⁻³⁰⁸) to 0.0; use slogdet(J)',
                  detail: 'slogdet sums ln|Uᵢᵢ| from PA = LU in log-space (~ −824), completely avoiding underflow.',
                },
                {
                  id: 'b',
                  label: 'J must be singular (rank < 512) because one pivot is exactly 0',
                  detail: 'Any matrix with determinant rounding to 0.0 in FP64 has linearly dependent columns.',
                },
                {
                  id: 'c',
                  label: 'Use Laplace cofactor expansion instead of LU to preserve tiny pivot factors',
                  detail: 'Cofactor sums cancel rounding errors across 512! terms.',
                },
                {
                  id: 'd',
                  label: 'Multiply J by 1000 before det(J) and divide the final determinant by 1000',
                  detail: 'det(1000 J) = 1000 · det(J), keeping the intermediate scalar inside normal range.',
                },
              ]}
              correctId="a"
              explanation="Even though every pivot is well away from zero (0.2), multiplying 512 of them yields 0.2⁵¹² ≈ 1.3 × 10⁻³⁵⁸, which falls below IEEE 754 FP64’s smallest positive normal number (~2.225 × 10⁻³⁰⁸) and flushes to 0.0—causing log(0.0) = −inf! torch.linalg.slogdet(J) computes PA = LU and sums ∑ ln|Uᵢᵢ| ≈ 512 · ln(0.2) ≈ −824.0 directly in log-space. Note Option D also forgets that det(1000 J) = 1000⁵¹² det(J), which would instead overflow to +Infinity!"
            />
          ),
          notes: (
            <>
              <p>
                Remember what <code>torch.linalg.slogdet(J)</code> returns: a safe tuple{' '}
                <code>(sign, logabsdet)</code> where <MathFormula tex="\text{sign} = (-1)^s \prod \operatorname{sign}(U_{ii})" />{' '}
                and <MathFormula tex="\text{logabsdet} = \sum_{i=1}^d \ln|U_{ii}|" /> from <MathFormula tex="PA = LU" />{' '}
                — it never materializes the raw product <MathFormula tex="\det(J)" />. Break down why every option
                behaves the way it does in IEEE 754 floating point:
              </p>
              <ul>
                <li>
                  <strong>Option A (correct):</strong> Multiplying 512 healthy numbers near <MathFormula tex="0.2" />{' '}
                  produces <MathFormula tex="0.2^{512} \approx 1.3 \times 10^{-358}" />, far below FP64’s smallest
                  normal value (<MathFormula tex="\approx 2.225 \times 10^{-308}" />), flushing to <code>0.0</code>.
                  <code>slogdet</code> sums <MathFormula tex="\ln |U_{ii}|" /> directly, yielding a safe{' '}
                  <MathFormula tex="\approx -824.0" />.
                </li>
                <li>
                  <strong>Option B (wrong):</strong> A tiny product does <em>not</em> mean any single pivot is zero;
                  the matrix has full rank 512!
                </li>
                <li>
                  <strong>Option C (wrong):</strong> Cofactor expansion costs <MathFormula tex="512!" /> operations—more
                  than the number of atoms in the observable universe.
                </li>
                <li>
                  <strong>Option D (wrong):</strong> Scaling a <MathFormula tex="512 \times 512" /> matrix by{' '}
                  <MathFormula tex="1000" /> multiplies its determinant by <MathFormula tex="1000^{512} = 10^{1536}" />,
                  instantly overflowing FP64 (<MathFormula tex="\max \approx 1.8 \times 10^{308}" />) to{' '}
                  <code>+inf</code>!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
