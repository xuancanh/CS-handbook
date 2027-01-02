import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function HouseholderGeometrySvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Householder reflection geometry mirroring vector x across hyperplane perpendicular to v onto the e1 axis"
    >
      <defs>
        <marker id="hhBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="hhGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ok)" />
        </marker>
        <marker id="hhPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Axes */}
      <line x1="80" y1="128" x2="500" y2="128" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="210" y1="185" x2="210" y2="20" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="506" y="132" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">e₁ axis</text>

      {/* Reflection mirror hyperplane */}
      <line x1="125" y1="180" x2="315" y2="25" stroke="var(--purple)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="322" y="34" fontSize="11" fontWeight="700" fill="var(--purple)">Mirror hyperplane (⊥ to v)</text>

      {/* Vector x */}
      <line x1="210" y1="128" x2="325" y2="52" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#hhBlue)" />
      <text x="333" y="54" fontSize="12.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">x</text>

      {/* Reflected vector Hx = -sign(x1)*||x||*e1 */}
      <line x1="210" y1="128" x2="96" y2="128" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#hhGreen)" />
      <text x="90" y="114" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Hx = −sign(x₁)‖x‖e₁</text>

      {/* Difference vector v = x - Hx */}
      <line x1="96" y1="128" x2="323" y2="53" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#hhPurple)" />
      <text x="200" y="80" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">v = x + sign(x₁)‖x‖e₁</text>

      {/* Explanation box */}
      <rect x="448" y="36" width="268" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="462" y="56" fontSize="11" fontWeight="700" fill="var(--text)">Why choose sign(x₁)?</text>
      <text x="462" y="74" fontSize="10.2" fill="var(--text-secondary)">Adding +sign(x₁)‖x‖e₁ ensures x₁ and</text>
      <text x="462" y="89" fontSize="10.2" fill="var(--text-secondary)">the shift have the SAME sign — zero</text>
      <text x="462" y="103" fontSize="10.2" fill="var(--text-secondary)">catastrophic cancellation in v₁!</text>

      <rect x="448" y="120" width="268" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="462" y="140" fontSize="11" fontWeight="700" fill="var(--ok)">Exact Isometry</text>
      <text x="462" y="157" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">H = I − 2(vvᵀ)/(vᵀv)</text>
      <text x="462" y="171" fontSize="10" fill="var(--text-muted)">HᵀH = I, H = Hᵀ, κ₂(H) = 1 always!</text>
    </svg>
  );
}

export const luQrCholeskyStabilityTopic: Topic = {
  id: 'lu-qr-cholesky-stability',
  number: '3.1',
  title: 'LU Pivot Growth, Cholesky & Householder QR Stability',
  summary:
    'Analyze Gaussian elimination growth factor bounds vs. Wilkinson/Wright pathologies, see why SPD Cholesky needs zero pivoting, and derive sign-safe Householder QR.',
  status: 'ready',
  sections: [
    {
      id: 'lu-growth-factor',
      number: '3.1.1',
      title: 'Backward Stability of Gaussian Elimination & Growth Factor Bounds',
      depth: 'concept',
      summary:
        'Why unpivoted LU explodes on tiny pivots, how partial pivoting bounds multipliers |L_ij| ≤ 1, and when Wilkinson/Wright matrices still trigger exponential growth.',
      terms: ['GEPP', 'GECP', 'growth factor', 'Wilkinson matrix', 'Wright pathology', 'rook pivoting'],
      slides: [
        {
          id: 'num-3-1-1-primer',
          title: 'Why Gaussian Elimination Needs Pivoting',
          subtitle: 'One tiny pivot turns a well-conditioned 2×2 matrix into total floating-point garbage.',
          tag: 'Primer',
          takeaway: 'GEPP backward error is O(ρ · u), where growth factor ρ = max|U_ij| / max|A_ij|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Motivating Disaster (FP64, ε = 10⁻²⁰)</div>
                <MathFormula display tex={String.raw`\begin{bmatrix} \varepsilon & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \quad (\text{exact: } x \approx [1, 1]^\top,\;\; \kappa_2 \approx 2.6\text{!})`} />
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  Without pivoting, row multiplier <span className="mono">m = 1/ε = 10²⁰</span>. Row 2 becomes{' '}
                  <span className="mono">1 − 10²⁰ ≈ −10²⁰</span> (wiping out the <span className="mono">1</span>!).
                  Back-substitution outputs <span className="mono">x₂ = 1</span> and <span className="mono">x₁ = 0</span> —{' '}
                  <strong>100% wrong</strong> even though <span className="mono">κ₂ = 2.6</span>!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Partial Pivoting (GEPP)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Scan only column <span className="mono">k</span> below the diagonal for the largest entry; swap rows.
                    Guarantees all multipliers <span className="mono">|L_ij| ≤ 1</span>. Cost: <span className="mono">O(n²)</span> comparisons.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Complete (GECP) &amp; Rook Pivoting</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <strong>GECP</strong> searches the whole trailing submatrix (<span className="mono">O(n³)</span> checks).{' '}
                    <strong>Rook pivoting</strong> alternates row/col scans until a pivot dominates both its row and column (rarely &gt;1.5× GEPP cost).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice that the matrix above is <em>fantastically well-conditioned</em> (<span className="mono">κ₂ ≈ 2.6</span>)!
                The error was 100% the <strong>algorithm’s fault</strong>, not the problem’s. Swapping rows 1 and 2 fixes
                everything immediately: multiplier becomes <span className="mono">m = ε = 10⁻²⁰</span> and back-substitution
                returns <span className="mono">[1.0, 1.0]</span> to all 16 digits.
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-1-1-bound',
          title: 'Higham’s Backward Error Bound & Growth Factor Pathologies',
          subtitle: 'Even with partial pivoting, worst-case ρ can reach 2ⁿ⁻¹ — why does LAPACK still use GEPP?',
          tag: 'Theory & Pathology',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MathFormula display tex={String.raw`(A + \Delta A)\hat{x} = b, \qquad \frac{\|\Delta A\|_\infty}{\|A\|_\infty} \le c_n \cdot \rho \cdot u, \qquad \rho := \frac{\max_{i,j,k} |a^{(k)}_{ij}|}{\max_{i,j} |a_{ij}|}`} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Wilkinson’s Matrix (ρ = 2ⁿ⁻¹)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem' }}>
                    Lower triangle = <span className="mono">−1</span>, diagonal = <span className="mono">1</span>, last
                    column = <span className="mono">1</span>. Every pivot already equals <span className="mono">1</span>,
                    so GEPP performs <strong>zero row swaps</strong> and doubles the last column every step! For{' '}
                    <span className="mono">n = 60</span>, <span className="mono">ρ = 2⁵⁹ ≈ 5.8×10¹⁷ &gt; u⁻¹</span>:
                    complete loss of accuracy in FP64!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Wright’s Pathology (1993)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem' }}>
                    Margaret Wright showed exponential growth is <strong>not</strong> merely a contrived textbook curiosity:
                    it arises naturally in <strong>real two-point boundary-value ODE shooting / collocation matrices</strong>{' '}
                    with GEPP. Switch to QR or rook pivoting if growth monitoring flags large <span className="mono">|U|/|A|</span>!
                  </p>
                </div>
              </div>
              <CheckQuestion
                prompt="Why does LAPACK's default dense solver dgesv still use partial pivoting (GEPP) instead of complete pivoting (GECP) despite Wilkinson's 2^(n-1) worst-case bound?"
                options={[
                  { id: 'a', label: 'GECP has a worse theoretical growth bound than GEPP.' },
                  { id: 'b', label: 'GECP cannot solve nonsymmetric linear systems.' },
                  { id: 'c', label: 'Partial pivoting guarantees ρ ≤ 1 for every invertible matrix.' },
                  { id: 'd', label: 'GEPP achieves ρ ≈ O(n^(1/2) or O(1)) on virtually all real-world and random matrices while preserving O(n²) pivot search and fast BLAS-3 cache locality.' },
                ]}
                correctId="d"
                explanation="While GECP keeps growth bounded sub-exponentially (O(n^(1/2 + ln n / 4))), scanning the full trailing matrix destroys memory locality and prevents BLAS-3 blocking. Trefethen & Schreiber (1990) showed GEPP average growth is tiny (≪ n), and production code can easily check ρ afterwards."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Practical safeguard:</strong> in high-stakes solvers, after running <span className="mono">dgetrf</span>{' '}
                (GEPP), simply check <span className="mono">max(|U|) / max(|A|)</span> and the residual{' '}
                <span className="mono">η</span>. If <span className="mono">ρ</span> looks huge, fall back to Householder
                QR or rook pivoting — best of both worlds!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'cholesky-householder-qr',
      number: '3.1.2',
      title: 'Cholesky Stability & Householder QR vs. Gram–Schmidt',
      depth: 'mechanism',
      summary:
        'See why SPD Cholesky is unconditionally stable without pivoting, derive the sign-safe Householder reflector, and compare orthogonality loss across CGS, MGS, and Householder.',
      terms: ['Cholesky', 'SPD', 'Householder reflector', 'Classical Gram-Schmidt', 'Modified Gram-Schmidt'],
      slides: [
        {
          id: 'num-3-1-2-cholesky',
          title: 'Cholesky Factorization (A = LLᵀ): Half the Cost, Zero Pivoting',
          subtitle: 'Symmetric positive-definite (SPD) structure forces diagonal energy to shrink monotonically.',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MathFormula display tex={String.raw`A = L L^\top \quad (A = A^\top \succ 0) \implies \|L\|_F^2 = \operatorname{tr}(L L^\top) = \operatorname{tr}(A) = \sum_{i=1}^n a_{ii}`} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why Zero Growth Happens</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    Every entry satisfies <span className="mono">ℓ_ij² ≤ a_ii</span>. Nothing can grow past the initial
                    matrix diagonals! Growth factor is strictly <strong>ρ = 1</strong>, and Cholesky runs in{' '}
                    <strong>⅓ n³ FLOPs</strong> (half the cost of LU’s ⅔ n³) with zero row swaps.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Free SPD Detector</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    Cholesky takes square roots <span className="mono">√(a_kk − Σℓ_kj²)</span>. It succeeds in exact
                    arithmetic <em>if and only if</em> <span className="mono">A</span> is strictly SPD! In FP64, tiny
                    negative pivots like <span className="mono">−10⁻¹⁶</span> signal near-semidefiniteness (add jitter{' '}
                    <span className="mono">λI</span> in Gaussian Processes).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Whenever your matrix is symmetric positive definite (covariance matrices, Gaussian process kernels,
                normal equations, finite-element stiffness matrices), <strong>Cholesky (<span className="mono">dpotrf</span>)</strong>{' '}
                is your fastest and cleanest factorization. Just watch out: if you <em>formed</em>{' '}
                <span className="mono">AᵀA</span> explicitly for least squares, you squared the condition number{' '}
                <span className="mono">κ(AᵀA) = κ(A)²</span>! For least squares, prefer <strong>Householder QR</strong>.
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-1-2-hh-geom',
          title: 'Householder Reflection Geometry & Sign-Safe Formula',
          subtitle: 'Mirror any column vector onto the e₁ axis using an exact orthogonal matrix H with κ₂(H) = 1.',
          tag: 'Diagram',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HouseholderGeometrySvg />
              <div className="panel-box">
                <div className="panel-box-title">3-Vector Worked Check: Reflect x = [3, 4, 0]ᵀ</div>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>
                  <span className="mono">‖x‖ = 5</span>, <span className="mono">sign(x₁) = +1</span> → choose{' '}
                  <span className="mono">v = x + 5 e₁ = [8, 4, 0]ᵀ</span> (note: 3+5=8, no cancellation!).{' '}
                  <span className="mono">vᵀv = 80</span>, <span className="mono">β = 2/80 = 1/40</span>,{' '}
                  <span className="mono">vᵀx = 24+16 = 40</span>. Then{' '}
                  <span className="mono">Hx = x − (1/40)(40)v = [3,4,0] − [8,4,0] = [−5, 0, 0]ᵀ</span>!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice we <strong>never form the n×n matrix H explicitly</strong>! Applying{' '}
                <span className="mono">H = I − β vvᵀ</span> to a matrix <span className="mono">A</span> is just a
                rank-1 update <span className="mono">A ← A − v (β vᵀ A)</span>, costing <span className="mono">O(mn)</span>{' '}
                instead of <span className="mono">O(m²n)</span>.
              </p>
              <p>
                Check the sign rule carefully: choosing <span className="mono">v₁ = x₁ + sign(x₁)‖x‖</span> avoids
                subtracting two nearly equal numbers when <span className="mono">x</span> is already nearly aligned with{' '}
                <span className="mono">e₁</span> (for example <span className="mono">x = [1, 10⁻⁹]ᵀ</span>).
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-1-2-code',
          title: 'Sign-Safe Householder QR vs. Gram–Schmidt Orthogonality Loss',
          subtitle: 'Why Householder QR keeps ‖QᵀQ − I‖ ≈ u even on brutally ill-conditioned matrices.',
          tag: 'Code Walkthrough',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Sign-Safe Householder QR (in-place R, implicit reflectors)"
                filename="householder_qr.py"
                language="python"
                code={`import numpy as np

def householder_qr(A):
    m, n = A.shape
    R = A.astype(np.float64).copy()
    vs, betas = [], []
    for k in range(min(m, n)):
        x = R[k:, k]
        sigma = np.linalg.norm(x)
        if sigma == 0.0:
            vs.append(np.zeros_like(x)); betas.append(0.0); continue
        v = x.copy()
        # Sign choice prevents cancellation when x ~ +||x|| e1
        v[0] += sigma if x[0] >= 0 else -sigma
        beta = 2.0 / np.dot(v, v)
        # Apply H_k to trailing submatrix R[k:, k:] without forming H_k!
        R[k:, k:] -= beta * np.outer(v, v @ R[k:, k:])
        vs.append(v); betas.append(beta)
    return R, vs, betas`}
                steps={[
                  {
                    title: 'Sign-safe reflector vector v',
                    lines: [12, 13, 14, 15],
                    explanation: 'Always add +sigma when x[0] >= 0 and subtract sigma when x[0] < 0 so |v[0]| = |x[0]| + ||x|| ≥ ||x|| — never near zero!',
                  },
                  {
                    title: 'Rank-1 update applies H implicitly',
                    lines: [17],
                    explanation: 'One matrix-vector product (v @ R) and one outer product update zeros out the entire subdiagonal column in O(mn) time with unconditional backward stability.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Orthogonality Error Bounds (Higham Ch. 19)">
                  <strong>CGS:</strong> <span className="mono">‖QᵀQ − I‖ ≈ O(κ(A)² u)</span> ·{' '}
                  <strong>MGS:</strong> <span className="mono">‖QᵀQ − I‖ ≈ O(κ(A) u)</span> ·{' '}
                  <strong>Householder QR:</strong> <span className="mono">‖QᵀQ − I‖ ≈ O(u)</span> (completely independent of <span className="mono">κ(A)</span>!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Classic interview question:</strong> "Why does Modified Gram–Schmidt still beat Classical
                Gram–Schmidt, yet lose to Householder QR?" Because MGS projects out each new basis vector{' '}
                <em>immediately</em> before computing the next inner product, reducing loss from{' '}
                <span className="mono">κ²u</span> to <span className="mono">κu</span> — whereas Householder applies a
                product of true orthogonal reflections, locking orthogonality near <span className="mono">10⁻¹⁶</span>{' '}
                no matter how ill-conditioned <span className="mono">A</span> is!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
