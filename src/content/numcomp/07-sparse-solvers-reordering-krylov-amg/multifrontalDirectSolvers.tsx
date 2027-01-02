import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  MathFormula,
  StateTrace,
} from '@/primitives';

function EliminationTreeSvg() {
  return (
    <svg
      viewBox="0 0 740 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Multifrontal elimination tree showing independent leaf frontal matrices merged into parent dense BLAS-3 fronts up to the root separator"
    >
      {/* Edges */}
      <line x1="150" y1="168" x2="255" y2="112" stroke="var(--text-faint)" strokeWidth="2.2" />
      <line x1="295" y1="168" x2="255" y2="112" stroke="var(--text-faint)" strokeWidth="2.2" />
      <line x1="445" y1="168" x2="485" y2="112" stroke="var(--text-faint)" strokeWidth="2.2" />
      <line x1="590" y1="168" x2="485" y2="112" stroke="var(--text-faint)" strokeWidth="2.2" />
      <line x1="255" y1="90" x2="370" y2="48" stroke="var(--accent)" strokeWidth="2.6" />
      <line x1="485" y1="90" x2="370" y2="48" stroke="var(--accent)" strokeWidth="2.6" />

      {/* Root separator front */}
      <rect x="265" y="16" width="210" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="370" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Root Separator Front (Dense)
      </text>
      <text x="370" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        BLAS-3 GEMM / POTRF (90% of peak!)
      </text>

      {/* Level 2 fronts */}
      <rect x="165" y="84" width="180" height="40" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="255" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Left Separator Front
      </text>
      <text x="255" y="117" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        extend-add child Schur updates
      </text>

      <rect x="395" y="84" width="180" height="40" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="485" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Right Separator Front
      </text>
      <text x="485" y="117" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        runs in parallel (MPI / OpenMP)
      </text>

      {/* Leaf fronts */}
      {[
        { x: 92, label: 'Subdomain 1' },
        { x: 237, label: 'Subdomain 2' },
        { x: 387, label: 'Subdomain 3' },
        { x: 532, label: 'Subdomain 4' },
      ].map((leaf) => (
        <g key={leaf.label}>
          <rect x={leaf.x} y="156" width="116" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={leaf.x + 58} y="178" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
            {leaf.label}
          </text>
        </g>
      ))}
      <text x="370" y="216" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Bottom-up post-order traversal: small independent leaves push dense Schur-complement blocks upward.
      </text>
    </svg>
  );
}

export const multifrontalDirectSolversTopic: Topic = {
  id: 'multifrontal-direct-solvers',
  number: '7.2',
  title: 'Multifrontal Sparse Direct Solvers (SuiteSparse & MUMPS)',
  summary:
    'How modern sparse direct libraries turn irregular pointer-chasing elimination into high-speed dense BLAS-3 frontal matrices—and the 3-phase analyze/factorize/solve pipeline.',
  status: 'ready',
  sections: [
    {
      id: 'multifrontal-pipeline',
      number: '7.2.1',
      title: 'Frontal Matrices & the Three-Phase Sparse Pipeline',
      depth: 'internals',
      summary:
        'Why SuiteSparse (CHOLMOD/UMFPACK) and MUMPS achieve near-peak hardware FLOPs on sparse systems via nested dissection elimination trees.',
      terms: ['Multifrontal method', 'Elimination tree', 'Frontal matrix', 'Extend-add', 'Symbolic factorization', 'Numeric factorization', 'Static pivoting'],
      slides: [
        {
          id: 'mf-tree-visual',
          title: 'How Multifrontal Solvers Hit Dense BLAS-3 Speed',
          subtitle: 'Eliminating irregular sparse indexing inside small temporary dense blocks called fronts',
          tag: 'Architecture',
          takeaway: 'Multifrontal methods replace millions of tiny irregular sparse updates with a tree of dense GEMM/TRSM/POTRF calls.',
          visual: <EliminationTreeSvg />,
          notes: (
            <div className="study-notes">
              <p>
                A naive scalar sparse LU solver chases indirect indices (<span className="mono">row_idx[k]</span>) on every single flop, achieving &lt;2% of CPU peak performance.
              </p>
              <p>
                <strong>Multifrontal factorization</strong> (Duff &amp; Reid 1983)—the engine inside <strong>SuiteSparse (<span className="mono">UMFPACK</span>, <span className="mono">CHOLMOD</span>)</strong> and <strong><span className="mono">MUMPS</span></strong>—assembles each node (or supernode) of the elimination tree into a small <em>contiguous dense matrix</em> (a <strong>front</strong>), executes fast BLAS-3 factorization inside it, and passes the remaining Schur-complement update block (<em>contribution block</em>) up to its parent via an <strong>extend-add</strong> scatter.
              </p>
            </div>
          ),
        },
        {
          id: 'mf-three-phases',
          title: 'The 3-Phase Reuse Pipeline: Analyze → Factorize → Solve',
          subtitle: 'Separating graph topology from numbers amortizes expensive reordering',
          tag: 'Pipeline',
          takeaway: 'In nonlinear Newton loops or implicit ODEs, you run Analyze ONCE, Factorize per Jacobian update, and Solve per RHS!',
          visual: (
            <StateTrace
              title="Production Sparse Direct Solver Lifecycle (CHOLMOD / MUMPS / PARDISO)"
              columns={['Phase', 'Inputs & Cost', 'Reuse Rule']}
              steps={[
                {
                  label: '1. Symbolic Analysis',
                  summary: 'Computes Nested Dissection / AMD ordering, elimination tree, and exact memory map for L/U (no floating-point values used!).',
                  status: 'normal',
                  state: {
                    Algorithm: 'METIS / AMD / COLAMD + etree',
                    'Uses float values?': 'NO — sparsity pattern only!',
                    'Cost share': '5–20% (once per mesh topology)',
                    'Reused across': 'All Newton steps, timesteps, & RHS vectors',
                  },
                },
                {
                  label: '2. Numeric Factorization',
                  summary: 'Populates dense fronts and executes BLAS-3 Cholesky/LU bottom-up. May trigger dynamic pivoting (LU) if a diagonal is near zero.',
                  status: 'normal',
                  state: {
                    Algorithm: 'Multifrontal BLAS-3 (GEMM/TRSM/POTRF)',
                    'Uses float values?': 'YES — writes numeric L, U factors',
                    'Cost share': '75–90% (dominant!)',
                    'Reused across': 'Multiple RHS vectors & modified-Newton steps',
                  },
                },
                {
                  label: '3. Triangular Solve',
                  summary: 'Forward & backward substitution through stored L and U factors (memory-bandwidth bound).',
                  status: 'ok',
                  state: {
                    Algorithm: 'Forward L·y = P·b, Back U·x = y',
                    'Uses float values?': 'Reads L, U factors only',
                    'Cost share': '1–5% (super cheap per RHS!)',
                    'Reused across': 'Single solve (add 1–2 steps of iterative refinement)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>Pivoting wrinkle in unsymmetric sparse LU:</strong> dynamic partial pivoting can break the symbolic sparsity pattern decided during Phase 1! Production solvers handle this in two ways:
              </p>
              <ul>
                <li><strong>Delayed pivoting (MUMPS / UMFPACK):</strong> push any tiny/unsafe pivot upward into the parent front matrix—safe and accurate, at slight extra memory cost.</li>
                <li><strong>Static pivoting (SuperLU_DIST):</strong> keep the symbolic order fixed, nudge tiny pivots by <MathFormula tex="\sqrt{\varepsilon}\|A\|" />, then clean up accuracy with 1–2 steps of <strong>iterative refinement</strong>!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'mf-check-q',
          title: 'Retrieval Check: When Direct Solvers Hit the Wall',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A team simulates a 3D elastic CAD model on a 100×100×100 mesh (N = 10⁶ nodes, 3 DOF/node → 3M unknowns). Their multifrontal direct solver runs out of 512 GB RAM during numeric factorization."
              prompt="Why did RAM explode, and what is the standard engineering pivot?"
              options={[
                { id: 'a', label: 'The matrix condition number exceeded 10¹⁶, creating infinite pivoting delays.', detail: 'Conditioning causes memory growth.' },
                { id: 'b', label: '3D nested dissection has O(N^(4/3)) factor fill-in and O(N²) FLOPs—memory scales superlinearly; pivot to preconditioned Krylov + AMG.', detail: 'Iterative solvers store only O(N) matrix/hierarchy vectors.' },
                { id: 'c', label: 'CSR uses 3× more memory than dense FP64 arrays.', detail: 'Convert A to dense LAPACK dpotrf.' },
                { id: 'd', label: 'Switching from METIS to Natural ordering eliminates 3D fill-in.', detail: 'Natural order has optimal 3D bandwidth.' },
              ]}
              correctId="b"
              explanation="On 3D PDE meshes, even optimal Nested Dissection cannot escape the geometric 2D separator planes: fill-in grows as O(N^(4/3)) and factorization FLOPs as O(N²). Above ~1M–3M 3D unknowns, iterative solvers (CG/GMRES) paired with Algebraic Multigrid (AMG) win on both memory (O(N)) and runtime!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly this transitions into Section 7.3: direct solvers give bulletproof accuracy on small/medium or badly conditioned systems (and 2D meshes), while Krylov + AMG breaks the 3D memory barrier!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
