import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function PartitioningLayoutsSvg() {
  const colors = ['var(--accent)', 'var(--ok)', 'var(--warn)', 'var(--purple)'];
  const soft = ['var(--accent-soft)', 'var(--ok-soft)', 'var(--warn-soft)', 'var(--purple-soft)'];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 1D Row-Split, 2D Contiguous Block, and 2D Block-Cyclic matrix distributions on a 4-worker cluster during LU trailing update"
    >
      {/* Panel A: 1D Row-Split */}
      <rect x="12" y="10" width="256" height="204" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. 1D Row-Split (P = 4)
      </text>
      <text x="26" y="46" fontSize="8.3" fill="var(--text-muted)">
        Every worker reads ALL of B: O(N²) comm!
      </text>
      {[0, 1, 2, 3].map((r) => (
        <g key={`1d-${r}`}>
          <rect
            x="32"
            y={58 + r * 26}
            width="216"
            height="22"
            rx="4"
            fill={r >= 2 ? soft[r] : 'var(--bg-subtle)'}
            stroke={r >= 2 ? colors[r] : 'var(--border)'}
            opacity={r >= 2 ? 1 : 0.4}
          />
          <text
            x="140"
            y={73 + r * 26}
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={r >= 2 ? colors[r] : 'var(--text-faint)'}
          >
            {r >= 2 ? `Rank P${r} (active)` : `Rank P${r} (IDLE at k=N/2)`}
          </text>
        </g>
      ))}
      <text x="140" y="182" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        50% workers idle · P× total B traffic
      </text>
      <text x="140" y="198" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Arithmetic intensity capped by 1D slice
      </text>

      {/* Panel B: 2D Block */}
      <rect x="282" y="10" width="256" height="204" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="296" y="31" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        B. 2D Contiguous Block (2×2)
      </text>
      <text x="296" y="46" fontSize="8.3" fill="var(--text-muted)">
        Cuts GEMM traffic to O(N²/√P), BUT...
      </text>
      {[0, 1].map((pr) =>
        [0, 1].map((pc) => {
          const rank = pr * 2 + pc;
          const active = pr === 1 && pc === 1;
          return (
            <g key={`2db-${rank}`}>
              <rect
                x={308 + pc * 104}
                y={58 + pr * 52}
                width="98"
                height="46"
                rx="5"
                fill={active ? soft[rank] : 'var(--bg-subtle)'}
                stroke={active ? colors[rank] : 'var(--border)'}
                opacity={active ? 1 : 0.42}
              />
              <text
                x={357 + pc * 104}
                y={85 + pr * 52}
                textAnchor="middle"
                fontSize="8.4"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={active ? colors[rank] : 'var(--text-faint)'}
              >
                {active ? `P${rank} (only 1!)` : `P${rank} IDLE`}
              </text>
            </g>
          );
        })
      )}
      <text x="410" y="182" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        75% cluster idle at k=N/2!
      </text>
      <text x="410" y="198" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Trailing submatrix shrinks into P3 only
      </text>

      {/* Panel C: 2D Block-Cyclic */}
      <rect x="552" y="10" width="256" height="204" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="566" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        C. 2D Block-Cyclic (ScaLAPACK)
      </text>
      <text x="566" y="46" fontSize="8.3" fill="var(--text-muted)">
        Blocks of size N_B wrap cyclically mod (P_r, P_c)
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const rank = (r % 2) * 2 + (c % 2);
          const active = r >= 2 && c >= 2;
          return (
            <g key={`2dc-${r}-${c}`}>
              <rect
                x={586 + c * 48}
                y={58 + r * 26}
                width="44"
                height="22"
                rx="3"
                fill={active ? soft[rank] : 'var(--bg-subtle)'}
                stroke={active ? colors[rank] : 'var(--border)'}
                opacity={active ? 1 : 0.38}
              />
              <text
                x={608 + c * 48}
                y={73 + r * 26}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={active ? colors[rank] : 'var(--text-faint)'}
              >
                P{rank}
              </text>
            </g>
          );
        })
      )}
      <text x="680" y="182" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4/4 active + O(N²/√P) comm!
      </text>
      <text x="680" y="198" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Every trailing corner preserves all P ranks
      </text>
    </svg>
  );
}

function LoomisWhitneyCubeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Loomis-Whitney 3D iteration cube projecting (i, j, k) multiply-adds onto A(i,k), B(k,j), and C(i,j) faces bounded by fast memory M"
    >
      {/* Left: 3D Cube Projection */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Loomis–Whitney Geometry of C(i,j) += A(i,k)·B(k,j)
      </text>
      <text x="30" y="48" fontSize="8.5" fill="var(--text-muted)">
        3D computation volume |V| bounded by 2D memory-footprint shadows
      </text>

      {/* Isometric-style cube */}
      <polygon points="105,82 215,82 255,58 145,58" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <polygon points="105,82 215,82 215,162 105,162" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <polygon points="215,82 255,58 255,138 215,162" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />

      <text x="160" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        C(i, j) face ≤ 2M
      </text>
      <text x="180" y="74" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A(i, k) ≤ 2M
      </text>
      <text x="296" y="108" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        B(k, j) ≤ 2M
      </text>
      <text x="195" y="182" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Volume |V| ≤ √(|S_AB| · |S_BC| · |S_CA|) ≤ (2M)^{'{'}3/2{'}'}
      </text>

      {/* Right: Per-Phase Communication Bound */}
      <rect x="416" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Hong–Kung / Ballard–Demmel Phase Bound
      </text>
      <text x="432" y="48" fontSize="8.5" fill="var(--text-muted)">
        Divide rank’s N³/P FLOPs into phases moving M words each
      </text>

      {[
        { y: 66, label: 'Fast Memory Budget:', val: 'M words (cache / HBM)', tone: 'var(--accent)' },
        { y: 94, label: 'Max FLOPs per Phase:', val: 'F_phase ≤ 2√2 · M^{3/2}', tone: 'var(--ok)' },
        { y: 122, label: 'Min Phases per Rank:', val: '(N³/P) / M^{3/2}', tone: 'var(--warn)' },
        { y: 150, label: 'Bandwidth Lower Bound:', val: 'W = Ω(N³ / (P √M)) words', tone: 'var(--danger)' },
      ].map((row) => (
        <g key={row.label}>
          <rect x="432" y={row.y} width="358" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="442" y={row.y + 14} fontSize="8.4" fontWeight="700" fill="var(--text-secondary)">
            {row.label}
          </text>
          <text x="780" y={row.y + 14} textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
            {row.val}
          </text>
        </g>
      ))}
      <text x="611" y="187" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Applies universally to Matmul, LU, Cholesky, QR, SYRK &amp; TRSM!
      </text>
    </svg>
  );
}

export const partitioningAndCommunicationLowerBoundsTopic: Topic = {
  id: 'partitioning-and-comm-lower-bounds',
  number: '6.1',
  title: 'Matrix Partitioning & Communication-Avoiding Lower Bounds',
  summary:
    'Contrast 1D row/column splits against 2D Block and ScaLAPACK 2D Block-Cyclic load balance, then derive the Hong–Kung / Ballard–Demmel Ω(N³/(P√M)) bandwidth and Ω(N³/(P·M^{3/2})) latency lower bounds.',
  status: 'ready',
  sections: [
    {
      id: '1d-vs-2d-block-cyclic',
      number: '6.1.1',
      title: '1D Row/Col vs. 2D Block & 2D Block-Cyclic Load Balance',
      depth: 'concept',
      summary:
        'Why 1D matrix splits inflate cluster traffic by √P and lose load balance in triangular factorizations, and how ScaLAPACK 2D Block-Cyclic tiling preserves both O(N²/√P) communication and all-rank utilization.',
      prerequisites: [
        'Chapter 1 (parallel-04-threads-simd): Cache-line spatial locality & SIMD vectors',
        'Chapter 5 (parallel-05-openmp-stencils): 2D array tiling & Operational Intensity',
      ],
      terms: ['1D vs. 2D Matrix Partitioning', '2D Block-Cyclic Distribution (ScaLAPACK)', 'Trailing Matrix Update'],
      slides: [
        {
          id: 'why-1d-fails-and-2d-block-cyclic',
          title: 'From 1D Row/Col Splits to 2D Block-Cyclic (ScaLAPACK)',
          subtitle: 'Hand-traceable 4×4 & 8×8 intuition: communication volume vs. shrinking active submatrices',
          tag: 'Concept & Basics · Section 6.1.1',
          fragments: 1,
          takeaway:
            '1D splits force every worker to pull O(N²) bytes of the other operand and idle workers during LU/QR; 2D Block-Cyclic cuts traffic by √P while keeping all P ranks active.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PartitioningLayoutsSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="First-Principles Check: 4×4 Matrix on P = 4 Workers">
                  Suppose <MathFormula tex="C = A \cdot B" /> for <MathFormula tex="4 \times 4" /> matrices (<MathFormula tex="16" /> elements each).
                  Under <strong>1D row-striping</strong>, Rank 0 computes row 0 of <MathFormula tex="C" />—it holds 4 elements of <MathFormula tex="A" />,
                  yet must fetch <em>all 16 elements</em> of <MathFormula tex="B" /> (<MathFormula tex="4 \times 16 = 64" /> elements moved cluster-wide).
                  Under a <strong>2×2 checkerboard</strong>, Rank 0 owns a <MathFormula tex="2 \times 2" /> block of <MathFormula tex="C" /> and only touches
                  its 2 row-blocks of <MathFormula tex="A" /> (8 elements) and 2 col-blocks of <MathFormula tex="B" /> (8 elements)—cutting fabric volume per rank
                  from <MathFormula tex="O(N^2)" /> to <MathFormula tex="O(N^2 / \sqrt{P})" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Dense Linear Algebra (BLAS-3 matrix multiplication <code>GEMM</code> and factorizations{' '}
                <code>LU</code>, <code>Cholesky</code>, <code>QR</code>) performs{' '}
                <MathFormula tex="\Theta(N^3)" /> FLOPs on <MathFormula tex="\Theta(N^2)" /> data—giving high
                theoretical Operational Intensity <MathFormula tex="I = \Theta(N)" />. Yet a naive parallelization
                destroys that advantage in two ways:
              </p>
              <ul>
                <li>
                  <strong>1D Row/Col Communication Wall:</strong> Splitting <MathFormula tex="A" /> and{' '}
                  <MathFormula tex="C" /> by rows forces every rank to receive the entire <MathFormula tex="B" /> matrix
                  (<MathFormula tex="N^2" /> words), so total cluster traffic scales as{' '}
                  <MathFormula tex="O(P \cdot N^2)" /> rather than <MathFormula tex="O(\sqrt{P} \cdot N^2)" />.
                </li>
                <li>
                  <strong>Shrinking Trailing-Matrix Starvation:</strong> In Gaussian elimination (<code>LU</code>) or
                  Cholesky (<MathFormula tex="L L^T" />), once column/row <MathFormula tex="k" /> is factored, it is done
                  for the rest of the algorithm. Under contiguous 2D blocks, by <MathFormula tex="k = N/2" />,{' '}
                  <MathFormula tex="75\%" /> of the cluster sits permanently idle!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'ScaLAPACK Users’ Guide (Ch. 4: Data Distribution & 2D Block-Cyclic Layout)',
              authors: 'Blackford, L. S., Choi, J., Cleary, A., D’Azevedo, E., Demmel, J., et al.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'scalapack-block-cyclic-internals',
          title: 'Internals: 2D Block-Cyclic Coordinate Mapping & Block-Size Trade-Off',
          subtitle: 'Tracing global index (i, j) → process grid (p, q) and local BLAS-3 micro-kernel efficiency',
          tag: 'Internals & Trace · Section 6.1.1',
          fragments: 1,
          takeaway:
            'ScaLAPACK maps block (⌊i/NB⌋, ⌊j/NB⌋) to process (⌊i/NB⌋ mod Pr, ⌊j/NB⌋ mod Pc); choosing NB ∈ [64, 256] balances cyclic worker utilization against local BLAS-3 DGEMM reuse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="8×8 Matrix LU Trailing-Matrix Utilization (NB = 2, 2×2 Grid P0..P3)"
                columns={['Metric / Grid State', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'k = 0 (Start)',
                    status: 'ok',
                    summary: 'Full 8×8 matrix (16 blocks of 2×2): every rank owns exactly 4 blocks (2×2 local tiles).',
                    state: {
                      'Active Submatrix': '8×8 (rows 0..7, cols 0..7)',
                      'Owner of Panel k=0': 'Process Col 0 (P0, P2)',
                      'P0..P3 Block Counts': 'P0: 4, P1: 4, P2: 4, P3: 4',
                      'Utilization': '4 / 4 ranks active (100%)',
                    },
                  },
                  {
                    label: 'k = 2 (Step 1 Done)',
                    status: 'normal',
                    summary: 'Top-left 2×2 block (P0) and row/col 0..1 are factored. Active trailing matrix is 6×6 (9 blocks).',
                    state: {
                      'Active Submatrix': '6×6 (rows 2..7, cols 2..7)',
                      'Owner of Panel k=1': 'Process Col 1 (P1, P3)',
                      'P0..P3 Block Counts': 'P0: 1, P1: 2, P2: 2, P3: 4',
                      'Utilization': '4 / 4 ranks active (100%)',
                    },
                  },
                  {
                    label: 'k = 4 (Halfway)',
                    status: 'ok',
                    summary: 'Active 4×4 trailing submatrix (rows 4..7, cols 4..7) contains blocks (2,2), (2,3), (3,2), (3,3)—one per rank!',
                    state: {
                      'Active Submatrix': '4×4 (rows 4..7, cols 4..7)',
                      'Owner of Panel k=2': 'Process Col 0 (P0, P2)',
                      'P0..P3 Block Counts': 'P0: 1, P1: 1, P2: 1, P3: 1',
                      'Utilization': '4 / 4 ranks active (100% vs. 25% in 2D Block!)',
                    },
                  },
                  {
                    label: 'NB Trade-Off',
                    status: 'normal',
                    summary: 'Element-cyclic (NB=1) gives max balance but kills BLAS-3 DGEMM cache reuse; NB=64..256 optimizes both.',
                    state: {
                      'Mapping Formula': 'p = ⌊i/NB⌋ mod Pr, q = ⌊j/NB⌋ mod Pc',
                      'Small NB (1–8)': 'Good balance, poor vector/L2 GEMM efficiency',
                      'Large NB (1024+)': 'High DGEMM peak, reverts toward 2D Block imbalance',
                      'Production Sweet Spot': 'NB = 64–256 (CPU) / 128–512 (GPU Tensor Cores)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Process Grid Coordinates</div>
                    <MathFormula
                      tex="p = \left\lfloor \frac{i}{N_B} \right\rfloor \bmod P_r, \quad q = \left\lfloor \frac{j}{N_B} \right\rfloor \bmod P_c"
                      display
                    />
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Local Storage Offset</div>
                    <MathFormula
                      tex="i_{\text{loc}} = \left\lfloor \frac{i}{P_r N_B} \right\rfloor N_B + (i \bmod N_B)"
                      display
                    />
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that the local matrix on each rank in ScaLAPACK is stored contiguously in column-major (Fortran)
              or row-major tile order using local indices <MathFormula tex="(i_{\text{loc}}, j_{\text{loc}})" />, so
              local <code>DGEMM</code> calls run on packed memory without stride gaps across blocks belonging to other
              ranks.
            </p>
          ),
        },
        {
          id: 'check-partitioning-block-cyclic',
          title: 'Diagnostic Check: 1D vs. 2D Block vs. 2D Block-Cyclic',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            '2D Block-Cyclic solves both the √P communication scaling problem of 1D layouts and the trailing-matrix worker starvation of contiguous 2D blocks.',
          visual: (
            <CheckQuestion
              scenario="An engineering team implements distributed dense Cholesky (N = 65,536) on P = 64 nodes using a contiguous 8×8 2D block layout (no cyclic wrapping, block size 8,192×8,192 per rank)."
              prompt="What happens to cluster utilization once factorization passes the halfway mark (k = 32,768), and how does 2D Block-Cyclic fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Utilization stays at 100% because all 64 ranks participate in every panel pivot broadcast',
                  detail: 'Ranks owning finished blocks only wait idle; they hold no trailing-matrix updates.',
                },
                {
                  id: 'b',
                  label: '75% of the cluster (48 of 64 ranks) is permanently idle because only the bottom-right 4×4 grid quadrant holds active trailing blocks; wrapping NB = 128 blocks cyclically across the 8×8 grid keeps all 64 ranks busy until the final 1024×1024 corner',
                  detail: 'Contiguous 2D blocks concentrate the remaining trailing submatrix on O(1) quadrant, whereas cyclic wrapping distributes every trailing region evenly.',
                },
                {
                  id: 'c',
                  label: 'Switching back to 1D row-striping cuts per-rank communication by 8×',
                  detail: '1D increases per-rank communication from O(N²/√P) to O(N²).',
                },
                {
                  id: 'd',
                  label: 'Setting NB = 1 keeps 100% of ranks busy and maximizes CPU/GPU Tensor Core GEMM throughput',
                  detail: 'NB = 1 turns BLAS-3 GEMM into element-wise scalar updates, destroying register/cache reuse.',
                },
              ]}
              correctId="b"
              explanation="At k = N/2 in contiguous 2D block layout, rows 0..N/2−1 and columns 0..N/2−1 are complete—meaning process rows 0..3 and process columns 0..3 hold zero remaining active elements, leaving only the bottom-right 4×4 = 16 ranks (25%) working. Switching to 2D Block-Cyclic with NB = 128 interleaves all 64 ranks every 1,024 elements, preserving O(N²/√P) communication and near-100% utilization."
            />
          ),
          notes: (
            <p>
              In modern libraries like <code>SLATE</code> (Distributed Linear Algebra at Exascale), tiles of size{' '}
              <MathFormula tex="N_B \times N_B" /> are distributed 2D block-cyclically as independent objects so GPU
              batches and dynamic task queues can operate on them directly.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hong-kung-ballard-demmel-bounds',
      number: '6.1.2',
      title: 'Hong–Kung / Ballard–Demmel Ω(N³/(P√M)) Communication Lower Bounds',
      depth: 'mechanism',
      summary:
        'Derive the exact bandwidth and latency lower bounds for dense linear algebra via Loomis–Whitney geometry, and quantify the memory–communication trade-off from 2D to 2.5D and 3D algorithms.',
      prerequisites: ['Section 6.1.1 (2D Matrix Partitioning & Load Balance)'],
      terms: ['Hong–Kung Pebbling Bound', 'Ballard–Demmel Lower Bound', 'Loomis–Whitney Inequality', 'Memory-Dependent vs. Memory-Independent Bounds'],
      slides: [
        {
          id: 'loomis-whitney-derivation',
          title: 'Formal Theory: Hong–Kung & Ballard–Demmel Lower Bounds',
          subtitle: 'How fast-memory size M bounds maximum compute per phase to O(M^{3/2}) FLOPs',
          tag: 'Formal Theory · Section 6.1.2',
          fragments: 1,
          takeaway:
            'By Loomis–Whitney geometry, moving M words into fast memory enables at most O(M^{3/2}) multiply-adds—forcing any O(N³) algorithm across P ranks to move Ω(N³/(P√M)) words.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LoomisWhitneyCubeSvg />
              <Fragment index={1}>
                <Derivation
                  title="Ballard–Demmel Communication Lower Bound (Bandwidth W & Latency L)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Partition Computation into M-Word Phases',
                      tex: 'W_{\\text{phase}} \\le 2M \\quad (\\text{at most } M \\text{ initial words} + M \\text{ reads/writes})',
                      note: 'Any rank has local fast memory (cache or per-rank DRAM/HBM) of M words. Cut its execution trace into segments where each segment transfers exactly M words across the memory/network boundary.',
                    },
                    {
                      label: 'Apply Loomis–Whitney Inequality to 3D Iteration Space',
                      tex: '|V_{\\text{phase}}| \\le \\sqrt{|S_A| \\cdot |S_B| \\cdot |S_C|} \\le (2M)^{3/2} = 2\\sqrt{2}\\, M^{3/2}',
                      note: 'Each multiply-add (i, j, k) needs A(i,k), B(k,j), and C(i,j). Because at most 2M words of A, B, C are touched in one phase, the 3D volume of multiply-adds is bounded by the product of its 2D projections.',
                    },
                    {
                      label: 'Divide Load-Balanced Work N³/P by Max Work per Phase',
                      tex: 'K_{\\text{phases}} \\ge \\frac{N^3 / P}{2\\sqrt{2}\\, M^{3/2}} \\implies W_{\\text{comm}} = (K_{\\text{phases}} - 1) \\cdot M = \\Omega\\!\\left(\\frac{N^3}{P\\sqrt{M}}\\right)',
                      note: 'Bandwidth lower bound: multiplying phase count by M words per phase cancels one M, leaving Ω(N³ / (P√M)) words transferred per rank!',
                    },
                    {
                      label: 'Derive Latency (Message Count) & Plug In Per-Rank Memory M',
                      tex: 'L_{\\text{comm}} = \\Omega\\!\\left(\\frac{N^3}{P \\, M^{3/2}}\\right); \\quad M = \\frac{c N^2}{P} \\implies W = \\Omega\\!\\left(\\frac{N^2}{\\sqrt{cP}}\\right), \\; L = \\Omega\\!\\left(\\sqrt{\\frac{P}{c^3}}\\right)',
                      note: 'Since a single message cannot carry more than M words into fast memory, minimum message count is Ω(N³/(P M^{3/2})). Setting M = c·N²/P immediately yields the 2D (c=1) and 2.5D (c > 1) bounds!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound difference between <strong>Sequential Cache Lower Bounds</strong> (Hong &amp; Kung,
                1981: <MathFormula tex="P = 1" />, <MathFormula tex="M = \text{cache size}" />) and{' '}
                <strong>Distributed Parallel Lower Bounds</strong> (Irony, Toledo &amp; Tiskin 2004; Ballard, Demmel,
                Holtz &amp; Schwartz 2011):
              </p>
              <ul>
                <li>
                  If each rank only has the minimum memory to hold <MathFormula tex="1/P" /> of the matrices (
                  <MathFormula tex="M = \Theta(N^2 / P)" />), then <MathFormula tex="W = \Omega(N^2 / \sqrt{P})" />{' '}
                  words—which 2D Cannon and 2D SUMMA achieve!
                </li>
                <li>
                  If each rank has <MathFormula tex="c\times" /> extra memory (<MathFormula tex="M = c N^2 / P" />, up
                  to <MathFormula tex="c = P^{1/3}" /> where <MathFormula tex="M = N^2 / P^{2/3}" />), then{' '}
                  <strong>3D / 2.5D algorithms</strong> push communication all the way down to{' '}
                  <MathFormula tex="\Omega(N^2 / P^{2/3})" />!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'I/O Complexity: The Red-Blue Pebble Game',
              authors: 'Hong, J.-W. & Kung, H. T.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1981,
            },
            {
              label: 'Minimizing Communication in Numerical Linear Algebra',
              authors: 'Ballard, G., Demmel, J., Holtz, O. & Schwartz, O.',
              venue: 'SIAM Journal on Matrix Analysis and Applications (SIMAX), 32(3)',
              year: 2011,
            },
          ],
        },
        {
          id: 'comm-bounds-scaling-wall',
          title: 'Memory-Dependent vs. Memory-Independent Communication Regimes',
          subtitle: 'Comparing per-rank fabric bytes across 1D, 2D SUMMA, 2.5D (c=4), and 3D Matmul at N=32,768, P=64',
          tag: 'Scaling Trade-Offs · Section 6.1.2',
          fragments: 1,
          takeaway:
            'Moving from 1D to 2D cuts traffic by √P (8× at P=64); adding c=4 replication in 2.5D cuts it another √c = 2×, reaching the 3D optimum at c = P^{1/3}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Per-Rank Communication Volume for FP64 Matmul (N = 32,768 · 1 Matrix = 8 GiB · P = 64)"
                defaultScale="linear"
                items={[
                  {
                    label: '1D Row-Split (Naive)',
                    sublabel: 'O(N²): each rank pulls full B (no √P scaling)',
                    value: 8.0,
                    displayValue: '8.00 GiB / rank',
                    tone: 'danger',
                  },
                  {
                    label: '2D SUMMA (c = 1)',
                    sublabel: '2 · N² / √P = 2 · 8 / 8 (min memory: 0.375 GiB/rank)',
                    value: 2.0,
                    displayValue: '2.00 GiB / rank',
                    tone: 'warn',
                  },
                  {
                    label: '2.5D Matmul (c = 4)',
                    sublabel: '2 · N² / √(cP) + reduce along c=4 (4× input mem)',
                    value: 1.5,
                    displayValue: '1.50 GiB / rank (1.0 GiB Bcast + 0.5 GiB Red)',
                    tone: 'accent',
                  },
                  {
                    label: '3D Optimal (c = P^{1/3} = 4)',
                    sublabel: 'Ballard–Demmel 3D limit Ω(N² / P^{2/3}) with 4×4×4 grid',
                    value: 1.5,
                    displayValue: '1.50 GiB / rank (3D asymptotic optimum)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: At P = 64, P^{1/3} = 4, so c = 4 IS the 3D optimum! At P = 4,096, 2D moves 250 MiB/rank while 3D (c = 16) drops to 62.5 MiB/rank (4× less)."
              />
              <Fragment index={1}>
                <Callout kind="research" title="Beyond Classical O(N³): Communication-Avoiding Strassen & Factorizations">
                  Ballard–Demmel–Holtz–Schwartz proved that the <MathFormula tex="\Omega(N^3 / (P\sqrt{M}))" /> bound
                  applies not only to <code>GEMM</code>, but to <strong>all direct dense factorizations</strong> (
                  <code>LU</code>, <code>Cholesky</code>, <code>QR</code>) because they execute the same 3-nested-loop
                  dependency structure. Even Strassen-Winograd (<MathFormula tex="O(N^{\log_2 7})" />) satisfies a matching
                  bound <MathFormula tex="\Omega(N^{\omega_0} / (P M^{\omega_0/2 - 1}))" /> where{' '}
                  <MathFormula tex="\omega_0 = \log_2 7 \approx 2.807" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Watch the crucial distinction between the <strong>memory-independent</strong> bound{' '}
              <MathFormula tex="\Omega(N^2 / P^{2/3})" /> (which holds no matter how huge <MathFormula tex="M" /> is,
              because even with infinite cache each rank still must receive its inputs and send outputs of a{' '}
              <MathFormula tex="N/P^{1/3} \times N/P^{1/3} \times N/P^{1/3}" /> subcube!) and the{' '}
              <strong>memory-dependent</strong> bound <MathFormula tex="\Omega(N^3 / (P\sqrt{M}))" /> (which governs
              systems with limited SRAM/HBM/DRAM <MathFormula tex="M < N^2/P^{2/3}" />).
            </p>
          ),
        },
        {
          id: 'check-hong-kung-lower-bound',
          title: 'Diagnostic Check: Fast-Memory Bounds & Arithmetic Intensity',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Fast-memory capacity M caps reuse (Operational Intensity) at O(√M) FLOPs/word, so shrinking fast memory by 4× forces at least 2× more off-chip or network traffic.',
          visual: (
            <CheckQuestion
              scenario="A hardware architect compares two accelerators running an identical large N × N FP64 matrix multiplication (2N³ FLOPs) on a single chip (P = 1): Chip X has M = 16 MiB of on-chip SRAM, while Chip Y cuts on-chip SRAM by 4× to M = 4 MiB."
              prompt="According to the Hong–Kung / Ballard–Demmel communication lower bound, what happens to the minimum off-chip HBM traffic and maximum Operational Intensity on Chip Y vs. Chip X?"
              options={[
                {
                  id: 'a',
                  label: 'Minimum HBM words moved increases by 2× (since W = Ω(N³/√M)), and peak achievable Operational Intensity drops by 2×',
                  detail: 'Operational Intensity scales as O(√M) FLOPs/word because a √M × √M tile holds M words and performs (√M)³ = M^{3/2} operations.',
                },
                {
                  id: 'b',
                  label: 'Minimum HBM words moved increases by 4× because W scales inversely with M',
                  detail: 'W scales with 1/√M, not 1/M—blocking squares the tile area.',
                },
                {
                  id: 'c',
                  label: 'HBM traffic stays unchanged as long as the compiler unrolls the k-loop',
                  detail: 'Loop unrolling cannot hold more than M words on-chip simultaneously; Loomis–Whitney is a hardware-independent lower bound.',
                },
                {
                  id: 'd',
                  label: 'HBM traffic drops by 2× because smaller SRAM has shorter wire latency',
                  detail: 'Smaller M forces smaller tiles, increasing the number of tile reloads.',
                },
              ]}
              correctId="a"
              explanation="Hong–Kung proves W = Ω(N³/√M) words. Dividing M by 4 divides √M by 2, which doubles minimum HBM traffic and halves maximum achievable Operational Intensity I = F/W = O(√M) FLOPs/word. That is precisely why modern Tensor Core GPUs expand L1/Shared-Memory/TMEM capacity per SM!"
            />
          ),
          notes: (
            <p>
              This connects directly to Chapter 8’s Roofline Model: on-chip SRAM size <MathFormula tex="M" /> sets the
              hard ceiling on tiled Operational Intensity <MathFormula tex="I_{\max} = \Theta(\sqrt{M})" />, determining
              whether a GEMM kernel can reach the compute roof or stays HBM-bandwidth-bound.
            </p>
          ),
        },
      ],
    },
  ],
};
