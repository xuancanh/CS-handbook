import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { StencilTilingAndSpmvLab } from './labs/StencilTilingAndSpmvLab';

function StencilEvictionVsTilingSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive row-by-row 2D stencil sweep causing cache evictions versus spatial cache tiling fitting the 3-row window inside L1 and L2 cache"
    >
      {/* Left: Naive Row Sweep */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive Row Sweep (N = 8192 → 64 KiB / row)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        3 active rows = 192 KiB &gt; 32 KiB L1 cache → constant eviction
      </text>

      {/* 3 long rows */}
      <rect x="30" y="64" width="354" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="207" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Row i−1 (64 KiB) — EVICTED before Row i+1 finishes!
      </text>

      <rect x="30" y="92" width="354" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="207" y="107" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Row i (64 KiB) — Center + West/East neighbors
      </text>

      <rect x="30" y="120" width="354" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="207" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Row i+1 (64 KiB) — Streamed from DRAM
      </text>

      <rect x="30" y="154" width="354" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="174" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Each cell re-fetched 3× from DRAM / L3!
      </text>
      <text x="207" y="191" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Operational Intensity ≈ 0.21 FLOP/B (severely memory-bound)
      </text>

      {/* Right: Spatial Cache Tiling */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Spatial Cache Tiling (Tile Bx = 512 × By = 32)
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        3-row strip inside tile = 12.3 KiB ≤ 32 KiB L1 cache!
      </text>

      {/* Tile + Halo box */}
      <rect x="444" y="64" width="164" height="82" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="3 2" />
      <rect x="454" y="74" width="144" height="62" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="526" y="100" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tile (Bx × By)
      </text>
      <text x="526" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fits inside L1 / L2
      </text>
      <text x="526" y="131" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        +1 cell halo border
      </text>

      {/* Wide-X explanation box */}
      <rect x="622" y="64" width="168" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="706" y="84" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Why Wide Bx?
      </text>
      <text x="706" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Keeps 64B cache lines
      </text>
      <text x="706" y="117" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        &amp; Hardware Prefetcher
      </text>
      <text x="706" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        (HWPF) streams full!
      </text>

      <rect x="436" y="154" width="354" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="174" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1× DRAM Read + 1× Write (3× less traffic!)
      </text>
      <text x="613" y="191" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Row i−1 stays hot in L1/L2 until Row i+1 finishes reuse
      </text>
    </svg>
  );
}

function SpmvFormatsSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Compressed Sparse Row (CSR), ELLPACK padded storage, and Blocked CSR (BCSR) formats for a 4x4 skewed sparse matrix"
    >
      {/* Left: 4x4 Matrix */}
      <rect x="14" y="10" width="198" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="113" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        4 × 4 Matrix (nnz = 7)
      </text>

      {[
        ['a', 'b', 'c', 'd'],
        ['·', 'e', '·', '·'],
        ['·', '·', 'f', '·'],
        ['·', '·', '·', 'g'],
      ].map((row, r) =>
        row.map((val, c) => {
          const isNz = val !== '·';
          const x = 35 + c * 40;
          const y = 48 + r * 38;
          return (
            <g key={`m-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width="34"
                height="32"
                rx="4"
                fill={isNz ? (r === 0 ? 'var(--danger-soft)' : 'var(--accent-soft)') : 'var(--bg-subtle)'}
                stroke={isNz ? (r === 0 ? 'var(--danger)' : 'var(--accent)') : 'var(--border)'}
              />
              <text
                x={x + 17}
                y={y + 20}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isNz ? '700' : '400'}
                fontFamily="var(--font-mono)"
                fill={isNz ? 'var(--text)' : 'var(--text-faint)'}
              >
                {val}
              </text>
            </g>
          );
        })
      )}
      <text x="113" y="212" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Row 0 = 4 nnz; Rows 1–3 = 1 nnz
      </text>

      {/* Middle: CSR */}
      <rect x="224" y="10" width="292" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="240" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Compressed Sparse Row (CSR)
      </text>
      <text x="240" y="48" fontSize="9.2" fill="var(--text-muted)">
        Zero padding: O(M + nnz) storage
      </text>

      <rect x="240" y="62" width="260" height="40" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="250" y="79" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        row_ptr[5]:
      </text>
      <text x="250" y="95" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0, 4, 5, 6, 7 ]
      </text>

      <rect x="240" y="110" width="260" height="40" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="250" y="127" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        col_idx[7]:
      </text>
      <text x="250" y="143" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0, 1, 2, 3, 1, 2, 3 ]
      </text>

      <rect x="240" y="158" width="260" height="40" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="250" y="175" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        val[7]:
      </text>
      <text x="250" y="191" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ a, b, c, d, e, f, g ]
      </text>

      {/* Right: ELLPACK & BCSR */}
      <rect x="528" y="10" width="278" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="544" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        ELLPACK vs. Blocked CSR (BCSR)
      </text>

      <rect x="544" y="48" width="246" height="84" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="556" y="66" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        ELLPACK (M × K_max = 4 × 4 = 16 slots)
      </text>
      <text x="556" y="83" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R0: [a, b, c, d]  R1: [e, 0, 0, 0]
      </text>
      <text x="556" y="99" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R2: [f, 0, 0, 0]  R3: [g, 0, 0, 0]
      </text>
      <text x="556" y="119" fontSize="8.6" fill="var(--danger)">
        56% wasted zeros! Skew → OOM crash
      </text>

      <rect x="544" y="142" width="246" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="556" y="160" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Blocked CSR (BCSR, e.g. 2×2 blocks)
      </text>
      <text x="556" y="177" fontSize="8.7" fill="var(--text-secondary)">
        1 col_idx per r×c dense block cuts index
      </text>
      <text x="556" y="193" fontSize="8.7" fill="var(--text-secondary)">
        bytes &amp; reuses x[] registers (FEM meshes)
      </text>
    </svg>
  );
}

function MergeBasedSpmvSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Merge-Based SpMV partitioning row_ptr transitions and nnz work uniformly along a 2-path merge diagonal across threads"
    >
      {/* Left: Row-Static Skew */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Row-Partitioned CSR (Power-Law Straggler)
      </text>
      <text x="30" y="49" fontSize="9.3" fill="var(--text-muted)">
        #pragma omp parallel for assigns equal ROW counts, unequal nnz
      </text>

      {[
        { label: 'T0 (R0..1)', w: 36, text: '3 nnz', crit: false },
        { label: 'T1 (R2..3)', w: 230, text: '19 nnz (STRAGGLER!)', crit: true },
        { label: 'T2 (R4..5)', w: 36, text: '3 nnz', crit: false },
        { label: 'T3 (R6..7)', w: 36, text: '3 nnz', crit: false },
      ].map((row, idx) => (
        <g key={row.label}>
          <text x="30" y={84 + idx * 30} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.label}
          </text>
          <rect
            x="110"
            y={70 + idx * 30}
            width={row.w}
            height="19"
            rx="4"
            fill={row.crit ? 'var(--danger)' : 'var(--accent)'}
          />
          <text
            x={116 + row.w}
            y={83 + idx * 30}
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={row.crit ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {row.text}
          </text>
        </g>
      ))}
      <text x="207" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Threads T0, T2, T3 sit idle 84% of the time waiting for T1!
      </text>

      {/* Right: Merge-Based SpMV */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Merge-Based SpMV (Merrill &amp; Garland 2016)
      </text>
      <text x="436" y="49" fontSize="9.3" fill="var(--text-muted)">
        2-path binary search over M + nnz = 36 steps → 9 steps/thread
      </text>

      {[
        { label: 'T0', desc: 'R0(2), R1(1), R2[0..3)', w: 120 },
        { label: 'T1', desc: 'R2[3..12) (9 steps)', w: 120 },
        { label: 'T2', desc: 'R2[12..18) + R3..R4', w: 120 },
        { label: 'T3', desc: 'R5(1), R6(2), R7(1)', w: 120 },
      ].map((row, idx) => (
        <g key={row.label}>
          <text x="436" y={84 + idx * 30} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.label}
          </text>
          <rect x="466" y={70 + idx * 30} width={row.w} height="19" rx="4" fill="var(--ok)" />
          <text x="594" y={83 + idx * 30} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
      <text x="613" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero padding + O(log M) binary search + carry-out fixup!
      </text>
    </svg>
  );
}

export const stencilTilingAndSparseSpmvTopic: Topic = {
  id: 'stencil-tiling-and-sparse-spmv',
  number: '5.2',
  title: 'Stencil Cache Blocking (Tiling) & Irregular Sparse Parallelism (SpMV)',
  summary:
    'Optimize memory-bound 2D/3D finite-difference stencils with spatial and temporal cache tiling, then master irregular Sparse Matrix–Vector Multiply (SpMV) storage layouts and Merrill–Garland Merge-Based load balancing.',
  status: 'ready',
  sections: [
    {
      id: 'stencil-spatial-temporal-tiling',
      number: '5.2.1',
      title: '2D/3D Stencil Sweeps: Spatial & Temporal Cache Blocking (Tiling)',
      depth: 'mechanism',
      summary:
        'Analyze memory-bound finite-difference stencils using operational intensity and working-set sizing, deriving 2D/3D spatial cache tiling and temporal wavefront blocking with halo boundaries to fit sweeps inside L1/L2 caches.',
      prerequisites: [
        'Chapter 1 (parallel-04-threads-simd): Cache lines, SIMD vector lanes & memory-bandwidth limits',
        'Topic 5.1 (OpenMP collapse & NUMA first-touch placement)',
      ],
      terms: [
        '2D/3D Stencil Sweep',
        'Spatial Cache Blocking (Tiling)',
        'Temporal / Wavefront Blocking',
        'Halo (Ghost) Boundary',
        'Hardware Prefetcher (HWPF)',
      ],
      slides: [
        {
          id: 'stencil-basics-and-intensity',
          title: 'Stencil Foundations: 5-Point 2D & 7-Point 3D Heat/Wave Solvers',
          subtitle: 'Why naive row-major Partial Differential Equation (PDE) sweeps lose 3× memory bandwidth to cache evictions',
          tag: 'Concept & Basics · Section 5.2.1',
          fragments: 2,
          takeaway:
            'A naive 2D/3D stencil reads 3 rows (or 3 planes) simultaneously; when row stride exceeds L1/L2 cache, each element is evicted and re-fetched from DRAM 3× times.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StencilEvictionVsTilingSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Hand Trace: Working-Set Spill
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      A 5-point Jacobi cell computes <code>0.25 * (N + S + W + E)</code> (4 Floating-Point Operations (<code>FLOPs</code>)).
                      If <code>N = 8192</code> doubles (64 KiB/row), the 3 active rows span 192 KiB &gt; 32 KiB L1: row{' '}
                      <code>i−1</code> is evicted before row <code>i+1</code> completes, causing <strong>3× Dynamic Random-Access
                      Memory (DRAM) reads</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Operational Intensity (FLOP/B) &amp; Bandwidth Ceiling
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Define <strong>Operational Intensity</strong> as Floating-Point Operations per Byte moved across DRAM:{' '}
                      <MathFormula tex="I = \text{FLOPs} / B_{\text{DRAM}}" />. Throughput is bounded by{' '}
                      <MathFormula tex="\min(\pi_{\text{peak}},\, \beta_{\text{DRAM}} \cdot I)" />, where{' '}
                      <MathFormula tex="\pi_{\text{peak}}" /> is peak compute FLOP/s and{' '}
                      <MathFormula tex="\beta_{\text{DRAM}}" /> is DRAM bandwidth (GB/s). With ideal cache reuse (1 read + 1
                      write = 16 B/cell), a 5-point stencil achieves only <MathFormula tex="I = 4 / 16 = 0.25\text{ FLOP/B}" />—far
                      below a Central Processing Unit (<code>CPU</code>) compute/bandwidth crossover of ~10 FLOP/B! Spatial
                      tiling removes the 3× spill; <em>temporal</em> tiling raises <MathFormula tex="I" /> across timesteps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>StencilEvictionVsTilingSvg</code> above to see why row length breaks CPU
                caches:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Naive Row Sweep):</strong> Computing one output cell in <code>Row i</code> reads{' '}
                  <code>Row i−1</code>, <code>Row i</code>, and <code>Row i+1</code>. When a single row spans{' '}
                  <MathFormula tex="8{,}192 \times 8\text{ B} = 64\text{ KiB}" />, 3 rows require{' '}
                  <strong>192 KiB</strong>—overflowing a 32 KiB L1 cache! By the time the loop finishes{' '}
                  <code>Row i</code>, <code>Row i−1</code> has been evicted, forcing DRAM/L3 to re-send every cell 3
                  times.
                </li>
                <li>
                  <strong>Panel B (Spatial Cache Tiling):</strong> Cutting rows into strips of width{' '}
                  <code>Bx = 512</code> shrinks a 3-row strip to just <MathFormula tex="3 \times 514 \times 8\text{ B} \approx 12.3\text{ KiB}" />,
                  staying comfortably inside L1! Notice the <strong>Why Wide Bx?</strong> box: keeping <code>Bx</code>{' '}
                  wide (512 elements = 64 cache lines) keeps the CPU Hardware Prefetcher (HWPF) running at full stream
                  speed.
                </li>
                <li>
                  <strong>3D Scaling Explosion:</strong> On a <MathFormula tex="512^3" /> 7-point 3D stencil, one{' '}
                  <MathFormula tex="x\text{–}y" /> plane is <MathFormula tex="2\text{ MiB}" />, so 3 planes take{' '}
                  <strong>6 MiB</strong>—overflowing even L2 cache unless tiled in both <code>y</code> and{' '}
                  <code>z</code>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Tiling Optimizations for 3D Scientific Computations',
              authors: 'Rivera, G. & Tseng, C.-W.',
              venue: 'Proceedings of the ACM/IEEE Supercomputing Conference (SC ’00)',
              year: 2000,
            },
          ],
        },
        {
          id: 'spatial-tiling-working-set-derivation',
          title: 'Formal Working-Set Sizing: 2D/3D Spatial Cache Tiling & Halo Trade-Offs',
          subtitle: 'Why Rivera–Tseng blocking keeps the inner X-stride wide while tiling Y and Z',
          tag: 'Formal Theory & Internals · Section 5.2.1',
          fragments: 1,
          takeaway:
            'Keep tile width Bx wide (multiple of 64B cache lines to feed Hardware Prefetchers), and shrink By (and Bz in 3D) so the 3-row/3-plane working set plus halos fits inside L1/L2 cache.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Deriving Cache-Resident Tile Dimensions (Bx, By, Bz) with Halo Radius r = 1"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '2D L1/L2 Active Strip Constraint (3 Input Rows + 1 Output Row)',
                    tex: '\\text{WS}_{2\\text{D}} = \\big(3(B_x + 2r) + B_x\\big) \\cdot \\text{sizeof}(T) \\le \\tfrac{1}{2} C_{\\text{L1}}',
                    note: 'For double (8 B) and 32 KiB L1 (half reserved = 16 KiB): 32·Bx ≤ 16,384 ⇒ Bx ≤ 512 elements.',
                  },
                  {
                    label: '3D 7-Point Stencil Active Plane Constraint (3 × XY Slabs)',
                    tex: '\\text{WS}_{3\\text{D}} = 3(B_x + 2r)(B_y + 2r) \\cdot \\text{sizeof}(T) \\le \\tfrac{1}{2} C_{\\text{L2}}',
                    note: 'With 1 MiB L2 per core (512 KiB budget) and Bx = 128, By = 128: 3·130·130·8 B ≈ 405 KiB ≤ 512 KiB!',
                  },
                  {
                    label: 'Halo Boundary Overhead Ratio',
                    tex: '\\eta_{\\text{halo}} = \\frac{(B_x + 2r)(B_y + 2r)}{B_x \\cdot B_y} - 1 \\approx \\frac{2r}{B_x} + \\frac{2r}{B_y}',
                    note: 'Tiny square tiles (Bx = 4, By = 4) suffer 125% halo overhead AND read partial 64-byte cache lines!',
                  },
                  {
                    label: 'Hardware Prefetcher (HWPF) & SIMD Stream Alignment',
                    tex: 'B_x \\ge 64\\text{ elements } (512\\text{ B} = 8\\text{ cache lines}),\\quad B_x \\bmod 8 = 0',
                    note: 'Wide inner Bx triggers hardware stream prefetchers and fills full AVX2/AVX-512 Single Instruction, Multiple Data (SIMD) lanes.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="The Rivera–Tseng 2.5D Rule: Don’t Cut X Too Narrow!">
                  In C/C++ row-major arrays <code>A[z][y][x]</code>, slicing the innermost <code>x</code> loop into tiny chunks
                  (e.g., <code>Bx = 8</code>) destroys spatial locality across 64-byte cache lines and resets the CPU’s{' '}
                  <strong>Hardware Prefetcher (HWPF)</strong> every 8 elements. Always keep <code>Bx</code> wide (256–1024 or{' '}
                  <code>Nx</code>) and tile along <code>y</code> and <code>z</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 4-step <code>Derivation</code> above to size tiles for real hardware:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (50% Cache Budget):</strong> Unlike explicit programmer-managed scratchpads (explored
                  for GPUs in Chapter 8), CPU L1/L2 caches are hardware-managed via set-associative replacement. Keeping
                  the working set ≤ 50% of L1/L2 leaves headroom for associativity conflicts and prefetch buffers.
                </li>
                <li>
                  <strong>Steps 3–4 (Avoid Tiny Square Tiles):</strong> Shrinking <code>Bx</code> down to 4 elements
                  inflates the halo apron to 125% overhead, wastes partial 64-byte cache lines, and resets the CPU
                  Hardware Prefetcher every 4 steps. Keep <code>Bx</code> wide (256–1024) and block <code>By</code> and{' '}
                  <code>Bz</code>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Stencil Computation Optimization and Auto-Tuning on State-of-the-Art Multicore Architectures',
              authors: 'Datta, K., Murphy, M., Volkov, V., Williams, S., Carter, J., Oliker, L., Patterson, D., Shalf, J. & Yelick, K.',
              venue: 'Proceedings of the ACM/IEEE Supercomputing Conference (SC ’08)',
              year: 2008,
            },
          ],
        },
        {
          id: 'temporal-tiling-and-code',
          title: 'Temporal Wavefront Tiling & OpenMP Cache-Blocked Stencil Code',
          subtitle: 'Breaking past the DRAM Roofline ceiling by advancing T_t timesteps inside LLC/L2 before evicting',
          tag: 'Advanced Trade-Offs & SOTA · Section 5.2.1',
          fragments: 2,
          takeaway:
            'Spatial tiling cuts DRAM misses from 3× to 1×; Temporal (diamond/overlapped) tiling multiplies Operational Intensity by T_t inside cache at the cost of a T_t·r halo apron.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="2D Cache-Tiled Stencil with OpenMP collapse(2) + SIMD (C)"
                filename="stencil_tiled.c"
                language="c"
                code={`#include <omp.h>

// Spatial 2D cache blocking: wide Bx (512) for HWPF/SIMD, compact By (32) for L1/L2
void jacobi_2d_tiled(int ny, int nx, const double * restrict A, double * restrict B) {
    const int BY = 32;
    const int BX = 512;

    #pragma omp parallel for collapse(2) schedule(static)
    for (int ty = 1; ty < ny - 1; ty += BY) {
        for (int tx = 1; tx < nx - 1; tx += BX) {
            int y_end = (ty + BY < ny - 1) ? ty + BY : ny - 1;
            int x_end = (tx + BX < nx - 1) ? tx + BX : nx - 1;

            for (int y = ty; y < y_end; y++) {
                #pragma omp simd
                for (int x = tx; x < x_end; x++) {
                    B[y * nx + x] = 0.25 * (
                        A[(y - 1) * nx + x] + A[(y + 1) * nx + x] +
                        A[y * nx + (x - 1)] + A[y * nx + (x + 1)]
                    );
                }
            }
        }
    }
}`}
                steps={[
                  {
                    title: 'Tile schedule parallelized via collapse(2)',
                    lines: [5, 6, 8, 9, 10],
                    tag: 'Tile Parallelism',
                    explanation:
                      'collapse(2) flattens the 2D grid of tiles (ty, tx) across all threads with schedule(static), avoiding false sharing between adjacent tile interiors.',
                  },
                  {
                    title: 'Inner loop stays contiguous & SIMD-vectorized',
                    lines: [14, 15, 16, 17, 18, 19, 20],
                    tag: 'L1 + AVX',
                    explanation:
                      'restrict tells the compiler B does not alias A, letting #pragma omp simd emit packed 4-wide/8-wide vector loads/adds over a 512-element contiguous strip.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="research" title="Temporal Blocking (Time-Skewing & Diamond Tiling)">
                    Advancing <MathFormula tex="T_t" /> timesteps per cache load boosts Operational Intensity by{' '}
                    <MathFormula tex="T_t\times" /> (<MathFormula tex="0.25 \to 0.25\,T_t" /> FLOP/B). Two designs exist:{' '}
                    <strong>overlapped tiling</strong> (redundant <MathFormula tex="r\cdot T_t" /> halo apron, zero inter-thread
                    deps) and <strong>diamond tiling</strong> (wavefront dependency DAG, zero redundant work).
                  </Callout>
                </Fragment>
                <Fragment index={2}>
                  <Callout kind="production" title="Production Rule: Non-Temporal Streaming Stores">
                    When spatial tiling still streams large output arrays <code>B</code> out of cache, compilers/intrinsics
                    use <em>write-allocate bypass</em> (non-temporal stores <code>_mm256_stream_pd</code>), eliminating the
                    read-for-ownership cache-line fetch on write and cutting DRAM bandwidth by another 33%!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two levels of optimization on this slide:
              </p>
              <ol>
                <li>
                  <strong>Spatial Tiling (<code>stencil_tiled.c</code>):</strong> Outer loops step by{' '}
                  <code>BY = 32, BX = 512</code> with <code>collapse(2)</code> so every core processes cache-resident
                  strips, while the innermost <code>x</code> loop uses <code>#pragma omp simd</code> over 512 contiguous
                  doubles.
                </li>
                <li>
                  <strong>Temporal Tiling (3.5D Blocking, Nguyen et al. 2010):</strong> Advancing{' '}
                  <MathFormula tex="T_t" /> timesteps while a tile remains inside L2/LLC multiplies Operational Intensity
                  by <MathFormula tex="T_t\times" />, pushing memory-bound stencils past the cache/DRAM bottleneck toward
                  compute-bound utilization!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: '3.5-D Blocking Optimization for Stencil Computations on Modern CPUs and GPUs',
              authors: 'Nguyen, A., Satish, N., Chhugani, J., Kim, C. & Dubey, P.',
              venue: 'Proceedings of the ACM/IEEE Supercomputing Conference (SC ’10)',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-stencil-tiling',
          title: 'Diagnostic Check: Selecting Stencil Tile Dimensions',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Over-shrinking inner tile width Bx below a few cache lines starves hardware stream prefetchers and inflates halo boundary overhead; keep Bx wide and block Y/Z to fit L1/L2.',
          visual: (
            <CheckQuestion
              scenario="An engineer tiles a 3D 7-point double-precision stencil (512 × 512 × 512, row-major A[z][y][x]) on a CPU with 32 KiB L1, 1 MiB L2, and 64-byte cache lines (8 doubles). They test tiny cubic tiles Bx = 4, By = 4, Bz = 4 and observe 2.4× SLOWER runtime than untiled code."
              prompt="Why did Bx = 4, By = 4, Bz = 4 degrade performance so severely?"
              options={[
                {
                  id: 'a',
                  label: '4 × 4 × 4 exceeds the 1 MiB L2 cache capacity',
                  detail: '6 × 6 × 6 × 8 B is only 1.7 KiB—tiny relative to 1 MiB L2.',
                },
                {
                  id: 'b',
                  label: 'OpenMP collapse(3) forbids tile sizes smaller than 16',
                  detail: 'OpenMP places no minimum iteration constraint on collapsed loops.',
                },
                {
                  id: 'c',
                  label: 'Bx = 4 doubles (32 bytes) wastes half of every 64B cache line, adds huge halo overlap, and breaks Hardware Prefetcher (HWPF) streams',
                  detail: 'Every inner x-loop runs only 4 elements before jumping stride-512 to the next y-row.',
                },
                {
                  id: 'd',
                  label: '7-point stencils have Operational Intensity > 20 FLOP/B and are compute-bound',
                  detail: '7-point stencils are deeply memory-bound (~0.35 FLOP/B without temporal blocking).',
                },
              ]}
              correctId="c"
              explanation="With Bx = 4 doubles (32 bytes), the CPU still fetches full 64-byte cache lines from DRAM/L2 while using only 4 useful doubles per inner row, suffers >100% halo boundary redundancy, and resets the hardware stream prefetcher every 4 iterations. Rivera–Tseng blocking keeps Bx wide (e.g., Bx = 256 or 512) and blocks By × Bz (e.g., 16 × 16) so 3 planes stay inside L2."
            />
          ),
          notes: (
            <>
              <p>
                Check the three interacting penalties of <code>Bx = 4</code> on row-major <code>A[z][y][x]</code>:
              </p>
              <ol>
                <li>
                  <strong>Wasted Cache Lines:</strong> 4 doubles = 32 bytes, using only half of every 64-byte cache line
                  fetched along <code>x</code>.
                </li>
                <li>
                  <strong>Halo Bloat &amp; Prefetch Reset:</strong> Adding a <MathFormula tex="r=1" /> halo around a{' '}
                  <code>4×4×4</code> interior turns 64 interior cells into <MathFormula tex="6^3 = 216" /> touched
                  cells (238% overhead!), and jumping stride-512 every 4 elements defeats the hardware stream prefetcher.
                </li>
              </ol>
              <p>
                Always validate stencil tiling changes with hardware counters:{' '}
                <code>perf stat -e L1-dcache-load-misses,l2_rqsts.miss</code> and verify that SIMD width and stream
                prefetcher efficiency remain intact.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sparse-spmv-formats-and-load-balancing',
      number: '5.2.2',
      title: 'Irregular Parallelism: Sparse Matrix–Vector Multiply (SpMV), Formats & Merge-Based Balancing',
      depth: 'sota',
      summary:
        'Contrast Compressed Sparse Row (CSR), ELLPACK, and Blocked CSR (BCSR) memory layouts for Sparse Matrix–Vector Multiply (SpMV), diagnose power-law row-skew stragglers, apply Merrill–Garland Merge-Based SpMV, and evaluate interactively in the POE Lab.',
      prerequisites: [
        'Section 5.1.1 (OpenMP dynamic/guided vs. static limitations)',
        'Section 5.2.1 (Operational intensity & cache-line locality)',
      ],
      terms: [
        'Sparse Matrix–Vector Multiply (SpMV)',
        'Compressed Sparse Row (CSR)',
        'ELLPACK Storage Format',
        'Blocked CSR (BCSR)',
        'Power-Law Degree Skew',
        'Merge-Based SpMV (MergePath)',
      ],
      slides: [
        {
          id: 'spmv-basics-and-formats',
          title: 'Irregular Parallelism: SpMV Storage Formats (CSR vs. ELLPACK vs. BCSR)',
          subtitle: 'Hand-tracing how matrix sparsity patterns dictate index overhead, padding bloat, and vector gather cost',
          tag: 'Basics & Mechanism · Section 5.2.2',
          fragments: 2,
          takeaway:
            'CSR eliminates zero padding with O(M + nnz) space, ELLPACK trades regular SIMD strides for catastrophic padding on skewed matrices, and BCSR compresses dense r×c sub-blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SpmvFormatsSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SpMV Operational Intensity Ceiling
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Computing <MathFormula tex="y = A x" /> performs <code>2</code> FLOPs per non-zero entry (<code>nnz</code>).
                      In <strong>Compressed Sparse Row (<code>CSR</code>)</strong> with <code>float64</code> values (8 B) +{' '}
                      <code>int32</code> <code>col_idx</code> (4 B), reading <code>val</code>, <code>col_idx</code>, and
                      indirect <code>x[col_idx[k]]</code> costs ≥ 12–20 B/nnz →{' '}
                      <MathFormula tex="I \le 0.16\text{ FLOP/B}" /> (purely memory-bandwidth bound!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Format Selection Trade-Off
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <strong>ELLPACK</strong> shines only on uniform-degree grids (e.g., 5-point/7-point meshes where every row
                      has 7 nnz). <strong>Blocked CSR (<code>BCSR</code>)</strong> wins on multi-physics finite-element meshes
                      with dense <MathFormula tex="3\times 3" /> or <MathFormula tex="4\times 4" /> blocks per node, cutting{' '}
                      <code>col_idx</code> memory by 9–16×!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the concrete <code>4×4</code> sparse matrix (7 non-zeros) across all three panels of{' '}
                <code>SpmvFormatsSvg</code>:
              </p>
              <ol>
                <li>
                  <strong>Left (<code>4×4</code> Matrix):</strong> Notice Row 0 holds 4 non-zeros (<code>a, b, c, d</code>),
                  while Rows 1–3 hold only 1 non-zero each (<code>e, f, g</code>).
                </li>
                <li>
                  <strong>Middle (CSR — 3 Flat Arrays):</strong> <code>row_ptr = [0, 4, 5, 6, 7]</code> marks where each
                  row starts and ends inside <code>col_idx = [0, 1, 2, 3, 1, 2, 3]</code> and{' '}
                  <code>val = [a, b, c, d, e, f, g]</code>—storing zero wasted zeros!
                </li>
                <li>
                  <strong>Right (ELLPACK vs. BCSR):</strong> ELLPACK pads every row out to <code>K_max = 4</code> (9
                  wasted zeros out of 16 slots—catastrophic if a graph has one 100k-degree hub!). Blocked CSR (BCSR)
                  packs small dense <MathFormula tex="r \times c" /> tiles with 1 index per block.
                </li>
              </ol>
              <p>
                Notice why <code>SpMV</code> is harder than dense stencils: <code>x[col_idx[k]]</code> is an{' '}
                <strong>indirect gather</strong> that causes random cache misses when <code>x</code> exceeds LLC; graph
                reordering (Reverse Cuthill–McKee or Rabbit Order) improves spatial locality in <code>x</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Implementing Sparse Matrix–Vector Multiplication on Throughput-Oriented Processors',
              authors: 'Bell, N. & Garland, M.',
              venue: 'Proceedings of the ACM/IEEE Supercomputing Conference (SC ’09)',
              year: 2009,
            },
            {
              label: 'Optimization of Sparse Matrix–Vector Multiplication on Emerging Multicore Platforms',
              authors: 'Williams, S., Oliker, L., Vuduc, R., Shalf, J., Yelick, K. & Demmel, J.',
              venue: 'Proceedings of the ACM/IEEE Supercomputing Conference (SC ’07)',
              year: 2007,
            },
          ],
        },
        {
          id: 'csr-row-skew-and-merge-spmv',
          title: 'Power-Law Row Skew & 2024–2026 SOTA: Merge-Based SpMV',
          subtitle: 'Eliminating hub-row stragglers via O(log M) 2-path binary search over (row_ptr + nnz)',
          tag: 'SOTA & Internals · Section 5.2.2',
          fragments: 2,
          takeaway:
            'Power-law hub rows break row-partitioned CSR; Merrill–Garland Merge-Based SpMV partitions the total M + nnz work uniformly across P threads via O(log M) 2-path binary search with zero padding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MergeBasedSpmvSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="invariant" title="How 2-Path MergePath Works">
                    Think of CSR’s <code>row_ptr[0..M)</code> (end offsets of rows) and <code>[0..nnz)</code> (non-zero
                    indices) as two sorted arrays of total length <MathFormula tex="W = M + \text{nnz}" />. Thread{' '}
                    <code>t</code> locates diagonal <MathFormula tex="d = \lfloor t \cdot W / P \rfloor" /> via an{' '}
                    <MathFormula tex="O(\log M)" /> binary search for <code>(row, nz_idx)</code> where{' '}
                    <code>row + nz_idx = d</code>—splitting even a single 10-million-nnz hub row evenly across all cores!
                  </Callout>
                </Fragment>
                <Fragment index={2}>
                  <Callout kind="research" title="2024–2026 SOTA: Sell-C-σ, SpMM & 2:4 Structured Sparsity">
                    Modern production libraries (<code>oneMKL</code>, <code>Kokkos Kernels</code>, NVIDIA <code>cuSPARSE</code>)
                    combine <strong>Merge-Based CSR</strong> for irregular graphs, <strong>Sell-C-σ</strong> (sorting chunks of{' '}
                    <code>C</code> rows by degree within window <code>σ</code> for Graphics Processing Unit (<code>GPU</code>)
                    warps / CPU SIMD), and batched <strong>Sparse–Dense Matrix Multiply (<code>SpMM</code>)</strong> for Graph
                    Neural Networks &amp; pruned LLM inference.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>MergeBasedSpmvSvg</code> above step by step:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Row-Partitioned CSR):</strong> Assigning 2 rows per thread looks balanced by row count,
                  but <code>T1 (R2..3)</code> hits a 19-nnz hub row while <code>T0, T2, T3</code> finish 3 nnz and sit
                  idle 84% of the time!
                </li>
                <li>
                  <strong>Panel B (Merge-Based SpMV):</strong> Treat both row boundaries (<code>M = 8</code>) and
                  non-zeros (<code>nnz = 28</code>) as a single sorted path of length <MathFormula tex="8 + 28 = 36" />.
                  Each of the 4 threads binary-searches its exact 9-step diagonal slice—splitting Row 2 cleanly across{' '}
                  <code>T0, T1, T2</code>! Each thread stores any mid-row partial dot product into a tiny{' '}
                  <code>P</code>-element carry-out buffer <code>(carry_row[t], carry_val[t])</code>, fixed up in{' '}
                  <MathFormula tex="O(P)" /> after the barrier with zero locks or atomics in the hot loop.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Merge-Based Parallel Sparse Matrix–Vector Multiplication',
              authors: 'Merrill, D. & Garland, M.',
              venue: 'Proceedings of the ACM/IEEE International Conference for High Performance Computing (SC ’16)',
              year: 2016,
            },
          ],
        },
        {
          id: 'spmv-code-and-staff-sizing',
          title: 'Production Code & Staff Sizing: Merge-Based SpMV & Bandwidth Floor',
          subtitle: 'Implementing MergePath binary search + carry-out fixup and sizing CSR memory bandwidth',
          tag: 'Staff Application · Section 5.2.2',
          fragments: 1,
          takeaway:
            'Merge-Based SpMV guarantees identical (M + nnz)/P work per core with lock-free carry-out reduction; always first-touch row_ptr, col_idx, and val with the same thread pinning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Merge-Based CSR SpMV with O(log M) MergePath & Carry Fixup (C)"
                filename="merge_spmv.c"
                language="c"
                code={`// Binary-search MergePath coordinate (row, nz) where row + nz == diag
static void merge_path_search(int diag, int M, int nnz, const int *row_end,
                              int *out_row, int *out_nz) {
    int lo = (diag > nnz) ? diag - nnz : 0;
    int hi = (diag < M) ? diag : M;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (row_end[mid] <= diag - mid - 1) lo = mid + 1;
        else hi = mid;
    }
    *out_row = lo;
    *out_nz  = diag - lo;
}

void spmv_merge_csr(int M, int nnz, const int *row_end, const int *col,
                    const double *val, const double *x, double *y, int P) {
    int total = M + nnz;
    int carry_row[256] = {0}; double carry_val[256] = {0.0};

    #pragma omp parallel num_threads(P)
    {
        int t = omp_get_thread_num();
        int r, k, r_end, k_end;
        merge_path_search((t * total) / P, M, nnz, row_end, &r, &k);
        merge_path_search(((t + 1) * total) / P, M, nnz, row_end, &r_end, &k_end);

        double sum = 0.0;
        while (r < r_end || k < k_end) {
            if (k < row_end[r]) { sum += val[k] * x[col[k]]; k++; }
            else                { y[r] = sum; sum = 0.0; r++; }
        }
        carry_row[t] = r; carry_val[t] = sum; // partial split-row carry-out
    }
    for (int t = 0; t < P; t++) if (carry_row[t] < M) y[carry_row[t]] += carry_val[t];
}`}
                steps={[
                  {
                    title: 'O(log M) 2-path binary search locates exact slice bounds',
                    lines: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                    tag: 'MergePath',
                    explanation:
                      'Given logical work diagonal diag = t·(M + nnz)/P, binary search finds the unique (row, nz) pair along the monotone staircase of row_end[0..M). Zero matrix preprocessing required!',
                  },
                  {
                    title: 'Every thread executes identical (M + nnz)/P loop steps',
                    lines: [24, 25, 27, 28, 29, 30, 31],
                    tag: 'Zero Stragglers',
                    explanation:
                      'While k < row_end[r], accumulate dot product; otherwise emit completed row sum into y[r] and advance r++. Even a 1M-nnz hub row gets split evenly across all P cores.',
                  },
                  {
                    title: 'Lock-free partial-row carry-out fixup',
                    lines: [32, 34],
                    tag: 'Carry Reduction',
                    explanation:
                      'If a thread slice ends mid-row, it saves its partial sum in carry_val[t] instead of using atomics. A tiny P-element serial tail merges split-row partials after the barrier (assuming y[] was zero-initialized).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing Math: CSR Bandwidth Floor & NUMA Alignment">
                  For a graph with <MathFormula tex="\text{nnz} = 10^9" />, <MathFormula tex="M = 10^7" />, CSR streams{' '}
                  <MathFormula tex="\ge 12\,\text{nnz} + 4M \approx 12.04\text{ GB}" /> plus indirect <code>x[]</code> cache-line
                  fetches. On a 380 GB/s dual-socket server, the hard DRAM bandwidth floor is{' '}
                  <MathFormula tex="12.04 / 380 \approx 31.7\text{ ms}" />—and only if you first-touched <code>val</code>,{' '}
                  <code>col</code>, and <code>row_end</code> in parallel!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note a key edge case in the carry-out fixup above: if a single giant hub row spans <em>multiple</em> consecutive
              threads (e.g., Threads 1, 2, and 3 all finish inside Row 2, so <code>r == 2</code> for all three), Thread 1
              never hits <code>else y[r] = sum</code>—its partial goes to <code>carry_val[1]</code>, Thread 2’s partial goes
              to <code>carry_val[2]</code>, and Thread 3 finishes the row and writes <code>y[2] = sum</code> before adding
              all carries via <code>+=</code>! Zero-initializing <code>y</code> first ensures correctness even if the last
              thread ends mid-row.
            </p>
          ),
        },
        {
          id: 'stencil-spmv-poe-lab',
          title: 'Interactive Lab: NUMA First-Touch, Stencil Cache Tiling & SpMV Skew',
          subtitle: 'Predict → Observe → Explain (POE): explore cross-socket UPI saturation, L1/L2 tile sizing, and Merge-Based SpMV',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Predict first: parallel first-touch unlocks both IMCs, wide-X spatial tiling fits 3-row strips inside L1/L2 without hurting prefetchers, and Merge-Based SpMV removes CSR hub-row stragglers.',
          visual: <StencilTilingAndSpmvLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (NUMA First-Touch):</strong> Compare 100% Node-0 pinning (UPI link saturated at 80 GB/s)
                  against 50/50 parallel first-touch (~380+ GB/s).
                </li>
                <li>
                  <strong>Preset 2 (Stencil Cache Tiling):</strong> See why full 4096-element rows spill L1/L2 (3× DRAM reads),
                  whereas <code>Bx = 512, By = 32</code> drops DRAM traffic toward 1.04×.
                </li>
                <li>
                  <strong>Preset 3 (SpMV Skew &amp; Merge):</strong> Watch Row 2 (18 nnz) trap Thread 1 in Row-Static CSR, then
                  see 2-path MergePath equalize work at 9 steps/thread.
                </li>
                <li>
                  <strong>Preset 4 (Custom Sandbox):</strong> Sweep Node-0 %, tile <code>Bx × By</code> (test tiny{' '}
                  <code>Bx = 4</code>!), and hub-row degree live.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-spmv-load-balance',
          title: 'Diagnostic Check: Power-Law SpMV Skew & Format Selection',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Row-partitioned CSR stalls behind power-law hub rows and ELLPACK explodes memory with O(M · K_max) padding; Merge-Based SpMV on CSR balances exact M + nnz work in O(log M) without padding.',
          visual: (
            <CheckQuestion
              scenario="You must run Sparse Matrix–Vector Multiply (SpMV) across 32 CPU cores on a web-graph adjacency matrix with M = 1,000,000 rows, average degree 12 (nnz = 12,000,000), and a single hub row containing 400,000 non-zeros."
              prompt="Why do both row-static CSR and ELLPACK fail on this matrix, and which strategy achieves high parallel efficiency?"
              options={[
                {
                  id: 'a',
                  label: 'CSR fails due to 400,000× zero padding; ELLPACK compresses hub rows into constant space',
                  detail: 'Reversed: CSR has zero padding, whereas ELLPACK pads every row to K_max = 400,000.',
                },
                {
                  id: 'b',
                  label: 'Switching OpenMP from static to schedule(dynamic, 1) splits the 400,000-nnz hub row across all 32 cores',
                  detail: 'Row-level OpenMP scheduling still assigns an entire row atomically to a single thread.',
                },
                {
                  id: 'c',
                  label: '2D spatial tiling with Bx = 4 eliminates indirect x[col_idx[k]] memory accesses',
                  detail: 'Spatial stencil tiling applies to dense regular grids, not arbitrary CSR column indices.',
                },
                {
                  id: 'd',
                  label: 'Row-static CSR stalls 31 cores behind the 400k-nnz hub thread while ELLPACK bloats to 4×10¹¹ entries (OOM); Merge-Based SpMV on CSR splits (M + nnz) evenly across 32 cores',
                  detail: 'MergePath binary search splits the 400,000-nnz hub row itself into ~12.5k-nnz segments per core with zero padding.',
                },
              ]}
              correctId="d"
              explanation="With M = 10⁶ and K_max = 400,000, ELLPACK requires 4 × 10¹¹ entries (> 3 TB of RAM!)—an instant out-of-memory crash. Meanwhile, any row-level OpenMP schedule (static, dynamic, or guided) assigns the entire 400,000-nnz hub row to one thread, bottlenecking 32 cores to ~1× on that row. Merrill–Garland Merge-Based SpMV binary-searches (M + nnz) = 13,000,000 items into 32 equal ~406k-step slices, splitting the hub row cleanly across cores with zero padding."
            />
          ),
          notes: (
            <>
              <p>
                Check why both naive baselines collapse on <MathFormula tex="M = 10^6, K_{\max} = 400{,}000" />:
              </p>
              <ul>
                <li>
                  <strong>ELLPACK:</strong> Allocates <MathFormula tex="M \times K_{\max} = 4 \times 10^{11}" /> entries
                  (&gt; 3 TB of RAM!) for just 12M actual non-zeros—instant OOM!
                </li>
                <li>
                  <strong>Row-level OpenMP (static/dynamic/guided):</strong> Assigns the entire 400k-nnz hub row to 1
                  single thread, leaving 31 cores idle while that thread finishes!
                </li>
                <li>
                  <strong>Merge-Based SpMV:</strong> Binary-searches <MathFormula tex="M + \text{nnz} = 13\text{M}" />{' '}
                  steps into 32 equal ~406k-step slices, splitting even the hub row evenly across cores with zero
                  padding—the default strategy in <code>oneMKL</code>, <code>CUB DeviceSpmv</code>, and{' '}
                  <code>Kokkos Kernels</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
