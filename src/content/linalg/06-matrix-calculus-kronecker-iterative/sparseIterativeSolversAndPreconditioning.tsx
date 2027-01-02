import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { MatrixCalculusAndCgSolverLab } from './labs/MatrixCalculusAndCgSolverLab';

function SparseFillInVsKrylovSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of O(n squared) fill-in in direct LU and Cholesky factorization versus O(nnz) matrix-free Krylov subspace solver on a 10-million-unknown sparse system"
    >
      <defs>
        <marker id="sp-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel 1: Sparse Matrix A (CSR) */}
      <rect x="12" y="10" width="240" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Sparse Operator A (CSR)
      </text>
      <text x="26" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n = 10⁷ · nnz = 7×10⁷ (7/row)
      </text>

      {/* Sparse matrix grid illustration */}
      <rect x="74" y="60" width="112" height="92" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <line x1="82" y1="68" x2="178" y2="144" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="96" y1="68" x2="178" y2="132" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="82" y1="80" x2="164" y2="144" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="130" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Compressed Sparse Row: ~840 MB
      </text>
      <text x="130" y="191" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SpMV: y ← A v in O(nnz)
      </text>

      {/* Arrow to LU Fill-in */}
      <line x1="256" y1="109" x2="278" y2="109" stroke="var(--danger)" strokeWidth="2" />

      {/* Panel 2: Direct LU/Cholesky Fill-In */}
      <rect x="282" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="296" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        2. Direct LU / Cholesky Fill-In
      </text>
      <text x="296" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Eliminating nodes adds dense edges!
      </text>

      <rect x="352" y="60" width="112" height="92" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <polygon points="356,64 356,148 460,148" fill="var(--danger)" fillOpacity="0.32" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="394" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        L (filled!)
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        O(n⁵/³) to O(n²) non-zeros!
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Terabytes RAM · O(n⁷/³–n³) FLOPs
      </text>

      {/* Arrow to Krylov */}
      <line x1="542" y1="109" x2="564" y2="109" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#sp-arr-ok)" />

      {/* Panel 3: Matrix-Free Krylov */}
      <rect x="568" y="10" width="240" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="582" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Matrix-Free Krylov Solver
      </text>
      <text x="582" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Never factors A — only calls v ↦ Av
      </text>

      <rect x="584" y="64" width="208" height="76" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="688" y="86" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Kₖ(A,r₀) = span&#123;r₀, Ar₀, …&#125;
      </text>
      <text x="688" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 SpMV / iter = O(nnz) FLOPs
      </text>
      <text x="688" y="124" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero fill-in · O(n) extra RAM!
      </text>

      <rect x="584" y="152" width="208" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="688" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Fits 10M+ PDEs &amp; Graphs in RAM
      </text>
    </svg>
  );
}

function KrylovPolynomialSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Krylov subspace polynomial approximation showing x_k = x_0 + p_{k-1}(A) r_0 reducing error over eigenvalues lambda_i via optimal polynomial q_k(A) with q_k(0) = 1"
    >
      <defs>
        <marker id="kp-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Krylov Subspace Expansion (1 SpMV per Dimension)
      </text>
      <text x="28" y="48" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r₀=b−Ax₀ ⇒ K_k = span&#123;r₀, Ar₀, …, Aᵏ⁻¹r₀&#125;
      </text>

      <rect x="28" y="64" width="98" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="77" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        K₁: r₀
      </text>
      <text x="77" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (SD step)
      </text>

      <line x1="130" y1="88" x2="152" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#kp-arr-acc)" />

      <rect x="156" y="64" width="102" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        K₂: + A r₀
      </text>
      <text x="207" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        degree-1 p₁(A)
      </text>

      <line x1="262" y1="88" x2="284" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#kp-arr-acc)" />

      <rect x="288" y="64" width="96" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="336" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        K_k: + Aᵏ⁻¹r₀
      </text>
      <text x="336" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        degree-(k−1)
      </text>

      <rect x="28" y="126" width="356" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        xₖ = x₀ + pₖ₋₁(A)r₀ ⇒ eₖ = (I − A pₖ₋₁(A))e₀ = qₖ(A)e₀
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Constraint: deg(q_k) ≤ k and q_k(0) = 1
      </text>

      {/* Right: Spectrum Polynomial Damping */}
      <rect x="414" y="10" width="394" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="430" y="32" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        2. Spectral View: Minimax qₖ(λ) on [λₘᵢₙ, λₘₐₓ]
      </text>
      <text x="430" y="48" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e_k = Σ c_i q_k(λ_i) v_i — shrink |q_k(λ)| on all λ_i!
      </text>

      {/* Axes */}
      <line x1="446" y1="138" x2="782" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="464" y1="68" x2="464" y2="164" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="464" cy="84" r="4" fill="var(--accent)" />
      <text x="472" y="82" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q_k(0) = 1
      </text>

      {/* Eigenvalue ticks */}
      <line x1="530" y1="134" x2="530" y2="142" stroke="var(--danger)" strokeWidth="2" />
      <text x="530" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        λ_min
      </text>
      <line x1="744" y1="134" x2="744" y2="142" stroke="var(--danger)" strokeWidth="2" />
      <text x="744" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        λ_max
      </text>

      {/* Oscillating Chebyshev-like curve */}
      <path
        d="M 464 84 C 492 124, 514 146, 540 134 C 570 120, 594 150, 626 135 C 658 122, 684 150, 712 135 C 732 125, 746 144, 762 122"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.3"
      />
      <text x="640" y="102" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |q_k(λ)| ≤ 2((√κ−1)/(√κ+1))ᵏ on [λ_min, λ_max]
      </text>
    </svg>
  );
}

function CgVsGmresSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Conjugate Gradient for Symmetric Positive Definite matrices with O(n) memory versus GMRES Arnoldi Hessenberg factorization for non-symmetric systems with O(kn) memory and restarts"
    >
      {/* Left: CG */}
      <rect x="12" y="10" width="390" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        1. Conjugate Gradient (CG): SPD Matrices
      </text>
      <text x="28" y="48" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A = Aᵀ ≻ 0 · Minimizes A-energy norm ‖x − x*‖_A
      </text>

      <rect x="28" y="62" width="358" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="82" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3-Term Recurrence (Zero Basis Storage!):
      </text>
      <text x="42" y="100" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Keep only (x_k, r_k, p_k) ⇒ O(n) RAM across 10,000 steps!
      </text>

      <rect x="28" y="128" width="358" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="148" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Why Symmetry Enables Short Recurrence:
      </text>
      <text x="42" y="166" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        A = Aᵀ collapses Hessenberg H_k to symmetric tridiagonal T_k
      </text>
      <text x="42" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cost / iter: 1 SpMV + 2 dot products + 3 axpy vector ops
      </text>

      {/* Right: GMRES */}
      <rect x="418" y="10" width="390" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. GMRES: General Non-Symmetric Invertible A
      </text>
      <text x="434" y="48" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CFD / PageRank · Minimizes residual ‖b − Ax_k‖₂
      </text>
      <rect x="434" y="62" width="358" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="448" y="82" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Arnoldi Factorization: A Q_k = Q_(k+1) H̃_k
      </text>
      <text x="448" y="100" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Solve (k+1)×k min ‖β e₁ − H̃_k y‖₂ via Givens
      </text>

      <rect x="434" y="128" width="358" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="148" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Restart Trade-Off GMRES(m) (e.g. m = 30):
      </text>
      <text x="448" y="166" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Full GMRES needs O(kn) RAM &amp; O(k²n) orthog FLOPs!
      </text>
      <text x="448" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Restarting caps RAM at O(mn), needs good M⁻¹ to avoid stalling
      </text>
    </svg>
  );
}

function PreconditioningClusteringSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Preconditioning M inverse A clusters eigenvalues around 1.0 and Algebraic Multigrid AMG V-cycle eliminates both high-frequency local and low-frequency global errors"
    >
      <defs>
        <marker id="pc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Spectral Clustering */}
      <rect x="12" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Spectral Clustering: A vs. Preconditioned M⁻¹A
      </text>
      <text x="28" y="48" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Solve M⁻¹Ax = M⁻¹b (Left) or M⁻¹/²AM⁻¹/²y = M⁻¹/²b
      </text>

      {/* Raw spectrum */}
      <text x="28" y="76" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Raw A: κ(A) = 10⁶ (eigenvalues spread 10⁻⁴ … 10²)
      </text>
      <line x1="28" y1="90" x2="380" y2="90" stroke="var(--border-strong)" strokeWidth="1.5" />
      {[36, 54, 82, 130, 190, 260, 330, 372].map((cx, i) => (
        <circle key={i} cx={cx} cy="90" r="4.5" fill="var(--danger)" />
      ))}

      {/* Clustered spectrum */}
      <text x="28" y="126" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Preconditioned M⁻¹A: κ ≈ 3 (clustered tightly near λ = 1!)
      </text>
      <line x1="28" y1="140" x2="380" y2="140" stroke="var(--border-strong)" strokeWidth="1.5" />
      {[184, 194, 202, 209, 216, 224, 232, 240].map((cx, i) => (
        <circle key={i} cx={cx} cy="140" r="4.5" fill="var(--ok)" />
      ))}
      <text x="212" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        λ ≈ 1.0
      </text>

      <rect x="28" y="166" width="356" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="181" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CG iterations plummet from ~3,200 → ~14!
      </text>

      {/* Right: AMG V-Cycle */}
      <rect x="418" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Algebraic Multigrid (AMG) V-Cycle: O(nnz) Scaling
      </text>
      <text x="434" y="48" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Smooth high-freq locally + coarse-solve low-freq error
      </text>

      {/* V-cycle nodes */}
      <rect x="438" y="64" width="112" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="494" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Fine Grid (10⁷)
      </text>

      <rect x="494" y="102" width="102" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="545" y="119" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Restrict R (10⁶)
      </text>

      <rect x="556" y="138" width="114" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Coarse Solve (10³)
      </text>

      <rect x="630" y="102" width="102" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="681" y="119" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Prolong P (10⁶)
      </text>

      <rect x="676" y="64" width="112" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="732" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post-Smooth (10⁷)
      </text>

      <line x1="514" y1="92" x2="528" y2="102" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="566" y1="128" x2="584" y2="138" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="642" y1="138" x2="660" y2="128" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="700" y1="102" x2="716" y2="92" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#pc-arr-ok)" />

      <text x="613" y="182" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        κ(M⁻¹A) = O(1) independent of mesh size n!
      </text>
    </svg>
  );
}

export const sparseIterativeSolversAndPreconditioningTopic: Topic = {
  id: 'sparse-iterative-solvers-preconditioning',
  number: '8.2',
  title: 'Large Sparse Linear Systems: CG, GMRES & Preconditioning',
  summary:
    'Understand why O(n²) fill-in breaks direct LU/Cholesky on 10M-unknown systems, derive Conjugate Gradient (CG) √κ(A) convergence, contrast GMRES with Arnoldi restarts, and apply Jacobi, ILU/IC, and Algebraic Multigrid (AMG) preconditioning across CFD, Graphs, PageRank, and Hessian-Free optimization.',
  status: 'ready',
  sections: [
    {
      id: 'sparse-fill-in-and-krylov-subspaces',
      number: '8.2.1',
      title: 'Why Dense LU/Cholesky Crashes on 10M Unknowns & Krylov Subspaces',
      depth: 'concept',
      summary:
        'Contrast O(n²) fill-in in direct Lower–Upper (LU) and Cholesky solvers against O(nnz) matrix-free Krylov subspace solvers built on Sparse Matrix–Vector Multiplication (SpMV).',
      prerequisites: ['Chapter 1 (PA = LU Factorization)', 'Chapter 4 (Eigenvalues & PSD)'],
      terms: [
        'Matrix Fill-In',
        'Compressed Sparse Row (CSR)',
        'Sparse Matrix–Vector Multiplication (SpMV)',
        'Krylov Subspace',
        'Polynomial Approximation',
      ],
      slides: [
        {
          id: 'sparse-fill-in-vs-matrix-free',
          title: 'The O(n²) Fill-In Wall: Why Direct LU/Cholesky Fails at 10M Unknowns',
          subtitle:
            'Why 10M-unknown Partial Differential Equations (PDEs) and graphs explode Random-Access Memory (RAM) under Lower–Upper (LU) factorization, while Compressed Sparse Row (CSR) Krylov solvers stay O(nnz)',
          tag: 'Basics · Memory Wall',
          fragments: 3,
          takeaway:
            'Direct LU/Cholesky creates massive non-zero fill-in (up to O(n²) memory), whereas matrix-free Krylov methods need only Sparse Matrix–Vector Multiplication (SpMV) in O(nnz) FLOPs and O(n) extra RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SparseFillInVsKrylovSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Sparse Graphs &amp; CSR Storage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      3D Finite Element Method (FEM) meshes, power grids, and web graphs have number of non-zeros{' '}
                      <MathFormula tex="\text{nnz} \approx 7n \ll n^2" />. Storing <MathFormula tex="A" /> in{' '}
                      <strong>Compressed Sparse Row (CSR)</strong> (<code>row_ptr</code>, <code>col_idx</code>,{' '}
                      <code>values</code>) takes ~840 MB for <MathFormula tex="n = 10^7" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Graph Fill-In Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Gaussian elimination (<code>LU</code> / Cholesky) eliminates variable <MathFormula tex="i" /> by
                      connecting all its neighbors into a clique. Even with nested-dissection reordering, a 3D{' '}
                      <MathFormula tex="10^7" />-node PDE suffers <MathFormula tex="O(n^{5/3})" /> fill-in (Terabytes!)
                      and <MathFormula tex="O(n^{7/3})" /> FLOPs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Matrix-Free Krylov Subspaces
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Iterative solvers NEVER touch or factor <MathFormula tex="A" />’s entries—they only invoke{' '}
                      <MathFormula tex="v \mapsto Av" /> via Sparse Matrix–Vector Multiplication (SpMV) or a Hessian–Vector
                      callback, searching inside <MathFormula tex="\mathcal{K}_k(A, r_0)" /> in <MathFormula tex="O(\text{nnz})" />{' '}
                      per step!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three SVG panels from left to right—together they explain why large scientific and graph
                systems abandon textbook Gaussian elimination:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (What <code>nnz</code> and <code>CSR</code> mean):</strong> <code>nnz</code> counts
                  non-zero entries in <MathFormula tex="A" />. <strong>Compressed Sparse Row (CSR)</strong> stores only
                  those values plus their column indices and row start offsets—taking ~840 MB instead of 800 TB dense
                  for a 10M-node 3D mesh!
                </li>
                <li>
                  <strong>Panel 2 (Fill-in Wall):</strong> Eliminating node <MathFormula tex="i" /> in{' '}
                  <code>LU</code>/Cholesky links all its neighbors into a dense clique, turning zeros into non-zeros
                  (fill-in) until RAM runs out.
                </li>
                <li>
                  <strong>Panel 3 (Matrix-Free):</strong> Any black-box function computing{' '}
                  <MathFormula tex="v \mapsto Av" /> (CSR SpMV, finite-difference CFD, or Pearlmutter HVP) drives a
                  Krylov solver with zero factorization and <MathFormula tex="O(n)" /> scratch memory!
                </li>
              </ul>
              <Callout kind="production" title="When Direct Solvers Still Win">
                If <MathFormula tex="n \le 50{,}000" /> (or 2D banded meshes with small separator width) and you must
                solve for thousands of right-hand sides <MathFormula tex="b_1, b_2, \dots" />, a single sparse Cholesky
                factorization (e.g., CHOLMOD / PARDISO) amortizes well. Beyond ~1M 3D unknowns, fill-in breaks RAM and
                iterative Krylov + Preconditioning is mandatory.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Iterative Methods for Sparse Linear Systems',
              authors: 'Saad, Y.',
              venue: 'SIAM (2nd Edition)',
              year: 2003,
            },
            {
              label: 'Numerical Linear Algebra',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'krylov-subspace-polynomial-view',
          title: 'Krylov Subspaces & Polynomial Approximation: xₖ = x₀ + pₖ₋₁(A) r₀',
          subtitle:
            'Why iterative Krylov methods like Conjugate Gradient (CG) on Symmetric Positive Definite (SPD) matrices act as optimal minimax polynomials across all eigenvalues simultaneously',
          tag: 'Formal Theory · Krylov Polynomials',
          fragments: 2,
          takeaway:
            'Every Krylov iterate x_k ∈ x₀ + K_k(A, r₀) encodes a degree-k polynomial q_k(A)e₀ with q_k(0) = 1, letting CG crush all eigenvalues in O(√κ) steps instead of Steepest Descent’s O(κ) zig-zag.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KrylovPolynomialSvg />
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.75rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Symbol Glossary:</strong>{' '}
                  <MathFormula tex="r_0 = b - A x_0" /> = initial <strong>residual</strong> (how far guess{' '}
                  <MathFormula tex="x_0" /> is from solving <MathFormula tex="Ax = b" />);{' '}
                  <MathFormula tex="\mathcal{K}_k(A, r_0)" /> = <MathFormula tex="k" />-dimensional subspace built by
                  multiplying <MathFormula tex="r_0" /> by <MathFormula tex="A" /> <MathFormula tex="k-1" /> times;{' '}
                  <MathFormula tex="q_k(\lambda)" /> = degree-<MathFormula tex="k" /> error-damping polynomial evaluated
                  at each eigenvalue <MathFormula tex="\lambda_i" /> with constraint <MathFormula tex="q_k(0)=1" />.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Polynomial Error Representation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Any <MathFormula tex="x_k \in x_0 + \text{span}\{r_0, Ar_0, \dots, A^{k-1}r_0\}" /> has the form{' '}
                      <MathFormula tex="x_k = x_0 + p_{k-1}(A)r_0" />. Since <MathFormula tex="r_0 = A e_0" />{' '}
                      (where <MathFormula tex="e_0 = x^* - x_0" />), the error is{' '}
                      <MathFormula tex="e_k = (I - A p_{k-1}(A))e_0 = q_k(A)e_0" /> with <MathFormula tex="q_k(0) = 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Krylov Beats Steepest Descent
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Steepest Descent only uses <MathFormula tex="r_k" /> greedily, forgetting prior directions and
                      bouncing across narrow valleys at rate <MathFormula tex="(\kappa - 1)/(\kappa + 1)" />. Krylov
                      solvers optimize <MathFormula tex="q_k" /> over the <em>entire</em> <MathFormula tex="k" />-step
                      subspace, annihilating clustered eigenvalues rapidly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Connect the two halves of the SVG directly to see why Krylov methods crush Steepest Descent:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Building <MathFormula tex="\mathcal{K}_k" />):</strong> Start with initial residual{' '}
                  <MathFormula tex="r_0 = b - Ax_0" />. Each matrix–vector multiply adds one higher power{' '}
                  <MathFormula tex="A^{k-1} r_0" />, so any vector in <MathFormula tex="x_0 + \mathcal{K}_k(A, r_0)" />{' '}
                  equals <MathFormula tex="x_0 + p_{k-1}(A) r_0" /> for a polynomial <MathFormula tex="p_{k-1}" />.
                </li>
                <li>
                  <strong>Right Panel (Damping the Spectrum):</strong> Expanding the initial error{' '}
                  <MathFormula tex="e_0 = x^* - x_0" /> in eigenvectors gives{' '}
                  <MathFormula tex="e_k = \sum_i c_i q_k(\lambda_i) v_i" />. CG implicitly picks the optimal polynomial{' '}
                  <MathFormula tex="q_k" /> pinned at <MathFormula tex="q_k(0)=1" /> that drives{' '}
                  <MathFormula tex="|q_k(\lambda)|" /> tiny everywhere on <MathFormula tex="[\lambda_{\min}, \lambda_{\max}]" />!
                </li>
                <li>
                  <strong>Clustered Eigenvalue Bonus:</strong> If <MathFormula tex="A" /> has only{' '}
                  <MathFormula tex="m \ll n" /> tight eigenvalue clusters, placing one root per cluster kills the
                  residual in roughly <MathFormula tex="m" /> steps even when <MathFormula tex="n = 10^7" />!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Numerical Linear Algebra',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'krylov-cg-2x2-worked-example',
          title: 'Worked 2×2 Conjugate Gradient Trace: Exact Solution in 2 Steps!',
          subtitle: 'Hand-verify every vector, dot product, residual orthogonality, and A-conjugacy by eye',
          tag: 'Worked Example · Section 8.2.1',
          fragments: 2,
          takeaway:
            'On a 2×2 SPD system A = [[3,1],[1,3]], b = [2,0], CG builds two A-orthogonal directions p₀, p₁ (p₀ᵀ A p₁ = 0) and lands on the exact answer x* = [3/4, −1/4]ᵀ in exactly 2 steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Setup: <MathFormula tex="A = \begin{bmatrix}3 &amp; 1\\ 1 &amp; 3\end{bmatrix}" /> (SPD,{' '}
                  <MathFormula tex="\lambda = 2, 4" />), <MathFormula tex="b = \begin{bmatrix}2\\ 0\end{bmatrix}" />,{' '}
                  <MathFormula tex="x_0 = \begin{bmatrix}0\\ 0\end{bmatrix}" />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Initial residual: <MathFormula tex="r_0 = b - A x_0 = [2, 0]^T" />. Set first search direction{' '}
                  <MathFormula tex="p_0 = r_0 = [2, 0]^T" />. (True solution:{' '}
                  <MathFormula tex="x^* = [3/4, -1/4]^T" />.)
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Iteration k = 0 (Along p₀)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <div><MathFormula tex="A p_0 = [6, 2]^T" /></div>
                      <div>
                        <MathFormula tex="\alpha_0 = \dfrac{r_0^T r_0}{p_0^T A p_0} = \dfrac{4}{12} = \dfrac{1}{3}" />
                      </div>
                      <div>
                        <MathFormula tex="x_1 = x_0 + \tfrac{1}{3} p_0 = \left[\tfrac{2}{3},\; 0\right]^T" />
                      </div>
                      <div>
                        <MathFormula tex="r_1 = r_0 - \tfrac{1}{3} A p_0 = \left[0,\; -\tfrac{2}{3}\right]^T" />{' '}
                        (note: <MathFormula tex="r_0^T r_1 = 0" />!)
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Iteration k = 1 (A-Conjugate p₁)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <div>
                        <MathFormula tex="\beta_0 = \dfrac{r_1^T r_1}{r_0^T r_0} = \dfrac{4/9}{4} = \dfrac{1}{9}" />
                      </div>
                      <div>
                        <MathFormula tex="p_1 = r_1 + \tfrac{1}{9} p_0 = \left[\tfrac{2}{9},\; -\tfrac{2}{3}\right]^T" />
                      </div>
                      <div>
                        <MathFormula tex="A p_1 = \left[0,\; -\tfrac{16}{9}\right]^T" />{' '}
                        (<MathFormula tex="p_0^T A p_1 = 0" />!)
                      </div>
                      <div>
                        <MathFormula tex="\alpha_1 = \dfrac{4/9}{32/27} = \dfrac{3}{8} \implies x_2 = \left[\tfrac{3}{4},\; -\tfrac{1}{4}\right]^T = x^*" />
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Notice What Happened at Step 1">
                  Because <MathFormula tex="p_0 = [2, 0]^T" /> and <MathFormula tex="A p_1 = [0, -16/9]^T" />, their
                  dot product <MathFormula tex="p_0^T A p_1 = 0" /> is visibly zero! Moving along{' '}
                  <MathFormula tex="p_1" /> finishes the <MathFormula tex="x_2" /> error <em>without undoing</em> any
                  progress already made along <MathFormula tex="p_0" />—hitting exact residual{' '}
                  <MathFormula tex="r_2 = [0, 0]^T" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing cements Krylov and Conjugate Gradient intuition like watching one tiny{' '}
                <MathFormula tex="2 \times 2" /> numerical trace land on the exact solution with zero black boxes:
              </p>
              <ul>
                <li>
                  <strong>Iteration 0 (Left card):</strong> Starting from guess <MathFormula tex="x_0 = [0, 0]^T" />,
                  our first direction equals the initial residual <MathFormula tex="p_0 = r_0 = [2, 0]^T" />. The line
                  search length <MathFormula tex="\alpha_0 = 4/12 = 1/3" /> minimizes error along <MathFormula tex="p_0" />,
                  leaving a new residual <MathFormula tex="r_1 = [0, -2/3]^T" /> strictly perpendicular to{' '}
                  <MathFormula tex="r_0" />.
                </li>
                <li>
                  <strong>Iteration 1 (Right card):</strong> Instead of chasing <MathFormula tex="r_1" /> blindly like
                  Steepest Descent (which zig-zags across the tilted ellipse), CG blends in{' '}
                  <MathFormula tex="\beta_0 p_0 = \frac{1}{9} p_0" /> so that <MathFormula tex="A p_1 = [0, -16/9]^T" />{' '}
                  becomes exactly perpendicular to <MathFormula tex="p_0" /> (<MathFormula tex="p_0^T A p_1 = 0" />).
                </li>
                <li>
                  <strong>Exact Hit:</strong> Updating <MathFormula tex="x_2 = x_1 + \frac{3}{8} p_1" /> yields{' '}
                  <MathFormula tex="[3/4, -1/4]^T" />. Check directly:{' '}
                  <MathFormula tex="3(\frac{3}{4}) + (-\frac{1}{4}) = 2" /> and{' '}
                  <MathFormula tex="\frac{3}{4} + 3(-\frac{1}{4}) = 0" />—exact zero residual!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-krylov-fill-in',
          title: 'Diagnostic Check: Sparse Fill-In vs. SpMV & Krylov Polynomial View',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Each Krylov step costs only O(nnz) via SpMV (avoiding LU fill-in), and CG terminates in at most m steps when A has only m distinct eigenvalues.',
          visual: (
            <CheckQuestion
              scenario="You must solve Ax = b for a 10M-unknown SPD 3D mesh matrix stored in CSR format (nnz ≈ 70M). Remarkably, a preconditioner clusters all 10M eigenvalues into just 5 tiny tight clusters."
              prompt="Why does matrix-free Krylov (CG) crush direct Cholesky here, and roughly how many iterations are needed?"
              options={[
                {
                  id: 'a',
                  label: 'Direct Cholesky uses O(nnz) RAM with zero fill-in, while CG needs ~10⁷ steps regardless of eigenvalues',
                  detail: 'Inverts both facts: Cholesky suffers severe fill-in, while Krylov ignores matrix dimension n once eigenvalues cluster!',
                },
                {
                  id: 'b',
                  label: 'CG stores zero filled factors (O(nnz) per SpMV) and converges in ~5–10 steps because a degree-5 polynomial q₅(λ) can place one root near each eigenvalue cluster',
                  detail: 'Zero fill-in saves terabytes of RAM, and Krylov polynomial optimality annihilates clustered spectra almost immediately.',
                },
                {
                  id: 'c',
                  label: 'CSR matrices cannot support matrix–vector products Av without converting back to dense n×n first',
                  detail: 'CSR is explicitly designed for fast O(nnz) SpMV without densifying.',
                },
                {
                  id: 'd',
                  label: 'CG must run full Gram–Schmidt against all prior vectors, costing O(n²) RAM per step',
                  detail: 'Confuses symmetric CG (3-term O(n) recurrence) with non-symmetric GMRES.',
                },
              ]}
              correctId="b"
              explanation="Direct Cholesky fills in O(n⁵/³) non-zeros on a 3D mesh (terabytes of RAM!), whereas CG only calls v ↦ Av on CSR data in O(nnz) FLOPs with zero fill-in and O(n) extra RAM. By the Krylov polynomial view e_k = q_k(A)e₀ (q_k(0)=1), 5 tight eigenvalue clusters can be damped near zero by a degree-5 polynomial placing one root inside each cluster—converging in ~5–10 iterations even at n = 10M!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this question ties together all three ideas from Section 8.2.1:
              </p>
              <ul>
                <li>
                  <strong>Memory (Option B vs. A/C):</strong> <code>CSR</code> exists specifically for{' '}
                  <MathFormula tex="O(\text{nnz})" /> matrix–vector products—never densify and never run 3D sparse
                  Cholesky once fill-in explodes past RAM!
                </li>
                <li>
                  <strong>Iterations (Polynomial Root Intuition):</strong> Because{' '}
                  <MathFormula tex="e_k = q_k(A) e_0" /> acts on each eigenvalue via <MathFormula tex="q_k(\lambda_i)" />,
                  five clusters need only a degree-5 polynomial to put one root on every cluster—explaining why{' '}
                  <em>spectral clustering</em> (Section 8.2.3 preconditioning) beats brute force by 100×–1,000×.
                </li>
                <li>
                  <strong>Why D fails:</strong> Symmetry lets CG keep just three vectors (<MathFormula tex="x_k, r_k, p_k" />),
                  not a growing Arnoldi matrix.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'cg-vs-gmres-and-convergence',
      number: '8.2.2',
      title: 'Conjugate Gradient (CG) √κ Convergence vs. GMRES & Arnoldi Restarts',
      depth: 'internals',
      summary:
        'Derive the Conjugate Gradient (CG) √κ(A) Chebyshev bound for Symmetric Positive Definite (SPD) systems and contrast CG’s O(n) 3-term recurrence against Generalized Minimal Residual (GMRES) Arnoldi storage and restarts.',
      prerequisites: ['Section 8.2.1 (Krylov Polynomials)'],
      terms: [
        'Conjugate Gradient (CG)',
        'A-Orthogonality (A-Conjugacy)',
        'Chebyshev Polynomial Bound',
        'Generalized Minimal Residual (GMRES)',
        'Arnoldi Iteration',
        'Restarted GMRES(m)',
      ],
      slides: [
        {
          id: 'cg-a-orthogonality-and-sqrt-kappa-derivation',
          title: 'Conjugate Gradient (CG) for SPD Systems: A-Orthogonality & the √κ(A) Convergence Bound',
          subtitle:
            'Derive how A-conjugate search directions p_iᵀ A p_j = 0 compress Krylov minimization into an O(n)-memory 3-term recurrence with √κ(A) iteration scaling',
          tag: 'Formal Derivation · CG Convergence',
          fragments: 0,
          takeaway:
            'Conjugate Gradient minimizes the exact A-energy norm ‖e_k‖_A over K_k(A, r₀) using O(n) memory and converges in O(√κ(A)) iterations—a quadratic speedup over Steepest Descent’s O(κ(A)).',
          visual: (
            <Derivation
              title="Derivation: Conjugate Gradient (CG) A-Orthogonality & √κ(A) Chebyshev Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Quadratic Energy Norm & A-Conjugate Basis',
                  tex: '\\phi(x) = \\tfrac{1}{2}x^T A x - b^T x \\iff \\tfrac{1}{2}\\|x - x^*\\|_A^2 + \\text{const}, \\qquad p_i^T A p_j = 0 \\; (i \\neq j)',
                  note: 'For Symmetric Positive Definite (SPD) A, minimizing φ(x) over x₀ + K_k(A, r₀) is equivalent to projecting error e₀ onto A-orthogonal directions p₀, …, p_{k-1}.',
                },
                {
                  label: 'O(n)-Memory 3-Term Recurrence',
                  tex: '\\alpha_k = \\frac{r_k^T r_k}{p_k^T A p_k}, \\quad x_{k+1} = x_k + \\alpha_k p_k, \\quad r_{k+1} = r_k - \\alpha_k A p_k, \\quad \\beta_k = \\frac{r_{k+1}^T r_{k+1}}{r_k^T r_k}, \\quad p_{k+1} = r_{k+1} + \\beta_k p_k',
                  note: 'Because A = Aᵀ and r_{k+1} ⊥ K_{k+1}, p_{k+1} is automatically A-orthogonal to ALL earlier p₀, …, p_{k-1} while storing only (x_k, r_k, p_k)!',
                },
                {
                  label: 'Minimax Optimality & Shifted Chebyshev Bound',
                  tex: '\\|e_k\\|_A = \\min_{q_k(0)=1} \\|q_k(A)e_0\\|_A \\le \\left(\\min_{q_k(0)=1} \\max_{\\lambda \\in [\\lambda_{\\min}, \\lambda_{\\max}]} |q_k(\\lambda)|\\right) \\|e_0\\|_A \\le 2\\left(\\frac{\\sqrt{\\kappa(A)} - 1}{\\sqrt{\\kappa(A)} + 1}\\right)^k \\|e_0\\|_A',
                  note: 'Evaluating the degree-k Chebyshev polynomial T_k shifted to [λ_min, λ_max] proves contraction by (√κ − 1)/(√κ + 1) per step.',
                },
                {
                  label: 'Iteration Complexity: √κ(A) vs. κ(A)',
                  tex: 'k_{\\text{CG}}(\\varepsilon) \\approx \\frac{1}{2}\\sqrt{\\kappa(A)}\\,\\ln\\!\\left(\\frac{2}{\\varepsilon}\\right) \\quad \\text{vs.} \\quad k_{\\text{SD}}(\\varepsilon) \\approx \\frac{1}{2}\\kappa(A)\\,\\ln\\!\\left(\\frac{1}{\\varepsilon}\\right)',
                  note: 'When κ(A) = 10,000, Steepest Descent takes ~46,000 steps to reach ε = 10⁻⁴, whereas CG needs ~460 steps (100× fewer)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four steps of the derivation and tie them straight back to the{' '}
                <MathFormula tex="2 \times 2" /> worked trace from Section 8.2.1:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (Short Recurrence):</strong> Symmetry <MathFormula tex="A = A^T" /> collapses the
                  orthogonalization matrix into a symmetric tridiagonal matrix—so <MathFormula tex="p_{k+1}" /> is
                  automatically <MathFormula tex="A" />-orthogonal to <em>every</em> earlier direction while storing only
                  three vectors (<MathFormula tex="x_k, r_k, p_k" />).
                </li>
                <li>
                  <strong>Steps 3–4 (Chebyshev <MathFormula tex="\sqrt{\kappa}" /> Speedup):</strong> Replacing the
                  unknown optimal polynomial with the shifted Chebyshev polynomial proves the error shrinks by{' '}
                  <MathFormula tex="(\sqrt{\kappa}-1)/(\sqrt{\kappa}+1)" /> every step—cutting{' '}
                  <MathFormula tex="\kappa = 10{,}000" /> from ~46,000 Steepest Descent steps down to ~460 CG steps!
                </li>
                <li>
                  <strong>FP64 Caveat:</strong> Rounding error gradually degrades exact orthogonality, so in finite
                  precision CG behaves as an iterative solver governed by <MathFormula tex="\sqrt{\kappa(A)}" /> and
                  eigenvalue clustering rather than stopping sharply at <MathFormula tex="n" />.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Run CG on Asymmetric or Indefinite Matrices">
                If <MathFormula tex="A \neq A^T" /> or <MathFormula tex="A" /> has negative eigenvalues,{' '}
                <MathFormula tex="p_k^T A p_k" /> can hit zero or turn negative, dividing by zero or maximizing error
                instead of minimizing it. Switch to <strong>MINRES</strong> (symmetric indefinite) or{' '}
                <strong>GMRES</strong> (non-symmetric).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Methods of Conjugate Gradients for Solving Linear Systems',
              authors: 'Hestenes, M. R., & Stiefel, E.',
              venue: 'Journal of Research of the National Bureau of Standards, 49(6), 409–436',
              year: 1952,
            },
            {
              label: 'Numerical Linear Algebra',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'gmres-non-symmetric-arnoldi-restarts',
          title: 'GMRES for Non-Symmetric Systems: Arnoldi Basis, Minimum Residual & Restarts',
          subtitle:
            'How Generalized Minimal Residual (GMRES) handles non-symmetric Computational Fluid Dynamics (CFD) advection and PageRank matrices—and the O(kn) memory restart trade-off',
          tag: 'Mechanisms & Trade-Offs · Non-Symmetric Krylov',
          fragments: 3,
          takeaway:
            'GMRES works for any invertible matrix A by minimizing ‖b − Ax_k‖₂ via an orthonormal Arnoldi basis Q_k, trading CG’s O(n) memory for O(kn) storage unless capped via GMRES(m) restarts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CgVsGmresSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why CG Fails When A ≠ Aᵀ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Advection-diffusion Computational Fluid Dynamics (CFD) and PageRank operators{' '}
                      <MathFormula tex="(I - \alpha P^T)" /> are non-symmetric. By the Faber–Manteuffel theorem, no
                      general non-symmetric solver can both minimize residuals and use an <MathFormula tex="O(n)" />{' '}
                      short recurrence!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Arnoldi + Givens Least Squares
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Arnoldi builds orthonormal columns <MathFormula tex="Q_{k+1}" /> satisfying{' '}
                      <MathFormula tex="A Q_k = Q_{k+1} \tilde{H}_k" /> (upper Hessenberg). Minimizing{' '}
                      <MathFormula tex="\|b - A x_k\|_2" /> collapses to a tiny{' '}
                      <MathFormula tex="(k+1)\times k" /> least-squares solve{' '}
                      <MathFormula tex="\min \|\beta e_1 - \tilde{H}_k y\|_2" /> updated via Givens rotations!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. GMRES(m) Restart Trade-Off
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Storing <MathFormula tex="Q_k" /> grows as <MathFormula tex="O(kn)" /> RAM and{' '}
                      <MathFormula tex="O(k^2 n)" /> orthogonalization FLOPs. Restarted <code>GMRES(m)</code> (e.g.,{' '}
                      <MathFormula tex="m=30" />) resets <MathFormula tex="x_0 \leftarrow x_m" /> every{' '}
                      <MathFormula tex="m" /> steps—capping RAM at <MathFormula tex="O(mn)" />, but risking stagnation if{' '}
                      <MathFormula tex="M^{-1}A" /> is ill-conditioned.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the green left box (CG) and purple right box (GMRES) in the SVG—this memory asymmetry drives
                real-world solver architecture:
              </p>
              <ul>
                <li>
                  <strong>Why GMRES must store <MathFormula tex="Q_k" />:</strong> Without symmetry, the Faber–Manteuffel
                  theorem rules out short optimal recurrences. Arnoldi explicitly orthogonalizes every new direction
                  against all prior vectors, turning residual minimization into a tiny{' '}
                  <MathFormula tex="(k+1)\times k" /> Givens least-squares solve.
                </li>
                <li>
                  <strong>The Real RAM Bill:</strong> At <MathFormula tex="n = 10^7" />, keeping{' '}
                  <MathFormula tex="k = 200" /> Arnoldi vectors in FP64 eats{' '}
                  <MathFormula tex="200 \times 10^7 \times 8\text{ B} = 16\text{ GB}" /> just for the Krylov basis—and
                  orthogonalization FLOPs grow quadratically as <MathFormula tex="O(k^2 n)" />!
                </li>
                <li>
                  <strong>Production Playbook:</strong> Pair small-restart <code>GMRES(20–50)</code> with a strong
                  preconditioner <MathFormula tex="M^{-1}" /> so it converges before restarting, or switch to{' '}
                  <code>BiCGSTAB</code> when memory is severely constrained.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'GMRES: A Generalized Minimal Residual Algorithm for Solving Nonsymmetric Linear Systems',
              authors: 'Saad, Y., & Schultz, M. H.',
              venue: 'SIAM Journal on Scientific and Statistical Computing, 7(3), 856–869',
              year: 1986,
            },
            {
              label: 'Iterative Methods for Sparse Linear Systems',
              authors: 'Saad, Y.',
              venue: 'SIAM (2nd Edition)',
              year: 2003,
            },
          ],
        },
        {
          id: 'check-cg-vs-gmres',
          title: 'Diagnostic Check: Choosing Between CG & GMRES(m) and Scaling with √κ(A)',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'CG requires SPD symmetry and converges in O(√κ) iterations with O(n) memory, while GMRES handles non-symmetric systems via Arnoldi Q_k at O(kn) memory (capped via GMRES(m) restarts).',
          visual: (
            <CheckQuestion
              scenario="A staff engineer faces two 5M-unknown sparse systems: System (1) is an SPD 3D elasticity stiffness matrix with κ(A) = 10,000; System (2) is a non-symmetric CFD advection-diffusion Jacobian (A ≠ Aᵀ)."
              prompt="Which solver pairing and scaling statement is accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Use GMRES for System (1) because CG requires O(kn) Arnoldi memory; use CG for System (2)',
                  detail: 'Swaps the symmetry requirement and memory complexity of CG vs. GMRES.',
                },
                {
                  id: 'b',
                  label: 'Use CG for both systems; CG cuts iterations from O(κ²) to O(κ) on non-symmetric matrices',
                  detail: 'CG works identically when A ≠ Aᵀ and scales linearly with κ(A).',
                },
                {
                  id: 'c',
                  label: 'Use CG for SPD System (1) (O(n) memory, O(√κ) ≈ 100× fewer steps than Steepest Descent); use GMRES(m) for non-symmetric System (2) (Arnoldi basis Q_m, O(mn) RAM)',
                  detail: 'Respects SPD requirement of CG, Chebyshev √κ(A) bound, and Arnoldi restart memory trade-off.',
                },
                {
                  id: 'd',
                  label: 'Use dense Cholesky for System (1) and Steepest Descent for System (2) to avoid fill-in',
                  detail: 'Dense Cholesky on 5M unknowns avoids fill-in while Steepest Descent matches Krylov convergence.',
                },
              ]}
              correctId="c"
              explanation="System (1) is Symmetric Positive Definite (SPD), so Conjugate Gradient (CG) applies directly—using only 3 vectors (O(n) memory) and scaling as √κ(A) = √10,000 = 100 instead of Steepest Descent's O(κ) = 10,000! System (2) is non-symmetric (A ≠ Aᵀ), where CG's short recurrence breaks down; Generalized Minimal Residual (GMRES(m)) builds an orthonormal Arnoldi basis of size m (capping memory at O(mn)) and solves the tiny (m+1)×m residual minimization."
            />
          ),
          notes: (
            <>
              <p>
                Notice Option D is doubly wrong: dense Cholesky on 5M unknowns needs{' '}
                <MathFormula tex="(5\times 10^6)^2 \times 8\text{ B} = 200\text{ TB}" /> of RAM, and Steepest Descent
                scales as <MathFormula tex="O(\kappa)" /> rather than <MathFormula tex="O(\sqrt{\kappa})" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'preconditioning-amg-and-cg-lab',
      number: '8.2.3',
      title: 'Preconditioning (Jacobi, ILU, AMG), Staff Applications & CG/K-FAC Lab',
      depth: 'sota',
      summary:
        'Slashing Krylov iteration counts 100× via Jacobi, Incomplete Cholesky / Incomplete LU (IC/ILU), and Algebraic Multigrid (AMG), examining Staff production systems (CFD, Graph Laplacians, PageRank, Hessian-Free), and running MatrixCalculusAndCgSolverLab.',
      prerequisites: ['Section 8.2.2 (CG & GMRES)'],
      terms: [
        'Preconditioned Conjugate Gradient (PCG)',
        'Jacobi Preconditioner',
        'Incomplete Cholesky / Incomplete LU (IC / ILU)',
        'Algebraic Multigrid (AMG)',
        'Graph Laplacian',
        'Hessian-Free Optimization',
      ],
      slides: [
        {
          id: 'preconditioning-jacobi-ilu-amg',
          title: 'Preconditioning M⁻¹A x = M⁻¹b: Slashing Iterations 100× with Jacobi, ILU & AMG',
          subtitle:
            'Transform ill-conditioned spectra into clustered eigenvalues around 1.0 using Jacobi, Incomplete Cholesky / Incomplete Lower–Upper (IC / ILU), and Graphics Processing Unit (GPU)-accelerated Algebraic Multigrid (AMG)',
          tag: 'Advanced Trade-Offs · Preconditioning',
          fragments: 3,
          takeaway:
            'Preconditioning solves M z_k = r_k inside Preconditioned Conjugate Gradient (PCG) to shrink √κ(M⁻¹A), with Algebraic Multigrid (AMG) achieving O(1) mesh-independent iteration counts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PreconditioningClusteringSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Jacobi (Diagonal) M = diag(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dividing each row by <MathFormula tex="A_{ii}" /> is trivially <MathFormula tex="O(n)" /> and
                      embarrassingly parallel on Graphics Processing Units (GPUs). Great for heterogeneous unit scales,
                      but cannot couple distant nodes—so PDE conditioning still grows as <MathFormula tex="O(N^2)" />{' '}
                      with grid resolution <MathFormula tex="N" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Incomplete Cholesky / ILU(k)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Computes sparse <code>LLᵀ</code> (IC) or <code>LU</code> (ILU) while dropping entries outside{' '}
                      <MathFormula tex="A" />’s sparsity pattern (fill level <MathFormula tex="0" /> or{' '}
                      <MathFormula tex="k" />). Cuts iterations 5–20×, but triangular forward/back solves are sequential
                      (GPU stacks use level-scheduling or polynomial Chebyshev smoothers).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Algebraic Multigrid (AMG)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Combines local smoothers (killing <em>high-frequency</em> error) with coarsened restriction/prolongation
                      operators <MathFormula tex="P^T A P" /> (killing <em>low-frequency</em> global error). Achieves{' '}
                      <MathFormula tex="\kappa(M^{-1}A) = O(1)" /> and <MathFormula tex="O(\text{nnz})" /> total work!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two halves of the SVG together—preconditioning attacks the Krylov polynomial bound from
                inside the operator:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Spectral Clustering):</strong> Raw <MathFormula tex="A" /> spreads eigenvalues
                  across 6 orders of magnitude (<MathFormula tex="\kappa = 10^6" />). A good preconditioner{' '}
                  <MathFormula tex="M \approx A" /> clusters <MathFormula tex="M^{-1} A" /> tightly around{' '}
                  <MathFormula tex="\lambda = 1" />, crashing CG iterations from ~3,200 down to ~14!
                </li>
                <li>
                  <strong>Right Panel (Why AMG Beats Jacobi &amp; ILU):</strong> Local smoothers (Jacobi / Gauss–Seidel)
                  erase jagged high-frequency error fast, while smooth low-frequency waves stall. Projecting down the
                  V-cycle makes low-frequency waves look jagged on the coarse grid—fixing both scales in{' '}
                  <MathFormula tex="O(\text{nnz})" /> work!
                </li>
                <li>
                  <strong>PCG Invariant:</strong> Always choose <MathFormula tex="M" /> itself to be SPD so Preconditioned
                  CG stays valid in the <MathFormula tex="M" />-inner product (<MathFormula tex="z_k = M^{-1} r_k" />).
                </li>
              </ul>
              <Callout kind="research" title="2024–2026 GPU Krylov Stacks">
                Modern GPU solver libraries (NVIDIA AmgX, PETSc+Kokkos, Hypre) replace sequential{' '}
                <code>ILU</code> triangular sweeps inside AMG smoothers with matrix-free <strong>Chebyshev polynomial</strong>{' '}
                or <strong>l1-Jacobi</strong> smoothers—turning every preconditioner step into pure parallel{' '}
                <code>SpMV</code> kernels saturating HBM bandwidth!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Iterative Methods for Sparse Linear Systems',
              authors: 'Saad, Y.',
              venue: 'SIAM (2nd Edition)',
              year: 2003,
            },
            {
              label: 'Multigrid',
              authors: 'Trottenberg, U., Oosterlee, C. W., & Schüller, A.',
              venue: 'Academic Press',
              year: 2001,
            },
          ],
        },
        {
          id: 'staff-apps-cfd-pagerank-hessian-free',
          title: 'Staff/Principal Production Systems: CFD, Graph Laplacians, PageRank & Hessian-Free Training',
          subtitle:
            'Iteration counts to 10⁻⁸ relative residual on a 10⁶-unknown 3D anisotropic Poisson / Graph Laplacian (κ ≈ 10⁶) across Preconditioned Conjugate Gradient (PCG) and Algebraic Multigrid (AMG)',
          tag: 'Staff Applications · Production Systems',
          fragments: 0,
          takeaway:
            'Combining Krylov solvers with Algebraic Multigrid (AMG) or Hessian–Vector Products (HVP) delivers 100×–1,000× speedups across CFD pressure projection, Graph Laplacians, PageRank, and Hessian-Free neural training.',
          visual: (
            <MetricChart
              title="Iterations to 10⁻⁸ Residual on 10⁶-DOF 3D Elliptic / Graph Laplacian (κ ≈ 10⁶)"
              defaultScale="log"
              items={[
                {
                  label: 'AMG-Preconditioned CG',
                  sublabel: 'O(1) mesh-independent κ_eff ≈ 3 · ~14 V-cycles',
                  value: 14,
                  displayValue: '14 iters',
                  tone: 'ok',
                },
                {
                  label: 'Incomplete Cholesky IC(0) PCG',
                  sublabel: 'Zero-fill sparse factor · sequential tri-solve',
                  value: 220,
                  displayValue: '220 iters',
                  tone: 'accent',
                },
                {
                  label: 'Jacobi-Preconditioned CG',
                  sublabel: 'Diagonal scaling only · misses global low-freq modes',
                  value: 1400,
                  displayValue: '1,400 iters',
                  tone: 'warn',
                },
                {
                  label: 'Unpreconditioned CG',
                  sublabel: 'Scales as O(√κ) ≈ 10³ · stalls on anisotropy',
                  value: 3200,
                  displayValue: '3,200 iters',
                  tone: 'warn',
                },
                {
                  label: 'Steepest Descent (Unprecond)',
                  sublabel: 'Scales as O(κ) ≈ 10⁶ · unusable in production',
                  value: 1000000,
                  displayValue: '>10⁶ (fails)',
                  tone: 'danger',
                },
              ]}
              footnote="Order-of-magnitude scaling on a 3D anisotropic elliptic / weighted graph Laplacian (κ ≈ 10⁶): AMG-PCG beats unpreconditioned CG by >200× and Steepest Descent by >70,000×."
            />
          ),
          notes: (
            <>
              <p>Four canonical Staff/Principal engineering systems powered by this chapter:</p>
              <ol>
                <li>
                  <strong>Computational Fluid Dynamics (CFD) Pressure-Poisson Projection:</strong> Every incompressible
                  Navier–Stokes timestep solves a massive sparse SPD Poisson equation{' '}
                  <MathFormula tex="\nabla^2 p = \nabla \cdot u^*" /> via <code>AMG-PCG</code> (OpenFOAM, NVIDIA AmgX,
                  PETSc), often taking 70%+ of cluster runtime.
                </li>
                <li>
                  <strong>Graph Laplacians &amp; Spectral Clustering:</strong> Solving <MathFormula tex="L x = b" /> where{' '}
                  <MathFormula tex="L = D - W" /> (symmetric PSD) computes random-walk hitting times, electrical flows,
                  semi-supervised label propagation, and graph coarsening in near-linear <MathFormula tex="O(m \log n)" />{' '}
                  time.
                </li>
                <li>
                  <strong>Web-Scale PageRank &amp; Markov Steady States:</strong> Solving the non-symmetric linear system{' '}
                  <MathFormula tex="(I - \alpha P^T)x = (1 - \alpha)v" /> (where damping <MathFormula tex="\alpha \approx 0.85" />{' '}
                  bounds <MathFormula tex="\kappa" />) via preconditioned <code>GMRES</code> or accelerated Power
                  Iteration.
                </li>
                <li>
                  <strong>Hessian-Free Deep Optimization &amp; Implicit Layers:</strong> Running truncated{' '}
                  <code>CG</code> (10–50 steps) with Pearlmutter <strong>Hessian–Vector Products (HVP)</strong> /
                  Generalized Gauss–Newton products <MathFormula tex="J^T H_z J v" /> (Martens 2010), and solving{' '}
                  <MathFormula tex="(I - J_f^T) v = g" /> via <code>GMRES</code> in Deep Equilibrium (DEQ) implicit
                  differentiation!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Deep Learning via Hessian-Free Optimization',
              authors: 'Martens, J.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2010,
            },
            {
              label: 'Multigrid',
              authors: 'Trottenberg, U., Oosterlee, C. W., & Schüller, A.',
              venue: 'Academic Press',
              year: 2001,
            },
            {
              label: 'Iterative Methods for Sparse Linear Systems',
              authors: 'Saad, Y.',
              venue: 'SIAM (2nd Edition)',
              year: 2003,
            },
          ],
        },
        {
          id: 'matrix-calculus-and-cg-solver-lab',
          title: 'Interactive Lab: Matrix Calculus, Kronecker K-FAC & Conjugate Gradient Solver',
          subtitle:
            'Run Predict–Observe–Explain (POE) at Step 0 to forecast Conjugate Gradient (CG) A-conjugate convergence vs. Steepest Descent zig-zagging, Preconditioned CG (PCG) conditioning collapse, and Kronecker K-FAC compression',
          tag: 'Interactive Lab · Section 8.2.3',
          fragments: 0,
          takeaway:
            'A-conjugate CG steps eliminate zig-zagging in √κ(A) scaling, preconditioning clusters M⁻¹A to collapse iterations 30×+, and Kronecker K-FAC turns O(d⁴) Fisher matrices into O(d²) matrix products.',
          visual: <MatrixCalculusAndCgSolverLab />,
          notes: (
            <>
              <p>
                Step through all four presets from Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>Step 1 / Factor</strong> → <strong>Trajectory / Apply</strong> →{' '}
                <strong>Verdict &amp; Witness</strong>) and compare each prediction against the live trajectory:
              </p>
              <ol>
                <li>
                  <strong>Well-Cond CG (<MathFormula tex="\kappa = 2" />):</strong> Verify <MathFormula tex="p_0^T A p_1 = 0" />{' '}
                  so CG hits <MathFormula tex="x^* = [1, 2]^T" /> in exactly 2 steps while Steepest Descent zig-zags.
                </li>
                <li>
                  <strong>Canyon Valley (<MathFormula tex="\kappa = 50" />):</strong> Observe Steepest Descent stalling
                  at <MathFormula tex="(49/51)^k" /> (~3.9% reduction/step) while CG cancels the steep eigenmode first.
                </li>
                <li>
                  <strong>Preconditioned CG (<MathFormula tex="\kappa: 10^4 \to 4" />):</strong> Watch{' '}
                  <MathFormula tex="\sqrt{\kappa}" /> drop from <MathFormula tex="100" /> to <MathFormula tex="2" />,
                  collapsing ~460 iterations down to ~15.
                </li>
                <li>
                  <strong>Kronecker K-FAC (<MathFormula tex="d = 1024" />):</strong> Confirm 4.4 TB → 8.4 MB storage
                  compression (<MathFormula tex="524{,}288\times" />) and matrix-free{' '}
                  <MathFormula tex="G^{-1}(\nabla_W \mathcal{L})A^{-1}" /> evaluation.
                </li>
              </ol>
              <p>
                Notice how the lab brings both topics of Chapter 8 together in one interactive mental model: fast
                matrix–vector actions plus spectral preconditioning!
              </p>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Conjugate Gradient (CG)',
            'Preconditioned Conjugate Gradient (PCG)',
            'Kronecker-Factored Approximate Curvature (K-FAC)',
          ],
        },
        {
          id: 'check-preconditioning-and-kfac-synthesis',
          title: 'Diagnostic Check: AMG Preconditioning & Matrix-Free Second-Order Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Algebraic Multigrid keeps κ(M⁻¹A) = O(1) across mesh refinement by pairing local high-frequency smoothers with coarse-grid low-frequency solves, avoiding O(n²) fill-in.',
          visual: (
            <CheckQuestion
              scenario="On a 3D CFD Pressure-Poisson PDE mesh, you refine the grid so unknowns grow from n = 10⁶ to n = 8×10⁶ (doubling resolution along each axis, raising κ(A) by 4×). You compare Direct Cholesky, Jacobi-PCG, and Algebraic Multigrid (AMG)-PCG."
              prompt="How do memory and iteration counts scale across these three solvers as n increases 8×?"
              options={[
                {
                  id: 'a',
                  label: 'Direct Cholesky memory scales linearly as 8×; Jacobi-PCG iterations stay constant; AMG-PCG iterations quadruple',
                  detail: 'Assumes direct Cholesky has zero fill-in while Jacobi handles global low-frequency modes.',
                },
                {
                  id: 'b',
                  label: 'Jacobi-PCG cuts iterations by 4× because diagonal entries scale with grid spacing',
                  detail: 'Diagonal scaling fixes unit differences but cannot propagate pressure waves globally.',
                },
                {
                  id: 'c',
                  label: 'Direct Cholesky and AMG-PCG both require O(n²) memory to store coarse-grid operators',
                  detail: 'Confuses sparse AMG prolongation hierarchy (O(nnz)) with dense Cholesky fill-in.',
                },
                {
                  id: 'd',
                  label: 'Direct Cholesky suffers severe fill-in (≫ 8× RAM); Jacobi-PCG iterations double (~2× since √(4κ) = 2√κ); AMG-PCG stays at O(1) iterations and O(nnz) memory',
                  detail: '3D Cholesky fill-in grows superlinearly O(n⁵/³); Jacobi only sees √κ double; AMG coarse grids kill low-frequency modes at O(1) κ_eff.',
                },
              ]}
              correctId="d"
              explanation="Doubling 3D mesh resolution multiplies n by 8× and raises Poisson condition number κ(A) by 4×. Direct Cholesky fill-in grows as O(n⁵/³) (8⁵/³ = 32× more RAM!), Jacobi-PCG cannot remove global low-frequency error so its iterations scale with √κ (doubling when κ quadruples), whereas Algebraic Multigrid (AMG) pairs local high-frequency smoothers with coarse-grid low-frequency solves to keep κ(M⁻¹A) = O(1) and memory O(nnz)!"
            />
          ),
          notes: (
            <>
              <p>
                Double-check the exact scaling laws when 3D grid resolution doubles along every axis (spacing{' '}
                <MathFormula tex="h \to h/2" />):
              </p>
              <ul>
                <li>
                  <strong>Unknowns &amp; Conditioning:</strong> Grid nodes grow by{' '}
                  <MathFormula tex="2^3 = 8\times" /> while the elliptic Poisson condition number{' '}
                  <MathFormula tex="\kappa(A) \propto h^{-2}" /> quadruples (<MathFormula tex="4\times" />).
                </li>
                <li>
                  <strong>Why Option D wins:</strong> Direct 3D Cholesky fill-in explodes by{' '}
                  <MathFormula tex="8^{5/3} = 32\times" /> in memory; Jacobi-PCG fixes only local diagonal scaling, so
                  its iteration count follows <MathFormula tex="\sqrt{4\kappa} = 2\sqrt{\kappa}" /> (doubling). Only{' '}
                  <strong>AMG-PCG</strong> resolves both high-frequency local error and low-frequency global waves,
                  keeping <MathFormula tex="\kappa(M^{-1}A) = O(1)" /> and memory <MathFormula tex="O(\text{nnz})" />.
                </li>
                <li>
                  <strong>Chapter 8 Synthesis:</strong> In Hessian-Free deep optimization, Pearlmutter <code>HVP</code>{' '}
                  provides the fast matrix–vector oracle while <code>PCG</code>, <code>K-FAC</code>, and{' '}
                  <code>SOAP</code> cluster the curvature spectrum without allocating any <MathFormula tex="n\times n" />{' '}
                  matrices!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
