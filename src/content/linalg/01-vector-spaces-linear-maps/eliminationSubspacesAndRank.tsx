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
import { SubspaceRankNullityLab } from './labs/SubspaceRankNullityLab';

function PaLuPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian elimination pipeline factoring PA into Lower-Triangular L and Upper-Triangular U, followed by forward substitution Ly = Pb and back substitution Ux = y"
    >
      <defs>
        <marker id="lu-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lu-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--text)">
        Factor Once, Solve Many Times: PA = LU Decomposition Pipeline
      </text>
      <text x="30" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Elimination multiplies left factors Eₖ…E₁(PA) = U ⇒ PA = LU, where L = (Eₖ…E₁)⁻¹ stores multipliers directly!
      </text>

      {/* Box 1: Permute PA */}
      <rect x="28" y="64" width="164" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="110" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Pivot Swap (P)
      </text>
      <text x="110" y="104" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        P A = row-reordered A
      </text>
      <text x="110" y="124" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Pick largest |Aᵢⱼ| in col j
      </text>
      <text x="110" y="139" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        to block zero/tiny pivots
      </text>

      <line x1="194" y1="109" x2="228" y2="109" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lu-arr-acc)" />

      {/* Box 2: Factor PA = LU */}
      <rect x="234" y="64" width="214" height="90" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="341" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Factor PA = L · U
      </text>
      <text x="341" y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        L: unit lower (multipliers ℓᵢⱼ)
      </text>
      <text x="341" y="122" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        U: upper echelon (pivots dᵢ)
      </text>
      <text x="341" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        One-time cost: ≈ (2/3)n³ FLOPs
      </text>

      <line x1="450" y1="109" x2="484" y2="109" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lu-arr-ok)" />

      {/* Box 3: Forward & Back Substitution */}
      <rect x="490" y="64" width="300" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="640" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Two Triangular Solves per RHS b
      </text>
      <text x="640" y="105" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (a) Forward: L y = P b   (top-down)
      </text>
      <text x="640" y="123" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (b) Back:    U x = y     (bottom-up)
      </text>
      <text x="640" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Per-RHS cost: only 2n² FLOPs!
      </text>

      {/* Bottom note */}
      <text x="410" y="179" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Never compute A⁻¹ explicitly! Solving Ax = b via PA = LU is ~3× faster and far more numerically accurate.
      </text>
    </svg>
  );
}

function FourSubspacesBigPictureSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gilbert Strang Big Picture of the Four Fundamental Subspaces showing orthogonal complements C(A^T) perp N(A) in domain R^n mapping to C(A) perp N(A^T) in codomain R^m"
    >
      <defs>
        <marker id="bp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bp-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Domain Container R^n */}
      <rect x="14" y="10" width="322" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="175" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Domain ℝⁿ (x = x_row + x_null)
      </text>

      {/* Row Space C(A^T) */}
      <rect x="30" y="46" width="290" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="44" y="67" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Row Space C(Aᵀ)
      </text>
      <text x="306" y="67" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        dim = r
      </text>
      <text x="44" y="87" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Span of rows of A (pivot rows of R)
      </text>
      <text x="44" y="105" fontSize="9.5" fill="var(--text-muted)">
        x_row ∈ C(Aᵀ) carries all action of A!
      </text>

      {/* Perpendicular junction symbol */}
      <rect x="155" y="129" width="40" height="17" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="175" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥ 90°
      </text>

      {/* Nullspace N(A) */}
      <rect x="30" y="148" width="290" height="78" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="44" y="169" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Nullspace N(A)
      </text>
      <text x="306" y="169" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        dim = n − r
      </text>
      <text x="44" y="189" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All x with Ax = 0 (special solutions)
      </text>
      <text x="44" y="207" fontSize="9.5" fill="var(--text-muted)">
        Rank–Nullity: r + (n − r) = n
      </text>

      {/* Middle Action Arrows */}
      <line x1="340" y1="87" x2="478" y2="87" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#bp-arr-ok)" />
      <rect x="342" y="54" width="136" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="70" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A: 1-to-1 &amp; onto!
      </text>
      <text x="410" y="104" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ax_row = b ∈ C(A)
      </text>

      <line x1="340" y1="187" x2="478" y2="124" stroke="var(--text-muted)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#bp-arr-muted)" />
      <rect x="352" y="164" width="116" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="179" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ax_null = 0
      </text>

      {/* Codomain Container R^m */}
      <rect x="484" y="10" width="322" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="645" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Codomain ℝᵐ (b = b_col + b_left)
      </text>

      {/* Column Space C(A) */}
      <rect x="500" y="46" width="290" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="514" y="67" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Column Space C(A)
      </text>
      <text x="776" y="67" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        dim = r
      </text>
      <text x="514" y="87" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All reachable outputs Ax (pivot cols of A)
      </text>
      <text x="514" y="105" fontSize="9.5" fill="var(--text-muted)">
        Ax = b solvable iff b ∈ C(A)
      </text>

      {/* Perpendicular junction symbol */}
      <rect x="625" y="129" width="40" height="17" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="645" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥ 90°
      </text>

      {/* Left Nullspace N(A^T) */}
      <rect x="500" y="148" width="290" height="78" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="514" y="169" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Left Nullspace N(Aᵀ)
      </text>
      <text x="776" y="169" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        dim = m − r
      </text>
      <text x="514" y="189" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All y with Aᵀy = 0 (yᵀA = 0ᵀ)
      </text>
      <text x="514" y="207" fontSize="9.5" fill="var(--text-muted)">
        Obstructions: yᵀb ≠ 0 ⇒ no solution!
      </text>
    </svg>
  );
}

function FourRegimesSvg() {
  const regimes = [
    {
      x: 14,
      y: 10,
      stroke: 'var(--ok)',
      fill: 'var(--ok-soft)',
      title: '1. Full Column Rank (r = n ≤ m)',
      dims: 'dim N(A) = 0 · dim N(Aᵀ) = m − n',
      rref: 'R = [ Iₙ ; 0 ] (zero free cols)',
      outcome: '0 or 1 solution (Least Squares when b ∉ C(A))',
    },
    {
      x: 416,
      y: 10,
      stroke: 'var(--accent)',
      fill: 'var(--accent-soft)',
      title: '2. Full Row Rank (r = m ≤ n)',
      dims: 'dim N(A) = n − m · dim N(Aᵀ) = 0',
      rref: 'R = [ Iₘ | F ] (after col perm)',
      outcome: '1 or ∞ solutions for EVERY b ∈ ℝᵐ',
    },
    {
      x: 14,
      y: 112,
      stroke: 'var(--teal)',
      fill: 'var(--teal-soft)',
      title: '3. Square Invertible (r = m = n)',
      dims: 'N(A) = {0} · N(Aᵀ) = {0}',
      rref: 'R = Iₙ (every row & col is a pivot)',
      outcome: 'Unique x = A⁻¹b for EVERY b ∈ ℝⁿ',
    },
    {
      x: 416,
      y: 112,
      stroke: 'var(--danger)',
      fill: 'var(--danger-soft)',
      title: '4. Rank-Deficient (r < min(m, n))',
      dims: 'dim N(A) = n − r ≥ 1 · dim N(Aᵀ) = m − r ≥ 1',
      rref: 'R has both free cols AND zero rows',
      outcome: 'Either 0 solutions (yᵀb ≠ 0) OR ∞ solutions!',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Classification of all linear systems Ax = b into four regimes by rank r relative to m rows and n columns"
    >
      {regimes.map((g) => (
        <g key={g.title}>
          <rect
            x={g.x}
            y={g.y}
            width="390"
            height="90"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={g.stroke}
            strokeWidth="1.7"
          />
          <text x={g.x + 16} y={g.y + 23} fontSize="11.2" fontWeight="700" fill={g.stroke}>
            {g.title}
          </text>
          <text x={g.x + 16} y={g.y + 42} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {g.dims} · {g.rref}
          </text>
          <rect x={g.x + 14} y={g.y + 52} width="362" height="26" rx="6" fill={g.fill} stroke="var(--border)" />
          <text
            x={g.x + 195}
            y={g.y + 69}
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {g.outcome}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const eliminationSubspacesAndRankTopic: Topic = {
  id: 'elimination-subspaces-and-rank',
  number: '2.2',
  title: 'Gaussian Elimination, Four Fundamental Subspaces & Rank–Nullity',
  summary:
    'Factoring PA = LU with partial pivoting, computing Row-Reduced Echelon Form (RREF) and special solutions, extracting bases for the Four Fundamental Subspaces, proving Rank–Nullity, and bridging to modern numerical rank and LoRA.',
  status: 'ready',
  sections: [
    {
      id: 'elimination-lu-rref',
      number: '2.2.1',
      title: 'Gaussian Elimination, PA = LU & Row-Reduced Echelon Form (RREF)',
      depth: 'mechanism',
      summary:
        'Encode elimination steps as PA = LU triangular factors, extract complete solutions x = xₚ + xₙ from RREF, and understand why partial pivoting prevents catastrophic cancellation in IEEE 754 floating-point arithmetic.',
      prerequisites: ['Section 2.1.2 (Matrix Multiplication Views)'],
      terms: [
        'Gaussian Elimination',
        'LU Factorization (PA = LU)',
        'Partial Pivoting',
        'Row-Reduced Echelon Form (RREF)',
        'Pivot & Free Variables',
        'Special Solutions',
      ],
      slides: [
        {
          id: 'elimination-pa-lu',
          title: 'Elimination as Matrix Factors: From Ax = b to PA = LU',
          subtitle: 'Recording row operations in Lower-Triangular (L), Upper-Triangular (U), and Permutation (P) factors for fast multi-Right-Hand-Side (RHS) solves in O((2/3)n³) Floating-Point Operations (FLOPs)',
          tag: 'Mechanism · Factorization',
          fragments: 2,
          takeaway:
            'Gaussian elimination factors PA = LU in ≈ (2/3)n³ Floating-Point Operations (FLOPs), allowing each new Right-Hand Side (RHS) b to be solved in 2n² FLOPs without inverting A.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PaLuPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Why L Keeps Clean Multipliers (Unlike E⁻¹ Order)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Forward elimination applies <MathFormula tex="E_{32} E_{31} E_{21} A = U" />. In the product{' '}
                      <MathFormula tex="E = E_{32} E_{31} E_{21}" />, earlier multipliers mix into later entries—but in{' '}
                      <MathFormula tex="L = E_{21}^{-1} E_{31}^{-1} E_{32}^{-1}" />, each multiplier{' '}
                      <MathFormula tex="\ell_{ij}" /> drops straight into entry <MathFormula tex="(i, j)" /> below
                      the diagonal with zero interference!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Factor Once, Solve Many Times
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Solving <MathFormula tex="Ax^{(k)} = b^{(k)}" /> for 100 right-hand sides (e.g., time steps in a
                      physics or circuit simulator) pays the <MathFormula tex="O(n^3)" /> factorization cost{' '}
                      <strong>once</strong>, then solves each <MathFormula tex="L y = P b^{(k)}" /> and{' '}
                      <MathFormula tex="U x^{(k)} = y" /> in <MathFormula tex="O(n^2)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why textbook linear algebra writes <MathFormula tex="x = A^{-1} b" /> symbolically while
                production solvers (LAPACK <code>dgesv</code>, NumPy <code>np.linalg.solve</code>) compute{' '}
                <MathFormula tex="PA = LU" />:
              </p>
              <ul>
                <li>
                  <strong>Work count:</strong> Computing <MathFormula tex="A^{-1}" /> explicitly costs{' '}
                  <MathFormula tex="2 n^3" /> Floating-Point Operations (FLOPs) (three times more work than{' '}
                  <MathFormula tex="\frac{2}{3}n^3" /> for <MathFormula tex="LU" />), destroys matrix sparsity (a
                  banded tridiagonal <MathFormula tex="A" /> has sparse <MathFormula tex="L, U" /> in{' '}
                  <MathFormula tex="O(n)" /> time, whereas <MathFormula tex="A^{-1}" /> is 100% dense!), and degrades
                  backward error.
                </li>
                <li>
                  <strong>Determinant shortcut:</strong> Once <MathFormula tex="PA = LU" /> is known,{' '}
                  <MathFormula tex="\det(A) = (-1)^s \prod_{i=1}^n U_{ii}" /> (where <MathFormula tex="s" /> is the
                  count of row swaps in <MathFormula tex="P" />) in <MathFormula tex="O(n)" /> extra multiplications!
                </li>
              </ul>
              <Callout kind="invariant" title="Permutation Matrix P Is Orthogonal: P⁻¹ = Pᵀ">
                Every permutation matrix swaps rows on the left (<MathFormula tex="P A" />) and columns on the right (
                <MathFormula tex="A P" />). Because its rows are a reordering of the standard basis,{' '}
                <MathFormula tex="P^T P = I" />.
              </Callout>
            </>
          ),
          terms: ['Gaussian Elimination', 'LU Factorization (PA = LU)'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Ch. 3: General Linear Systems)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
            {
              label: 'Numerical Linear Algebra (Lectures 20–21: Gaussian Elimination and LU)',
              authors: 'Trefethen, L. N. & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'rref-special-solutions-trace',
          title: 'Worked Trace: Row-Reduced Echelon Form (RREF) & Special Solutions',
          subtitle: 'Reducing [A | b] → [R | d] to separate pivot variables from free variables and construct x = xₚ + xₙ',
          tag: 'Mechanism · Worked Trace',
          fragments: 0,
          takeaway:
            'Every consistent system Ax = b decomposes into one particular solution xₚ (setting free variables to 0) plus all linear combinations of the n − r nullspace special solutions.',
          visual: (
            <StateTrace
              title="Worked Reduction: [A | b] (3×4) → RREF [R | d] → Complete Solution x = xₚ + c₁s₁ + c₂s₂"
              columns={['Row / Solution Component', 'Current State', 'Step Transition']}
              steps={[
                {
                  label: 'Initial [A | b]',
                  summary:
                    '3 equations in 4 unknowns (x₁..x₄). Because m = 3 < n = 4, at least 1 variable must be free.',
                  state: {
                    'Row 1': '[ 1,  2,  1,  1 |  2 ]',
                    'Row 2': '[ 2,  4,  3,  4 |  7 ]',
                    'Row 3': '[ 1,  2,  2,  3 |  5 ]',
                    'Pivots / Free': 'pending reduction',
                    'Solution x': 'pending',
                  },
                },
                {
                  label: 'Forward Elim (Col 1)',
                  summary:
                    'Pivot in col 1 (a₁₁ = 1). Subtract 2·R₁ from R₂ and 1·R₁ from R₃. Col 2 also zeroes out under R₁!',
                  state: {
                    'Row 1': '[ 1,  2,  1,  1 |  2 ]',
                    'Row 2': '[ 0,  0,  1,  2 |  3 ]',
                    'Row 3': '[ 0,  0,  1,  2 |  3 ]',
                    'Pivots / Free': 'Pivot col 1 (x₁); Col 2 skipped → Free!',
                    'Solution x': 'pending',
                  },
                },
                {
                  label: 'Echelon U (Col 3)',
                  summary:
                    'Next pivot is in col 3 (entry 1 in R₂). Subtract R₂ from R₃ → Row 3 becomes [0, 0, 0, 0 | 0] (consistent!).',
                  state: {
                    'Row 1': '[ 1,  2,  1,  1 |  2 ]',
                    'Row 2': '[ 0,  0,  1,  2 |  3 ]',
                    'Row 3': '[ 0,  0,  0,  0 |  0 ]',
                    'Pivots / Free': 'Pivots: x₁, x₃ (rank r = 2) · Free: x₂, x₄',
                    'Solution x': 'consistent (0 = 0 in row 3)',
                  },
                },
                {
                  label: 'Back-Elim → RREF [R | d]',
                  summary:
                    'Clear above pivot 2 via R₁ ← R₁ − R₂. Every pivot column now holds a single 1 with 0s everywhere else!',
                  state: {
                    'Row 1': '[ 1,  2,  0, -1 | -1 ]',
                    'Row 2': '[ 0,  0,  1,  2 |  3 ]',
                    'Row 3': '[ 0,  0,  0,  0 |  0 ]',
                    'Pivots / Free': 'Pivots: x₁, x₃ · Free: x₂, x₄',
                    'Solution x': 'x₁ = −1 − 2x₂ + x₄,  x₃ = 3 − 2x₄',
                  },
                },
                {
                  label: 'Extract x = xₚ + xₙ',
                  status: 'ok',
                  summary:
                    'Set (x₂, x₄) = (0, 0) for xₚ; then solve Rx = 0 with (x₂, x₄) = (1, 0) and (0, 1) for special solutions s₁, s₂.',
                  state: {
                    'Row 1': '[ 1,  2,  0, -1 | -1 ]',
                    'Row 2': '[ 0,  0,  1,  2 |  3 ]',
                    'Row 3': '[ 0,  0,  0,  0 |  0 ]',
                    'Pivots / Free': 'r = 2 pivots · n − r = 2 free vars',
                    'Solution x': '[-1,0,3,0]ᵀ + c₁[-2,1,0,0]ᵀ + c₂[1,0,-2,1]ᵀ',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk step by step through all five snapshots of the <code>StateTrace</code> table above so the entire
                algorithm clicks without guesswork:
              </p>
              <ol>
                <li>
                  <strong>Initial <MathFormula tex="[A \mid b]" />:</strong> We have 3 equations in 4 unknowns (
                  <MathFormula tex="x_1 \dots x_4" />). With fewer rows than columns (<MathFormula tex="m=3 &lt; n=4" />),
                  at least one variable will have no pivot and remain free.
                </li>
                <li>
                  <strong>Forward Elim (Col 1):</strong> Pivot <MathFormula tex="a_{11} = 1" /> clears column 1 below
                  it (<MathFormula tex="R_2 \leftarrow R_2 - 2R_1" />, <MathFormula tex="R_3 \leftarrow R_3 - R_1" />).
                  By coincidence, column 2 also becomes zero below row 1—so column 2 has no pivot and{' '}
                  <MathFormula tex="x_2" /> becomes our first <strong>free variable</strong>.
                </li>
                <li>
                  <strong>Echelon <MathFormula tex="U" /> (Col 3):</strong> Moving right, the next nonzero entry sits
                  in column 3 (<MathFormula tex="1" /> in Row 2). Subtracting <MathFormula tex="R_2" /> from{' '}
                  <MathFormula tex="R_3" /> turns Row 3 into <MathFormula tex="[0, 0, 0, 0 \mid 0]" />. Because the
                  right-hand entry is also <MathFormula tex="0" />, the system is <em>consistent</em> (if it had been
                  nonzero, no solution would exist!). That leaves rank <MathFormula tex="r = 2" /> pivots (
                  <MathFormula tex="x_1, x_3" />) and <MathFormula tex="n - r = 2" /> free variables (
                  <MathFormula tex="x_2, x_4" />).
                </li>
                <li>
                  <strong>Back-Elim → RREF <MathFormula tex="[R \mid d]" />:</strong> Clearing <em>above</em> pivot 2 (
                  <MathFormula tex="R_1 \leftarrow R_1 - R_2" />) puts a single <MathFormula tex="1" /> in each pivot
                  column with zeros everywhere else, letting us read <MathFormula tex="x_1 = -1 - 2x_2 + x_4" /> and{' '}
                  <MathFormula tex="x_3 = 3 - 2x_4" /> straight off the rows!
                </li>
                <li>
                  <strong>Extract <MathFormula tex="x = x_p + x_n" />:</strong> Setting both free variables to{' '}
                  <MathFormula tex="(x_2, x_4) = (0, 0)" /> gives one particular solution{' '}
                  <MathFormula tex="x_p = [-1, 0, 3, 0]^T" />. To capture every vector in the nullspace{' '}
                  <MathFormula tex="\ker(A)" />, solve <MathFormula tex="Rx = 0" /> (ignoring <MathFormula tex="d" />)
                  twice: once with <MathFormula tex="(x_2, x_4) = (1, 0) \Rightarrow s_1 = [-2, 1, 0, 0]^T" />, and once
                  with <MathFormula tex="(0, 1) \Rightarrow s_2 = [1, 0, -2, 1]^T" />.
                </li>
              </ol>
              <p>
                Stacking <MathFormula tex="s_1, s_2" /> into the nullspace basis matrix{' '}
                <MathFormula tex="N = [s_1 \mid s_2]" /> lets us verify <MathFormula tex="RN = 0" /> in one glance:
              </p>
              <MathFormula
                tex="R = \begin{bmatrix} 1 & 2 & 0 & -1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix} \implies N = \begin{bmatrix} -2 & 1 \\ 1 & 0 \\ 0 & -2 \\ 0 & 1 \end{bmatrix} \quad\text{satisfies } R N = 0."
                display
              />
              <p>
                In general, if you group pivot columns first as{' '}
                <MathFormula tex="R = \begin{bmatrix} I_r & F \\ 0 & 0 \end{bmatrix}" />, the special-solution matrix
                takes the classic block form{' '}
                <MathFormula tex="N = \begin{bmatrix} -F \\ I_{n-r} \end{bmatrix}" />—because{' '}
                <MathFormula tex="I_r(-F) + F(I_{n-r}) = 0" />!
              </p>
            </>
          ),
          terms: ['Row-Reduced Echelon Form (RREF)', 'Pivot & Free Variables', 'Special Solutions'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 3.2–3.3: Nullspace and Complete Solution)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'partial-pivoting-ieee754-stability',
          title: 'Partial Pivoting & Numerical Stability in IEEE 754 Floating Point',
          subtitle: 'Why dividing by a tiny nonzero pivot ε = 10⁻¹⁶ wipes out 53 bits of significand—and how PA = LU rescues precision',
          tag: 'Mechanism · Numerical Pitfall',
          fragments: 0,
          takeaway:
            'Without row swaps, a tiny pivot ε creates giant multipliers 1/ε that round away smaller terms in IEEE 754 float64; partial pivoting keeps |ℓᵢⱼ| ≤ 1.',
          visual: (
            <CodeWalkthrough
              title="Catastrophic Cancellation Without Partial Pivoting vs. PA = LU (Python float64)"
              filename="partial_pivoting.py"
              language="python"
              code={`import numpy as np

eps = 1e-16
A = np.array([[eps, 1.0],
              [1.0, 1.0]])
b = np.array([1.0, 2.0])   # Exact x = [(1-eps)/(1-eps), 1/(1-eps)] ≈ [1.0, 1.0]

# 1. Naive LU WITHOUT pivoting (pivot = 1e-16):
ell = A[1, 0] / A[0, 0]    # multiplier = 1e+16!
U11 = A[1, 1] - ell * A[0, 1]   # 1.0 - 1e16 -> rounds to -1e16 (lost the 1.0!)
y1  = b[1]    - ell * b[0]      # 2.0 - 1e16 -> rounds to -1e16 (lost the 2.0!)
x1_naive = y1 / U11             # x1 = 1.0 (looks fine)
x0_naive = (b[0] - A[0, 1] * x1_naive) / eps   # (1.0 - 1.0) / 1e-16 = 0.0 !! (100% WRONG!)

# 2. Partial Pivoting (PA = LU): swap rows so largest |col 0| = 1.0 is pivot:
# P swaps row 0 <-> row 1: [[1.0, 1.0], [eps, 1.0]]
ell_p = eps / 1.0               # |ell_p| = 1e-16 <= 1 (bounded growth!)
x1_piv = (1.0 - ell_p * 2.0) / (1.0 - ell_p * 1.0)  # -> 1.0
x0_piv = (2.0 - 1.0 * x1_piv) / 1.0                 # -> 1.0 (16 digits accurate!)`}
              steps={[
                {
                  title: '1. Well-Conditioned System With a Tiny Leading Entry',
                  lines: [3, 4, 5, 6],
                  tag: 'Setup',
                  explanation:
                    'Matrix A is completely nonsingular (det ≈ −1, condition number ≈ 2.6)! The true solution is x ≈ [1.0, 1.0]ᵀ. The only hazard is a tiny upper-left entry ε = 10⁻¹⁶.',
                },
                {
                  title: '2. Giant Multiplier Swamps 53-Bit Mantissa',
                  lines: [8, 9, 10, 11, 12, 13],
                  tag: 'Catastrophic Loss',
                  explanation:
                    'In IEEE 754 float64 (~15.9 decimal digits), 1.0 − 1e16 rounds identically to −1e16, erasing the +1.0 and +2.0 terms. Back-substitution computes (1.0 − 1.0) / 1e-16 = 0.0 instead of 1.0—a 100% relative error!',
                },
                {
                  title: '3. Partial Pivoting Guarantees |ℓᵢⱼ| ≤ 1',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'PA = LU Rescue',
                  explanation:
                    'Swapping row 0 and row 1 puts 1.0 in the pivot slot, making multiplier ℓ = 10⁻¹⁶ ≤ 1. Neither U nor b loses significant digits, recovering x = [1.0, 1.0]ᵀ to machine precision.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why textbooks say "exchange rows only if a pivot is 0" while real numerical libraries{' '}
                <em>always</em> exchange rows to place the largest magnitude <MathFormula tex="\max_{i \ge k} |A_{ik}|" />{' '}
                in the pivot slot (<strong>partial pivoting</strong>):
              </p>
              <ul>
                <li>
                  <strong>Exact arithmetic vs. IEEE 754:</strong> Over exact rationals, dividing by{' '}
                  <MathFormula tex="10^{-16}" /> is harmless. In 64-bit floating point (machine epsilon{' '}
                  <MathFormula tex="\epsilon_{\text{mach}} \approx 2.22 \times 10^{-16}" />), any entry smaller than{' '}
                  <MathFormula tex="\epsilon_{\text{mach}} \cdot |U_{kk}|" /> vanishes on addition!
                </li>
                <li>
                  <strong>Row scaling invariant:</strong> Partial pivoting bounds every multiplier in{' '}
                  <MathFormula tex="L" /> by <MathFormula tex="|\ell_{ij}| \le 1" />—which is why{' '}
                  <code>scipy.linalg.lu</code> and LAPACK <code>dgetrf</code> always return{' '}
                  <MathFormula tex="(P, L, U)" /> rather than raw <MathFormula tex="(L, U)" />.
                </li>
              </ul>
              <Callout kind="pitfall" title="Watch Out for Badly Scaled Rows">
                Multiplying row 1 by <MathFormula tex="10^{20}" /> tricks naive partial pivoting into choosing a weak
                pivot. Complete pivoting (both row and column swaps) or row equilibration fixes adversarial scaling.
              </Callout>
            </>
          ),
          terms: ['Partial Pivoting', 'LU Factorization (PA = LU)'],
          references: [
            {
              label: 'Accuracy and Stability of Numerical Algorithms (2nd ed., Ch. 9: LU Factorization)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2002,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 22: Stability of Gaussian Elimination)',
              authors: 'Trefethen, L. N. & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-lu-and-rref',
          title: 'Diagnostic Check: PA = LU Cost Reuse & Complete Solution Structure',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Factoring PA = LU once costs O(n³), after which each right-hand side solves in O(n²); free columns in RREF yield the exact special solutions spanning N(A).',
          visual: (
            <CheckQuestion
              scenario="A 1,000 × 1,000 nonsingular matrix A stays fixed while a transient solver must solve Ax⁽ᵗ⁾ = b⁽ᵗ⁾ for t = 1,…,200 right-hand sides. Separately, a 2 × 4 matrix B has RREF R = [[1, −3, 0, 2], [0, 0, 1, 5]]."
              prompt="Which strategy minimizes total runtime for A, and what is a basis for the nullspace N(B)?"
              options={[
                {
                  id: 'a',
                  label: 'Compute A⁻¹ once in O(n³) and run 200 matvecs; N(B) = Span{[1,0,0,0]ᵀ, [0,0,1,0]ᵀ}',
                  detail: 'Inversion matches LU speed and pivot columns of R span the nullspace of B.',
                },
                {
                  id: 'b',
                  label: 'Run fresh Gaussian elimination 200 times; N(B) = Span{[−3,1,0,0]ᵀ, [2,0,5,1]ᵀ}',
                  detail: 'RREF entries appear directly with unchanged signs inside the special solutions.',
                },
                {
                  id: 'c',
                  label: 'Factor PA = LU once and solve 200 times; N(B) = Span{[1,−3,0,2]ᵀ, [0,0,1,5]ᵀ}',
                  detail: 'The two nonzero rows of R form a basis for the nullspace N(B) in ℝ⁴.',
                },
                {
                  id: 'd',
                  label: 'Factor PA = LU once (O(n³)) + 200 triangular solves (O(n²) each); N(B) = Span{[3,1,0,0]ᵀ, [−2,0,−5,1]ᵀ}',
                  detail: 'Solving Ly = Pb and Ux = y reuses L, U, and setting free x₂, x₄ flips signs via −F.',
                },
              ]}
              correctId="d"
              explanation="Factoring PA = LU once costs ≈ (2/3)n³ FLOPs, and each new b⁽ᵗ⁾ runs forward/back substitution in just 2n² FLOPs (200× cheaper than re-factoring 200 times, and 3× faster and more accurate than inverting A). For R = [[1, −3, 0, 2], [0, 0, 1, 5]], pivots are x₁, x₃ and free variables are x₂, x₄: setting (x₂, x₄) = (1, 0) gives x₁ = 3, x₃ = 0 ⇒ [3, 1, 0, 0]ᵀ; setting (0, 1) gives x₁ = −2, x₃ = −5 ⇒ [−2, 0, −5, 1]ᵀ (the −F block!)."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option C confuses the <strong>Row Space</strong> with the <strong>Nullspace</strong>: the
                nonzero rows of <MathFormula tex="R" /> span the Row Space <MathFormula tex="\mathcal{C}(B^T)" />, which
                is <em>orthogonal</em> to <MathFormula tex="\mathcal{N}(B)" />! You can verify immediately that{' '}
                <MathFormula tex="[1, -3, 0, 2] \cdot [3, 1, 0, 0] = 3 - 3 = 0" /> and{' '}
                <MathFormula tex="[0, 0, 1, 5] \cdot [-2, 0, -5, 1] = -5 + 5 = 0" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'four-fundamental-subspaces-rank-nullity',
      number: '2.2.2',
      title: 'The Four Fundamental Subspaces & Rank–Nullity Theorem',
      depth: 'internals',
      summary:
        'Partition ℝⁿ and ℝᵐ into orthogonal complements C(Aᵀ) ⊥ N(A) and C(A) ⊥ N(Aᵀ), extract exact bases without falling for the column-space RREF trap, and prove Rank–Nullity.',
      prerequisites: ['Section 2.2.1 (RREF, Pivots, Free Variables)'],
      terms: [
        'Column Space C(A)',
        'Nullspace N(A)',
        'Row Space C(Aᵀ)',
        'Left Nullspace N(Aᵀ)',
        'Rank–Nullity Theorem',
        'Orthogonal Complement',
        'Fredholm Alternative',
      ],
      slides: [
        {
          id: 'four-subspaces-big-picture',
          title: 'The Big Picture: Four Fundamental Subspaces of Any Matrix A',
          subtitle: 'How every A ∈ ℝ^(m×n) splits domain ℝⁿ and codomain ℝᵐ into orthogonal pairs with equal rank r',
          tag: 'Internals · Fundamental Theorem',
          fragments: 3,
          takeaway:
            'Every m×n matrix of rank r splits domain ℝⁿ into C(Aᵀ) ⊥ N(A) (dims r, n−r) and codomain ℝᵐ into C(A) ⊥ N(Aᵀ) (dims r, m−r), acting bijectively from C(Aᵀ) onto C(A).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourSubspacesBigPictureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Domain Split: row(A) = C(Aᵀ) ⊥ ker(A) = N(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every equation in <MathFormula tex="Ax = 0" /> says{' '}
                      <MathFormula tex="(\text{row } i \text{ of } A) \cdot x = 0" />. Hence every vector in the{' '}
                      <strong>Nullspace / Kernel</strong> <MathFormula tex="\mathcal{N}(A) = \ker(A)" /> is orthogonal
                      to every vector in the <strong>Row Space</strong>{' '}
                      <MathFormula tex="\operatorname{row}(A) = \mathcal{C}(A^T)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Codomain Split: col(A) = C(A) ⊥ ker(Aᵀ) = N(Aᵀ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Applying the same rule to <MathFormula tex="A^T" /> says{' '}
                      <MathFormula tex="A^T y = 0 \iff y^T A = 0^T" />: every vector{' '}
                      <MathFormula tex="y" /> in the <strong>Left Nullspace</strong>{' '}
                      <MathFormula tex="\mathcal{N}(A^T) = \ker(A^T)" /> is perpendicular to every column of{' '}
                      <MathFormula tex="A" />, and therefore to the whole <strong>Column Space</strong>{' '}
                      <MathFormula tex="\operatorname{col}(A) = \mathcal{C}(A)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      3. Bijective Core: A : C(Aᵀ) → C(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Decompose <MathFormula tex="x = x_r + x_n" /> with <MathFormula tex="x_r \in \mathcal{C}(A^T)" />{' '}
                      and <MathFormula tex="x_n \in \mathcal{N}(A)" />. Since <MathFormula tex="Ax_n = 0" />,{' '}
                      <MathFormula tex="A" /> maps its <MathFormula tex="r" />-dimensional Row Space{' '}
                      <strong>one-to-one and onto</strong> its <MathFormula tex="r" />-dimensional Column Space!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title" style={{ color: 'var(--text)', textTransform: 'none' }}>
                  Worked 2×3 Example: A = [[1, 2, 3], [2, 4, 6]] &nbsp;(m = 2, n = 3, rank r = 1)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.5rem 1rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--ok)' }}>Domain ℝ³ (1 + 2 = 3):</strong>{' '}
                    <MathFormula tex="\operatorname{row}(A) = \operatorname{Span}\{[1,2,3]^T\}" /> (dim 1) &nbsp;⊥&nbsp;{' '}
                    <MathFormula tex="\ker(A) = \operatorname{Span}\{[-2,1,0]^T,\; [-3,0,1]^T\}" /> (dim 2).{' '}
                    <span style={{ color: 'var(--text-muted)' }}>
                      Check: <MathFormula tex="[1,2,3]\cdot[-2,1,0] = 0" />,{' '}
                      <MathFormula tex="[1,2,3]\cdot[-3,0,1] = 0" />.
                    </span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--accent)' }}>Codomain ℝ² (1 + 1 = 2):</strong>{' '}
                    <MathFormula tex="\operatorname{col}(A) = \operatorname{Span}\{[1,2]^T\}" /> (dim 1) &nbsp;⊥&nbsp;{' '}
                    <MathFormula tex="\ker(A^T) = \operatorname{Span}\{[-2,1]^T\}" /> (dim 1).{' '}
                    <span style={{ color: 'var(--text-muted)' }}>
                      Check: <MathFormula tex="[1,2]\cdot[-2,1] = 0" />.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the Big Picture SVG from left to right: the left square is the <strong>input space</strong>{' '}
                <MathFormula tex="\mathbb{R}^n" />, split at a 90° corner into Row Space{' '}
                <MathFormula tex="\mathcal{C}(A^T)" /> (dimension <MathFormula tex="r" />) and Nullspace / Kernel{' '}
                <MathFormula tex="\mathcal{N}(A) = \ker(A)" /> (dimension <MathFormula tex="n - r" />). The right
                square is the <strong>output space</strong> <MathFormula tex="\mathbb{R}^m" />, split at a 90° corner
                into Column Space <MathFormula tex="\mathcal{C}(A)" /> (dimension <MathFormula tex="r" />) and Left
                Nullspace <MathFormula tex="\mathcal{N}(A^T)" /> (dimension <MathFormula tex="m - r" />).
              </p>
              <p>
                Test this on the tiny <MathFormula tex="2 \times 2" /> matrix{' '}
                <MathFormula tex="A = [[1, 2], [2, 4]]" /> (<MathFormula tex="r = 1" />): its Row Space is spanned by{' '}
                <MathFormula tex="[1, 2]^T" />, its Nullspace by <MathFormula tex="[-2, 1]^T" /> (check dot product:{' '}
                <MathFormula tex="1(-2) + 2(1) = 0" />!). Every input vector in <MathFormula tex="\mathcal{N}(A)" />{' '}
                collapses straight to <MathFormula tex="0" />, while the Row Space maps one-to-one and onto the Column
                Space—the exact geometric engine behind the Moore–Penrose pseudoinverse <MathFormula tex="A^+" /> and
                SVD in Chapter 6!
              </p>
            </>
          ),
          terms: [
            'Column Space C(A)',
            'Nullspace N(A)',
            'Row Space C(Aᵀ)',
            'Left Nullspace N(Aᵀ)',
            'Orthogonal Complement',
          ],
          references: [
            {
              label: 'The Fundamental Theorem of Linear Algebra',
              authors: 'Strang, G.',
              venue: 'The American Mathematical Monthly, 100(9), pp. 848–855',
              year: 1993,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 3.5–4.1)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'subspace-bases-and-column-trap',
          title: 'Extracting Exact Bases from RREF — & Avoiding the Column Space Trap',
          subtitle: 'Row operations preserve row space and nullspace, but change column space—so read C(A) from A, never R',
          tag: 'Internals · Basis Rules',
          fragments: 0,
          takeaway:
            'Row space uses pivot rows of R, nullspace uses special solutions from R, left nullspace uses bottom rows of E in [A | I] → [R | E], and column space MUST use pivot columns of original A.',
          visual: (
            <Derivation
              title="Exact Basis Extraction Rules (Example: A = [[1, 2], [2, 4]] → R = [[1, 2], [0, 0]])"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Row Space C(Aᵀ) — Use the r nonzero (pivot) rows of R',
                  tex: '\\mathcal{C}(A^T) = \\mathcal{C}(R^T) = \\operatorname{Span}\\{ [1, 2]^T \\}, \\quad \\dim \\mathcal{C}(A^T) = r = 1',
                  note: 'Each row operation is an invertible left-multiplication E·A, so rows of R are invertible linear combinations of rows of A: the row space is UNCHANGED.',
                },
                {
                  label: '2. Nullspace N(A) — Use the n − r special solutions from R',
                  tex: 'E A x = 0 \\iff A x = 0 \\implies \\mathcal{N}(A) = \\mathcal{N}(R) = \\operatorname{Span}\\{ [-2, 1]^T \\}',
                  note: 'Because E is invertible, Ax = 0 and Rx = 0 share the exact same solution set. Free variables give n − r independent basis vectors.',
                },
                {
                  label: '3. Column Space C(A) — CRITICAL: Use pivot columns of ORIGINAL A, NOT R!',
                  tex: '\\mathcal{C}(A) = \\operatorname{Span}\\{ [1, 2]^T \\} \\neq \\mathcal{C}(R) = \\operatorname{Span}\\{ [1, 0]^T \\}!',
                  note: 'Row elimination preserves linear relationships AMONG columns (col 2 = 2·col 1 in both A and R!), so pivot indices identify independent columns—but you MUST pull those vectors from A, because R zeroed out row 2!',
                },
                {
                  label: '4. Left Nullspace N(Aᵀ) — Track row ops via [A | Iₘ] → [R | E]',
                  tex: 'E A = R \\implies \\text{bottom } m - r \\text{ zero rows of } R \\text{ give } y^T A = 0^T,\\; \\mathcal{N}(A^T) = \\operatorname{Span}\\{ [-2, 1]^T \\}',
                  note: 'Since R₂ − 2R₁ = 0 in R, the vector y = [-2, 1]ᵀ satisfies yᵀA = [-2, 1]·[[1,2],[2,4]] = [0, 0]ᵀ!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Memorizing "take pivot columns of <MathFormula tex="R" />" is the single most common error when computing
                the Four Fundamental Subspaces! Look at the counterexample above:
              </p>
              <p>
                <MathFormula tex="A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}" /> has columns lying along the line{' '}
                <MathFormula tex="x_2 = 2 x_1" /> in <MathFormula tex="\mathbb{R}^2" />, whereas{' '}
                <MathFormula tex="R = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}" /> has columns lying along the{' '}
                <MathFormula tex="x_1" />-axis (<MathFormula tex="x_2 = 0" />)! Row operations <em>rotate/shear</em> the
                column space, even though they keep the exact same pivot column indices!
              </p>
              <Callout kind="invariant" title="Why Pivot Indices Match Between A and R">
                Because <MathFormula tex="R = E A" /> with invertible <MathFormula tex="E" />, a subset of columns of{' '}
                <MathFormula tex="A" /> satisfies <MathFormula tex="\sum c_j a_j = 0 \iff \sum c_j (E a_j) = 0" />.
                Thus column dependence relations are 100% invariant under row reduction!
              </Callout>
            </>
          ),
          terms: ['Column Space C(A)', 'Left Nullspace N(Aᵀ)', 'Row Space C(Aᵀ)', 'Nullspace N(A)'],
          references: [
            {
              label: 'The Fundamental Theorem of Linear Algebra',
              authors: 'Strang, G.',
              venue: 'The American Mathematical Monthly, 100(9), pp. 848–855',
              year: 1993,
            },
          ],
        },
        {
          id: 'rank-nullity-and-four-regimes',
          title: 'Rank–Nullity Theorem & The Four Solution Regimes of Ax = b',
          subtitle: 'dim C(Aᵀ) + dim N(A) = n — unifying uniqueness, existence, and the Fredholm Alternative',
          tag: 'Internals · Rank–Nullity',
          fragments: 2,
          takeaway:
            'Rank–Nullity states rank(A) + nullity(A) = n (pivot columns + free columns = total columns), while b ∈ C(A) holds iff yᵀb = 0 for every y ∈ N(Aᵀ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourRegimesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Rank–Nullity &amp; Row Rank = Column Rank
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In RREF <MathFormula tex="R" />, every pivot sits in one unique pivot row and one unique pivot
                      column—proving <MathFormula tex="\dim \mathcal{C}(A^T) = r = \dim \mathcal{C}(A)" />! Counting
                      all <MathFormula tex="n" /> columns gives{' '}
                      <MathFormula tex="r + (n - r) = \operatorname{rank}(A) + \operatorname{nullity}(A) = n" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Fredholm Alternative (Solvability Witness)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\mathcal{C}(A) = \mathcal{N}(A^T)^\perp" />, either{' '}
                      <MathFormula tex="Ax = b" /> has a solution, OR there exists an obstruction vector{' '}
                      <MathFormula tex="y \in \mathcal{N}(A^T)" /> (<MathFormula tex="A^T y = 0" />) with{' '}
                      <MathFormula tex="y^T b \neq 0" />—never both!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the symmetric full-rank inverses when <MathFormula tex="A" /> hits full column or row rank:
              </p>
              <ul>
                <li>
                  <strong>Full Column Rank (<MathFormula tex="r = n \le m" />):</strong>{' '}
                  <MathFormula tex="A^T A \in \mathbb{R}^{n \times n}" /> is symmetric and invertible, giving the{' '}
                  <strong>left inverse</strong> <MathFormula tex="A_{\text{left}}^{-1} = (A^T A)^{-1} A^T" /> (with{' '}
                  <MathFormula tex="A_{\text{left}}^{-1} A = I_n" />). When <MathFormula tex="b \notin \mathcal{C}(A)" />,
                  Chapter 3 shows <MathFormula tex="\hat{x} = (A^T A)^{-1} A^T b" /> solves Least Squares!
                </li>
                <li>
                  <strong>Full Row Rank (<MathFormula tex="r = m \le n" />):</strong>{' '}
                  <MathFormula tex="A A^T \in \mathbb{R}^{m \times m}" /> is symmetric and invertible, giving the{' '}
                  <strong>right inverse</strong> <MathFormula tex="A_{\text{right}}^{-1} = A^T (A A^T)^{-1}" /> (with{' '}
                  <MathFormula tex="A A_{\text{right}}^{-1} = I_m" />), which finds the{' '}
                  <em>minimum-norm</em> solution among the <MathFormula tex="\infty" /> solutions to{' '}
                  <MathFormula tex="Ax = b" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Rank–Nullity Theorem', 'Fredholm Alternative'],
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Section 3B: Null Spaces and Ranges / Fundamental Theorem)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 3.5)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-four-subspaces-rank-nullity',
          title: 'Diagnostic Check: Four Subspaces, Pivot Columns & Rank–Nullity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'For an m×n matrix of rank r, dimensions are r, n−r, r, and m−r—and a basis for C(A) must be taken from the pivot columns of A, not R.',
          visual: (
            <CheckQuestion
              scenario="A matrix A ∈ ℝ^{4×6} has rank r = 3, with RREF R showing pivots in columns 1, 3, and 5."
              prompt="What are the dimensions of the Four Fundamental Subspaces of A, and which vectors form a basis for C(A)?"
              options={[
                {
                  id: 'a',
                  label: 'dim C(A)=3, dim N(A)=1, dim C(Aᵀ)=3, dim N(Aᵀ)=3; pivot cols of R',
                  detail: 'Nullity is m − r = 1 and RREF pivot columns [1,0,0,0]ᵀ, [0,1,0,0]ᵀ, [0,0,1,0]ᵀ span C(A).',
                },
                {
                  id: 'b',
                  label: 'dim C(A)=3, dim N(A)=3, dim C(Aᵀ)=3, dim N(Aᵀ)=1; pivot cols of R',
                  detail: 'Dimensions are right, and RREF preserves column space because row ops are invertible.',
                },
                {
                  id: 'c',
                  label: 'dim C(A)=3, dim N(A)=3, dim C(Aᵀ)=3, dim N(Aᵀ)=1; cols 1, 3, 5 of original A',
                  detail: 'Domain splits 3 + 3 = 6 and codomain splits 3 + 1 = 4; C(A) uses pivot cols of A.',
                },
                {
                  id: 'd',
                  label: 'dim C(A)=4, dim N(A)=2, dim C(Aᵀ)=3, dim N(Aᵀ)=0; all 4 rows of A',
                  detail: 'A 4×6 matrix spans all of ℝ⁴ unless rows are identical.',
                },
              ]}
              correctId="c"
              explanation="With m = 4 rows, n = 6 columns, and rank r = 3: dim C(Aᵀ) = r = 3 and dim N(A) = n − r = 6 − 3 = 3 (summing to n = 6 in ℝ⁶); dim C(A) = r = 3 and dim N(Aᵀ) = m − r = 4 − 3 = 1 (summing to m = 4 in ℝ⁴). Because row reduction alters the column space (forcing row 4 of R to zero), columns 1, 3, and 5 of the ORIGINAL matrix A—never R—form a basis for C(A)."
            />
          ),
          notes: (
            <>
              <p>
                Always run two quick arithmetic sanity checks on any Four-Subspaces question:
              </p>
              <ul>
                <li>
                  <strong>Domain sum (<MathFormula tex="\mathbb{R}^n = \mathbb{R}^6" />):</strong>{' '}
                  <MathFormula tex="\dim \mathcal{C}(A^T) + \dim \mathcal{N}(A) = 3 + 3 = 6" /> ✓. Option A gets{' '}
                  <MathFormula tex="3 + 1 = 4 \neq 6" /> because it subtracted <MathFormula tex="r" /> from{' '}
                  <MathFormula tex="m" /> instead of <MathFormula tex="n" />!
                </li>
                <li>
                  <strong>Codomain sum (<MathFormula tex="\mathbb{R}^m = \mathbb{R}^4" />):</strong>{' '}
                  <MathFormula tex="\dim \mathcal{C}(A) + \dim \mathcal{N}(A^T) = 3 + 1 = 4" /> ✓.
                </li>
                <li>
                  <strong>Why original <MathFormula tex="A" />, never <MathFormula tex="R" />:</strong> Row
                  operations preserve row space and nullspace, <em>not</em> column space (row reduction zeroes out row
                  4 of <MathFormula tex="R" />, whereas <MathFormula tex="A" />’s columns can have nonzero row-4
                  entries!). So pivot indices &#123;1, 3, 5&#125; identify which columns of the <strong>original</strong>{' '}
                  matrix <MathFormula tex="A" /> form a basis for <MathFormula tex="\mathcal{C}(A)" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'numerical-rank-sota-and-lab',
      number: '2.2.3',
      title: 'Numerical Rank, Modern AI Factorizations & Interactive Subspace Lab',
      depth: 'sota',
      summary:
        'Connect exact algebraic rank to floating-point numerical rank, Low-Rank Adaptation (LoRA) outer-product bottlenecks, and Neural Collapse, then run the Predict–Observe–Explain (POE) SubspaceRankNullityLab.',
      prerequisites: ['Section 2.2.2 (Four Fundamental Subspaces & Rank–Nullity)'],
      terms: [
        'Numerical Rank',
        'Low-Rank Adaptation (LoRA)',
        'Neural Collapse',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'numerical-rank-lora-sota',
          title: 'State of the Art: Numerical Rank, Low-Rank Adaptation (LoRA) & Neural Collapse',
          subtitle: 'Why exact Row-Reduced Echelon Form (RREF) pivots break under 10⁻¹⁶ floating-point noise—and how rank-r outer-product bottlenecks BA compress Large Language Model (LLM) fine-tuning',
          tag: 'SOTA · AI & Numerical Systems',
          fragments: 3,
          takeaway:
            'Exact RREF rank flips discontinuously under 10⁻¹⁶ floating-point noise; modern systems replace exact zero-pivot checks with tolerance-based numerical rank (Chapter 6) and compress weights via rank-r factorization ΔW = BA (LoRA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Trainable Parameters per 4096 × 4096 Transformer Projection Matrix (Rank r Outer-Product Factorization)"
                defaultScale="log"
                items={[
                  {
                    label: 'Full-Rank Dense W (r = 4096)',
                    sublabel: '16,777,216 parameters (baseline fine-tuning)',
                    value: 16777216,
                    displayValue: '16.78M params (100%)',
                    tone: 'danger',
                  },
                  {
                    label: 'LoRA Adapter ΔW = BA (r = 64)',
                    sublabel: '64 × (4096 + 4096) outer-product layers',
                    value: 524288,
                    displayValue: '524K params (3.13%)',
                    tone: 'warn',
                  },
                  {
                    label: 'LoRA Adapter ΔW = BA (r = 16)',
                    sublabel: '16 × (4096 + 4096) — standard LLM rank',
                    value: 131072,
                    displayValue: '131K params (0.78%)',
                    tone: 'accent',
                  },
                  {
                    label: 'LoRA Adapter ΔW = BA (r = 4)',
                    sublabel: '4 × (4096 + 4096) — extreme bottleneck',
                    value: 32768,
                    displayValue: '32.8K params (0.20%)',
                    tone: 'ok',
                  },
                ]}
                footnote="Outer-product factorization ΔW = B A (B ∈ ℝ^{4096×r}, A ∈ ℝ^{r×4096}) caps rank(ΔW) ≤ r while reducing trainable weights from d² to 2rd."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why RREF Breaks on Float Noise
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Perturbing a rank-1 matrix by <MathFormula tex="10^{-15}" /> creates tiny nonzero pivots in
                      Row-Reduced Echelon Form (RREF), flipping exact algebraic rank to full rank! Production rank
                      routines (<code>np.linalg.matrix_rank</code>) apply orthogonal tolerance thresholds (developed via
                      Singular Value Decomposition in Chapter 6) instead of exact zero checks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. LoRA: Column–Row Rank-r Factorization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>LoRA</strong> (Hu et al., 2022) freezes <MathFormula tex="W_0" /> and learns{' '}
                      <MathFormula tex="\Delta W = B A" /> (<MathFormula tex="B \in \mathbb{R}^{d \times r}" />,{' '}
                      <MathFormula tex="A \in \mathbb{R}^{r \times d}" />). Rank submultiplicativity bounds{' '}
                      <MathFormula tex="\operatorname{rank}(\Delta W) \le r" />, shrinking trainable weights from{' '}
                      <MathFormula tex="d^2" /> to <MathFormula tex="2rd" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Neural Collapse: Subspace Geometry
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Papyan, Han &amp; Donoho (2020) proved late-stage classifiers collapse penultimate features of{' '}
                      <MathFormula tex="C" /> classes onto a <MathFormula tex="(C - 1)" />-dimensional simplex subspace
                      inside high-dimensional hidden layers—meaning massive empirical nullspace{' '}
                      <MathFormula tex="\mathcal{N}(W)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapter 2’s exact algebraic concepts—<strong>rank</strong>,{' '}
                <strong>outer-product factorization</strong>, and <strong>nullspace</strong>—power modern Large Language
                Model (LLM) engineering:
              </p>
              <ul>
                <li>
                  <strong>LoRA (<MathFormula tex="W = W_0 + \frac{\alpha}{r} B A" />):</strong> Because fine-tuning weight
                  updates live in a tiny intrinsic subspace, factoring <MathFormula tex="\Delta W" /> as{' '}
                  <MathFormula tex="B A" /> drops optimizer memory by <MathFormula tex="&gt; 99\%" /> and merges back
                  into <MathFormula tex="W_0" /> at inference with zero latency overhead!
                </li>
                <li>
                  <strong>Numerical Rank Bridge:</strong> Exact RREF counts nonzero pivots, which is binary (0 vs.{' '}
                  <MathFormula tex="10^{-16}" />). Chapter 3 introduces orthogonal QR factorization, and Chapter 6 develops
                  tolerance-based numerical rank and optimal low-rank matrix approximation.
                </li>
              </ul>
            </>
          ),
          terms: ['Numerical Rank', 'Low-Rank Adaptation (LoRA)', 'Neural Collapse'],
          references: [
            {
              label: 'LoRA: Low-Rank Adaptation of Large Language Models',
              authors: 'Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., & Chen, W.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2022,
            },
            {
              label: 'Prevalence of Neural Collapse During the Terminal Phase of Deep Learning Training',
              authors: 'Papyan, V., Han, X. Y., & Donoho, D. L.',
              venue: 'Proceedings of the National Academy of Sciences (PNAS), 117(40), pp. 24652–24663',
              year: 2020,
            },
          ],
        },
        {
          id: 'subspace-rank-nullity-lab',
          title: 'Interactive Lab: Row-Reduced Echelon Form (RREF), Four Fundamental Subspaces & Rank–Nullity',
          subtitle: 'Run Predict–Observe–Explain (POE) at Step 0 to forecast rank, dim N(A), and solvability before revealing RREF and yᵀb witnesses',
          tag: 'Interactive Lab · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Inspecting pivots and free columns fixes all four subspace dimensions instantly, while left-nullspace witnesses y ∈ N(Aᵀ) certify whether b ∈ C(A) via yᵀb = 0.',
          visual: <SubspaceRankNullityLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>RREF &amp; Pivots</strong> → <strong>Four Subspaces</strong> →{' '}
                <strong>Verdict &amp; Witness</strong>):
              </p>
              <ol>
                <li>
                  <strong>3×2 Unique (<MathFormula tex="r = 2" />):</strong> Full column rank gives{' '}
                  <MathFormula tex="\dim \mathcal{N}(A) = 0" />, and <MathFormula tex="y = [1, 1, -1]^T \in \mathcal{N}(A^T)" />{' '}
                  satisfies <MathFormula tex="y^T b = 0" />, placing <MathFormula tex="b \in \mathcal{C}(A)" />.
                </li>
                <li>
                  <strong>2×3 Infinite (<MathFormula tex="r = 2" />):</strong> Full row rank forces{' '}
                  <MathFormula tex="\mathcal{N}(A^T) = \{0\}" />, so every <MathFormula tex="b \in \mathbb{R}^2" />{' '}
                  is solvable along a 1D nullspace line.
                </li>
                <li>
                  <strong>3×2 Overdetermined (<MathFormula tex="r = 2" />):</strong> Exact same matrix{' '}
                  <MathFormula tex="A" /> and Four Subspaces as Preset 1—only <MathFormula tex="b" /> moved outside{' '}
                  <MathFormula tex="\mathcal{C}(A)" />, detected by <MathFormula tex="y^T b = 3 \neq 0" />.
                </li>
                <li>
                  <strong>3×3 Singular (<MathFormula tex="r = 2" />):</strong> Both nullspaces are nontrivial (
                  <MathFormula tex="\dim \mathcal{N}(A) = 1" />, <MathFormula tex="\dim \mathcal{N}(A^T) = 1" />), and{' '}
                  <MathFormula tex="y = [-2, 1, 0]^T" /> detects the contradiction <MathFormula tex="y^T b = 3 \neq 0" />.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Row-Reduced Echelon Form (RREF)',
            'Rank–Nullity Theorem',
            'Four Fundamental Subspaces',
          ],
        },
        {
          id: 'check-rank-nullity-solvability',
          title: 'Diagnostic Check: Left-Nullspace Obstruction & Rank-Deficient Systems',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          fragments: 0,
          takeaway:
            'A nontrivial nullspace N(A) never guarantees Ax = b is solvable: if any y ∈ N(Aᵀ) has yᵀb ≠ 0, the system has zero solutions.',
          visual: (
            <CheckQuestion
              scenario="A 3 × 4 matrix A has rank r = 2, and y = [1, −2, 1]ᵀ satisfies Aᵀy = 0. You are asked to solve Ax = b for b = [3, 1, 0]ᵀ."
              prompt="What is dim N(A), and how many solutions does Ax = b have?"
              options={[
                {
                  id: 'a',
                  label: 'dim N(A) = 2, and Ax = b has infinitely many solutions because n > m',
                  detail: 'Underdetermined systems with free variables always have at least one solution.',
                },
                {
                  id: 'b',
                  label: 'dim N(A) = 2, and Ax = b has ZERO solutions because yᵀb = 1 ≠ 0',
                  detail: 'N(A) has dimension 4 − 2 = 2, but y ∈ N(Aᵀ) witnesses b ∉ C(A).',
                },
                {
                  id: 'c',
                  label: 'dim N(A) = 1, and Ax = b has a unique solution because yᵀb = 1',
                  detail: 'Nullity equals m − r = 1 and nonzero yᵀb picks one unique intersection.',
                },
                {
                  id: 'd',
                  label: 'dim N(A) = 2, and Ax = b has infinitely many solutions because yᵀb ≠ 0',
                  detail: 'Nonzero yᵀb shows b does not collapse into the zero vector of N(Aᵀ).',
                },
              ]}
              correctId="b"
              explanation="By Rank–Nullity, dim N(A) = n − r = 4 − 2 = 2. However, having more columns than rows (n = 4 > m = 3) does NOT guarantee solvability when r < m! Here dim N(Aᵀ) = m − r = 3 − 2 = 1, and for the given witness y = [1, −2, 1]ᵀ ∈ N(Aᵀ), yᵀb = 1(3) + (−2)(1) + 1(0) = 1 ≠ 0. By orthogonality C(A) ⊥ N(Aᵀ), b ∉ C(A), so Ax = b has zero solutions."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two checks in <strong>Option B</strong>:
              </p>
              <ul>
                <li>
                  <strong>Nullspace dimension:</strong> By Rank–Nullity,{' '}
                  <MathFormula tex="\dim \mathcal{N}(A) = n - r = 4 - 2 = 2" /> (ruling out Option C, which confuses{' '}
                  <MathFormula tex="n" /> with <MathFormula tex="m" />).
                </li>
                <li>
                  <strong>Solvability witness:</strong> Compute the dot product{' '}
                  <MathFormula tex="y^T b = 1(3) + (-2)(1) + 1(0) = 3 - 2 + 0 = 1 \neq 0" />. Because{' '}
                  <MathFormula tex="y \in \mathcal{N}(A^T)" /> is perpendicular to every column of <MathFormula tex="A" />,
                  if <MathFormula tex="Ax = b" /> existed then <MathFormula tex="y^T b = y^T(Ax) = (A^T y)^T x = 0" />—contradiction!
                </li>
                <li>
                  <strong>Why Option A is a trap:</strong> “More unknowns than equations (<MathFormula tex="n &gt; m" />)
                  guarantees infinitely many solutions” holds <em>only</em> for homogeneous systems (
                  <MathFormula tex="Ax = 0" />) or full row rank (<MathFormula tex="r = m" />). Here{' '}
                  <MathFormula tex="r = 2 &lt; m = 3" />, so <MathFormula tex="\mathcal{N}(A^T)" /> is nontrivial and
                  blocks <MathFormula tex="b" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
