import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function AmgVCycleSvg() {
  return (
    <svg
      viewBox="0 0 740 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Algebraic Multigrid V-cycle showing smoothing high-frequency error, restricting to coarser algebraic grids, exact coarse solve, and prolongating corrections back up"
    >
      {/* V-cycle lines */}
      <line x1="115" y1="45" x2="215" y2="100" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="215" y1="100" x2="310" y2="152" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="310" y1="152" x2="370" y2="180" stroke="var(--teal)" strokeWidth="2.4" />
      <line x1="370" y1="180" x2="430" y2="152" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="430" y1="152" x2="525" y2="100" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="525" y1="100" x2="625" y2="45" stroke="var(--ok)" strokeWidth="2.4" />

      {/* Nodes */}
      {[
        { x: 115, y: 45, label: 'Level 0 (1M)', sub: 'Pre-smooth', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 215, y: 100, label: 'Level 1 (150k)', sub: 'Smooth', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 310, y: 152, label: 'Level 2 (20k)', sub: 'Smooth', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
        { x: 370, y: 180, label: 'Coarse (200)', sub: 'Direct LU!', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { x: 430, y: 152, label: 'Level 2', sub: 'Post-smooth', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { x: 525, y: 100, label: 'Level 1', sub: 'Post-smooth', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { x: 625, y: 45, label: 'Level 0 (1M)', sub: 'Post-smooth', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((n) => (
        <g key={`${n.x}-${n.y}`}>
          <circle cx={n.x} cy={n.y} r="10" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
          <rect x={n.x - 46} y={n.y === 180 ? n.y + 12 : n.y - 38} width="92" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={n.x} y={n.y === 180 ? n.y + 24 : n.y - 26} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            {n.label}
          </text>
          <text x={n.x} y={n.y === 180 ? n.y + 34 : n.y - 16} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}
      <text x="155" y="138" fontSize="10.5" fontWeight="650" fill="var(--accent)" transform="rotate(28 155 138)">
        Restrict R·r
      </text>
      <text x="530" y="156" fontSize="10.5" fontWeight="650" fill="var(--ok)" transform="rotate(-28 530 156)">
        Prolongate P·e
      </text>
    </svg>
  );
}

function HMatrixSvg() {
  return (
    <svg
      viewBox="0 0 360 195"
      style={{ width: '100%', maxWidth: 360, margin: '0 auto', display: 'block' }}
      role="img"
      aria-label="Hierarchical H-matrix partition showing dense near-field diagonal blocks and low-rank UV^T far-field off-diagonal blocks"
    >
      <rect x="90" y="10" width="176" height="176" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      {/* Far-field low-rank blocks (green) */}
      <rect x="178" y="10" width="88" height="88" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="222" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">U·Vᵀ</text>
      <text x="222" y="65" textAnchor="middle" fontSize="9" fill="var(--text-muted)">low-rank k</text>
      <rect x="90" y="98" width="88" height="88" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="134" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">U·Vᵀ</text>
      <text x="134" y="153" textAnchor="middle" fontSize="9" fill="var(--text-muted)">low-rank k</text>
      {/* Subdivided diagonal blocks */}
      <rect x="90" y="10" width="44" height="44" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="134" y="54" width="44" height="44" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="134" y="10" width="44" height="44" fill="var(--teal-soft)" stroke="var(--teal)" />
      <rect x="90" y="54" width="44" height="44" fill="var(--teal-soft)" stroke="var(--teal)" />
      <rect x="178" y="98" width="44" height="44" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="222" y="142" width="44" height="44" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="222" y="98" width="44" height="44" fill="var(--teal-soft)" stroke="var(--teal)" />
      <rect x="178" y="142" width="44" height="44" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="112" y="36" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">D</text>
      <text x="156" y="80" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">D</text>
      <text x="200" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">D</text>
      <text x="244" y="168" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">D</text>
      <text x="282" y="42" fontSize="9.5" fill="var(--ok)">Far-field: low rank</text>
      <text x="282" y="70" fontSize="9.5" fill="var(--danger)">Near-field: dense</text>
      <text x="282" y="98" fontSize="9.5" fill="var(--teal)">Medium: split again</text>
    </svg>
  );
}

export const krylovAmgAndHMatricesTopic: Topic = {
  id: 'krylov-amg-and-h-matrices',
  number: '7.3',
  title: 'Krylov Orthogonality Loss, AMG & H-Matrices',
  summary:
    'Why Conjugate Gradient and GMRES lose orthogonality in finite precision, how reorthogonalized GMRES fixes stagnation, why Algebraic Multigrid achieves O(N) optimal scaling on elliptic PDEs, and how H-matrices compress dense integral operators.',
  status: 'ready',
  sections: [
    {
      id: 'krylov-orth-loss',
      number: '7.3.1',
      title: 'Krylov Orthogonality Loss: CGS, MGS, CGS2 & CG',
      depth: 'internals',
      summary:
        'Algebraic Krylov subspaces converge fast in exact arithmetic—finite precision quietly destroys basis orthogonality unless reorthogonalized.',
      terms: ['Krylov subspace', 'Conjugate Gradient (CG)', 'GMRES', 'Arnoldi process', 'Paige theorem', 'CGS2 reorthogonalization', 'Preconditioning'],
      slides: [
        {
          id: 'krylov-primer',
          title: 'Iterative Solvers: Building the Optimal Krylov Polynomial',
          subtitle: 'Finding x ∈ span{b, Ab, A²b, …, Aᵐ⁻¹b} using only SpMV products',
          tag: 'Primer',
          takeaway: 'Krylov methods need only y = Ax (no matrix factorization!). Memory is O(N) for CG and O(mN) for GMRES(m).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Conjugate Gradient (CG — SPD only)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Short <strong>3-term recurrence</strong>! Only stores 4 vectors in RAM. Error drops like{' '}
                    <MathFormula tex="2\left(\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}\right)^k" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">GMRES(m) (General Non-Symmetric)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Stores all <MathFormula tex="m" /> orthonormal Arnoldi basis vectors <MathFormula tex="Q_m" /> (restarts every <MathFormula tex="m" /> steps) and minimizes <MathFormula tex="\|b - Ax_k\|_2" /> monotonically.
                  </p>
                </div>
              </div>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>Boundary note:</strong> Spectral convergence proofs live in Linear Algebra; here we focus on <em>finite-precision stability</em>—what breaks in IEEE 754 float64!
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                In exact arithmetic, Lanczos (inside CG) and Arnoldi (inside GMRES) produce perfectly orthogonal basis vectors <MathFormula tex="q_i^T q_j = \delta_{ij}" />.
              </p>
              <p>
                In <strong>finite precision</strong>, rounding errors excite tiny copies of already-converged extreme eigenvectors. Once an eigenvalue converges, orthogonality collapses violently: <MathFormula tex="\|Q^T Q - I\|_F \to O(1)" />!
              </p>
            </div>
          ),
        },
        {
          id: 'krylov-reorth-code',
          title: 'Fixing Arnoldi Drift: CGS vs. MGS vs. CGS2 (DGKS)',
          subtitle: 'Why "twice is enough" (Kahan–Parlett) restores machine-precision orthogonality',
          tag: 'Code',
          takeaway: 'In GMRES, 1-pass CGS fails early and MGS drifts like O(ε·κ); running CGS twice (CGS2) keeps ‖QᵀQ−I‖ ≈ 10⁻¹⁵ AND uses fast BLAS-2 GEMV!',
          visual: (
            <CodeWalkthrough
              title="Reorthogonalized Arnoldi Step (CGS2 / DGKS)"
              filename="arnoldi_cgs2.py"
              language="python"
              code={`import numpy as np

def arnoldi_cgs2(Q, w):
    # Q has shape (n, k) with orthonormal columns
    h1 = Q.T @ w          # BLAS-2 GEMV pass 1 (parallel!)
    w  = w - Q @ h1

    # Second pass ("twice is enough" — Kahan-Parlett)
    h2 = Q.T @ w
    w  = w - Q @ h2

    h = h1 + h2           # exact total projection
    beta = np.linalg.norm(w)
    return h, beta, (w / beta)`}
              steps={[
                {
                  title: 'Pass 1: Fast BLAS-2 matrix-vector projection',
                  lines: [4, 6],
                  tag: 'CGS-1',
                  explanation: 'Unlike MGS (which forces sequential dot products one column at a time), CGS runs a single GEMV—much faster on GPUs and multi-core CPUs, though vulnerable to cancellation if w lies nearly in span(Q).',
                },
                {
                  title: 'Pass 2: Reorthogonalize cancels residual drift',
                  lines: [8, 10],
                  tag: 'CGS-2',
                  explanation: 'By Kahan–Parlett ("twice is enough"), a second projection drives orthogonality loss straight back down to O(ε) ≈ 10⁻¹⁵—even when κ(A) = 10¹²!',
                },
                {
                  title: 'Accumulate projection coefficients',
                  lines: [12, 14],
                  tag: 'HESSENBERG',
                  explanation: 'Adding h1 + h2 updates the Hessenberg matrix H faithfully. Production GPU solvers (Trilinos, PETSc, cuSOLVER) use CGS2 (or Householder GMRES) for rock-solid convergence.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>What about CG / Lanczos?</strong> Paige’s Theorem (1971) explains a weird phenomenon: CG still converges in finite precision <em>without</em> reorthogonalizing, because orthogonality is only lost <em>after</em> a Ritz eigenvalue has already converged—causing CG to waste extra iterations computing harmless “ghost” duplicate eigenvalues instead of diverging completely! Still, on poorly conditioned matrices, CG can take 2×–5× more iterations than exact arithmetic predicts.
              </p>
              <Callout kind="pitfall" title="Silent Killer: GMRES(m) Restart Stagnation">
                If you restart GMRES too aggressively (say <span className="mono">m = 20</span>) on a non-normal matrix, the residual can plateau forever—even with exact CGS2! Always pair GMRES with a strong preconditioner (<span className="mono">ILU(k)</span>, <span className="mono">AMG</span>, or physics block-preconditioner).
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'amg-and-h-matrices',
      number: '7.3.2',
      title: 'Algebraic Multigrid (AMG) & Hierarchical (H-) Matrices',
      depth: 'sota',
      summary:
        'Achieving mesh-independent O(N) optimal complexity on huge elliptic PDEs and O(N log N) compression on dense integral operators.',
      terms: ['Algebraic Multigrid (AMG)', 'Smoother', 'Restriction / Prolongation', 'V-cycle', 'Galerkin coarse operator', 'H-matrix', 'HSS / BLR'],
      slides: [
        {
          id: 'amg-vcycle-slide',
          title: 'Algebraic Multigrid (AMG): Killing All Error Frequencies in O(N)',
          subtitle: 'Why simple smoothers kill high frequencies and coarse grids kill low frequencies',
          tag: 'Visual Model',
          takeaway: 'A damped Jacobi/Gauss–Seidel smoother crushes spiky local errors in 2 sweeps; smooth waves look spiky on a coarser grid—giving O(N) mesh-independent convergence!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AmgVCycleSvg />
              <div className="panel-box" style={{ textAlign: 'center', fontSize: '0.84rem' }}>
                Galerkin coarse operator (purely from matrix entries—no mesh geometry needed!):{' '}
                <MathFormula tex="A_c = R\,A\,P, \qquad R = P^T \;\text{(SPD case)}" />
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Why does plain CG slow down as you refine a PDE mesh? Because <MathFormula tex="\kappa(A) = O(h^{-2})" />, so iterations grow as <MathFormula tex="O(h^{-1})" />—and smooth, global errors barely budge under local neighbor updates!
              </p>
              <p>
                <strong>Algebraic Multigrid (AMG)</strong> (Ruge–Stüben classical AMG, smoothed aggregation) builds coarser “grids” <em>directly from strong connections in the matrix graph</em>:
              </p>
              <ol>
                <li><strong>Pre-smooth</strong> with 1–2 damped Jacobi or Gauss–Seidel sweeps (wipes out jagged high-frequency error).</li>
                <li><strong>Restrict</strong> the smooth residual <MathFormula tex="r_c = R(b - Ax)" /> down to a much smaller coarse level where smooth waves look jagged again!</li>
                <li><strong>Direct-solve</strong> at the tiny coarsest level (~200 unknowns) in microseconds.</li>
                <li><strong>Prolongate</strong> correction <MathFormula tex="x \leftarrow x + P e_c" /> and post-smooth back up!</li>
              </ol>
              <p>
                Result: <strong>AMG-preconditioned CG (<span className="mono">AMG-PCG</span>)</strong> (e.g., <span className="mono">Hypre BoomerAMG</span>, <span className="mono">PETSc GAMG</span>, <span className="mono">NVIDIA AmgX</span>) solves 100-million-unknown 3D Poisson/elasticity systems in a <strong>constant ~15–25 iterations</strong> regardless of mesh size!
              </p>
            </div>
          ),
        },
        {
          id: 'h-matrices-slide',
          title: 'H-Matrices: Compressing Dense Integral & Kernel Operators',
          subtitle: 'Turning O(N²) dense Boundary Element (BEM) and kernel matrices into O(N log N)',
          tag: 'SOTA',
          fragments: 1,
          takeaway: 'Physically distant interactions are smooth → their matrix blocks are numerically low-rank (U·Vᵀ), slashing storage and matvec from O(N²) to O(kN log N).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HMatrixSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Admissible Far-Field Blocks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When cluster distance &gt; cluster diameter (like gravity/electrostatics/RBF kernels <MathFormula tex="1/\|x_i - y_j\|" />), approximate via randomized SVD / ACA to rank <MathFormula tex="k \approx 10\text{–}30" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Modern Variants: BLR &amp; HSS</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>BLR (Block Low-Rank)</strong> compresses frontal matrices inside <strong>MUMPS</strong> (cutting 3D direct solver cost!). <strong>HSS / H²</strong> achieves linear <MathFormula tex="O(N)" /> complexity via nested bases.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Not every matrix is sparse! Radar scattering (BEM), Gaussian Processes, N-body Coulomb potentials, and inverse covariance matrices are <strong>completely dense</strong>—yet they are <em>data-sparse</em>.
              </p>
              <p>
                <strong>Hierarchical matrices (<MathFormula tex="\mathcal{H}" />-matrices)</strong> recursively split the matrix using a spatial cluster tree: near-field diagonal blocks stay dense, while well-separated far-field blocks compress to low-rank <MathFormula tex="U V^T" /> factors (computed cheaply via Adaptive Cross Approximation, ACA, without even forming the dense matrix!).
              </p>
            </div>
          ),
        },
        {
          id: 'krylov-check-q',
          title: 'Retrieval Check: Choosing the Right Large-Scale Solver',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You need to solve a 50-million-unknown 3D steady-state Poisson equation (SPD matrix from an unstructured FEM mesh) on a multi-GPU cluster."
              prompt="Which solver architecture achieves near-O(N) scaling with mesh-independent iteration count?"
              options={[
                { id: 'a', label: 'Multifrontal sparse Cholesky (CHOLMOD) on one node.', detail: '3D factor memory grows as O(N^(4/3)).' },
                { id: 'b', label: 'Unpreconditioned Jacobi iteration.', detail: 'Takes O(h⁻²) = tens of thousands of iterations.' },
                { id: 'c', label: 'Restarted GMRES(10) with 1-pass CGS and no preconditioner.', detail: 'Fastest option for SPD Poisson.' },
                { id: 'd', label: 'Conjugate Gradient preconditioned with Algebraic Multigrid (AMG-PCG).', detail: 'Smoothers kill high freq; coarse grid kills low freq → ~20 iterations!' },
              ]}
              correctId="d"
              explanation="For huge 3D SPD elliptic PDEs, AMG-preconditioned CG (Hypre BoomerAMG / AmgX) combines O(N) memory with constant ~15–25 iteration counts independent of mesh refinement—dramatically beating direct solvers (O(N^(4/3)) RAM wall) and unpreconditioned iterative methods (O(h⁻¹) or O(h⁻²) iterations)."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                And don&apos;t forget: jump back to Tab 2 of the Chapter 7 lab (<span className="mono">SparseFillInKrylovLab</span>) and drag <MathFormula tex="\kappa(A)" /> to <MathFormula tex="10^{12}" /> to watch 1-pass CGS lose 100% of its orthogonality while CGS2 stays glued to <MathFormula tex="10^{-15}" />!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
