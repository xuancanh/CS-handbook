import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { SparseFillInKrylovLab } from './labs/SparseFillInKrylovLab';

function CsrLayoutSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="CSR sparse matrix storage layout showing values, col_idx, and row_ptr arrays for a 4x4 matrix with 6 nonzeros"
    >
      {/* 4x4 Matrix on left */}
      <text x="105" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        4×4 Sparse Matrix A (6 nnz)
      </text>
      {[
        ['5', '0', '8', '0'],
        ['0', '3', '0', '0'],
        ['0', '0', '6', '1'],
        ['2', '0', '0', '0'],
      ].map((row, r) =>
        row.map((val, c) => {
          const nz = val !== '0';
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={30 + c * 38}
                y={36 + r * 38}
                width="34"
                height="34"
                rx="5"
                fill={nz ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={nz ? 'var(--accent)' : 'var(--border)'}
              />
              <text
                x={47 + c * 38}
                y={58 + r * 38}
                textAnchor="middle"
                fontSize="12"
                fontFamily="var(--font-mono)"
                fontWeight={nz ? '700' : '400'}
                fill={nz ? 'var(--accent)' : 'var(--text-faint)'}
              >
                {val}
              </text>
            </g>
          );
        })
      )}

      {/* Arrow */}
      <line x1="196" y1="112" x2="244" y2="112" stroke="var(--text-muted)" strokeWidth="2" />
      <polygon points="244,106 256,112 244,118" fill="var(--text-muted)" />

      {/* CSR Arrays */}
      <text x="270" y="42" fontSize="11" fontWeight="700" fill="var(--accent)">
        values[6] (nonzeros row-by-row)
      </text>
      {['5', '8', '3', '6', '1', '2'].map((v, i) => (
        <g key={`v-${i}`}>
          <rect x={270 + i * 68} y={50} width="62" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={301 + i * 68} y={69} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {v}
          </text>
        </g>
      ))}

      <text x="270" y="106" fontSize="11" fontWeight="700" fill="var(--teal)">
        col_idx[6] (column index of each value)
      </text>
      {['0', '2', '1', '2', '3', '0'].map((v, i) => (
        <g key={`c-${i}`}>
          <rect x={270 + i * 68} y={114} width="62" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x={301 + i * 68} y={133} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {v}
          </text>
        </g>
      ))}

      <text x="270" y="170" fontSize="11" fontWeight="700" fill="var(--purple)">
        row_ptr[5] (slice start/end for row r)
      </text>
      {['0', '2', '3', '5', '6'].map((v, i) => (
        <g key={`p-${i}`}>
          <rect x={270 + i * 68} y={178} width="62" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x={301 + i * 68} y={197} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
            {v}
          </text>
        </g>
      ))}
      <text x="615" y="197" fontSize="10" fill="var(--text-muted)">
        row r = [row_ptr[r], row_ptr[r+1])
      </text>
    </svg>
  );
}

function ReorderingCompareSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Fill-in comparison between natural arrowhead ordering (dense fill), RCM (narrow band), and Nested Dissection (block-recursive separators)"
    >
      {/* Card 1: Arrow hub first */}
      <rect x="18" y="14" width="222" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="129" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Bad Order: Hub First
      </text>
      <rect x="75" y="48" width="108" height="108" fill="var(--danger-soft)" stroke="var(--danger)" />
      {/* First row & col dense */}
      <rect x="75" y="48" width="108" height="12" fill="var(--accent)" />
      <rect x="75" y="48" width="12" height="108" fill="var(--accent)" />
      <text x="129" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        100% DENSE
      </text>
      <text x="129" y="128" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        O(N²) fill-in!
      </text>
      <text x="129" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Eliminating node 0 links ALL pairs
      </text>

      {/* Card 2: RCM */}
      <rect x="259" y="14" width="222" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="370" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        RCM (Min Bandwidth)
      </text>
      <rect x="316" y="48" width="108" height="108" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <polygon points="316,48 342,48 424,130 424,156 398,156 316,74" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <line x1="316" y1="48" x2="424" y2="156" stroke="var(--accent)" strokeWidth="4" />
      <text x="370" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Tight band · cache-friendly SpMV
      </text>

      {/* Card 3: Nested Dissection */}
      <rect x="500" y="14" width="222" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="611" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Nested Dissection (METIS)
      </text>
      <rect x="557" y="48" width="108" height="108" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* Two independent blocks + separator at bottom-right */}
      <rect x="557" y="48" width="44" height="44" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="601" y="92" width="44" height="44" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="645" y="48" width="20" height="108" fill="var(--accent-soft)" stroke="var(--accent)" />
      <rect x="557" y="136" width="108" height="20" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="611" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Separators LAST → O(N log N) fill (2D)
      </text>
    </svg>
  );
}

export const sparseFormatsAndReorderingTopic: Topic = {
  id: 'sparse-formats-and-reordering',
  number: '7.1',
  title: 'Sparse Matrix Formats & Fill-In Reordering (RCM & ND)',
  summary:
    'CSR/CSC/BSR/ELL memory layouts for memory-bound SpMV, why naive Gaussian elimination destroys sparsity via fill-in, and how Reverse Cuthill–McKee and Nested Dissection tame factor growth.',
  status: 'ready',
  sections: [
    {
      id: 'sparse-layouts',
      number: '7.1.1',
      title: 'COO, CSR, CSC, BSR & ELL Memory Layouts',
      depth: 'concept',
      summary:
        'Why dense O(N²) arrays fail at N = 1,000,000 and how sparse layouts trade assembly flexibility, column slicing, block SIMD, and GPU coalescing.',
      terms: ['Sparse matrix', 'nnz', 'COO', 'CSR', 'CSC', 'BSR', 'ELL', 'SpMV', 'Arithmetic intensity'],
      slides: [
        {
          id: 'sparse-primer',
          title: 'Storing Mostly Zeros: Why Sparse Formats Exist',
          subtitle: 'Vocabulary primer for large scientific, graph, and PDE matrices',
          tag: 'Primer',
          takeaway: 'A 1M × 1M dense FP64 matrix takes 8 TB of RAM; storing only its 10M nonzeros in CSR takes just 124 MB (64,000× smaller!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CsrLayoutSvg />
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  In Sparse Matrix-Vector multiply (<strong>SpMV</strong>, <MathFormula tex="y = Ax" />), every nonzero fetches 8 B value + 4 B col index + ~8 B irregular <MathFormula tex="x[j]" /> for only <strong>2 FLOPs</strong> → arithmetic intensity ≈ <strong>0.1–0.17 FLOP/byte</strong> (strictly memory-bandwidth bound!).
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Almost every real-world physical simulation, finite-element mesh, circuit netlist, and web graph has <MathFormula tex="\text{nnz}(A) \approx 5N \text{ to } 50N" /> nonzeros instead of <MathFormula tex="N^2" />.
              </p>
              <p>
                <strong>CSR (Compressed Sparse Row)</strong> is the universal workhorse: three flat contiguous arrays give <MathFormula tex="O(1)" /> access to any row slice and sequential streaming for SpMV.
              </p>
            </div>
          ),
        },
        {
          id: 'sparse-format-table',
          title: 'Comparing COO, CSR, CSC, BSR & ELL Formats',
          subtitle: 'Pick the layout that matches your access pattern and hardware',
          tag: 'Trade-offs',
          takeaway: 'Assemble in COO, compute SpMV in CSR/BSR (or ELL if uniform degree), and factorize column-oriented sparse direct solvers in CSC.',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th>Layout</th>
                    <th>Strength</th>
                    <th>Weakness / Trap</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>COO</strong></td>
                    <td>Triplets <span className="mono">(row, col, val)</span></td>
                    <td>Trivial append &amp; duplicate summing during FEM assembly</td>
                    <td>Stores redundant row indices; 1.6×–2× CSR memory</td>
                  </tr>
                  <tr>
                    <td><strong>CSR</strong></td>
                    <td><span className="mono">row_ptr, col_idx, val</span></td>
                    <td>Default for SpMV <MathFormula tex="Ax" /> &amp; row slicing</td>
                    <td>Slow column access and costly random insertion</td>
                  </tr>
                  <tr>
                    <td><strong>CSC</strong></td>
                    <td><span className="mono">col_ptr, row_idx, val</span></td>
                    <td>Default for sparse LU/Cholesky (SuiteSparse, MATLAB)</td>
                    <td>Slow row slicing (transpose of CSR)</td>
                  </tr>
                  <tr>
                    <td><strong>BSR</strong></td>
                    <td>Dense <MathFormula tex="r \times c" /> blocks in CSR</td>
                    <td>1 index per block + SIMD/TensorCore BLAS on coupled PDEs</td>
                    <td>Wastes space if nonzeros aren&apos;t clustered into dense blocks</td>
                  </tr>
                  <tr>
                    <td><strong>ELL (ELLPACK)</strong></td>
                    <td>Padded <MathFormula tex="N \times K_{\max}" /> dense grid</td>
                    <td>Perfect coalesced GPU warp loads for uniform stencils</td>
                    <td style={{ color: 'var(--danger)' }}>Catastrophic bloat on power-law hub rows (<MathFormula tex="K_{\max} \gg K_{\text{avg}}" />)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the modern <strong>SELL-C-σ</strong> (Sliced ELLPACK) format fixes ELL’s hub-row problem: sort small slices of <MathFormula tex="C" /> rows (e.g., 32 = one GPU warp) by row length inside a window <MathFormula tex="\sigma" />, so each warp pads only to its own local max instead of the global max!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'fill-in-rcm-nd',
      number: '7.1.2',
      title: 'Elimination Fill-In, RCM & Nested Dissection',
      depth: 'mechanism',
      summary:
        'Ordering equations determines whether Cholesky/LU uses 50 MB or 500 GB of RAM.',
      terms: ['Fill-in', 'Elimination graph', 'Bandwidth', 'Reverse Cuthill–McKee (RCM)', 'Nested Dissection (ND)', 'METIS', 'Vertex separator'],
      slides: [
        {
          id: 'fill-in-visual',
          title: 'The Fill-In Explosion: Order Changes Everything',
          subtitle: 'Eliminating a graph vertex turns all of its remaining neighbors into a dense clique',
          tag: 'Visual Model',
          takeaway: 'Same matrix A, same exact math—just permuting rows and columns (PAPᵀ) cuts fill-in from 100% dense to near-zero!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ReorderingCompareSvg />
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>Graph Rule of Elimination:</strong> when Gaussian elimination eliminates node <MathFormula tex="k" />, every pair of neighbors <MathFormula tex="(i, j)" /> of <MathFormula tex="k" /> gets connected by a brand-new edge (<strong>fill-in</strong>) in <MathFormula tex="L" />!
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Imagine a star graph (a matrix with one hub row/column, called an <em>arrow matrix</em>). If you eliminate the center hub first, every spoke becomes connected to every other spoke—turning a sparse <MathFormula tex="2N" /> matrix into a completely dense <MathFormula tex="N^2" /> matrix! Reverse the order (eliminate leaves first, hub last) and fill-in drops to <strong>literal zero</strong>.
              </p>
              <ul>
                <li><strong>RCM (Reverse Cuthill–McKee):</strong> BFS from a pseudo-peripheral low-degree node, sorted by increasing degree, then <em>reversed</em>. Slashes matrix <strong>bandwidth</strong>—great for cache locality in SpMV and band solvers.</li>
                <li><strong>Nested Dissection (ND, George 1973; METIS):</strong> Recursively find a small <strong>vertex separator</strong> that splits the graph into two independent halves, order both halves first, and push the separator to the <em>very end</em>!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'nd-asymptotics',
          title: 'Why Nested Dissection Dominates Direct Solvers',
          subtitle: 'Comparing fill-in and FLOP scaling on a 2D N = n×n grid (e.g., 10⁶ unknowns)',
          tag: 'Complexity',
          fragments: 1,
          takeaway: 'Nested Dissection cuts 2D Cholesky from O(N²) FLOPs to O(N^(3/2))—a 1,000× speedup at N = 10⁶!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Approximate Factorization FLOPs on a 2D Grid (N = 10⁶ = 1000×1000)"
                defaultScale="log"
                items={[
                  { label: 'Dense Cholesky (⅓ N³)', sublabel: 'Ignore sparsity entirely', value: 3e17, displayValue: '~3 × 10¹⁷ FLOPs', tone: 'danger' },
                  { label: 'Natural / Banded Order (O(N²))', sublabel: 'Band width √N = 1000', value: 1e12, displayValue: '~10¹² FLOPs', tone: 'warn' },
                  { label: 'Nested Dissection (O(N^1.5))', sublabel: 'Separator √N at root', value: 1e9, displayValue: '~10⁹ FLOPs', tone: 'ok' },
                ]}
                footnote="Note: In 3D grids (N = n³), Nested Dissection achieves O(N^(4/3)) memory and O(N²) FLOPs—still brutal at N > 10⁷, which motivates Krylov + AMG!"
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="AMD vs. Nested Dissection in Practice">
                  <strong>AMD (Approximate Minimum Degree)</strong> is greedy, ultra-fast, and wins on small–medium irregular graphs (circuits, optimization Hessians). <strong>Nested Dissection (METIS / Scotch)</strong> dominates large 2D/3D PDE meshes and exposes massive tree-level parallelism!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the dramatic 3D wall: on a 3D <MathFormula tex="n \times n \times n" /> mesh (<MathFormula tex="N = n^3" />), the root separator is a 2D <em>plane</em> of size <MathFormula tex="n^2 = N^{2/3}" />. Factorizing that dense root frontal matrix costs <MathFormula tex="(N^{2/3})^3 = O(N^2)" /> FLOPs and <MathFormula tex="O(N^{4/3})" /> memory! That fundamental geometric bound is why huge 3D simulations switch to iterative Krylov + AMG (Section 7.3).
              </p>
            </div>
          ),
        },
        {
          id: 'sparse-reorder-code',
          title: 'Applying RCM & Checking Fill-In in SciPy',
          subtitle: 'Permuting a sparse matrix symmetrically before factorization',
          tag: 'Code',
          takeaway: 'Keep the permutation p once—every future matrix with the same sparsity graph reuses the exact same symbolic ordering.',
          visual: (
            <CodeWalkthrough
              title="Reordering with RCM and Computing Sparse LU"
              filename="sparse_reorder.py"
              language="python"
              code={`import scipy.sparse as sp
from scipy.sparse.csgraph import reverse_cuthill_mckee
from scipy.sparse.linalg import splu

# Build symmetric sparse matrix in CSC (required by splu)
A_csc = A.tocsc()

# Compute RCM permutation to shrink bandwidth
perm = reverse_cuthill_mckee(A_csc, symmetric_mode=True)
A_rcm = A_csc[perm, :][:, perm]

# Compare fill-in (SuperLU defaults to COLAMD / MMD_AT_PLUS_A)
lu_nat = splu(A_csc, permc_spec="NATURAL")
lu_nd  = splu(A_csc, permc_spec="MMD_AT_PLUS_A")
print(f"Natural nnz={lu_nat.nnz}, Reordered nnz={lu_nd.nnz}")`}
              steps={[
                {
                  title: 'Convert to CSC for direct sparse solvers',
                  lines: [5, 6],
                  tag: 'LAYOUT',
                  explanation: 'SuperLU and SuiteSparse factorize column-by-column, so CSC avoids an internal copy and warning.',
                },
                {
                  title: 'Apply symmetric permutation PAPᵀ',
                  lines: [8, 10],
                  tag: 'BANDWIDTH',
                  explanation: 'Both rows and columns are permuted identically to keep symmetry and positive definiteness intact (remember to un-permute solution x afterward!).',
                },
                {
                  title: 'Measure fill-in directly via lu.nnz',
                  lines: [12, 15],
                  tag: 'PROFILE',
                  explanation: 'Never guess whether ordering helped—inspect lu.nnz / A.nnz (the fill ratio). On 2D/3D meshes, reordering routinely shrinks memory by 10×–100×.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice that <span className="mono">splu</span> also accepts <span className="mono">permc_spec</span> internally, while CHOLMOD / MUMPS call METIS Nested Dissection automatically.
              </p>
            </div>
          ),
        },
        {
          id: 'sparse-fillin-lab-slide',
          title: 'Interactive Lab: Symbolic Fill-In, Krylov Drift & Layouts',
          subtitle: 'Watch hub nodes destroy sparsity and watch Arnoldi lose orthogonality live',
          tag: 'Interactive Lab',
          visual: <SparseFillInKrylovLab />,
          notes: (
            <div className="study-notes">
              <p>
                Start on Tab 1 (<strong>Fill-In Spy Plot</strong>): toggle <strong>Arrow Matrix</strong> between <em>Natural Order</em> (78 red fill-in squares!) and <em>RCM / Nested Dissection</em> (<strong>0 fill-in</strong>!). Then switch to <strong>2D 5-Point Grid</strong> to compare bandwidth vs. separator fill-in.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
