import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PivotGrowthHouseholderLab } from './labs/PivotGrowthHouseholderLab';

function TsqrTreeSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Communication-avoiding Tall-Skinny QR (TSQR) binary reduction tree across 4 worker nodes"
    >
      <defs>
        <marker id="tsArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Level 0: 4 row blocks */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={30 + i * 176} y="16" width="142" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={101 + i * 176} y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
            Node {i}: block A_{i}
          </text>
          <text x={101 + i * 176} y="50" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            A_{i} = Q_{i} R_{i} (local)
          </text>
        </g>
      ))}

      {/* Arrows L0 -> L1 */}
      <line x1="101" y1="60" x2="165" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />
      <line x1="277" y1="60" x2="213" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />
      <line x1="453" y1="60" x2="517" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />
      <line x1="629" y1="60" x2="565" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />

      {/* Level 1: pairwise small R stacks */}
      <rect x="108" y="90" width="162" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="189" y="108" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">Stack [R₀; R₁] (2n×n)</text>
      <text x="189" y="123" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ Q_01, R_01</text>

      <rect x="460" y="90" width="162" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="541" y="108" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">Stack [R₂; R₃] (2n×n)</text>
      <text x="541" y="123" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ Q_23, R_23</text>

      {/* Arrows L1 -> L2 */}
      <line x1="189" y1="132" x2="328" y2="152" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />
      <line x1="541" y1="132" x2="412" y2="152" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsArrow)" />

      {/* Level 2: final R */}
      <rect x="275" y="150" width="190" height="42" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="370" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Final [R_01; R_23] → R</text>
      <text x="370" y="183" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Only O(log P) network rounds!</text>
    </svg>
  );
}

export const svdTsqrBlas3Topic: Topic = {
  id: 'svd-tsqr-blas3',
  number: '3.2',
  title: 'Golub–Kahan SVD, syevd, TSQR & BLAS-3 Panel Blocking',
  summary:
    'Compute singular values without squaring κ(A), understand divide-and-conquer syevd/gesdd, eliminate communication bottlenecks with TSQR, and unlock GPU/CPU FLOPs with compact WY BLAS-3 blocking.',
  status: 'ready',
  sections: [
    {
      id: 'golub-kahan-svd-syevd',
      number: '3.2.1',
      title: 'Golub–Kahan Bidiagonal SVD & Divide-and-Conquer syevd',
      depth: 'mechanism',
      summary:
        'Two-phase backward-stable SVD (bidiagonalization + implicit QR/secular equation), Givens rotations, and why AᵀA destroys tiny singular values.',
      terms: ['Golub-Kahan SVD', 'bidiagonalization', 'Givens rotation', 'syevd', 'gesdd', 'gesvd'],
      slides: [
        {
          id: 'num-3-2-1-primer',
          title: 'Why You Must NEVER Compute SVD via Eigenvalues of AᵀA',
          subtitle: 'Squaring the condition number silently erases every singular value below √u · σ_max.',
          tag: 'Motivation',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Naive Normal Equations AᵀA</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    Suppose <span className="mono">σ₁ = 1</span> and <span className="mono">σ₂ = 10⁻⁸</span> in FP64.
                    In <span className="mono">AᵀA</span>, eigenvalues are <span className="mono">1</span> and{' '}
                    <span className="mono">10⁻¹⁶</span> — <strong>completely buried</strong> in FP64 rounding noise!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Golub–Kahan Two-Phase SVD</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    <strong>Phase 1 (finite):</strong> Householder reflections from left &amp; right reduce{' '}
                    <span className="mono">A = U₁ B V₁ᵀ</span> where <span className="mono">B</span> is bidiagonal.<br />
                    <strong>Phase 2 (iterative):</strong> Implicit shifted QR / divide-and-conquer finds SVD of{' '}
                    <span className="mono">B</span> directly, keeping <strong>σ₂ = 10⁻⁸</strong> to full precision!
                  </p>
                </div>
              </div>
              <MathFormula display tex={String.raw`A = U_1 B V_1^\top, \quad B = \begin{bmatrix} d_1 & f_1 & & \\ & d_2 & f_2 & \\ & & \ddots & f_{n-1} \\ & & & d_n \end{bmatrix} \;\xrightarrow{\text{gesvd / gesdd}}\; B = U_2 \Sigma V_2^\top`} />
            </div>
          ),
          notes: (
            <div>
              <p>
                Every production SVD routine (<span className="mono">dgesvd</span>, <span className="mono">dgesdd</span>,{' '}
                <span className="mono">cusolverDnDgesvd</span>) works directly on <span className="mono">A</span> without
                ever forming <span className="mono">AᵀA</span>. Phase 1 costs <span className="mono">O(mn²)</span> (the
                vast majority of runtime), while Phase 2 on the tiny bidiagonal matrix <span className="mono">B</span>{' '}
                uses Givens rotations to chase off-diagonal bulges down to zero (Golub–Kahan–Reinsch QR iteration) —
                achieving cubic convergence!
              </p>
              <p>
                For symmetric eigendecomposition (<span className="mono">syevd</span>) and divide-and-conquer SVD
                (<span className="mono">gesdd</span>), Cuppen’s algorithm splits the tridiagonal/bidiagonal matrix in half,
                solves the two subproblems recursively, and merges them via the <strong>secular equation</strong>{' '}
                <span className="mono">1 + ρ Σ w_i² / (d_i − λ) = 0</span>. Because merging uses fast matrix-matrix
                products (BLAS-3), <strong>syevd / gesdd is 5–10× faster than QR iteration (<span className="mono">syev / gesvd</span>)</strong>{' '}
                on large matrices (watch memory: D&amp;C allocates extra <span className="mono">O(n²)</span> workspace!).
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-2-1-givens',
          title: 'Worked Example: Zeroing One Subdiagonal Entry with a Givens Rotation',
          subtitle: 'The surgical 2×2 orthogonal tool inside QR bulge-chasing and streaming updates.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Annihilating b = 4 beneath a = 3 using Givens rotation G(c, s)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target Rotation Matrix G',
                  tex: String.raw`G = \begin{bmatrix} c & s \\ -s & c \end{bmatrix}, \quad c^2 + s^2 = 1 \implies \begin{bmatrix} c & s \\ -s & c \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} r \\ 0 \end{bmatrix}`,
                  note: 'A Givens rotation only touches TWO rows — ideal for sparse or bidiagonal matrices!',
                },
                {
                  label: 'Overflow-Safe Computation of (c, s, r)',
                  tex: String.raw`a = 3,\; b = 4 \implies r = \operatorname{hypot}(3, 4) = 5,\quad c = \frac{3}{5} = 0.6,\quad s = \frac{4}{5} = 0.8`,
                  note: 'Using hypot(a, b) prevents squaring overflow when a or b is near 10²⁰⁰.',
                },
                {
                  label: 'Verify Zeroing & Length Preservation',
                  tex: String.raw`\begin{bmatrix} 0.6 & 0.8 \\ -0.8 & 0.6 \end{bmatrix}\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 1.8 + 3.2 \\ -2.4 + 2.4 \end{bmatrix} = \begin{bmatrix} 5 \\ 0 \end{bmatrix}`,
                  note: 'Subdiagonal entry b = 4 is eliminated cleanly and Euclidean norm 5 is strictly preserved.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the contrast: <strong>Householder reflections</strong> zero an entire column at once (best for
                dense matrices), while <strong>Givens rotations</strong> zero one single entry at a time (best for chasing
                bulges inside bidiagonal SVD, updating QR factorizations when a new row arrives, and sparse matrices).
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-2-1-lab',
          title: 'Interactive Lab: Wilkinson Pivot Growth & QR Orthogonality Arena',
          subtitle: 'Experiment with exponential LU growth ρ = 2ⁿ⁻¹ and watch CGS/MGS lose orthogonality on the Läuchli matrix.',
          tag: 'Interactive Lab',
          visual: <PivotGrowthHouseholderLab />,
          notes: (
            <div>
              <p>
                Try both modes:
              </p>
              <ol>
                <li>
                  In <strong>Pivot Growth ρ</strong>, slide <span className="mono">n</span> up to <span className="mono">16</span>{' '}
                  on the Wilkinson matrix: Partial Pivoting yields <span className="mono">ρ = 32,768</span> (exact{' '}
                  <span className="mono">2¹⁵</span>), while Complete Pivoting holds <span className="mono">ρ</span> tiny!
                </li>
                <li>
                  In <strong>CGS vs. MGS vs. Householder</strong>, slide <span className="mono">ε → 10⁻⁸</span> (
                  <span className="mono">κ₂ ≈ 10⁸</span>) and watch CGS lose 100% orthogonality while Householder stays
                  glued at machine precision <span className="mono">~10⁻¹⁶</span>.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'tsqr-blas3-blocking',
      number: '3.2.2',
      title: 'Communication-Avoiding TSQR & LAPACK / cuSOLVER BLAS-3 Blocking',
      depth: 'sota',
      summary:
        'Why modern dense linear algebra optimizes bytes moved rather than FLOPs — binary reduction TSQR and compact WY panel blocking.',
      terms: ['TSQR', 'communication-avoiding', 'compact WY', 'BLAS-3', 'panel blocking', 'roofline'],
      slides: [
        {
          id: 'num-3-2-2-tsqr',
          title: 'Communication-Avoiding Tall-Skinny QR (TSQR)',
          subtitle: 'For m ≫ n matrices (e.g., 10⁶ × 64), factorize rows locally and merge tiny R blocks in O(log P) rounds.',
          tag: 'SOTA Diagram',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TsqrTreeSvg />
              <div className="panel-box">
                <div className="panel-box-title">Why TSQR Is Mathematically Exact (Up to Rounding)</div>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>
                  Splitting <span className="mono">A = [A₀; A₁]</span> gives{' '}
                  <span className="mono">A = diag(Q₀, Q₁) [R₀; R₁] = diag(Q₀, Q₁) Q_01 R_01</span>. Because a product of
                  orthogonal matrices is orthogonal, <span className="mono">R_01</span> is an exact valid R factor of the
                  whole matrix — and we only ever transmit tiny <span className="mono">n × n</span> triangles over NVLink
                  or InfiniBand!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Classic Householder QR synchronizes across <em>every node</em> once per column (<span className="mono">n</span>{' '}
                all-reduce barriers!). On a multi-GPU node or distributed cluster, network latency destroys throughput.
              </p>
              <p>
                <strong>TSQR</strong> (Demmel, Grigori, Hoemmen, Langou 2012) reduces communication rounds from{' '}
                <span className="mono">O(n)</span> to <strong>O(log P)</strong> while remaining <strong>unconditionally
                backward stable</strong> (just like standard Householder QR!). It is the default engine inside Dask,
                Spark MLlib, ScaLAPACK, and cuSOLVER tall-skinny QR routines.
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-2-2-blas3',
          title: 'BLAS-3 Panel Blocking via Compact WY Representation',
          subtitle: 'Bundle b sequential Householder reflectors into one matrix-matrix GEMM so GPUs hit 80%+ peak FLOPs.',
          tag: 'Internals & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MathFormula display tex={String.raw`Q = H_1 H_2 \cdots H_b = I - Y T Y^\top \quad (Y \in \mathbb{R}^{m \times b},\;\; T \in \mathbb{R}^{b \times b}\text{ upper triangular})`} />
              <MetricChart
                title="Arithmetic Intensity (FLOPs per Byte Loaded from HBM / DRAM)"
                defaultScale="log"
                items={[
                  { label: 'BLAS-1 (axpy, dot)', sublabel: 'Vector ops — pure memory-bound', value: 0.25, displayValue: '0.17–0.25 FLOP/B', tone: 'danger' },
                  { label: 'BLAS-2 (gemv, rank-1)', sublabel: 'Unblocked Householder column-by-column', value: 0.5, displayValue: '0.25–0.50 FLOP/B', tone: 'warn' },
                  { label: 'BLAS-3 (gemm, panel b=64)', sublabel: 'Blocked WY (dgeqrf / cusolverDn)', value: 32, displayValue: '~32 FLOP/B', tone: 'accent' },
                  { label: 'BLAS-3 (gemm, panel b=256)', sublabel: 'Peak L2/shared-memory reuse on GPUs', value: 128, displayValue: '~128 FLOP/B', tone: 'ok' },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                On modern H100/Blackwell GPUs, the compute-to-memory roofline ratio exceeds <strong>250 FLOPs/byte</strong>!
                Applying one Householder reflector at a time (BLAS-2) reads the entire trailing matrix from HBM for just
                2 FLOPs per element — running at &lt;1% of hardware peak!
              </p>
              <p>
                <strong>LAPACK &amp; cuSOLVER panel blocking</strong> group <span className="mono">b</span> columns
                (typically 32–256) into a narrow <em>panel</em>, factor the panel using fast unblocked BLAS-2, pack the{' '}
                <span className="mono">b</span> Householder vectors into <span className="mono">Y</span> plus a small
                triangular matrix <span className="mono">T</span> (<strong>compact WY representation</strong>, Schreiber
                &amp; Van Loan 1989), and update the huge trailing submatrix in <strong>two giant BLAS-3 GEMMs</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-3-2-2-triage',
          title: 'Staff Production Triage: Choosing the Right Dense Factorization',
          subtitle: 'Quick selector + mastery check for Chapter 3.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="production" title="Solver Cheat Sheet (LAPACK / SciPy / cuSOLVER)">
                <ul style={{ margin: '0.35rem 0 0 1.2rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  <li><strong>SPD linear system:</strong> Cholesky (<span className="mono">potrf</span>) — ⅓ n³, ρ = 1, no pivoting.</li>
                  <li><strong>General square Ax = b:</strong> GEPP LU (<span className="mono">getrf</span>) — ⅔ n³; monitor ρ &amp; residual η.</li>
                  <li><strong>Least squares / rank-deficient:</strong> Householder QR (<span className="mono">geqrf</span>) or column-pivoted QR (<span className="mono">geqp3</span>) — never form AᵀA!</li>
                  <li><strong>SVD / low-rank:</strong> <span className="mono">gesdd</span> (fast D&amp;C) for medium/large matrices; <span className="mono">gesvd</span> if memory-tight; randomized SVD (Halko–Martinsson–Tropp) when target rank k ≪ n.</li>
                </ul>
              </Callout>
              <CheckQuestion
                prompt="Why does TSQR (Tall-Skinny QR) drastically outperform classical Householder QR on a distributed 1,000,000 × 64 matrix?"
                options={[
                  { id: 'a', label: 'It skips computing orthogonal factors and forms the normal equations AᵀA instead.' },
                  { id: 'b', label: 'It uses a binary reduction tree of local QRs and merges only tiny 64×64 R factors, cutting network synchronization from O(n) barriers to O(log P) rounds.' },
                  { id: 'c', label: 'It runs in O(n) total FLOPs regardless of m.' },
                  { id: 'd', label: 'It replaces floating-point arithmetic with integer hashing.' },
                ]}
                correctId="b"
                explanation="Local QR runs purely in-node at full memory bandwidth; only tiny n×n upper-triangular R blocks cross the network in log2(P) tree rounds, while preserving exact Householder backward stability."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Chapter 3 bridges pure stability theory and modern silicon execution: you now know <em>which</em>{' '}
                factorization is stable, <em>why</em> its rounding errors stay bounded, and <em>how</em> BLAS-3 compact WY
                and TSQR keep GPUs and supercomputers saturated. Next up in <strong>Chapter 4</strong>: root finding,
                interpolation, splines, and minimax polynomials powering <span className="mono">libm</span>!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
