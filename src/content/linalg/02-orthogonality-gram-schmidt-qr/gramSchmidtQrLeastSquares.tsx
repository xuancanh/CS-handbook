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
import { QrLeastSquaresLab } from './labs/QrLeastSquaresLab';

function GramSchmidtGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gram-Schmidt orthogonalization subtracting projection of a2 onto q1 to produce perpendicular q2, alongside thin and full QR matrix dimensions"
    >
      <defs>
        <marker id="gs-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="gs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Geometric Projection Subtraction */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Subtract Shadow Along q₁ to Isolate v₂ ⊥ q₁
      </text>
      <text x="207" y="48" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        q₁ = a₁/||a₁||₂ · v₂ = a₂ − (q₁ᵀa₂)q₁ · q₂ = v₂/||v₂||₂
      </text>

      <circle cx="80" cy="156" r="4" fill="var(--text)" />
      {/* q1 along horizontal */}
      <line x1="80" y1="156" x2="210" y2="156" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#gs-arr-ok)" />
      <text x="145" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q₁ (unit)
      </text>
      {/* Projection shadow */}
      <line x1="210" y1="156" x2="274" y2="156" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="242" y="172" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        r₁₂ = q₁ᵀa₂
      </text>
      {/* a2 skewed */}
      <line x1="80" y1="156" x2="274" y2="74" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#gs-arr-acc)" />
      <text x="164" y="106" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a₂
      </text>
      {/* v2 perpendicular */}
      <line x1="80" y1="156" x2="80" y2="76" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#gs-arr-ok)" />
      <text x="64" y="114" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        v₂
      </text>
      {/* dashed lift */}
      <line x1="274" y1="156" x2="274" y2="78" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#gs-arr-warn)" />
      <polyline points="80,142 94,142 94,156" fill="none" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="294" y="118" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        r₂₂ = ||v₂||₂
      </text>

      <text x="207" y="194" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        a₂ = r₁₂ q₁ + r₂₂ q₂  (upper-triangular column build!)
      </text>

      {/* Right: Thin vs Full QR */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Thin QR (m×n · n×n) vs. Full QR (m×m · m×n)
      </text>

      {/* Thin QR blocks */}
      <rect x="440" y="54" width="52" height="74" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="466" y="90" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A
      </text>
      <text x="466" y="105" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        m×n
      </text>
      <text x="504" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">=</text>
      <rect x="516" y="54" width="52" height="74" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="542" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q̂
      </text>
      <text x="542" y="105" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        m×n
      </text>
      <rect x="576" y="54" width="52" height="46" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <polygon points="576,54 628,54 628,100" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="610" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        R̂
      </text>
      <text x="602" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        n×n
      </text>

      {/* Full QR blocks */}
      <rect x="652" y="54" width="74" height="74" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="696" y1="54" x2="696" y2="128" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="674" y="94" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q̂
      </text>
      <text x="711" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Q⊥
      </text>
      <rect x="734" y="54" width="54" height="74" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <rect x="734" y="54" width="54" height="46" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="761" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        R̂
      </text>
      <text x="761" y="118" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>

      <rect x="436" y="144" width="354" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="164" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Q̂ spans C(A) (dim n) · Q⊥ spans N(Aᵀ) (dim m−n)!
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        R̂ᵢᵢ &gt; 0 iff columns of A are linearly independent
      </text>
    </svg>
  );
}

function HouseholderMirrorSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Householder reflection H = I - 2uu^T mirroring column vector x across hyperplane v perp onto e1 while avoiding cancellation via sign choice"
    >
      <defs>
        <marker id="hh-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="hh-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="hh-arr-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Mirror Geometry */}
      <rect x="14" y="10" width="420" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Mirror Reflection Across Hyperplane v⊥ (||Hx||₂ = ||x||₂)
      </text>

      {/* Origin */}
      <circle cx="194" cy="146" r="4" fill="var(--text)" />
      {/* e1 axis */}
      <line x1="60" y1="146" x2="386" y2="146" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="394" y="150" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">e₁</text>

      {/* Mirror plane v^perp */}
      <line x1="126" y1="194" x2="294" y2="78" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="302" y="82" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Mirror v⊥
      </text>

      {/* x vector (point right-up) */}
      <line x1="194" y1="146" x2="306" y2="96" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#hh-arr-acc)" />
      <text x="314" y="98" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x
      </text>

      {/* Hx vector (point left along -e1) */}
      <line x1="194" y1="146" x2="72" y2="146" stroke="var(--ok)" strokeWidth="2.7" markerEnd="url(#hh-arr-ok)" />
      <text x="30" y="164" textAnchor="start" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Hx = −sign(x₁)||x||₂ e₁
      </text>

      {/* Difference v = x - Hx */}
      <line x1="72" y1="146" x2="306" y2="96" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#hh-arr-purp)" />
      <text x="174" y="102" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        v = x + sign(x₁)||x||₂ e₁
      </text>

      <text x="224" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Adding sign(x₁)||x||₂ prevents subtraction cancellation!
      </text>

      {/* Right: Column-by-column zeroing */}
      <rect x="450" y="10" width="356" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="466" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Triangularizing A → R via Hₙ⋯H₁A
      </text>

      <rect x="466" y="48" width="324" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="478" y="66" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Hₖ = I − 2 uₖ uₖᵀ   (uₖ = vₖ / ||vₖ||₂)
      </text>
      <text x="478" y="83" fontSize="8.8" fill="var(--text-muted)">
        Never form Hₖ explicitly: Hₖy = y − 2uₖ(uₖᵀy) in O(m)
      </text>

      <rect x="466" y="102" width="324" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="478" y="120" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ||QᵀQ − I||₂ = O(ε_mach) ≈ 10⁻¹⁵ ALWAYS
      </text>
      <text x="478" y="137" fontSize="9.3" fill="var(--text-secondary)">
        Unconditionally backward stable, independent of κ(A)!
      </text>

      <rect x="466" y="156" width="324" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="628" y="175" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Cost: 2mn² − (2/3)n³ FLOPs  (2× LU, 1× MGS)
      </text>
      <text x="628" y="190" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Standard engine in LAPACK DGEQRF &amp; NumPy np.linalg.qr
      </text>
    </svg>
  );
}

const CGS_VS_MGS_PYTHON = `import numpy as np

def qr_cgs(A):
    """Classical Gram-Schmidt (CGS): projects original a_j."""
    m, n = A.shape
    Q, R = np.zeros((m, n)), np.zeros((n, n))
    for j in range(n):
        v = A[:, j].copy()
        for i in range(j):
            R[i, j] = Q[:, i] @ A[:, j]   # <-- dot with ORIGINAL A[:, j]!
        for i in range(j):
            v -= R[i, j] * Q[:, i]
        R[j, j] = np.linalg.norm(v)
        Q[:, j] = v / R[j, j]
    return Q, R

def qr_mgs(A):
    """Modified Gram-Schmidt (MGS): updates v in place."""
    m, n = A.shape
    Q, R = np.zeros((m, n)), np.zeros((n, n))
    for j in range(n):
        v = A[:, j].copy()
        for i in range(j):
            R[i, j] = Q[:, i] @ v         # <-- dot with UPDATED residual v!
            v -= R[i, j] * Q[:, i]        # strips Q[:, i] drift immediately
        R[j, j] = np.linalg.norm(v)
        Q[:, j] = v / R[j, j]
    return Q, R`;

export const gramSchmidtQrLeastSquaresTopic: Topic = {
  id: 'gram-schmidt-qr-and-least-squares',
  number: '3.2',
  title: 'Gram–Schmidt, Householder QR & Least Squares Conditioning',
  summary:
    'QR (Orthogonal–Upper-Triangular) factorization, Classical vs. Modified Gram–Schmidt rounding error, unconditionally orthogonal Householder reflectors, and Least Squares κ(A)² Normal-Equations instability vs. QR.',
  status: 'ready',
  sections: [
    {
      id: 'cgs-mgs-householder-qr',
      number: '3.2.1',
      title: 'Classical vs. Modified Gram–Schmidt & Householder QR Factorization',
      depth: 'mechanism',
      summary:
        'Factor A = QR, explain why Classical Gram–Schmidt (CGS) loses orthogonality on ill-conditioned matrices while Modified Gram–Schmidt (MGS) and Householder reflections preserve floating-point precision.',
      prerequisites: ['Section 3.1.2 (Orthogonal Projectors & Reflector Preview)'],
      terms: [
        'QR (Orthogonal–Upper-Triangular) Factorization',
        'Classical Gram–Schmidt (CGS)',
        'Modified Gram–Schmidt (MGS)',
        'Householder Reflector',
        'Backward Stability',
      ],
      slides: [
        {
          id: 'qr-factorization-gram-schmidt-idea',
          title: 'QR (Orthogonal–Upper-Triangular) Factorization: Turning A into Q R',
          subtitle: 'Replacing skewed basis columns a₁, …, aₙ with orthonormal columns q₁, …, qₙ spanning the exact same nested subspaces',
          tag: 'Mechanism · Matrix Factorization',
          fragments: 2,
          takeaway:
            'Every full-column-rank A ∈ ℝ^{m×n} factors uniquely (with Rᵢᵢ > 0) into thin QR (Q̂ ∈ ℝ^{m×n}, R̂ ∈ ℝ^{n×n} upper triangular), preserving Span(a₁,…,aₖ) = Span(q₁,…,qₖ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GramSchmidtGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why R Is Upper Triangular
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="q_k" /> is built only from <MathFormula tex="a_1, \dots, a_k" />,
                      each column <MathFormula tex="a_k" /> depends only on <MathFormula tex="q_1, \dots, q_k" />:{' '}
                      <MathFormula tex="a_k = \sum_{i=1}^k r_{ik} q_i" /> with <MathFormula tex="r_{ik} = q_i^T a_k" />{' '}
                      and <MathFormula tex="r_{kk} = \|v_k\|_2 &gt; 0" />. Zero entries below the diagonal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Thin vs. Full QR &amp; Four Subspaces
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In full <MathFormula tex="A = [ \hat{Q} \mid Q_\perp ] \begin{bmatrix} \hat{R} \\ 0 \end{bmatrix}" />,
                      the first <MathFormula tex="n" /> columns <MathFormula tex="\hat{Q}" /> give an orthonormal basis
                      for <MathFormula tex="\mathcal{C}(A)" />, while the trailing <MathFormula tex="m - n" /> columns{' '}
                      <MathFormula tex="Q_\perp" /> give an orthonormal basis for <MathFormula tex="\mathcal{N}(A^T)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Match Panel 1 (subtracting the shadow along <MathFormula tex="q_1" />) and Panel 2 (thin vs. full
                matrix shapes) above against a tiny <MathFormula tex="2 \times 2" /> matrix{' '}
                <MathFormula tex="A = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 0 \end{bmatrix}" /> so you can verify{' '}
                <MathFormula tex="Q R = A" /> by hand:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (<MathFormula tex="q_1" />):</strong> Normalize column 1:{' '}
                  <MathFormula tex="r_{11} = \|a_1\|_2 = \sqrt{2}" />,{' '}
                  <MathFormula tex="q_1 = \frac{1}{\sqrt{2}}[1, 1]^T" />.
                </li>
                <li>
                  <strong>Step 2 (<MathFormula tex="q_2" />):</strong> Subtract <MathFormula tex="a_2" />’s shadow along{' '}
                  <MathFormula tex="q_1" />: <MathFormula tex="r_{12} = q_1^T a_2 = \frac{1}{\sqrt{2}}" />, so{' '}
                  <MathFormula tex="v_2 = [1, 0]^T - \frac{1}{2}[1, 1]^T = [\frac{1}{2}, -\frac{1}{2}]^T" />.
                  Normalize: <MathFormula tex="r_{22} = \|v_2\|_2 = \frac{1}{\sqrt{2}}" />,{' '}
                  <MathFormula tex="q_2 = \frac{1}{\sqrt{2}}[1, -1]^T" />. Check:{' '}
                  <MathFormula tex="q_1^T q_2 = \frac{1}{2}(1 - 1) = 0" /> and{' '}
                  <MathFormula tex="Q R = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 &amp; 1 \\ 1 &amp; -1 \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} 2 &amp; 1 \\ 0 &amp; 1 \end{bmatrix} = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 0 \end{bmatrix} = A" /> ✓!
                </li>
                <li>
                  <strong>Why QR beats LU on conditioning:</strong> <MathFormula tex="PA = LU" /> is faster (
                  <MathFormula tex="\frac{2}{3}n^3" /> FLOPs) for square solves, while <MathFormula tex="A = QR" />{' '}
                  (<MathFormula tex="2mn^2 - \frac{2}{3}n^3" /> for Householder) works naturally on tall{' '}
                  <MathFormula tex="m \ge n" /> matrices and yields an orthogonal <MathFormula tex="Q" /> with condition
                  number <MathFormula tex="1" />!
                </li>
              </ul>
            </>
          ),
          terms: ['QR (Orthogonal–Upper-Triangular) Factorization'],
          references: [
            {
              label: 'Numerical Linear Algebra (Lecture 7–8: QR Factorization & Gram–Schmidt)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'cgs-vs-mgs-orthogonality-loss',
          title: 'Classical Gram–Schmidt (CGS) vs. Modified Gram–Schmidt (MGS)',
          subtitle: 'Algebraically identical on paper, dramatically different in IEEE-754 Double Precision (float64)',
          tag: 'Mechanism · Floating-Point Stability',
          fragments: 2,
          takeaway:
            'Classical Gram–Schmidt (CGS) projects against original aⱼ and loses orthogonality as O(ε_mach κ(A)²); Modified Gram–Schmidt (MGS) projects against updated residual v in place, improving orthogonality to O(ε_mach κ(A)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="CGS vs. MGS: One Line Changes Floating-Point Stability"
                filename="gram_schmidt.py"
                language="python"
                code={CGS_VS_MGS_PYTHON}
                steps={[
                  {
                    title: 'CGS Computes All Projections Against Original a_j',
                    lines: [8, 9, 10, 11],
                    tag: 'O(ε·κ²) cliff',
                    explanation:
                      'CGS computes R[i, j] = Q[:, i] @ A[:, j] using the un-reduced column A[:, j]. Any tiny rounding drift in Q[:, i] along earlier q₀..q_{i-1} is ignored when computing later R[i, j], causing orthogonality ||QᵀQ − I||₂ to collapse rapidly when columns of A are nearly parallel.',
                  },
                  {
                    title: 'MGS Updates Residual v In Place After Each q_i',
                    lines: [21, 22, 23],
                    tag: 'O(ε·κ) stable',
                    explanation:
                      'MGS recomputes R[i, j] = Q[:, i] @ v against the already-deflated residual v, then subtracts R[i, j] * Q[:, i] immediately. Mathematically Q[:, i] @ (a_j − ∑ r q) = Q[:, i] @ a_j because qᵢ ⊥ q₀..q_{i-1}; in float64, using v strips accumulated drift along earlier q vectors!',
                  },
                  {
                    title: 'Same 2mn² FLOP Count, Vastly Different QᵀQ',
                    lines: [12, 13, 24, 25],
                    tag: 'Same cost',
                    explanation:
                      'Both CGS and MGS execute the exact same number of dot products and vector updates (~2mn² FLOPs). Note: MGS still has ||QᵀQ − I||₂ ~ O(ε_mach κ(A))—if you need QᵀQ = I to ~10⁻¹⁵ regardless of κ(A), use Householder reflections (next slide) or re-orthogonalized CGS×2 (BLAS-3 friendly!).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Why CGS Breaks at κ(A) ≈ 10⁸
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With <MathFormula tex="\epsilon_{\text{mach}} \approx 2.2 \times 10^{-16}" /> and{' '}
                      <MathFormula tex="\kappa_2(A) = 10^8" />, CGS orthogonality error scales like{' '}
                      <MathFormula tex="\epsilon_{\text{mach}} \kappa^2 \sim 10^{0}" />—producing vectors{' '}
                      <MathFormula tex="q_1, q_3" /> that are <strong>60° apart</strong> instead of 90°!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Björck (1967) Bound &amp; Re-orthogonalized CGS×2
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Åke Björck proved MGS satisfies{' '}
                      <MathFormula tex="\|Q^T Q - I\|_2 \le c\,\epsilon_{\text{mach}}\,\kappa_2(A)" /> (~
                      <MathFormula tex="10^{-8}" /> at <MathFormula tex="\kappa = 10^8" />). Running CGS twice ("twice is
                      enough" — Kahan/Parlett) achieves <MathFormula tex="\mathcal{O}(\epsilon_{\text{mach}})" /> using
                      fast matrix–vector Basic Linear Algebra Subprograms (BLAS)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does CGS still appear in high-performance parallel libraries? Because in CGS, all inner products{' '}
                <code>Q[:, :j].T @ A[:, j]</code> can be batched into a single BLAS-2/BLAS-3 matrix multiply, whereas
                MGS is strictly sequential across <MathFormula tex="i = 0 \dots j - 1" />. Production distributed
                solvers (like Arnoldi/GMRES in Krylov methods) therefore often use <strong>CGS with one re-orthogonalization pass (CGS2)</strong>!
              </p>
              <Callout kind="research" title="Björck (1967): MGS Accuracy &amp; Augmented [A | b] Trick">
                Even though MGS keeps <MathFormula tex="\|Q^T Q - I\|_2 = \mathcal{O}(\epsilon_{\text{mach}}\kappa)" />,
                computing <MathFormula tex="Q^T b" /> separately afterward still loses accuracy in Least Squares when{' '}
                <MathFormula tex="\kappa(A)" /> is large. Applying MGS to the augmented matrix{' '}
                <MathFormula tex="[A \mid b]" /> fixes it—or simply use Householder QR!
              </Callout>
            </>
          ),
          terms: ['Classical Gram–Schmidt (CGS)', 'Modified Gram–Schmidt (MGS)'],
          references: [
            {
              label: 'Solving Linear Least Squares Problems by Gram–Schmidt Orthogonalization',
              authors: 'Björck, Å.',
              venue: 'BIT Numerical Mathematics, 7(1), pp. 1–21',
              year: 1967,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 8–9: Gram–Schmidt & Stability)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'householder-qr-unconditional-stability',
          title: 'Householder QR Reflections: Unconditional O(ε) Orthogonality',
          subtitle: 'Triangularizing A from the left with orthogonal mirrors Hₖ = I − 2uₖuₖᵀ so ||QᵀQ − I||₂ stays ~10⁻¹⁵ for ANY κ(A)',
          tag: 'Mechanism · Householder Reflections',
          fragments: 3,
          takeaway:
            'Householder QR zeros subdiagonal entries using orthogonal mirrors Hₖ = I − 2uₖuₖᵀ with sign choice v = x + sign(x₁)||x||₂e₁, guaranteeing ||QᵀQ − I||₂ = O(ε_mach) and backward stability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HouseholderMirrorSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Subtracting Projections vs. Orthogonal Mirrors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Gram–Schmidt builds <MathFormula tex="Q" /> by subtracting non-unit columns (risking cancellation).
                      Householder applies <em>exact-norm</em> orthogonal matrices{' '}
                      <MathFormula tex="H_n \cdots H_1 A = R" /> from the left—each step is condition-number 1!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why sign(x₁) Matters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      There are two mirrors sending <MathFormula tex="x \mapsto \pm\|x\|_2 e_1" />. Choosing{' '}
                      <MathFormula tex="v = x + \operatorname{sign}(x_1)\|x\|_2 e_1" /> adds same-sign numbers in entry 1,
                      completely avoiding catastrophic subtraction when <MathFormula tex="x \approx \|x\|_2 e_1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Implicit Q &amp; 2mn² − ⅔n³ FLOPs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For Least Squares (<MathFormula tex="R\hat{x} = Q^T b" />), we never even need to assemble{' '}
                      <MathFormula tex="Q" /> explicitly: store the vectors <MathFormula tex="u_k" /> below the diagonal
                      of <MathFormula tex="R" /> and apply <MathFormula tex="H_k" /> directly to <MathFormula tex="b" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at Panel 1 above: instead of chipping away tiny projections like Gram–Schmidt, a Householder
                reflector flips the entire vector <MathFormula tex="x" /> across the dashed purple mirror{' '}
                <MathFormula tex="v^\perp" /> so it lands cleanly on the <MathFormula tex="e_1" /> axis with every entry
                below index 1 wiped to zero! You can verify the algebra in two lines for{' '}
                <MathFormula tex="H = I - 2 \frac{v v^T}{v^T v}" /> with{' '}
                <MathFormula tex="v = x - \alpha e_1" /> and <MathFormula tex="\alpha = -\operatorname{sign}(x_1)\|x\|_2" />:
              </p>
              <ul>
                <li>
                  Expand the squared norm:{' '}
                  <MathFormula tex="v^T v = \|x\|_2^2 - 2\alpha x_1 + \alpha^2 = 2\|x\|_2^2 - 2\alpha x_1 = 2 v^T x" />{' '}
                  (since <MathFormula tex="v^T x = \|x\|_2^2 - \alpha x_1" /> and <MathFormula tex="\alpha^2 = \|x\|_2^2" />).
                </li>
                <li>
                  Substitute into <MathFormula tex="Hx" />:{' '}
                  <MathFormula tex="Hx = x - 2 \frac{v^T x}{v^T v} v = x - v = \alpha e_1" />! Try{' '}
                  <MathFormula tex="x = [3, 4]^T" />: <MathFormula tex="\|x\|_2 = 5" />, <MathFormula tex="\alpha = -5" />,
                  and <MathFormula tex="v = [3 - (-5), 4]^T = [8, 4]^T" />—notice how <MathFormula tex="3 + 5 = 8" />{' '}
                  adds same-sign magnitudes with zero cancellation! Checking:{' '}
                  <MathFormula tex="v^T v = 80" />, <MathFormula tex="v^T x = 40" />, so{' '}
                  <MathFormula tex="Hx = [3, 4]^T - \frac{80}{80}[8, 4]^T = [-5, 0]^T" />.
                </li>
                <li>
                  <strong>Givens Rotations Alternative:</strong> When <MathFormula tex="A" /> is sparse or banded (only
                  a few subdiagonal nonzeros), 2×2 <strong>Givens rotations</strong> zero single entries cleanly without
                  filling in an entire column.
                </li>
              </ul>
            </>
          ),
          terms: ['Householder Reflector', 'Backward Stability'],
          references: [
            {
              label: 'Unitary Triangularization of a Nonsymmetric Matrix',
              authors: 'Householder, A. S.',
              venue: 'Journal of the ACM, 5(4), pp. 339–342',
              year: 1958,
            },
            {
              label: 'Accuracy and Stability of Numerical Algorithms (2nd ed., Ch. 19: QR Factorization)',
              authors: 'Higham, N. J.',
              venue: 'SIAM',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-cgs-mgs-householder-ortho',
          title: 'Diagnostic Check: Orthogonality Loss Across CGS, MGS & Householder QR',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'At κ₂(A) = 10⁸ in IEEE-754 float64, CGS loses orthogonality completely (~10⁰), MGS degrades to ~10⁻⁸, and Householder QR stays near ~10⁻¹⁵.',
          visual: (
            <CheckQuestion
              scenario="You factor a tall matrix A ∈ ℝ^{100×10} with condition number κ₂(A) = 10⁸ in IEEE-754 double precision (ε_mach ≈ 2.2 × 10⁻¹⁶) using Classical Gram–Schmidt (CGS), Modified Gram–Schmidt (MGS), and Householder QR."
              prompt="Which ranking accurately describes the orthogonality error ||QᵀQ − I||₂ produced by the three algorithms?"
              options={[
                {
                  id: 'a',
                  label: 'All three produce ||QᵀQ − I||₂ ≈ 10⁻¹⁵ because they compute the exact same Q mathematically',
                  detail: 'Algebraic equivalence implies identical float64 orthogonality.',
                },
                {
                  id: 'b',
                  label: 'Householder ≈ 10⁻¹⁵ ≪ MGS ≈ 10⁻⁸ ≪ CGS ≈ O(1) (complete loss of orthogonality)',
                  detail: 'CGS scales as ε·κ², MGS scales as ε·κ, and Householder stays O(ε) independent of κ(A).',
                },
                {
                  id: 'c',
                  label: 'MGS ≈ 10⁻¹⁵ ≪ Householder ≈ 10⁻⁸ ≪ CGS ≈ 10⁻⁴',
                  detail: 'MGS updates each vector in place so it beats Householder reflections.',
                },
                {
                  id: 'd',
                  label: 'Householder ≈ 10⁻⁸ and MGS ≈ 10⁻¹⁶ because reflections accumulate sign errors',
                  detail: 'Multiplying n Householder mirrors amplifies κ(A) across columns.',
                },
              ]}
              correctId="b"
              explanation="In IEEE-754 float64 (ε ≈ 2.2 × 10⁻¹⁶) with κ₂(A) = 10⁸: CGS loses orthogonality at O(ε κ²) ≈ 10⁻¹⁶ × 10¹⁶ = O(1), yielding non-orthogonal columns. MGS reduces the bound to O(ε κ) ≈ 10⁻⁸ (retaining ~8 digits of orthogonality). Householder QR multiplies by orthogonal reflections directly and satisfies ||QᵀQ − I||₂ = O(ε) ≈ 10⁻¹⁵ regardless of κ(A)."
            />
          ),
          notes: (
            <>
              <p>
                Plug the exact numbers <MathFormula tex="\epsilon_{\text{mach}} \approx 2.2 \times 10^{-16}" /> and{' '}
                <MathFormula tex="\kappa_2(A) = 10^8" /> into each algorithm’s error law so the gap becomes concrete:
              </p>
              <ul>
                <li>
                  <strong>Householder QR (unconditional):</strong>{' '}
                  <MathFormula tex="\|Q^T Q - I\|_2 = O(\epsilon) \approx 10^{-15}" />—essentially full 16-digit
                  orthogonality because every reflector <MathFormula tex="H_k" /> has exact unit norm!
                </li>
                <li>
                  <strong>Modified Gram–Schmidt (MGS):</strong>{' '}
                  <MathFormula tex="O(\epsilon \kappa) \approx 2 \times 10^{-8}" />—losing ~8 digits of orthogonality,
                  leaving only ~8 usable digits.
                </li>
                <li>
                  <strong>Classical Gram–Schmidt (CGS):</strong>{' '}
                  <MathFormula tex="O(\epsilon \kappa^2) \approx 2.2 \times 10^{-16} \times 10^{16} \approx 1" />—all
                  16 digits gone! Option A fails because algebraically identical formulas diverge catastrophically in
                  finite IEEE-754 arithmetic.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'least-squares-conditioning-sota-lab',
      number: '3.2.2',
      title: 'Least Squares, Normal Equations vs. QR Conditioning & Interactive Lab',
      depth: 'sota',
      summary:
        'Derive Least Squares via QR (Rx̂ = Qᵀb), expose the κ(A)² Normal-Equations conditioning cliff on the Läuchli matrix, survey blocked LAPACK DGEQRF and Tall–Skinny QR (TSQR), and run QrLeastSquaresLab.',
      prerequisites: ['Section 3.2.1 (Modified Gram–Schmidt & Householder QR)'],
      terms: [
        'Least Squares',
        'Condition Number κ(A)',
        'Läuchli Matrix',
        'Tall–Skinny QR (TSQR)',
        'Tikhonov (Ridge) Regularization',
      ],
      slides: [
        {
          id: 'least-squares-normal-eq-vs-qr',
          title: 'Least Squares: Solving min ||Ax − b||₂ via Normal Equations vs. QR',
          subtitle: 'Why substituting A = QR turns AᵀA x̂ = Aᵀb into fast triangular back-substitution R x̂ = Qᵀb without ever squaring A',
          tag: 'Internals · Least Squares',
          fragments: 2,
          takeaway:
            'Substituting A = QR reduces the Normal Equations AᵀAx̂ = Aᵀb directly to R x̂ = Qᵀb (or Q̂ᵀb), solving min ||Ax − b||₂ without forming AᵀA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="From Normal Equations to Triangular QR Least Squares Solve"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Overdetermined Objective (m > n, b ∉ C(A))',
                    tex: '\\hat{x} = \\arg\\min_{x \\in \\mathbb{R}^n} \\|Ax - b\\|_2^2 \\iff \\nabla_x \\|Ax - b\\|_2^2 = 2A^T(A\\hat{x} - b) = 0',
                    note: 'Zero gradient matches the geometric normal condition: residual e = b − Ax̂ ∈ N(Aᵀ) = C(A)⊥.',
                  },
                  {
                    label: 'Orthogonal Decomposition via Full QR (Q = [Q̂ | Q⊥])',
                    tex: '\\|Ax - b\\|_2^2 = \\|Q^T(Ax - b)\\|_2^2 = \\|\\hat{R} x - \\hat{Q}^T b\\|_2^2 + \\|Q_\\perp^T b\\|_2^2',
                    note: 'Because Q is orthogonal, multiplying by Qᵀ preserves exact L₂ norm! The second term cannot depend on x.',
                  },
                  {
                    label: 'Minimum Residual & Triangular Back-Substitution',
                    tex: '\\hat{R} \\hat{x} = \\hat{Q}^T b \\quad \\text{with minimum residual } \\|A\\hat{x} - b\\|_2 = \\|Q_\\perp^T b\\|_2',
                    note: 'Solve R̂x̂ = Q̂ᵀb in O(n²) FLOPs by back-substitution—never invert R̂ or form AᵀA!',
                  },
                  {
                    label: 'Equivalence Check (Algebraic Only!)',
                    tex: 'A^T A \\hat{x} = R^T Q^T Q R \\hat{x} = R^T R \\hat{x} = R^T Q^T b \\implies R \\hat{x} = Q^T b',
                    note: 'On paper AᵀA and QR give the identical x̂; in float64, canceling Rᵀ BEFORE multiplying avoids squaring κ(A)!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Orthogonal Invariance of || · ||₂
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Step 2 above is the cleanest proof in numerical linear algebra: rotating the residual by{' '}
                      <MathFormula tex="Q^T" /> splits <MathFormula tex="\|Ax - b\|_2^2" /> into a zeroable{' '}
                      <MathFormula tex="n" />-dimensional part <MathFormula tex="\|\hat{R}x - \hat{Q}^T b\|_2^2" /> plus an
                      unavoidable orthogonal floor <MathFormula tex="\|Q_\perp^T b\|_2^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Speed vs. Stability Tradeoff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Cholesky on <MathFormula tex="A^T A" /> costs <MathFormula tex="\approx m n^2 + \frac{1}{3}n^3" />{' '}
                      FLOPs (~2× faster than Householder QR when <MathFormula tex="m \gg n" />), which is fine when{' '}
                      <MathFormula tex="\kappa(A) \lesssim 10^4" />—but catastrophic once{' '}
                      <MathFormula tex="\kappa(A)" /> climbs past <MathFormula tex="10^7" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step derivation above and focus on Step 2—it is the cleanest proof in numerical
                linear algebra. Multiplying the residual <MathFormula tex="Ax - b" /> by the orthogonal matrix{' '}
                <MathFormula tex="Q^T" /> rotates the coordinate frame without stretching any length, splitting the
                objective into a part we can drive to zero (<MathFormula tex="\hat{R}x = \hat{Q}^T b" />) plus an
                untouchable error floor (<MathFormula tex="\|Q_\perp^T b\|_2^2" />).
              </p>
              <p>
                In Machine Learning (ML), linear regression <MathFormula tex="\hat{w} = (X^T X)^{-1} X^T y" /> is
                almost always written in closed form using the Normal Equations because that notation looks compact on
                paper. Yet production libraries like <code>scipy.linalg.lstsq</code>, <code>np.linalg.lstsq</code>,
                and Julia&apos;s backslash <code>A \ b</code> NEVER form <MathFormula tex="X^T X" />—they default to
                Householder QR (or column-pivoted QR / Chapter 6’s pseudoinverse factorization when{' '}
                <MathFormula tex="A" /> may be rank-deficient) so they avoid squaring the condition number!
              </p>
            </>
          ),
          terms: ['Least Squares', 'Normal Equations'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Ch. 5.3: The Linear Least Squares Problem)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'kappa-squared-conditioning-cliff',
          title: 'The κ(A)² Conditioning Cliff: Normal Equations vs. QR on the Läuchli Matrix',
          subtitle: 'Why forming AᵀA squares the condition number κ₂(AᵀA) = κ₂(A)² and wipes out IEEE-754 Double Precision (float64) digits',
          tag: 'Internals · Conditioning Cliff',
          fragments: 3,
          takeaway:
            'Forming AᵀA squares the condition number κ₂(AᵀA) = κ₂(A)²: on the Läuchli matrix at δ = 10⁻⁹ (κ ≈ 1.7×10⁹), 1 + δ² rounds to 1.0 in float64 so Normal Equations collapses to singular while Householder QR keeps ~7 digits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Measured Relative Error ||x̂ − x_true||₂ / ||x_true||₂ on 4×3 Läuchli Matrix at δ = 10⁻⁷ (κ₂(A) ≈ 1.7×10⁷, Float64)"
                defaultScale="log"
                items={[
                  {
                    label: 'Householder QR (Rx̂ = Hₙ⋯H₁b)',
                    sublabel: 'Applies orthogonal reflectors directly; error ~ O(ε · κ) ≈ 5.8×10⁻¹⁰',
                    value: 5.83e-10,
                    displayValue: '5.83e-10 (~9.2 digits)',
                    tone: 'ok',
                  },
                  {
                    label: 'Normal Equations (Cholesky on AᵀA)',
                    sublabel: 'Squares κ(A) → κ(A)² ≈ 3×10¹⁴; 1 + 10⁻¹⁴ loses 14 of 16 digits',
                    value: 4.85e-3,
                    displayValue: '4.85e-3 (~2.3 digits)',
                    tone: 'danger',
                  },
                  {
                    label: 'Classical Gram–Schmidt (Qᵀb)',
                    sublabel: 'Q loses orthogonality (||QᵀQ − I|| ≈ 1.3×10⁻²); corrupts R & Qᵀb',
                    value: 1.32e-2,
                    displayValue: '1.32e-2 (~1.9 digits)',
                    tone: 'warn',
                  },
                  {
                    label: 'Naive MGS (separate Qᵀb)',
                    sublabel: 'Without augmenting [A | b], non-orthogonal Q still leaks ~3×10⁻² error',
                    value: 3.01e-2,
                    displayValue: '3.01e-2 (~1.5 digits)',
                    tone: 'purple',
                  },
                ]}
                footnote="Note: At δ = 10⁻⁹ (κ ≈ 1.7×10⁹), 1 + δ² = 1 + 10⁻¹⁸ === 1.0 in float64, making AᵀA identically singular while Householder QR still yields ~6.8×10⁻⁸ error!"
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Läuchli Matrix Anatomy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="A = \begin{bmatrix} 1 &amp; 1 &amp; 1 \\ \delta &amp; 0 &amp; 0 \\ 0 &amp; \delta &amp; 0 \\ 0 &amp; 0 &amp; \delta \end{bmatrix}" />,
                      <MathFormula tex="A^T A" /> has diagonal <MathFormula tex="1 + \delta^2" /> and off-diagonal{' '}
                      <MathFormula tex="1" />. For <MathFormula tex="\delta \le 10^{-8}" />,{' '}
                      <MathFormula tex="\delta^2 \le 10^{-16} &lt; \epsilon_{\text{mach}}" /> vanishes completely!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Backward Error Bounds (Trefethen–Bau)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Householder QR satisfies{' '}
                      <MathFormula tex="\frac{\|\hat{x}_{\text{QR}} - x\|}{\|x\|} \lesssim \epsilon \left(\kappa(A) + \frac{\|r\|}{\|A\|\|x\|}\kappa(A)^2\right)" />:
                      only the residual-amplified term scales with <MathFormula tex="\kappa^2" /> when fit residual{' '}
                      <MathFormula tex="r = b - Ax" /> is huge, whereas Normal Equations <em>always</em> pays{' '}
                      <MathFormula tex="\epsilon\,\kappa(A)^2" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Rule of Thumb for Float32 / BF16
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In GPU <code>float32</code> (<MathFormula tex="\epsilon \approx 1.2\times 10^{-7}" />), Normal
                      Equations hits complete collapse at <MathFormula tex="\kappa(A) \approx 3{,}000" />! Always
                      feature-standardize columns or use QR / Ridge regularization before solving.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the log-scale chart above: at <MathFormula tex="\delta = 10^{-7}" />, Householder QR delivers{' '}
                <MathFormula tex="5.83 \times 10^{-10}" /> relative error (over 9 accurate decimal digits), while
                Cholesky on the Normal Equations has already plunged to <MathFormula tex="4.85 \times 10^{-3}" /> (~2
                digits left!). Why? IEEE-754 <code>float64</code> stores only 53 bits of significand (~15–16 decimal
                digits), so once <MathFormula tex="\delta = 10^{-9}" />, computing <MathFormula tex="1 + \delta^2 = 1 + 10^{-18}" />{' '}
                drops the <MathFormula tex="\delta^2" /> term off the bottom of the mantissa and rounds identically to{' '}
                <MathFormula tex="1.0" />!
              </p>
              <ul>
                <li>
                  For <strong>consistent or small-residual</strong> Least Squares (<MathFormula tex="\|b - Ax\|_2 \approx 0" />),
                  Trefethen &amp; Bau (Theorem 19.1) show Householder QR achieves{' '}
                  <MathFormula tex="\mathcal{O}(\epsilon_{\text{mach}}\,\kappa(A))" /> accuracy—twice as many accurate
                  digits as Normal Equations (<MathFormula tex="\mathcal{O}(\epsilon_{\text{mach}}\,\kappa(A)^2)" />)!
                </li>
                <li>
                  Even when <MathFormula tex="\|b - Ax\|_2" /> is moderate (as in the Läuchli test in{' '}
                  <code>QrLeastSquaresLab</code>), Householder QR never suffers the catastrophic{' '}
                  <MathFormula tex="1 + \delta^2 \to 1" /> precision wipeout inside <MathFormula tex="A^T A" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Condition Number κ(A)', 'Läuchli Matrix'],
          references: [
            {
              label: 'Jordan-Elimination und Ausgleichung nach kleinsten Quadraten (Läuchli Matrix)',
              authors: 'Läuchli, P.',
              venue: 'Numerische Mathematik, 3, pp. 226–240',
              year: 1961,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 19: Stability of Least Squares)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'sota-blocked-lapack-tsqr-ridge',
          title: 'State of the Art: Blocked LAPACK QR, Tall–Skinny QR (TSQR) & Ridge QR',
          subtitle: 'How production CPUs, Graphics Processing Units (GPUs), and distributed ML trainers run QR at peak FLOP/s without forming AᵀA',
          tag: 'SOTA · High-Performance Linear Algebra',
          fragments: 3,
          takeaway:
            'Production solvers pack Householder vectors into BLAS-3 WY blocks (LAPACK DGEQRF), reduce distributed tall-skinny matrices via tree-based TSQR, and solve Ridge regression via stacked QR.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Blocked Householder (LAPACK DGEQRF)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Applying single reflectors <MathFormula tex="I - 2u_k u_k^T" /> is memory-bandwidth bound (BLAS-2).
                    Schreiber &amp; Van Loan (1989) compacted <MathFormula tex="b" /> reflectors into{' '}
                    <MathFormula tex="Q_{\text{blk}} = I - V T V^T" /> (<strong>Compact WY</strong>), turning trailing
                    matrix updates into cache-resident BLAS-3 matrix multiplies (<code>DGEMM</code>) inside Linear
                    Algebra Package (LAPACK)!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Communication-Avoiding Tall–Skinny QR (TSQR)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When <MathFormula tex="m \gg n" /> (millions of rows across <MathFormula tex="P" /> GPUs or nodes),{' '}
                    <strong>TSQR</strong> (Demmel et al., 2012) factors local shards{' '}
                    <MathFormula tex="A_i = Q_i R_i" /> independently, then stacks and QR-factors pairs of tiny{' '}
                    <MathFormula tex="n \times n" /> triangles <MathFormula tex="[R_1; R_2]" /> in a{' '}
                    <MathFormula tex="\log_2 P" /> reduction tree—zero <MathFormula tex="A^T A" /> squaring!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Tikhonov / Ridge Regression via Stacked QR
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Minimizing <MathFormula tex="\|Ax - b\|_2^2 + \lambda \|x\|_2^2" /> is algebraically identical to
                    solving <MathFormula tex="\min_x \left\| \begin{bmatrix} A \\ \sqrt{\lambda} I_n \end{bmatrix} x - \begin{bmatrix} b \\ 0 \end{bmatrix} \right\|_2^2" />!
                    Running QR on this stacked <MathFormula tex="(m+n)\times n" /> matrix avoids the{' '}
                    <MathFormula tex="\kappa(A)^2" /> precision loss of <MathFormula tex="(A^T A + \lambda I)^{-1} A^T b" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how TSQR directly generalizes the block-orthogonality trick: if{' '}
                <MathFormula tex="A = \begin{bmatrix} A_1 \\ A_2 \end{bmatrix}" /> with <MathFormula tex="A_1 = Q_1 R_1" />{' '}
                and <MathFormula tex="A_2 = Q_2 R_2" />, then{' '}
                <MathFormula tex="A = \begin{bmatrix} Q_1 &amp; 0 \\ 0 &amp; Q_2 \end{bmatrix} \begin{bmatrix} R_1 \\ R_2 \end{bmatrix}" />.
                Factoring <MathFormula tex="\begin{bmatrix} R_1 \\ R_2 \end{bmatrix} = Q_{12} R" /> gives the exact global{' '}
                <MathFormula tex="R" /> with a block-diagonal orthogonal pre-multiplier!
              </p>
              <Callout kind="production" title="Column-Pivoted QR (DGEQP3) &amp; Randomized QR (RandNLA)">
                When <MathFormula tex="A" /> may be rank-deficient, LAPACK <code>xGEQP3</code> swaps the largest
                remaining residual column to the front at each step (<MathFormula tex="AP = QR" />), revealing numerical
                rank cleanly. For massive matrices, randomized sketching (<MathFormula tex="Y = A\Omega" /> followed by QR
                on <MathFormula tex="Y" />) builds an approximate orthonormal basis for <MathFormula tex="\mathcal{C}(A)" />{' '}
                in a single pass over <MathFormula tex="A" /> (Halko–Martinsson–Tropp 2011).
              </Callout>
            </>
          ),
          terms: ['Tall–Skinny QR (TSQR)', 'Tikhonov (Ridge) Regularization'],
          references: [
            {
              label: 'A Storage-Efficient WY Representation for Products of Householder Transformations',
              authors: 'Schreiber, R., & Van Loan, C.',
              venue: 'SIAM Journal on Scientific and Statistical Computing, 10(1), pp. 53–57',
              year: 1989,
            },
            {
              label: 'Communication-Optimal Parallel and Sequential QR and LU Factorizations (TSQR)',
              authors: 'Demmel, J., Grigori, L., Hoemmen, M., & Langou, J.',
              venue: 'SIAM Journal on Scientific Computing, 34(1), pp. A206–A239',
              year: 2012,
            },
            {
              label: 'Finding Structure with Randomness: Probabilistic Algorithms for Constructing Approximate Matrix Decompositions',
              authors: 'Halko, N., Martinsson, P. G., & Tropp, J. A.',
              venue: 'SIAM Review, 53(2), pp. 217–288',
              year: 2011,
            },
          ],
        },
        {
          id: 'qr-least-squares-lab',
          title: 'Interactive Lab: Gram–Schmidt Orthogonality & Normal-Equations vs. QR Conditioning',
          subtitle: 'Run Predict–Observe–Explain (POE) at Step 0 with live IEEE-754 Double Precision (float64) solvers across four Läuchli conditioning regimes',
          tag: 'Interactive Lab · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Live float64 execution confirms CGS loses orthogonality at O(ε κ²), Normal Equations collapses once δ² < ε_mach, and Householder QR preserves accuracy across every regime.',
          visual: <QrLeastSquaresLab />,
          notes: (
            <>
              <p>
                Every number displayed in <code>QrLeastSquaresLab</code> is computed live in your browser&apos;s IEEE-754{' '}
                <code>float64</code> arithmetic (no canned approximations!). Step through all four presets from Step 0:
              </p>
              <ol>
                <li>
                  <strong><MathFormula tex="\delta = 1" />:</strong> Well-conditioned baseline; all four methods recover{' '}
                  <MathFormula tex="\hat{x} = [1, 2, 3]^T" /> to <MathFormula tex="\sim 10^{-16}" />.
                </li>
                <li>
                  <strong><MathFormula tex="\delta = 10^{-4}" />:</strong> Normal Equations drops to ~8 digits while
                  Householder QR retains ~12 digits.
                </li>
                <li>
                  <strong><MathFormula tex="\delta = 10^{-7}" />:</strong> CGS orthogonality fails (
                  <MathFormula tex="\|Q^T Q - I\|_{\max} \approx 1.3\times 10^{-2}" />), Normal Equations keeps only ~2
                  digits, and Householder QR stays accurate to ~9–10 digits!
                </li>
                <li>
                  <strong><MathFormula tex="\delta = 10^{-9}" />:</strong> <MathFormula tex="1 + \delta^2" /> rounds
                  identically to <MathFormula tex="1.0" /> in <code>float64</code>, crashing Normal Equations as
                  singular while Householder QR still recovers ~7 accurate digits.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Läuchli Matrix',
            'Condition Number κ(A)',
          ],
        },
        {
          id: 'check-normal-eq-vs-qr-cliff',
          title: 'Diagnostic Check: The κ(A)² Conditioning Cliff in Double Precision',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Because IEEE-754 float64 has ε_mach ≈ 2.2 × 10⁻¹⁶, forming AᵀA fails completely once κ₂(A) ≳ 10⁸ (where κ₂(A)² ≳ 1/ε_mach), whereas Householder QR still retains ~8 digits.',
          visual: (
            <CheckQuestion
              scenario="You must fit an overdetermined linear model Ax ≈ b where A ∈ ℝ^{1000×5} has condition number κ₂(A) = 10⁹ in IEEE-754 float64 (ε_mach ≈ 2.2 × 10⁻¹⁶), and the true residual ||b − Ax̂||₂ is tiny (10⁻¹⁰)."
              prompt="What happens if you solve the Normal Equations AᵀA x̂ = Aᵀb via Cholesky compared to solving via Householder QR (R x̂ = Qᵀb)?"
              options={[
                {
                  id: 'a',
                  label: 'Normal Equations is both 2× faster and more accurate because AᵀA is symmetric positive definite',
                  detail: 'Symmetry eliminates rounding noise and doubles precision.',
                },
                {
                  id: 'b',
                  label: 'Both methods lose 9 digits identically because κ₂(A) = 10⁹ limits any float64 algorithm',
                  detail: 'Conditioning depends only on A, not on whether AᵀA is formed.',
                },
                {
                  id: 'c',
                  label: 'Householder QR crashes because R is singular, whereas Cholesky stabilizes AᵀA',
                  detail: 'Triangular R loses small orthogonal directions faster than AᵀA.',
                },
                {
                  id: 'd',
                  label: 'Normal Equations fails completely (κ² = 10¹⁸ > 1/ε_mach wipes out all 16 digits), while Householder QR retains ~7 digits',
                  detail: 'Forming AᵀA squares κ(A) to 10¹⁸, exceeding float64 precision; QR avoids squaring κ(A).',
                },
              ]}
              correctId="d"
              explanation="Forming AᵀA squares the condition number: κ₂(AᵀA) = κ₂(A)² = (10⁹)² = 10¹⁸, which exceeds 1/ε_mach ≈ 4.5 × 10¹⁵! Small column components of order 10⁻⁹ are squared to 10⁻¹⁸ and vanish below float64 rounding noise when added to 1.0, causing Cholesky on AᵀA to fail or output garbage. Householder QR avoids forming AᵀA and keeps relative error near ε_mach · κ₂(A) ≈ 2×10⁻⁷ (~7 accurate digits)."
            />
          ),
          notes: (
            <>
              <p>
                Plug the numbers into the conditioning cliff rule so the failure mode sticks: in IEEE-754{' '}
                <code>float64</code>, <MathFormula tex="\epsilon_{\text{mach}} \approx 2.2 \times 10^{-16}" /> gives
                about 15–16 decimal digits of precision.
              </p>
              <ul>
                <li>
                  <strong>Why Option D wins:</strong> Forming <MathFormula tex="A^T A" /> squares the condition number
                  to <MathFormula tex="(10^9)^2 = 10^{18} &gt; 1/\epsilon_{\text{mach}} \approx 4.5 \times 10^{15}" />,
                  erasing all 16 digits of <code>float64</code> precision. Householder QR avoids squaring{' '}
                  <MathFormula tex="\kappa(A)" /> and keeps relative error near{' '}
                  <MathFormula tex="\epsilon_{\text{mach}}\,\kappa_2(A) \approx 2 \times 10^{-7}" /> (~7 digits).
                </li>
                <li>
                  <strong>Interview invariant:</strong> Cholesky on <MathFormula tex="A^T A" /> costs half the FLOPs of
                  QR at the price of squaring <MathFormula tex="\kappa(A) \to \kappa(A)^2" />. Whenever conditioning is
                  uncertain—or in <code>float32</code>/<code>bf16</code>—prefer Householder QR or Chapter 6’s SVD!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
