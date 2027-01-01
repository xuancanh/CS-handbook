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
        Volume |V| ≤ √(|S_AB| · |S_BC| · |S_CA|) ≤ (2M)<tspan baselineShift="super" fontSize="6.4">3/2</tspan>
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
        { y: 94, label: 'Max FLOPs per Phase:', val: 'F_phase ≤ 2√2 · M^(3/2)', tone: 'var(--ok)' },
        { y: 122, label: 'Min Phases per Rank:', val: '(N³/P) / M^(3/2)', tone: 'var(--warn)' },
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
    'Contrast 1D row/column splits against 2D Block and ScaLAPACK 2D Block-Cyclic load balance, then derive the Hong–Kung / Ballard–Demmel Ω(N³/(P√M)) bandwidth and Ω(N³/(P·M^(3/2))) latency lower bounds.',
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
                Walk across the three panels of <code>PartitioningLayoutsSvg</code> above on a <MathFormula tex="P = 4" />{' '}
                cluster (<code>P0..P3</code>) at the halfway point (<MathFormula tex="k = N/2" />) of an LU matrix
                factorization:
              </p>
              <ol>
                <li>
                  <strong>Panel A (1D Row-Split):</strong> Rows <code>0..1</code> are finished, leaving Ranks{' '}
                  <code>P0, P1</code> permanently idle (50% idle). Worse, for matrix multiplication, each rank needs{' '}
                  <em>every</em> column of <MathFormula tex="B" />, moving <MathFormula tex="O(N^2)" /> words per rank!
                </li>
                <li>
                  <strong>Panel B (2D Contiguous Block, 2×2):</strong> Cutting both rows and columns shrinks each rank’s
                  operands to <MathFormula tex="N/\sqrt{P}" /> strips (<MathFormula tex="O(N^2/\sqrt{P})" /> traffic),
                  but once <MathFormula tex="k = N/2" />, the remaining active bottom-right corner sits entirely inside{' '}
                  <code>P3</code>—leaving <strong>75% of the cluster idle</strong>!
                </li>
                <li>
                  <strong>Panel C (2D Block-Cyclic):</strong> Dividing the matrix into small{' '}
                  <MathFormula tex="N_B \times N_B" /> tiles and dealing them round-robin modulo{' '}
                  <MathFormula tex="(P_r, P_c)" /> puts tiles from every active corner on all 4 ranks—preserving both{' '}
                  <MathFormula tex="O(N^2/\sqrt{P})" /> communication and 100% worker utilization!
                </li>
              </ol>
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
            <>
              <p>
                Step through the 4 stages of the <code>StateTrace</code> above on an <MathFormula tex="8 \times 8" />{' '}
                matrix split into <MathFormula tex="2 \times 2" /> blocks (<MathFormula tex="N_B = 2" />) across a{' '}
                <MathFormula tex="2 \times 2" /> grid (<code>P0..P3</code>):
              </p>
              <ol>
                <li>
                  <strong>k = 0 (Start):</strong> Sixteen <MathFormula tex="2 \times 2" /> blocks are dealt cyclically,
                  giving each rank 4 blocks (100% active).
                </li>
                <li>
                  <strong>k = 2 &amp; k = 4 (Shrinking Submatrix):</strong> Even when the active trailing corner shrinks
                  to the bottom-right <MathFormula tex="4 \times 4" /> submatrix (4 blocks total), cyclic wrapping places
                  one block on each of <code>P0, P1, P2, P3</code>—4/4 ranks stay busy vs. only 1/4 under contiguous 2D!
                </li>
                <li>
                  <strong>Coordinate Formulas Below:</strong> The global block coordinate{' '}
                  <MathFormula tex="(\lfloor i/N_B \rfloor, \lfloor j/N_B \rfloor)" /> modulo{' '}
                  <MathFormula tex="(P_r, P_c)" /> identifies the owning rank <MathFormula tex="(p, q)" />, while{' '}
                  <MathFormula tex="i_{\text{loc}}" /> packs that rank’s local tiles contiguously in memory so local{' '}
                  <code>DGEMM</code> calls run at full BLAS-3 speed with zero gaps.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'block-size-nb-worked-tradeoff',
          title: 'Worked Trade-Off: Choosing Block Size NB for Balance vs. BLAS-3 Peak',
          subtitle: 'Comparing NB = 1, NB = 128, and NB = 2048 on a 4,096 × 4,096 matrix across a 4 × 4 rank grid',
          tag: 'Mechanism · Concrete Sizing',
          fragments: 2,
          takeaway:
            'Tiny NB = 1 maximizes load balance but wrecks cache/vector BLAS-3 reuse; huge NB = 1024+ restores 2D Block starvation; NB = 64–256 (CPU) or 128–512 (GPU) hits both sweet spots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="4,096 × 4,096 Matrix on P = 16 Ranks (4 × 4 Grid) — Sweeping Block Size NB"
                columns={['Block Size NB', 'Tiles per Rank & Utilization', 'Local BLAS-3 & Collective Impact']}
                steps={[
                  {
                    label: 'NB = 1 (Element-Cyclic)',
                    status: 'fault',
                    summary: '1,024×1,024 scattered elements per rank; zero contiguous tile reuse.',
                    state: {
                      'Trailing Utilization': '100% until final 4×4 corner',
                      'Local GEMM Efficiency': '< 8% of peak (scalar/strided vector misses)',
                      'Panel Collectives': '4,096 tiny 1-col broadcasts (α-latency explodes!)',
                    },
                  },
                  {
                    label: 'NB = 128 (Sweet Spot)',
                    status: 'ok',
                    summary: '32×32 grid of 128×128 tiles (8×8 tiles/rank); fits L2/L3 and keeps 16/16 ranks busy.',
                    state: {
                      'Trailing Utilization': '100% until final 512×512 corner (< 0.2% work)',
                      'Local GEMM Efficiency': '> 88% of peak (full AVX-512 / Tensor Core tiles)',
                      'Panel Collectives': '32 balanced panels (α amortized cleanly)',
                    },
                  },
                  {
                    label: 'NB = 1,024 (Too Coarse)',
                    status: 'fault',
                    summary: 'Only 4×4 tiles total (1 block per rank) → collapses into contiguous 2D Block!',
                    state: {
                      'Trailing Utilization': 'Only 1/16 ranks active in last 25% of matrix!',
                      'Local GEMM Efficiency': '> 92% when active (but 15 peers sit idle)',
                      'Panel Collectives': '4 giant panels; severe critical-path stall',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Panel Width NB Drives Critical Path</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      During each step <MathFormula tex="k" />, one process column factors a tall-skinny panel of width{' '}
                      <MathFormula tex="N_B" /> while peers wait (unless overlapped via look-ahead). Too large{' '}
                      <MathFormula tex="N_B" /> lengthens panel wait time; too small <MathFormula tex="N_B" /> hurts
                      trailing-matrix <code>GEMM</code> intensity!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Modern Tile-Object Libraries (SLATE / DPLASMA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Modern exascale libraries like <strong>SLATE</strong> store each <MathFormula tex="N_B \times N_B" />{' '}
                      block as an independent contiguous tile object (rather than one giant column-major buffer), making
                      GPU batched <code>GEMM</code> and asynchronous task scheduling effortless.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the <MathFormula tex="4{,}096 \times 4{,}096" /> sizing table above:
              </p>
              <ol>
                <li>
                  <strong>Too small (<MathFormula tex="N_B = 1" />):</strong> Every panel factorization broadcasts just 1
                  column across the network, paying <MathFormula tex="4{,}096" /> separate message latency round-trips
                  while local updates drop to slow scalar/level-1 BLAS speed.
                </li>
                <li>
                  <strong>Just right (<MathFormula tex="N_B = 128" />):</strong> Gives <MathFormula tex="8 \times 8 = 64" />{' '}
                  cache-friendly tiles per rank, keeping all 16 ranks active through 99.8% of the factorization while
                  delivering near-peak BLAS-3 GEMM throughput.
                </li>
                <li>
                  <strong>Too large (<MathFormula tex="N_B = 1{,}024" />):</strong> Only 1 tile per rank on a{' '}
                  <MathFormula tex="4 \times 4" /> grid means cyclic wrapping never happens—reverting straight back to
                  2D contiguous block starvation!
                </li>
              </ol>
            </>
          ),
          terms: ['2D Block-Cyclic Distribution (ScaLAPACK)'],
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
            <>
              <p>
                Trace both failures of contiguous 2D blocks vs. 2D Block-Cyclic at <MathFormula tex="k = 32{,}768" />:
              </p>
              <ol>
                <li>
                  With contiguous <MathFormula tex="8{,}192 \times 8{,}192" /> blocks on an <MathFormula tex="8 \times 8" />{' '}
                  grid, rows <code>0..32767</code> and cols <code>0..32767</code> are completely factored—idling 48 of
                  the 64 ranks (75% of the cluster)!
                </li>
                <li>
                  Switching to 2D Block-Cyclic with <MathFormula tex="N_B = 128" /> deals 64 cyclic passes across every
                  dimension, keeping all 64 ranks active until the final <MathFormula tex="1024 \times 1024" /> corner
                  while preserving <MathFormula tex="O(N^2/\sqrt{P})" /> communication and full BLAS-3 tile reuse.
                </li>
              </ol>
            </>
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
          id: 'tiled-matmul-reuse-intuition',
          title: 'Intuition First: Why Cache/Memory Size M Caps Arithmetic Reuse at √M',
          subtitle: 'Hand-tracing an 8×8 matrix multiply with M = 12 fast-memory words before Loomis–Whitney geometry',
          tag: 'Concept · First-Principles On-Ramp',
          fragments: 2,
          takeaway:
            'A B × B tile holds B² words in fast memory M while executing 2B³ multiply-adds—so doubling tile edge B quadruples fast-memory usage M while only doubling FLOPs per word loaded (O(√M)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Worked Reuse Trace: 8 × 8 Matmul (2 · 8³ = 1,024 FLOPs) on 1 Worker with Fast Memory M = 12 Words"
                columns={['Schedule', 'Fast-Memory Footprint', 'Total Slow-Memory Words Moved']}
                steps={[
                  {
                    label: 'Naive Row × Col (No Tiling)',
                    status: 'fault',
                    summary: 'Computes 1 C[i,j] entry at a time: loads full row of A (8 words) + full col of B (8 words), then evicts!',
                    state: {
                      'Working Set': '16 words > M = 12 (evicts every dot product!)',
                      'Words Moved (Q)': '64 entries × 16 loads + 64 stores ≈ 1,088 words',
                      'Arithmetic Intensity': '1,024 / 1,088 ≈ 0.94 FLOP/word (no reuse!)',
                    },
                  },
                  {
                    label: '2 × 2 Blocked Tiles (B = 2)',
                    status: 'ok',
                    summary: 'Fits 3 tiles (A_ik, B_kj, C_ij) = 3 × 2² = 12 words ≤ M! Performs 2·2³ = 16 FLOPs per 8-word load.',
                    state: {
                      'Working Set': '3 × (2 × 2) = 12 words (fits inside M = 12!)',
                      'Words Moved (Q)': '4×4×4 tile steps × 8 words + 64 C stores = 576 words',
                      'Arithmetic Intensity': '1,024 / 576 ≈ 1.78 FLOP/word (2× fewer reloads)',
                    },
                  },
                  {
                    label: 'Larger Fast Memory (M = 48 → B = 4)',
                    status: 'ok',
                    summary: '4× larger fast memory lets B double from 2 → 4 (3 × 4² = 48 words), doubling reuse again!',
                    state: {
                      'Working Set': '3 × (4 × 4) = 48 words',
                      'Words Moved (Q)': '8 tile steps × 32 words + 64 = 320 words',
                      'Arithmetic Intensity': '1,024 / 320 = 3.20 FLOP/word (scales as √M!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Reuse Scales as √M (Not M)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      To hold <MathFormula tex="B \times B" /> tiles of <MathFormula tex="A, B, C" /> in fast memory, you
                      need <MathFormula tex="3B^2 \le M \implies B \le \sqrt{M/3}" />. Because each loaded tile performs{' '}
                      <MathFormula tex="B" /> operations per element, reuse grows as <MathFormula tex="O(\sqrt{M})" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Can Any Clever Loop Order Beat √M?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      No! On the next slide, the <strong>Hong–Kung / Ballard–Demmel</strong> theorem proves mathematically
                      that <em>every</em> valid ordering of the <MathFormula tex="N^3" /> multiply-adds obeys the exact
                      same <MathFormula tex="\Omega(N^3 / (P \sqrt{M}))" /> lower bound!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 rows of the <MathFormula tex="8 \times 8" /> worked trace above before diving into
                formal geometry:
              </p>
              <ol>
                <li>
                  <strong>Naive Dot-Product Order:</strong> Each output element <MathFormula tex="C[i, j]" /> streams 8
                  elements of <MathFormula tex="A" /> and 8 of <MathFormula tex="B" /> (<MathFormula tex="16" /> words),
                  overflowing <MathFormula tex="M = 12" /> and reloading the same rows/columns over and over (<MathFormula tex="1{,}088" />{' '}
                  words moved).
                </li>
                <li>
                  <strong><MathFormula tex="2 \times 2" /> Tiled (<MathFormula tex="M = 12" />):</strong> Holding one{' '}
                  <MathFormula tex="2 \times 2" /> tile of <MathFormula tex="A" />, <MathFormula tex="B" />, and{' '}
                  <MathFormula tex="C" /> takes <MathFormula tex="3 \times 4 = 12" /> words—fitting cleanly in fast
                  memory and halving traffic to 576 words.
                </li>
                <li>
                  <strong><MathFormula tex="4 \times 4" /> Tiled (<MathFormula tex="M = 48" />):</strong> Increasing fast
                  memory by <MathFormula tex="4\times" /> only doubles tile edge <MathFormula tex="B" /> from 2 to 4,
                  cutting traffic by <MathFormula tex="\sqrt{4} = 2\times" />!
                </li>
              </ol>
            </>
          ),
          terms: ['Hong–Kung Pebbling Bound'],
        },
        {
          id: 'loomis-whitney-derivation',
          title: 'Formal Theory: Hong–Kung & Ballard–Demmel Lower Bounds',
          subtitle: 'How fast-memory size M bounds maximum compute per phase to O(M^(3/2)) FLOPs',
          tag: 'Formal Theory · Section 6.1.2',
          fragments: 1,
          takeaway:
            'By Loomis–Whitney geometry, moving M words into fast memory enables at most O(M^(3/2)) multiply-adds—forcing any O(N³) algorithm across P ranks to move Ω(N³/(P√M)) words.',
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
                Connect the 3D diagram on the left of <code>LoomisWhitneyCubeSvg</code> to the 4 algebraic steps below it:
              </p>
              <ol>
                <li>
                  <strong>Panel A (3D Iteration Cube):</strong> Every multiply-add <code>C(i,j) += A(i,k)·B(k,j)</code> is
                  one unit voxel at coordinates <MathFormula tex="(i, j, k)" />. Its three 2D shadows onto the front,
                  top, and side faces represent the distinct elements of <MathFormula tex="C(i,j)" />,{' '}
                  <MathFormula tex="A(i,k)" />, and <MathFormula tex="B(k,j)" /> touched during one{' '}
                  <MathFormula tex="M" />-word phase—each shadow having area at most <MathFormula tex="2M" />.
                </li>
                <li>
                  <strong>Panel B &amp; Derivation:</strong> The Loomis–Whitney inequality bounds any 3D volume by the
                  square root of its three 2D shadow areas: <MathFormula tex="|V| \le (2M)^{3/2}" />. Dividing each
                  rank’s <MathFormula tex="N^3 / P" /> work by <MathFormula tex="M^{3/2}" /> gives the minimum number of
                  phases, and multiplying by <MathFormula tex="M" /> words per phase leaves{' '}
                  <MathFormula tex="\Omega(N^3 / (P\sqrt{M}))" /> words!
                </li>
                <li>
                  <strong>Two Regimes:</strong> With minimal per-rank memory (<MathFormula tex="M = \Theta(N^2 / P)" />),
                  traffic is <MathFormula tex="\Omega(N^2 / \sqrt{P})" /> (achieved by 2D SUMMA). With{' '}
                  <MathFormula tex="c = P^{1/3}" /> replication (<MathFormula tex="M = N^2 / P^{2/3}" />), 3D/2.5D
                  algorithms push communication down to <MathFormula tex="\Omega(N^2 / P^{2/3})" />!
                </li>
              </ol>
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
                    label: '3D Optimal (c = P¹/³ = 4)',
                    sublabel: 'Ballard–Demmel 3D limit Ω(N² / P²/³) with 4×4×4 grid',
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
            <>
              <p>
                Read the 4 horizontal bars of the <MathFormula tex="N = 32{,}768, P = 64" /> chart from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>1D Row-Split (8.00 GiB/rank):</strong> Every rank pulls the entire 8 GiB matrix{' '}
                  <MathFormula tex="B" /> with zero <MathFormula tex="\sqrt{P}" /> reuse.
                </li>
                <li>
                  <strong>2D SUMMA (2.00 GiB/rank):</strong> Cuts traffic by <MathFormula tex="\sqrt{64}/2 = 4\times" />{' '}
                  down to <MathFormula tex="2 \cdot N^2 / \sqrt{P}" /> using minimal <MathFormula tex="0.375\text{ GiB}" />{' '}
                  memory per rank.
                </li>
                <li>
                  <strong>2.5D / 3D Optimal (1.50 GiB/rank):</strong> At <MathFormula tex="P = 64" />,{' '}
                  <MathFormula tex="P^{1/3} = 4" />, so replicating <MathFormula tex="c = 4" /> times hits the
                  memory-independent bound <MathFormula tex="\Omega(N^2 / P^{2/3})" />—no amount of extra memory beyond{' '}
                  <MathFormula tex="c = P^{1/3}" /> can reduce traffic further!
                </li>
              </ol>
            </>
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
                  detail: 'Operational Intensity scales as O(√M) FLOPs/word because a √M × √M tile holds M words and performs (√M)³ = M^(3/2) operations.',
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
              explanation="Hong–Kung proves W = Ω(N³/√M) words. Dividing M by 4 divides √M by 2, which doubles minimum HBM traffic and halves maximum achievable Operational Intensity I = F/W = O(√M) FLOPs/word. That is precisely why modern GPU accelerators expand on-chip SRAM / Shared Memory per core!"
            />
          ),
          notes: (
            <>
              <p>
                Plug the scaling law in directly: <MathFormula tex="W = \Omega(N^3 / \sqrt{M})" />. Cutting fast
                on-chip SRAM <MathFormula tex="M" /> by <MathFormula tex="4\times" /> shrinks tile edge{' '}
                <MathFormula tex="\sqrt{M}" /> by <MathFormula tex="2\times" />—forcing <MathFormula tex="2\times" />{' '}
                more slow off-chip HBM reloads and halving achievable Operational Intensity <MathFormula tex="I = O(\sqrt{M})" />.
                This connects directly to Chapter 8’s Roofline Model, where <MathFormula tex="I" /> determines whether a
                GEMM hits peak compute or stalls on memory bandwidth!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
