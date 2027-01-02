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

function TensorFibersSlicesUnfoldingSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3rd-order tensor fibers, slices, and mode-1 unfolding matricization X_(1) showing how mode-1 columns flatten higher-order arrays into 2D matrices"
    >
      <defs>
        <marker id="tf-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel 1: 3rd-Order Tensor Fibers */}
      <rect x="12" y="10" width="252" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="138" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Fibers (1D Vectors in 𝒳)
      </text>
      <text x="138" y="47" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix N−1 indices, vary 1 mode
      </text>

      {/* 3D wireframe cube */}
      <polygon points="74,84 166,84 196,62 104,62" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <polygon points="74,84 166,84 166,158 74,158" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <polygon points="166,84 196,62 196,136 166,158" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Highlighted Mode-1 column fiber */}
      <rect x="94" y="84" width="14" height="74" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      {/* Highlighted Mode-2 row fiber */}
      <rect x="74" y="114" width="92" height="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      {/* Highlighted Mode-3 tube fiber */}
      <polygon points="140,84 152,84 182,62 170,62" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />

      <text x="138" y="178" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_:jk (mode-1 col) · x_i:k (mode-2 row)
      </text>
      <text x="138" y="196" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        x_ij: (mode-3 depth tube fiber)
      </text>

      {/* Panel 2: 2D Slices */}
      <rect x="284" y="10" width="252" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. Slices (2D Matrices in 𝒳)
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fix N−2 indices, vary 2 modes
      </text>

      {/* Frontal / Lateral / Horizontal slice illustration */}
      <polygon points="344,86 436,86 466,64 374,64" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <polygon points="344,86 436,86 436,158 344,158" fill="var(--purple-soft)" fillOpacity="0.65" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="436,86 466,64 466,136 436,158" fill="var(--warn-soft)" fillOpacity="0.65" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="390" y="126" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Frontal X_::k
      </text>
      <text x="410" y="178" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Horizontal X_i:: · Lateral X_:j:
      </text>
      <text x="410" y="196" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Batch slice X_b:: = 1 sequence item
      </text>

      {/* Panel 3: Mode-1 Unfolding */}
      <rect x="556" y="10" width="252" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="682" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Mode-1 Unfolding X_(1)
      </text>
      <text x="682" y="47" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Stack all mode-1 fibers as columns
      </text>

      <rect x="582" y="70" width="200" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      {/* Individual column fibers packed side by side */}
      {[0, 1, 2, 3, 4, 5].map((c) => (
        <rect
          key={c}
          x={594 + c * 30}
          y="80"
          width="22"
          height="52"
          rx="3"
          fill="var(--bg-elevated)"
          stroke={c < 3 ? 'var(--accent)' : 'var(--purple)'}
          strokeWidth="1.2"
        />
      ))}
      <text x="682" y="160" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        X_(1) ∈ ℝ^(I₁ × (I₂·I₃))
      </text>
      <text x="682" y="178" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        k=1 fibers | k=2 fibers side-by-side
      </text>
      <text x="682" y="196" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unlocks BLAS3 GEMM &amp; SVD per mode!
      </text>
    </svg>
  );
}

function ContractionOrderCliffSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of left-to-right O(N squared d) contraction tree versus optimal right-to-left O(N d squared) contraction tree for multi-head kernelized attention"
    >
      <defs>
        <marker id="cc-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Wrong Order O(N^2 d) / O(N^4) */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Wrong Contraction Path: (Q Kᵀ) V → O(N² d) / O(N⁴) Blowup
      </text>
      <text x="206" y="47" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        einsum("bhqd,bhkd,bhkv-&gt;bhqv") contracts d before v
      </text>

      <rect x="30" y="64" width="102" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="81" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Q [B,H,N,d]
      </text>
      <rect x="150" y="64" width="102" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="201" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        K [B,H,N,d]
      </text>
      <rect x="276" y="64" width="106" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="329" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        V [B,H,N,d]
      </text>

      <line x1="81" y1="96" x2="122" y2="126" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cc-arr-danger)" />
      <line x1="201" y1="96" x2="160" y2="126" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cc-arr-danger)" />

      <rect x="52" y="128" width="178" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="141" y="144" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        S = Q Kᵀ ∈ ℝ^(B×H×N×N)
      </text>
      <text x="141" y="157" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        N=32k ⇒ 4 GB per layer!
      </text>

      <rect x="26" y="174" width="360" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        3D/4D Tensor Chain: naive outer step hits O(N⁴) FLOPs &amp; OOM!
      </text>

      {/* Right: Optimal Order O(N d^2) */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Optimal Path: Q (Kᵀ V) / Absorbed MLA → O(N d²)
      </text>
      <text x="614" y="47" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Contract shared long mode k first; keep d×d core in SRAM
      </text>

      <rect x="438" y="64" width="102" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="489" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Q [B,H,N,d]
      </text>
      <rect x="558" y="64" width="102" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="609" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        K [B,H,N,d]
      </text>
      <rect x="678" y="64" width="106" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="731" y="84" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        V [B,H,N,d]
      </text>

      <line x1="609" y1="96" x2="652" y2="126" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cc-arr-ok)" />
      <line x1="731" y1="96" x2="688" y2="126" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cc-arr-ok)" />

      <rect x="582" y="128" width="180" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="672" y="144" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C = Kᵀ V ∈ ℝ^(B×H×d×d)
      </text>
      <text x="672" y="157" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        d=64 ⇒ 16 KB (512× smaller!)
      </text>

      <rect x="434" y="174" width="360" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Same exact math: Out = Q C in O(N d²) FLOPs · Zero N² HBM!
      </text>
    </svg>
  );
}

export const multilinearAlgebraAndEinsumTopic: Topic = {
  id: 'multilinear-algebra-and-einsum',
  number: '7.1',
  title: 'Multilinear Algebra, Tensor Unfolding & Einsum Contraction Paths',
  summary:
    'Extend linear algebra from 2D matrices to N-way tensors via fibers, slices, and mode-n matricization; master Kronecker, Hadamard, and Khatri–Rao identities, multilinear n-mode products, De Silva–Lim tensor-rank ill-posedness vs. multilinear rank, and optimal einsum contraction trees that prevent O(N⁴) intermediate blowups.',
  status: 'ready',
  sections: [
    {
      id: 'tensors-fibers-unfolding',
      number: '7.1.1',
      title: 'Higher-Order Tensors, Fibers, Slices, Mode-n Unfolding & Khatri–Rao Algebra',
      depth: 'concept',
      summary:
        'Move beyond 2D matrices to order-N tensors 𝒳 ∈ ℝ^{I₁×…×I_N}, trace fibers and slices on a worked 2×3×2 example, flatten modes via matricization X_(n), and connect Hadamard, Kronecker, and Khatri–Rao products.',
      prerequisites: [
        'Chapter 2 (Matrix multiplication outer-product view)',
        'Chapter 6 (SVD & Low-rank matrix factorizations)',
      ],
      terms: [
        'Order-N Tensor',
        'Mode-n Fiber',
        'Tensor Slice',
        'Mode-n Unfolding (Matricization)',
        'Khatri–Rao Product',
        'Hadamard Product',
      ],
      slides: [
        {
          id: 'tensor-fibers-slices-intro',
          title: 'Beyond 2D Matrices: Tensors 𝒳 ∈ ℝ^(I₁×…×Iₙ), Fibers & Slices',
          subtitle: 'Stage 1 — First-Principles Geometry of Multi-Way Arrays',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'An order-N tensor is a multilinear array indexed by N modes: fixing N−1 indices yields a 1D fiber (vector), and fixing N−2 indices yields a 2D slice (matrix).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TensorFibersSlicesUnfoldingSvg />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Worked Example: <MathFormula tex="\mathcal{X} \in \mathbb{R}^{2 \times 3 \times 2}" />
                    </div>
                    <MathFormula
                      tex="X_{::1} = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}, \quad X_{::2} = \begin{bmatrix} 7 & 8 & 9 \\ 10 & 11 & 12 \end{bmatrix}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Mode-1 fibers are length-2 columns (<MathFormula tex="x_{:21} = [2, 5]^T" />); mode-3 fibers are
                      length-2 depth tubes (<MathFormula tex="x_{12:} = [2, 8]^T" />).
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Mode-1 Matricization <MathFormula tex="X_{(1)} \in \mathbb{R}^{2 \times 6}" />
                    </div>
                    <MathFormula
                      tex="X_{(1)} = \begin{bmatrix} 1 & 2 & 3 & 7 & 8 & 9 \\ 4 & 5 & 6 & 10 & 11 & 12 \end{bmatrix}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Mode-2 unfolding gives <MathFormula tex="X_{(2)} \in \mathbb{R}^{3 \times 4}" /> and mode-3
                      unfolding gives <MathFormula tex="X_{(3)} \in \mathbb{R}^{2 \times 6}" /> (each row = one frontal
                      slice vectorized!).
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Kolda–Bader Mode-n Unfolding Indexing Formula">
                  Entry <MathFormula tex="(i_1, \dots, i_N)" /> maps to row <MathFormula tex="i_n" /> and column{' '}
                  <MathFormula tex="j = 1 + \sum_{k \neq n} (i_k - 1) J_k" /> with{' '}
                  <MathFormula tex="J_k = \prod_{m < k,\, m \neq n} I_m" /> (1-indexed). Every mode-<MathFormula tex="n" />{' '}
                  unfolding preserves the Frobenius norm:{' '}
                  <MathFormula tex="\|\mathcal{X}\|_F = \|X_{(n)}\|_F = \sqrt{\sum x_{i_1 \dots i_N}^2}" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production ML and scientific computing, data almost never lives in flat 2D tables: Transformer
                activations are 4D (<MathFormula tex="[B, H, S, d]" />), video batches are 5D (
                <MathFormula tex="[B, T, C, H, W]" />), and physics PDE fields are 4D–6D grids.
              </p>
              <ul>
                <li>
                  <strong>Why Unfolding Matters:</strong> CPUs and GPUs execute BLAS3 <code>GEMM</code> and LAPACK{' '}
                  <code>SVD</code> on <em>2D matrices</em>. Mode-<MathFormula tex="n" /> unfolding{' '}
                  <MathFormula tex="X_{(n)} \in \mathbb{R}^{I_n \times \prod_{k \neq n} I_k}" /> arranges all mode-
                  <MathFormula tex="n" /> fibers as columns so we can run standard 2D linear algebra on mode{' '}
                  <MathFormula tex="n" /> without inventing a new hardware instruction set.
                </li>
                <li>
                  <strong>Row/Column Ordering Caveat:</strong> Kolda &amp; Bader (2009) use column-major (Fortran)
                  ordering for remaining modes, whereas PyTorch/NumPy <code>permute().reshape(I_n, -1)</code> uses
                  row-major (C) ordering. Both are valid as long as your Kronecker/Khatri–Rao factor order matches!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Tensor Decompositions and Applications',
              authors: 'Kolda, T. G., & Bader, B. W.',
              venue: 'SIAM Review, 51(3):455–500',
              year: 2009,
            },
          ],
        },
        {
          id: 'hadamard-kronecker-khatri-rao',
          title: 'Tensor Matrix Algebra: Hadamard (*), Kronecker (⊗) & Khatri–Rao (⊙)',
          subtitle: 'Stage 2 — Three Distinct Products Powering CP, Tucker & K-FAC',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'Hadamard multiplies elementwise (same shape), Kronecker multiplies all row/col pairs (AC×BD), and Khatri–Rao multiplies matching columns via Kronecker (essential for CP-ALS Gram collapse).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    1. Hadamard (<MathFormula tex="A * B" />)
                  </div>
                  <MathFormula tex="(A * B)_{ij} = A_{ij} B_{ij}" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Requires identical shapes <MathFormula tex="I \times J" />. Output stays{' '}
                    <MathFormula tex="I \times J" />.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2. Kronecker (<MathFormula tex="A \otimes B" />)
                  </div>
                  <MathFormula tex="A \otimes B \in \mathbb{R}^{(I K) \times (J L)}" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    All block pairs <MathFormula tex="[a_{ij} B]" />. Unfolds Tucker modes!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    3. Khatri–Rao (<MathFormula tex="A \odot B" />)
                  </div>
                  <MathFormula tex="A \odot B = [\,a_1 \otimes b_1 \;\mid\; \dots \;\mid\; a_R \otimes b_R\,]" display />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Column-wise Kronecker! Requires equal column count <MathFormula tex="R" />:{' '}
                    <MathFormula tex="\mathbb{R}^{(I K) \times R}" />.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Worked Example (<MathFormula tex="R = 2" />) &amp; Fundamental Mixed-Product Identities
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula
                        tex="A = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix},\; B = \begin{bmatrix} 4 & 1 \\ 5 & 2 \end{bmatrix} \implies A \odot B = \begin{bmatrix} 4 & 2 \\ 5 & 4 \\ 0 & 3 \\ 0 & 6 \end{bmatrix} \in \mathbb{R}^{4 \times 2}"
                        display
                      />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula
                        tex="(A \odot B)^T (A \odot B) = (A^T A) * (B^T B) \in \mathbb{R}^{R \times R}"
                        display
                      />
                      <MathFormula tex="(A \otimes B)(C \odot D) = (AC) \odot (BD)" display />
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Khatri–Rao Gram Collapse Saves Orders of Magnitude">
                  In CP decomposition with <MathFormula tex="I_1 = I_2 = I_3 = 1000" /> and rank{' '}
                  <MathFormula tex="R = 50" />, materializing <MathFormula tex="V = A \odot B \in \mathbb{R}^{10^6 \times 50}" />{' '}
                  to compute <MathFormula tex="V^T V" /> costs <MathFormula tex="2.5 \times 10^9" /> FLOPs and 400 MB.
                  Using <MathFormula tex="(A^T A) * (B^T B)" /> computes the exact <MathFormula tex="50 \times 50" />{' '}
                  Gram matrix in <MathFormula tex="5 \times 10^6" /> FLOPs — <strong>500× faster</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every tensor decomposition in Section 7.2 reduces to one of these three matrix products after mode-
                <MathFormula tex="n" /> unfolding—so learning to tell their <em>column rules</em> apart now pays off
                immediately:
              </p>
              <ul>
                <li>
                  <strong>Hadamard (<MathFormula tex="*" />)</strong> is purely elementwise on identical shapes. In
                  CP-ALS, it shrinks the cost of forming the Gram matrix by multiplying tiny{' '}
                  <MathFormula tex="R \times R" /> factor Gram matrices (<MathFormula tex="A^T A" /> and{' '}
                  <MathFormula tex="B^T B" />) instead of the giant <MathFormula tex="(IK) \times R" /> product.
                </li>
                <li>
                  <strong>Kronecker (<MathFormula tex="\otimes" />) powers Tucker &amp; K-FAC:</strong> Every column of{' '}
                  <MathFormula tex="U^{(1)}" /> interacts with every column of <MathFormula tex="U^{(2)}" /> through a
                  full dense core <MathFormula tex="\mathcal{G}" />, so unfolding gives{' '}
                  <MathFormula tex="X_{(n)} = U^{(n)} G_{(n)} (\bigotimes_{k \neq n} U^{(k)})^T" />.
                </li>
                <li>
                  <strong>Khatri–Rao (<MathFormula tex="\odot" />) powers CP:</strong> Because the CP core is strictly
                  diagonal, only matching rank-<MathFormula tex="r" /> columns pair up (<MathFormula tex="a_r \otimes b_r" />
                  ), keeping width <MathFormula tex="R" /> fixed and giving{' '}
                  <MathFormula tex="X_{(n)} = A^{(n)} (\bigodot_{k \neq n} A^{(k)})^T" />.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-unfolding-khatri-rao',
          title: 'Diagnostic Check: Mode-n Unfolding Shapes & Khatri–Rao Gram Identity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Mode-n unfolding maps I_n to rows and the product of all other dimensions to columns; Khatri–Rao Gram matrices collapse to Hadamard products of small R×R Gram factors.',
          visual: (
            <CheckQuestion
              scenario="You have a 4D tensor 𝒳 ∈ ℝ^{10 × 20 × 30 × 40} and factor matrices A ∈ ℝ^{10×5}, B ∈ ℝ^{20×5}, C ∈ ℝ^{30×5}."
              prompt="What is the shape of mode-2 unfolding X_(2), and how do you compute the Gram matrix (A ⊙ B ⊙ C)ᵀ(A ⊙ B ⊙ C) in minimum FLOPs?"
              options={[
                {
                  id: 'a',
                  label: 'X_(2) ∈ ℝ^{200 × 1200}; Gram = (AᵀA) ⊗ (BᵀB) ⊗ (CᵀC) ∈ ℝ^{125×125}',
                  detail: 'Confuses mode-2 unfolding with flattening modes 1–2 and confuses Khatri–Rao with Kronecker.',
                },
                {
                  id: 'b',
                  label: 'X_(2) ∈ ℝ^{20 × 12000}; Gram = (AᵀA) + (BᵀB) + (CᵀC) ∈ ℝ^{5×5}',
                  detail: 'Replaces elementwise Hadamard product of Gram matrices with matrix addition.',
                },
                {
                  id: 'c',
                  label: 'X_(2) ∈ ℝ^{20 × 12000}; Gram = (AᵀA) * (BᵀB) * (CᵀC) ∈ ℝ^{5×5}',
                  detail: 'Mode 2 has I₂=20 rows and 10·30·40 = 12,000 columns; Khatri–Rao Gram collapses to Hadamard product of 5×5 matrices.',
                },
                {
                  id: 'd',
                  label: 'X_(2) ∈ ℝ^{12000 × 20}; Gram requires building the 6000 × 5 Khatri–Rao product explicitly',
                  detail: 'Transposes X_(2) and misses the O(R² ∑ I_k) Gram identity.',
                },
              ]}
              correctId="c"
              explanation="In Kolda–Bader mode-n unfolding, mode n becomes the row dimension I_n and all remaining modes multiply into the column dimension: here I₂ = 20 rows and 10 × 30 × 40 = 12,000 columns. For any Khatri–Rao product V = A ⊙ B ⊙ C (which has 10·20·30 = 6,000 rows and R = 5 columns), VᵀV equals the elementwise Hadamard product (AᵀA) * (BᵀB) * (CᵀC) ∈ ℝ^{5×5}, computed in tiny O(R²(10+20+30)) operations without ever forming V!"
            />
          ),
          notes: (
            <>
              <p>
                Notice the sharp structural difference between Kronecker and Khatri–Rao: Kronecker{' '}
                <MathFormula tex="A \otimes B" /> multiplies widths (<MathFormula tex="5 \times 5 = 25" /> columns), while
                Khatri–Rao <MathFormula tex="A \odot B" /> keeps width <MathFormula tex="R = 5" /> because it only takes
                matching column pairs <MathFormula tex="a_r \otimes b_r" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'n-mode-products-and-rank-illposedness',
      number: '7.1.2',
      title: 'Multilinear n-Mode Products, Tensor Rank Ill-Posedness & Multilinear Rank',
      depth: 'mechanism',
      summary:
        'Derive multilinear n-mode products via matricization, prove why tensor rank is NP-hard and best rank-r CP approximations can fail to exist (De Silva–Lim 2008), and contrast with closed multilinear rank (R₁, …, R_N).',
      prerequisites: ['Section 7.1.1 (Mode-n Unfolding & Tensor Products)', 'Chapter 6 (Eckart–Young Theorem)'],
      terms: [
        'n-Mode Product (×_n)',
        'CP Tensor Rank',
        'Border Rank',
        'De Silva–Lim Theorem',
        'Multilinear Rank',
      ],
      slides: [
        {
          id: 'n-mode-product-derivation',
          title: 'Multilinear n-Mode Product (𝒳 ×_n U) & Unfolding Equivalence',
          subtitle: 'Stage 2/3 — Exact Algebraic Definition & Commutation Rules',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 1,
          takeaway:
            'Multiplying a tensor along mode n by a matrix U is algebraically identical to multiplying its mode-n unfolding on the left by U: Y_(n) = U X_(n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="n-Mode Product Definition, Unfolding Law & Commutation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Elementwise n-Mode Tensor–Matrix Product',
                    tex: '(\\mathcal{X} \\times_n U)_{i_1 \\dots i_{n-1} j\\, i_{n+1} \\dots i_N} = \\sum_{i_n=1}^{I_n} x_{i_1 \\dots i_n \\dots i_N}\\, u_{j, i_n}, \\quad U \\in \\mathbb{R}^{J \\times I_n}',
                    note: 'Replaces mode-n fibers of length I_n by linear combinations of length J, changing shape I_n → J while leaving all other modes untouched.',
                  },
                  {
                    label: 'Exact Mode-n Matricization Equivalence',
                    tex: '\\mathcal{Y} = \\mathcal{X} \\times_n U \\iff Y_{(n)} = U X_{(n)}',
                    note: 'Every mode-n fiber (column of X_(n)) is left-multiplied by U — so n-mode product executes as a single dense BLAS3 GEMM!',
                  },
                  {
                    label: 'Commutativity Across Distinct Modes vs. Composition on Same Mode',
                    tex: '(\\mathcal{X} \\times_m A) \\times_n B = (\\mathcal{X} \\times_n B) \\times_m A \\; (m \\neq n), \\qquad (\\mathcal{X} \\times_n A) \\times_n B = \\mathcal{X} \\times_n (BA)',
                    note: 'Distinct modes commute cleanly (basis rotations on orthogonal axes); repeated products along the same mode compose left-to-right as BA.',
                  },
                  {
                    label: 'Full Multilinear Kronecker Formula (All Modes Transformed)',
                    tex: '\\mathcal{Y} = \\mathcal{X} \\times_1 U^{(1)} \\dots \\times_N U^{(N)} \\iff Y_{(n)} = U^{(n)} X_{(n)} \\left(\\bigotimes_{k \\neq n} U^{(k)}\\right)^T',
                    note: 'This single identity connects n-mode tensor contractions directly to Chapter 8 Kronecker vec(AXB) algebra!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="n-Mode Inner Product & Orthogonal Factor Invariance">
                  If <MathFormula tex="U \in \mathbb{R}^{I_n \times I_n}" /> is orthogonal (
                  <MathFormula tex="U^T U = I" />), then <MathFormula tex="\|\mathcal{X} \times_n U\|_F = \|\mathcal{X}\|_F" />{' '}
                  because <MathFormula tex="\|U X_{(n)}\|_F = \|X_{(n)}\|_F" />. Orthogonal mode transforms preserve
                  all Frobenius distances — the exact foundation of HOSVD!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps above from the concrete fiber picture back to full multilinear
                contraction:
              </p>
              <ul>
                <li>
                  <strong>Step 1–2 (Why <MathFormula tex="\mathcal{X} \times_n U" /> is just a GEMM):</strong> Every
                  mode-<MathFormula tex="n" /> fiber of length <MathFormula tex="I_n" /> is transformed by{' '}
                  <MathFormula tex="U \in \mathbb{R}^{J \times I_n}" /> into a new fiber of length{' '}
                  <MathFormula tex="J" />. Because those fibers are literally the columns of <MathFormula tex="X_{(n)}" />,
                  the entire tensor–matrix product equals <MathFormula tex="Y_{(n)} = U X_{(n)}" />.
                </li>
                <li>
                  <strong>Step 3 (Commutativity &amp; Transpose Convention):</strong> Following Kolda &amp; Bader (2009),{' '}
                  <MathFormula tex="J" /> is the <em>new</em> size along mode <MathFormula tex="n" />. When compressing
                  with an orthonormal factor basis <MathFormula tex="U^{(n)} \in \mathbb{R}^{I_n \times R_n}" />, we
                  multiply by its transpose <MathFormula tex="\mathcal{X} \times_n {U^{(n)}}^T" /> so the mode shrinks
                  from <MathFormula tex="I_n \to R_n" />. Distinct modes commute freely, letting HOSVD project modes in
                  any order.
                </li>
                <li>
                  <strong>Step 4 (Norm Preservation Callout):</strong> Reveal the callout to lock in the payoff: full
                  square orthogonal matrices preserve Frobenius norms, which is why Tucker projections behave like
                  multi-axis rotations before truncation.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tensor-rank-illposedness-desilva-lim',
          title: 'Tensor Rank vs. Multilinear Rank & De Silva–Lim Ill-Posedness',
          subtitle: 'Stage 2/3 — Why Eckart–Young Breaks for Rank-r Tensors (N ≥ 3)',
          tag: 'Mechanism · Section 7.1.2',
          fragments: 2,
          takeaway:
            'Unlike matrices, CP tensor rank is NP-hard to compute and the set of rank ≤ r tensors is NOT closed for N ≥ 3 (De Silva–Lim 2008), whereas multilinear rank (R₁,…,R_N) is closed and compact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    CP Tensor Rank <MathFormula tex="\text{rank}(\mathcal{X})" /> (Ill-Posed!)
                  </div>
                  <MathFormula
                    tex="\text{rank}(\mathcal{X}) = \min \left\{ R : \mathcal{X} = \sum_{r=1}^R a_r^{(1)} \circ \dots \circ a_r^{(N)} \right\}"
                    display
                  />
                  <ul style={{ fontSize: '0.78rem', margin: '0.4rem 0 0', paddingLeft: '1.1rem', color: 'var(--text-secondary)' }}>
                    <li>NP-hard to compute even over <MathFormula tex="\mathbb{R}" /> or <MathFormula tex="\mathbb{F}_2" /> (Håstad 1990).</li>
                    <li>Can exceed every dimension! E.g. <MathFormula tex="2 \times 2 \times 2" /> can have rank 3.</li>
                    <li>
                      <strong>Best rank-<MathFormula tex="r" /> approximation may NOT exist</strong> (De Silva–Lim 2008).
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Multilinear Rank <MathFormula tex="(R_1, \dots, R_N)" /> (Well-Posed!)
                  </div>
                  <MathFormula tex="R_n = \text{rank}\!\left(X_{(n)}\right), \quad n = 1, \dots, N" display />
                  <ul style={{ fontSize: '0.78rem', margin: '0.4rem 0 0', paddingLeft: '1.1rem', color: 'var(--text-secondary)' }}>
                    <li>Computed in polynomial time via <MathFormula tex="N" /> standard 2D SVDs!</li>
                    <li>
                      Each <MathFormula tex="R_n \le I_n" />, and <MathFormula tex="R_1, \dots, R_N" /> can differ.
                    </li>
                    <li>
                      Set <MathFormula tex="\{\mathcal{X} : \text{rank}(X_{(n)}) \le R_n\}" /> is <strong>closed</strong>{' '}
                      — best Tucker approximation ALWAYS exists!
                    </li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Canonical De Silva–Lim (2008) Counterexample: Border Rank 2 vs. Tensor Rank 3
                  </div>
                  <MathFormula
                    tex="\mathcal{X}_n = n\left(a + \frac{1}{n}b\right)^{\circ 3} - n\, a^{\circ 3} \;\xrightarrow{n \to \infty}\; b \circ a \circ a + a \circ b \circ a + a \circ a \circ b =: \mathcal{X}_\infty"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    For any linearly independent <MathFormula tex="a, b \in \mathbb{R}^2" />, every{' '}
                    <MathFormula tex="\mathcal{X}_n" /> has <strong>CP rank 2</strong>, yet the limit{' '}
                    <MathFormula tex="\mathcal{X}_\infty" /> (the W-state tensor!) has <strong>CP rank 3</strong> and{' '}
                    <strong>border rank 2</strong>. Thus <MathFormula tex="\inf_{\text{rank}\le 2} \|\mathcal{X}_\infty - \hat{\mathcal{X}}\|_F = 0" />,
                    unattained!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why Unconstrained CP-ALS Diverges in Production">
                  When a real-world tensor sits near a border-rank boundary, unconstrained CP-ALS sends factor norms{' '}
                  <MathFormula tex="\|a_r^{(n)}\|_2 \to \infty" /> in opposing pairs (numerical cancellation "swamp").
                  Fix it by adding L2 ridge regularization, imposing non-negativity (NTF), or switching to orthonormal
                  Tucker / Tensor-Train cores!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                De Silva &amp; Lim (2008) proved something even stronger: the failure of best low-rank approximation is
                not a zero-probability fluke—on <MathFormula tex="\mathbb{R}^{I_1 \times I_2 \times I_3}" />, sets of
                tensors with no best rank-2 approximation have <strong>positive Lebesgue measure</strong> (positive
                volume!).
              </p>
              <ul>
                <li>
                  <strong>Why Matrices Escape This:</strong> For matrices (<MathFormula tex="N=2" />), rank is
                  characterized by vanishing <MathFormula tex="(r+1) \times (r+1)" /> minors—a polynomial equation defining
                  a Zariski-closed set. For <MathFormula tex="N \ge 3" />, rank-<MathFormula tex="\le r" /> tensors are
                  only an image of a polynomial map, which need not be closed in the Euclidean topology.
                </li>
                <li>
                  <strong>Multilinear Rank Restores Closure:</strong> Because{' '}
                  <MathFormula tex="\text{rank}(X_{(n)}) \le R_n" /> <em>is</em> defined by vanishing matrix minors of
                  each unfolding <MathFormula tex="X_{(n)}" />, the intersection of <MathFormula tex="N" /> closed sets is
                  closed—guaranteeing existence of a best Tucker approximation.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Tensor Rank and the Ill-Posedness of the Best Low-Rank Approximation Problem',
              authors: 'de Silva, V., & Lim, L.-H.',
              venue: 'SIAM Journal on Matrix Analysis and Applications (SIMAX), 30(3):1084–1127',
              year: 2008,
            },
            {
              label: 'Tensor Rank is NP-Complete',
              authors: 'Håstad, J.',
              venue: 'Journal of Algorithms, 11(4):644–654',
              year: 1990,
            },
          ],
        },
        {
          id: 'check-desilva-lim-multilinear-rank',
          title: 'Diagnostic Check: De Silva–Lim Ill-Posedness vs. Multilinear Rank',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'CP rank ≤ r sets are non-closed for order N ≥ 3 (causing non-existence and diverging ALS factors), while multilinear rank (R₁,…,R_N) is closed and exact-rank computable via 2D SVDs.',
          visual: (
            <CheckQuestion
              scenario="Let 𝒳_∞ = e₁∘e₂∘e₁ + e₂∘e₁∘e₁ + e₁∘e₁∘e₂ ∈ ℝ^{2×2×2} (where e₁, e₂ are orthonormal). You inspect both its CP rank and its multilinear rank (R₁, R₂, R₃)."
              prompt="Which statement accurately describes 𝒳_∞ and its low-rank approximations?"
              options={[
                {
                  id: 'a',
                  label: '𝒳_∞ has multilinear rank (2, 2, 2) and CP rank 3, yet border rank 2 — so no best rank-2 CP approximation exists',
                  detail: 'Each unfolding X_(n) has rank 2, true CP rank is 3, and rank-2 sequences converge to 𝒳_∞ with diverging norms.',
                },
                {
                  id: 'b',
                  label: 'Because every unfolding X_(n) has matrix rank 2, Eckart–Young guarantees CP rank is also 2',
                  detail: 'Confuses multilinear rank max(R_n) = 2 with CP rank (which can exceed all dimensions!).',
                },
                {
                  id: 'c',
                  label: 'Its best rank-2 CP approximation exists uniquely by Sylvester’s Law of Inertia',
                  detail: 'Sylvester Inertia applies to congruence of Hermitian matrices, not 3rd-order CP rank.',
                },
                {
                  id: 'd',
                  label: '𝒳_∞ has multilinear rank (3, 3, 3) because CP rank is 3',
                  detail: 'Multilinear rank R_n = rank(X_(n)) cannot exceed mode dimension I_n = 2.',
                },
              ]}
              correctId="a"
              explanation="Every unfolding X_(n) of 𝒳_∞ ∈ ℝ^{2×2×2} is 2×4 of rank 2, so its multilinear rank is (2, 2, 2). Yet De Silva & Lim (2008) prove its CP rank is strictly 3 while its border rank is 2: the rank-2 family n(e₁ + e₂/n)^{∘3} − n e₁^{∘3} approaches 𝒳_∞ arbitrarily closely as n → ∞, proving inf_{rank≤2} ‖𝒳_∞ − 𝒳̂‖_F = 0 is never attained by any rank-2 tensor!"
            />
          ),
          notes: (
            <>
              <p>
                Verify the unfolding rank by hand: <MathFormula tex="X_{(1)}" /> for{' '}
                <MathFormula tex="\mathcal{X}_\infty" /> has row 1 = <MathFormula tex="[0, 1, 1, 0]" /> and row 2 ={' '}
                <MathFormula tex="[1, 0, 0, 0]" />, which are clearly linearly independent (rank 2!). Yet no sum of two
                rank-1 tensors equals <MathFormula tex="\mathcal{X}_\infty" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'einsum-paths-and-attention-blowup',
      number: '7.1.3',
      title: 'Einsum Contraction Paths, Treewidth NP-Hardness & Avoiding O(N⁴) Blowups',
      depth: 'internals',
      summary:
        'Map einsum expressions to contraction hypergraphs, understand why FLOP/memory-optimal contraction ordering is NP-hard (treewidth), avoid catastrophic O(N⁴) / O(N²) intermediate blowups in Attention/MLA, and rewrite naive contractions in Python.',
      prerequisites: [
        'Section 7.1.2 (Multilinear n-Mode Products)',
        'Chapter 6 (DeepSeek MLA Low-Rank KV Factorization)',
      ],
      terms: [
        'einsum Contraction Path',
        'Contraction Hypergraph',
        'Treewidth',
        'Intermediate Tensor Blowup',
        'DeepSeek MLA Absorption',
      ],
      slides: [
        {
          id: 'einsum-notation-worked-primer',
          title: 'Einsum Index Notation Primer: Free vs. Contracted Indices on 2×2 Numbers',
          subtitle: 'Stage 1/2 — Read Any einsum String Instantly with Zero Guesswork',
          tag: 'Primer · Section 7.1.3',
          fragments: 2,
          takeaway:
            'In einsum, indices missing from the right of -> are summed over (contracted), while indices kept on the right stay as output axes—unifying dot products, matmul, and batched matmul in one grammar.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    1. Dot Product: <code>i,i-&gt;</code>
                  </div>
                  <MathFormula
                    tex="u = [1, 2],\; v = [5, 7] \implies \sum_i u_i v_i = 1\cdot 5 + 2\cdot 7 = 19"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <code>i</code> appears on the left but <strong>NOT</strong> after <code>-&gt;</code>, so it is a{' '}
                    <strong>contracted (summed) index</strong>. Output has 0 free indices (a scalar!).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    2. Matmul: <code>ij,jk-&gt;ik</code>
                  </div>
                  <MathFormula
                    tex="\begin{bmatrix}1 &amp; 2\\ 3 &amp; 4\end{bmatrix}\begin{bmatrix}5 &amp; 6\\ 7 &amp; 8\end{bmatrix} = \begin{bmatrix}19 &amp; 22\\ 43 &amp; 50\end{bmatrix}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Shared <code>j</code> is summed (<code>Y[0,0] = 1·5 + 2·7 = 19</code>); <code>i,k</code> remain on
                    the RHS as <strong>free (output) indices</strong> giving a <MathFormula tex="2 \times 2" /> matrix.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    3. Batched Matmul: <code>bij,bjk-&gt;bik</code>
                  </div>
                  <MathFormula
                    tex="Y_{b,i,k} = \sum_j A_{b,i,j}\, B_{b,j,k}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Repeated index <code>b</code> stays on the RHS, so it is <strong>NOT summed</strong>—it runs in
                    parallel across batch slices! For <code>b=0</code>: <MathFormula tex="A_0 B_0 = \begin{bmatrix}19 &amp; 22\\ 43 &amp; 50\end{bmatrix}" />;{' '}
                    for <code>b=1</code>: <MathFormula tex="A_1 B_1 = \begin{bmatrix}23 &amp; 34\\ 31 &amp; 46\end{bmatrix}" />.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Three-Step Mental Decoder for Any Unfamiliar <code>einsum</code> Expression
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Step A — Output Shape:</strong> List every letter to the right of <code>-&gt;</code>. That
                      gives the exact shape and axis order of the result.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Step B — Summed Axes:</strong> Any letter present on the left of <code>-&gt;</code> but
                      absent on the right gets a <MathFormula tex="\sum" /> over its dimension.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Step C — Parallel Axes:</strong> Any letter repeated in multiple inputs AND kept on the
                      right (like <code>b, h</code> in Attention) is batched elementwise without summing.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Reading Transformer Attention Without Memorizing Transposes">
                  <code>einsum(&quot;bhqd,bhkd-&gt;bhqk&quot;, Q, K)</code> tells you immediately: keep batch{' '}
                  <code>b</code>, head <code>h</code>, query pos <code>q</code>, and key pos <code>k</code>; sum out
                  head dimension <code>d</code>! No more debugging <code>K.transpose(-2, -1)</code> vs.{' '}
                  <code>K.permute(...)</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before optimizing contraction <em>order</em>, make sure reading an <code>einsum</code> string feels
                effortless. Compare all three panels side by side by tracking just two buckets of letters:
              </p>
              <ul>
                <li>
                  <strong>Contracted (summed) indices</strong> appear on the left of <code>-&gt;</code> and{' '}
                  <em>disappear</em> on the right: <code>i</code> in the dot product <code>i,i-&gt;</code>, and{' '}
                  <code>j</code> in matrix multiplication <code>ij,jk-&gt;ik</code>.
                </li>
                <li>
                  <strong>Free (output) indices</strong> survive onto the right of <code>-&gt;</code>. When a letter
                  appears in <em>both</em> inputs and still survives on the right—like <code>b</code> in{' '}
                  <code>bij,bjk-&gt;bik</code>—it behaves like a batch loop rather than a sum.
                </li>
                <li>
                  Check the concrete <MathFormula tex="2 \times 2" /> numbers in Panel 3: if{' '}
                  <MathFormula tex="A_1 = B_0 = \begin{bmatrix}5&amp;6\\7&amp;8\end{bmatrix}" /> and{' '}
                  <MathFormula tex="B_1 = A_0 = \begin{bmatrix}1&amp;2\\3&amp;4\end{bmatrix}" />, then batch slice{' '}
                  <code>b=1</code> computes <MathFormula tex="5\cdot 1 + 6\cdot 3 = 23" /> at entry{' '}
                  <code>(0,0)</code>, proving non-commutativity across batches too!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'einsum-hypergraph-treewidth',
          title: 'Einsum Semantics, Hypergraph Dual & Contraction-Tree NP-Hardness',
          subtitle: 'Stage 3/4 — Why Binary Pairwise Ordering Governs Everything',
          tag: 'Internals · Section 7.1.3',
          fragments: 2,
          takeaway:
            'Every multi-tensor einsum compiles to a binary tree of pairwise contractions; finding the FLOP-optimal or memory-optimal tree is NP-hard and scales exponentially with the line-graph treewidth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Universal Index Rule: Contracted (Dummy) vs. Free (Output) Indices
                </div>
                <MathFormula
                  tex="\mathcal{Y}_{i_{\text{out}}} = \sum_{j \in \mathcal{S}} \prod_{k=1}^{M} \mathcal{A}^{(k)}_{\text{indices}(k)}, \qquad \text{cost}(A \star B) = \prod_{e \in \text{union}(A, B)} \dim(e)"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Any index appearing on the LHS of <code>-&gt;</code> that is absent on the RHS is summed over
                  (contracted). When contracting two tensors <MathFormula tex="A, B" />, the FLOP count is proportional to
                  the product of ALL indices involved (shared + unshared), while the intermediate tensor size is the
                  product of ONLY unshared + kept indices.
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem', marginTop: '0.45rem', fontSize: '0.75rem' }}>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.35rem 0.5rem', borderRadius: '6px', minWidth: 0 }}>
                    <code>&quot;ij,jk-&gt;ik&quot;</code>: <strong>Matmul</strong> — shared <code>j</code> is summed;{' '}
                    <code>i,k</code> stay. For 2×2: <MathFormula tex="Y_{11} = A_{11}B_{11} + A_{12}B_{21}" />.
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.35rem 0.5rem', borderRadius: '6px', minWidth: 0 }}>
                    <code>&quot;ij,ij-&gt;&quot;</code>: <strong>Frobenius dot</strong> — both <code>i,j</code> summed
                    to one scalar <MathFormula tex="\sum A_{ij}B_{ij}" />.
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.35rem 0.5rem', borderRadius: '6px', minWidth: 0 }}>
                    <code>&quot;bhid,bhjd-&gt;bhij&quot;</code>: <strong>Attention QKᵀ</strong> — keep batch/head/pos{' '}
                    <code>b,h,i,j</code>; sum head dim <code>d</code>!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Hypergraph Dual &amp; Treewidth Bound
                    </div>
                    <ul style={{ fontSize: '0.79rem', margin: 0, paddingLeft: '1.1rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Represent each tensor as a vertex and each index as a hyperedge (or vice versa in the line
                        graph).
                      </li>
                      <li>
                        <strong>Chi-Chung, Sadayappan &amp; Huang (1997):</strong> Minimizing total FLOPs across
                        arbitrary tensor networks is <strong>NP-complete</strong>.
                      </li>
                      <li>
                        <strong>Markov &amp; Shi (2008):</strong> Optimal contraction cost is{' '}
                        <MathFormula tex="O(n^{\text{tw}(G) + 1})" /> where <MathFormula tex="\text{tw}(G)" /> is the
                        line-graph <strong>treewidth</strong>!
                      </li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why Naive Evaluators (Old NumPy) Crashed
                    </div>
                    <ul style={{ fontSize: '0.79rem', margin: 0, paddingLeft: '1.1rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Nested loops over all indices in <code>"abcd,cdef,efgh-&gt;abgh"</code> take{' '}
                        <MathFormula tex="O(N^8)" /> FLOPs without intermediate caching!
                      </li>
                      <li>
                        Greedy left-to-right binary reduction ignores index sizes and can still materialize an{' '}
                        <MathFormula tex="O(N^4)" /> intermediate tensor when an <MathFormula tex="O(N^3)" /> path
                        exists.
                      </li>
                      <li>
                        Modern PyTorch/JAX/NumPy (<code>optimize=True</code>) run dynamic programming or greedy/hypergraph
                        solvers first.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Silent Trap: Disjoint Indices Create Outer Products">
                  If two tensors in your contraction step share <strong>zero contracted indices</strong> (e.g.,{' '}
                  <code>"ij,kl-&gt;ijkl"</code>), contracting them first builds an outer product of size{' '}
                  <MathFormula tex="O(N^4)" /> before later summing down to <MathFormula tex="O(N^2)" />. Hypergraph
                  planners forbid outer-product merges unless no connected contraction exists.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <code>einsum</code> as a SQL query planner for multilinear algebra: the numerical output is
                invariant under associativity and commutativity of summation, just like relational joins, yet choosing
                the wrong contraction order turns a millisecond kernel into an Out-Of-Memory crash!
              </p>
              <ul>
                <li>
                  <strong>Reading the top box:</strong> Every binary step <MathFormula tex="A \star B" /> costs FLOPs
                  proportional to the product of <em>all</em> indices in <MathFormula tex="\text{union}(A, B)" />{' '}
                  (including summed ones), while storing the intermediate tensor only needs the indices that remain
                  needed later or appear in the final output.
                </li>
                <li>
                  <strong>FLOP-optimal vs. Memory-optimal:</strong> Notice in the left panel that treewidth bounds both
                  cost and optimal search difficulty. Occasionally the lowest-FLOP tree builds one oversized
                  intermediate tensor that overflows GPU SRAM/HBM, whereas a slightly higher-FLOP tree (or index
                  slicing in Section 7.2.3) fits cleanly in cache.
                </li>
                <li>
                  <strong>Outer-product trap (Fragment 2):</strong> If two tensors share zero contracted indices, never
                  merge them early unless the graph is disconnected—you would blow up memory before summing it right
                  back down.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Optimizing a Class of Multi-Dimensional Loops via Factoring (NP-Completeness)',
              authors: 'Chi-Chung, L., Sadayappan, P., & Huang, C.-H.',
              venue: 'Parallel Processing Letters, 7(4):411–426',
              year: 1997,
            },
            {
              label: 'Simulating Quantum Computation by Contracting Tensor Networks (Treewidth)',
              authors: 'Markov, I. L., & Shi, Y.',
              venue: 'SIAM Journal on Computing, 38(3):963–981',
              year: 2008,
            },
          ],
        },
        {
          id: 'attention-mla-contraction-cliff',
          title: 'Contraction Order Cliffs: O(N⁴) vs. O(N³) in Attention, MLA & Bilinear Layers',
          subtitle: 'Stage 4 — Deep Trade-Offs in Intermediate Memory & Tensor Cores',
          tag: 'Internals · Section 7.1.3',
          fragments: 1,
          takeaway:
            'Reordering associative contractions drops 4-index bilinear/attention chains from O(N⁴) or O(N²d) to O(N³) or O(Nd²), and lets DeepSeek MLA absorb W_UK into W_Q without materializing full K.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ContractionOrderCliffSvg />

              <Fragment index={1}>
                <MetricChart
                  title="4-Tensor Chain & Kernel Attention Contraction Cost (N = 512, or Seq = 8192, d = 64)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Naive Nested Loop ("ij,jk,kl,lm->im")',
                      sublabel: 'Without intermediate factorization: N⁵',
                      value: 35184372,
                      displayValue: '3.5×10¹³ FLOPs (O(N⁵))',
                      tone: 'danger',
                    },
                    {
                      label: 'Outer-First Bad Tree: (A ⊗ C) then B,D',
                      sublabel: 'Disjoint tensor merge: O(N⁴) RAM & FLOPs',
                      value: 68719,
                      displayValue: '6.87×10¹⁰ FLOPs (O(N⁴))',
                      tone: 'warn',
                    },
                    {
                      label: 'Optimal Chain Tree: ((AB)C)D',
                      sublabel: 'Pairwise matmuls: 3 × 2N³ FLOPs',
                      value: 805,
                      displayValue: '8.05×10⁸ FLOPs (O(N³))',
                      tone: 'ok',
                    },
                    {
                      label: 'Linear Attn Q(KᵀV) vs. (QKᵀ)V (N=8192, d=64)',
                      sublabel: 'Optimal O(Nd²) vs. Naive O(N²d)',
                      value: 67,
                      displayValue: '67M vs 8.59G (128× win)',
                      tone: 'accent',
                    },
                  ]}
                  footnote="Notice how DeepSeek MLA uses the same associative flip: qᵀ (W_UQ W_UKᵀ) c_KV contracts W_UQ and W_UKᵀ once (weight absorption!) instead of expanding c_KV ∈ ℝ^{512} up to ℝ^{16384} per token."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the red left tree and green right tree in the diagram above—both compute the exact same output
                tensor, yet their intermediate shapes live in completely different memory tiers:
              </p>
              <ul>
                <li>
                  <strong>Left (Wrong Order):</strong> Multiplying <MathFormula tex="Q" /> and <MathFormula tex="K^T" />{' '}
                  first eliminates the small head dimension <MathFormula tex="d = 64" /> and exposes the huge{' '}
                  <MathFormula tex="N \times N" /> sequence matrix (<MathFormula tex="4\text{ GB}" /> per layer at{' '}
                  <MathFormula tex="N = 32\text{k}" />).
                </li>
                <li>
                  <strong>Right (Optimal Order):</strong> For linear/kernelized attention (Katharopoulos et al., 2020),
                  where no nonlinear <code>softmax</code> blocks associativity, contracting along the long sequence
                  index <code>k</code> first produces a tiny <MathFormula tex="d \times d" /> summary core (
                  <MathFormula tex="16\text{ KB}" />—512× smaller!) and slashes FLOPs from{' '}
                  <MathFormula tex="O(N^2 d)" /> to <MathFormula tex="O(N d^2)" />.
                </li>
                <li>
                  <strong>DeepSeek MLA Weight Absorption (2024):</strong> Standard softmax <em>does</em> stop us from
                  reordering <MathFormula tex="V" />, yet decoding still uses the exact same associative flip on keys:
                  <MathFormula tex="(W^{UQ} c^Q)^T (W^{UK} c^{KV}) = ({W^{UK}}^T q)^T c^{KV}" /> absorbs{' '}
                  <MathFormula tex="W^{UK}" /> into the query so we never expand compressed KV latents back to full head
                  width!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention',
              authors: 'Katharopoulos, A., Vyas, A., Pappas, N., & Fleuret, F.',
              venue: 'ICML',
              year: 2020,
            },
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model (MLA)',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
            },
          ],
        },
        {
          id: 'einsum-optimal-schedule-code',
          title: 'Production Implementation: Optimal Einsum & Weight-Absorbed Attention in Python',
          subtitle: 'Stage 6 Preview — Inspecting Contraction Paths with opt_einsum / PyTorch',
          tag: 'Internals · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Always inspect contraction paths with opt_einsum.contract_path (or torch.einsum + explicit matmuls) so disjoint outer products and O(N²) HBM buffers never sneak into hot loops.',
          visual: (
            <CodeWalkthrough
              title="Rewriting Naive Tensor Contractions with Optimal Paths & MLA Absorption"
              filename="optimal_einsum_paths.py"
              language="python"
              code={`import torch
import opt_einsum as oe

def attention_linear_optimal(Q, K, V):
    # Q, K, V: (B, H, N, d) with N=8192, d=64
    # BAD:  S = torch.einsum("bhnd,bhmd->bhnm", Q, K)  # O(N^2) HBM!
    # GOOD: contract sequence index m first into (B, H, d, v)
    kv = torch.einsum("bhmd,bhmv->bhdv", K, V)
    return torch.einsum("bhnd,bhdv->bhnv", Q, kv)

def mla_absorbed_decode(q_nope, c_kv, W_uk, W_uv, W_o):
    # q_nope: (B, H, d_h), c_kv: (B, S, d_c), W_uk: (H, d_h, d_c)
    # Absorb W_uk into query instead of materializing K ∈ (B, H, S, d_h)
    q_lat = torch.einsum("bhd,hdc->bhc", q_nope, W_uk)
    scores = torch.einsum("bhc,bsc->bhs", q_lat, c_kv)
    attn = torch.softmax(scores, dim=-1)
    lat_out = torch.einsum("bhs,bsc->bhc", attn, c_kv)
    # Absorb W_uv and W_o cleanly via optimal einsum path
    path, info = oe.contract_path(
        "bhc,hdc,ohd->bo", lat_out, W_uv, W_o, optimize="optimal"
    )
    return oe.contract("bhc,hdc,ohd->bo", lat_out, W_uv, W_o, optimize=path), info`}
              steps={[
                {
                  title: 'Eliminate O(N²) Sequence Buffer',
                  lines: [7, 8, 9, 10],
                  tag: 'Associativity',
                  explanation:
                    'Contracting K[b,h,m,d] with V[b,h,m,v] along sequence mode m produces a tiny (B,H,d,v) state instead of an (B,H,N,N) attention matrix, cutting FLOPs from O(N²d) to O(Nd²).',
                },
                {
                  title: 'Absorb Key Up-Projection W_uk into Query',
                  lines: [12, 13, 14, 15],
                  tag: 'MLA Decode',
                  explanation:
                    'Instead of projecting the entire KV cache c_kv ∈ ℝ^{B×S×d_c} up to d_h per head, contracting q_nope with W_uk once shrinks the query into latent space ℝ^{d_c} and attends directly over c_kv!',
                },
                {
                  title: 'Pre-Plan Static Contraction Path Once',
                  lines: [19, 20, 21, 22],
                  tag: 'opt_einsum',
                  explanation:
                    'oe.contract_path evaluates FLOPs and intermediate shapes statically (caching the optimal binary contraction tree) so zero Python path-search overhead runs inside the training/inference hot loop.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three highlighted blocks in <code>optimal_einsum_paths.py</code> to turn the
                associativity math into production-ready PyTorch code:
              </p>
              <ul>
                <li>
                  <strong>Lines 7–10 (Linear Attention):</strong> Notice the commented-out bug contracts{' '}
                  <code>d</code> and keeps <code>n, m</code> (<MathFormula tex="N \times N" />). Replacing it with{' '}
                  <code>&quot;bhmd,bhmv-&gt;bhdv&quot;</code> sums out the long sequence axis <code>m</code> first,
                  leaving a tiny cache-resident <MathFormula tex="d \times v" /> state for the second einsum.
                </li>
                <li>
                  <strong>Lines 12–17 (DeepSeek MLA Absorption):</strong> During autoregressive decode,{' '}
                  <code>q_nope</code> has only 1 query token per step while <code>c_kv</code> spans all{' '}
                  <code>S</code> cached tokens. Contracting <code>q_nope</code> with <code>W_uk</code> once lets us
                  score directly in latent dimension <code>c</code> instead of decompressing every cached token.
                </li>
                <li>
                  <strong>Lines 19–22 (Static Path Caching):</strong> In <code>torch.einsum</code>, the default
                  planner uses a fast greedy heuristic. For complex 4–8 tensor graphs, run{' '}
                  <code>opt_einsum.contract_path(..., optimize=&quot;optimal&quot;)</code> once at model init and pass{' '}
                  <code>optimize=path</code> inside the hot loop so planning costs zero microseconds per batch!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-einsum-contraction-cliff',
          title: 'Diagnostic Check: Choosing the Optimal Einsum Contraction Tree',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Always contract the largest unshared-output mode first when possible, and never merge disjoint tensors into an outer product before reducing.',
          visual: (
            <CheckQuestion
              scenario='You evaluate einsum("ij,jk,kl,lm->im", A, B, C, D) where A ∈ ℝ^{1000×8}, B ∈ ℝ^{8×1000}, C ∈ ℝ^{1000×8}, D ∈ ℝ^{8×1000} (alternating skinny-tall and short-wide matrices).'
              prompt="Which pairwise parenthesization achieves BOTH the lowest FLOPs and smallest peak intermediate tensor?"
              options={[
                {
                  id: 'a',
                  label: '((AB)(CD)) — form 1000×1000 AB and 1000×1000 CD first, then multiply them',
                  detail: 'Creates two dense 1000×1000 matrices and costs ~2×10⁹ FLOPs for the final matmul!',
                },
                {
                  id: 'b',
                  label: '(A ⊗ C) contracted with B and D simultaneously',
                  detail: 'Builds a 4D outer product of size 1000² × 8² before summing.',
                },
                {
                  id: 'c',
                  label: 'All parenthesizations have identical FLOPs because matrix multiplication is associative',
                  detail: 'Associativity preserves the numerical value, NOT the FLOP count or intermediate memory!',
                },
                {
                  id: 'd',
                  label: 'A((BC)D) — contract B (8×1000) with C (1000×8) first into an 8×8 scalar-like core!',
                  detail: 'BC is 8×8 (16M FLOPs), (BC)D is 8×1000 (128K FLOPs), A((BC)D) is 1000×1000 (128M FLOPs) — 15× fewer FLOPs!',
                },
              ]}
              correctId="d"
              explanation="Contracting B (8×1000) and C (1000×8) along the shared length-1000 dimension immediately produces a tiny 8×8 core in 2·8·1000·8 = 128,000 FLOPs! Multiplying (BC)D takes 2·8·8·1000 = 128,000 FLOPs, and multiplying A((BC)D) takes 2·1000·8·1000 = 16,000,000 FLOPs — ~16.26M FLOPs total! By contrast, forming AB and CD first creates two 1000×1000 intermediates and spends 2·1000³ = 2,000,000,000 FLOPs (>120× slower!)."
            />
          ),
          notes: (
            <>
              <p>
                Verify the exact FLOP arithmetic on every option so the 120× speedup becomes second nature whenever you
                see alternating tall/wide matrix chains:
              </p>
              <ul>
                <li>
                  <strong>Option D (optimal):</strong> Contract <MathFormula tex="B (8\times 1000)" /> and{' '}
                  <MathFormula tex="C (1000\times 8)" /> first along the shared 1000-length axis into a tiny{' '}
                  <MathFormula tex="8\times 8" /> core (<MathFormula tex="2 \cdot 8 \cdot 1000 \cdot 8 = 128\text{K}" />{' '}
                  FLOPs). Multiply <MathFormula tex="(BC)D" /> (<MathFormula tex="128\text{K}" /> FLOPs), then{' '}
                  <MathFormula tex="A((BC)D)" /> (<MathFormula tex="2 \cdot 1000 \cdot 8 \cdot 1000 = 16\text{M}" />{' '}
                  FLOPs). Total: <MathFormula tex="\approx 16.3\text{M}" /> FLOPs!
                </li>
                <li>
                  <strong>Option A (naive cliff):</strong> Forming <MathFormula tex="AB" /> and{' '}
                  <MathFormula tex="CD" /> produces two huge <MathFormula tex="1000\times 1000" /> intermediates, and
                  multiplying them takes <MathFormula tex="2 \cdot 1000^3 = 2\text{B}" /> FLOPs—over{' '}
                  <strong>120× slower</strong> and 15,000× more intermediate memory than the{' '}
                  <MathFormula tex="8\times 8" /> core!
                </li>
                <li>
                  <strong>Why B &amp; C fail:</strong> Option B builds a giant disjoint outer product before reducing,
                  and Option C confuses mathematical invariance (associativity) with computational cost invariance.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
