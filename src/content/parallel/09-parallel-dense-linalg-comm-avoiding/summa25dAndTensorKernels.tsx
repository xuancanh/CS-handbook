import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { DenseLinAlgCommLab } from './labs/DenseLinAlgCommLab';

function CannonVsSummaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Cannon's Torus Skew-and-Shift algorithm against SUMMA orthogonal row and column broadcasts on rectangular process grids"
    >
      <defs>
        <marker id="cs-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="cs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Cannon */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Cannon’s Algorithm (1969) — Square √P × √P Torus
      </text>
      <text x="28" y="48" fontSize="8.5" fill="var(--text-muted)">
        Pre-skew A left by i, B up by j; shift A left &amp; B up √P times
      </text>

      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const aCol = (c + r) % 3;
          const bRow = (r + c) % 3;
          return (
            <g key={`can-${r}-${c}`}>
              <rect
                x={44 + c * 92}
                y={60 + r * 36}
                width="78"
                height="28"
                rx="4"
                fill="var(--warn-soft)"
                stroke="var(--warn)"
                strokeWidth="1.2"
              />
              <text
                x={83 + c * 92}
                y={78 + r * 36}
                textAnchor="middle"
                fontSize="8.1"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                A{r},{aCol}·B{bRow},{c}
              </text>
            </g>
          );
        })
      )}
      <line x1="308" y1="74" x2="342" y2="74" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#cs-arr-warn)" />
      <text x="352" y="77" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Shift
      </text>
      <text x="206" y="180" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        O(N²/√P) bandwidth, BUT fails on non-square grids (Pr ≠ Pc)!
      </text>
      <text x="206" y="195" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Requires √P sequential lockstep ring shifts (α latency = √P)
      </text>

      {/* Right: SUMMA */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. SUMMA (1997) — Any Pr × Pc Rectangular Grid
      </text>
      <text x="436" y="48" fontSize="8.5" fill="var(--text-muted)">
        Outer-product k-panel broadcast across row &amp; col communicators
      </text>

      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const isPanelA = c === 0;
          const isPanelB = r === 0;
          return (
            <g key={`sum-${r}-${c}`}>
              <rect
                x={452 + c * 92}
                y={60 + r * 36}
                width="78"
                height="28"
                rx="4"
                fill={
                  isPanelA && isPanelB
                    ? 'var(--accent-soft)'
                    : isPanelA || isPanelB
                    ? 'var(--ok-soft)'
                    : 'var(--bg-subtle)'
                }
                stroke={isPanelA || isPanelB ? 'var(--ok)' : 'var(--border)'}
                strokeWidth="1.2"
              />
              <text
                x={491 + c * 92}
                y={78 + r * 36}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {isPanelA ? 'Bcast A_k→' : isPanelB ? 'Bcast B_k↓' : `C${r},${c}+=A·B`}
              </text>
            </g>
          );
        })
      )}
      <line x1="530" y1="110" x2="634" y2="110" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cs-arr-ok)" />
      <line x1="583" y1="88" x2="583" y2="132" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cs-arr-ok)" />
      <text x="614" y="180" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Works for any M×K × K×N shape + non-blocking Ibcast overlap!
      </text>
      <text x="614" y="195" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Tree/Ring Bcast along row &amp; col + local BLAS-3 DGEMM panel
      </text>
    </svg>
  );
}

export const summa25dAndTensorKernelsTopic: Topic = {
  id: 'summa-25d-and-tensor-kernels',
  number: '6.2',
  title: 'SUMMA, 2.5D Matmul, Pipelined Factorizations & SOTA Tensor Kernels',
  summary:
    'Implement Cannon’s algorithm, SUMMA, and Solomonik–Demmel 2.5D matrix multiplication; remove panel-factorization critical-path stalls via look-ahead LU/Cholesky/QR; and scale to 2024–2026 CUTLASS/cuBLAS warp-specialized tensor kernels.',
  status: 'ready',
  sections: [
    {
      id: 'cannon-summa-25d-lookahead',
      number: '6.2.1',
      title: 'Cannon, SUMMA, 2.5D Matmul & Pipelined Look-Ahead Factorizations',
      depth: 'internals',
      summary:
        'Master the canonical distributed algorithms that achieve Ballard–Demmel communication bounds and eliminate panel stalls in dense LU, Cholesky, and QR factorizations.',
      prerequisites: [
        'Topic 6.1 (2D Block-Cyclic distribution & Ω(N³/(P√M)) communication lower bounds)',
      ],
      terms: [
        "Cannon's Algorithm",
        'SUMMA (Scalable Universal Matrix Multiplication Algorithm)',
        'Solomonik–Demmel 2.5D Matmul',
        'Pipelined Look-Ahead Factorization',
      ],
      slides: [
        {
          id: 'cannon-vs-summa-code',
          title: 'Cannon’s Algorithm vs. Double-Buffered SUMMA',
          subtitle: 'Why SUMMA dominates production libraries (ScaLAPACK, SLATE, Elemental) on rectangular grids',
          tag: 'Core Mechanisms · Section 6.2.1',
          fragments: 1,
          takeaway:
            'SUMMA replaces Cannon’s rigid square-torus skewing with orthogonal row/column MPI_Ibcast panels of width b—overlapping panel communication with local BLAS-3 GEMM on any Pr × Pc grid.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CannonVsSummaSvg />
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Double-Buffered Non-Blocking SUMMA Loop (MPI_Ibcast + BLAS-3 DGEMM)"
                  filename="summa_pipelined.c"
                  language="c"
                  code={`// Row communicator row_comm (Pc ranks), Col communicator col_comm (Pr ranks)
// Double buffers A_buf[2] (local_m x b) and B_buf[2] (b x local_n)
MPI_Ibcast(A_panel(0), local_m * b, MPI_DOUBLE, 0, row_comm, &reqA[0]);
MPI_Ibcast(B_panel(0), b * local_n, MPI_DOUBLE, 0, col_comm, &reqB[0]);

for (int k = 0; k < K_blocks; k++) {
    int cur = k & 1, nxt = (k + 1) & 1;
    if (k + 1 < K_blocks) {
        int owner_col = (k + 1) % Pc, owner_row = (k + 1) % Pr;
        MPI_Ibcast(A_buf[nxt], local_m * b, MPI_DOUBLE, owner_col, row_comm, &reqA[nxt]);
        MPI_Ibcast(B_buf[nxt], b * local_n, MPI_DOUBLE, owner_row, col_comm, &reqB[nxt]);
    }
    MPI_Waitall(2, (MPI_Request[]){reqA[cur], reqB[cur]}, MPI_STATUSES_IGNORE);
    cblas_dgemm(CblasColMajor, CblasNoTrans, CblasNoTrans,
                local_m, local_n, b, 1.0, A_buf[cur], local_m, B_buf[cur], b, 1.0, C_loc, local_m);
}`}
                  steps={[
                    {
                      title: 'Pre-post initial k = 0 panel broadcasts',
                      lines: [3, 4],
                      tag: 'Pipeline Prime',
                      explanation:
                        'Row owner broadcasts the first M×b slice of A across row_comm; column owner broadcasts the first b×N slice of B down col_comm.',
                    },
                    {
                      title: 'Issue k + 1 broadcasts BEFORE waiting on k',
                      lines: [8, 9, 10, 11],
                      tag: 'Overlap Window',
                      explanation:
                        'Posting MPI_Ibcast for panel k+1 into the alternate buffer nxt allows the RDMA NIC to stream the next panel while the CPU/GPU computes panel k.',
                    },
                    {
                      title: 'Wait on panel k & fire BLAS-3 DGEMM',
                      lines: [13, 14, 15],
                      tag: 'Outer Product',
                      explanation:
                        'Once panel k arrives, every rank accumulates C_loc += A_panel * B_panel locally at peak DGEMM throughput. Choosing b ≈ 128–256 amortizes MPI α latency while keeping DGEMM compute-bound.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>CannonVsSummaSvg</code> above side by side:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Cannon’s 1969 Torus):</strong> Pre-skews row <MathFormula tex="r" /> of{' '}
                  <MathFormula tex="A" /> left by <MathFormula tex="r" /> steps and column <MathFormula tex="c" /> of{' '}
                  <MathFormula tex="B" /> up by <MathFormula tex="c" /> steps so every rank multiplies matching blocks in
                  lockstep, then shifts <MathFormula tex="A" /> left and <MathFormula tex="B" /> up{' '}
                  <MathFormula tex="\sqrt{P}" /> times. While bandwidth-optimal (<MathFormula tex="O(N^2/\sqrt{P})" />),
                  it breaks on rectangular grids (<MathFormula tex="P_r \ne P_c" />) and resists non-blocking overlap.
                </li>
                <li>
                  <strong>Panel B (SUMMA 1997):</strong> Every step <MathFormula tex="k" />, the rank column holding
                  panel <MathFormula tex="A_k" /> broadcasts horizontally along <code>row_comm</code> and the rank row
                  holding <MathFormula tex="B_k" /> broadcasts vertically down <code>col_comm</code>—working on{' '}
                  <em>any</em> rectangular <MathFormula tex="P_r \times P_c" /> grid and pipelining{' '}
                  <code>MPI_Ibcast(k+1)</code> behind <code>cblas_dgemm(k)</code>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'SUMMA: Scalable Universal Matrix Multiplication Algorithm',
              authors: 'van de Geijn, R. A. & Watts, J.',
              venue: 'Concurrency: Practice and Experience, 9(4)',
              year: 1997,
            },
          ],
        },
        {
          id: 'solomonik-demmel-25d',
          title: 'Solomonik–Demmel 2.5D Matmul: Trading Memory for Bandwidth',
          subtitle: 'Organizing P workers as a p × p × c processor prism to saturate the Ballard–Demmel bound',
          tag: 'Core Mechanisms · Section 6.2.1',
          fragments: 1,
          takeaway:
            '2.5D Matmul replicates A and B across c layers (paying c× memory) so each p×p layer only executes 1/c of the K-dimension—cutting inter-node bandwidth by √c and latency by c^(3/2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Solomonik–Demmel 2.5D Matmul Cost Model (P = p² · c, 1 ≤ c ≤ P¹/³)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '3D Prism Geometry & Memory Replication',
                    tex: 'P = p \\times p \\times c \\implies p = \\sqrt{\\frac{P}{c}}, \\quad \\text{Mem}_{\\text{rank}} = O\\!\\left(\\frac{c\\, N^2}{P}\\right)',
                    note: 'Group P processors into c stacked 2D layers of size p × p. Replicate A and B across the c layers; each layer computes 1/c of the K-dimension.',
                  },
                  {
                    label: 'Layer-Local SUMMA / Cannon Transfer',
                    tex: 'W_{\\text{layer}} = O\\!\\left(\\frac{N^2}{p \\cdot c}\\right) = O\\!\\left(\\frac{N^2}{\\sqrt{cP}}\\right)',
                    note: 'Each p × p rank holds (N/p) × (N/p) blocks and performs only p/c shifts (or broadcasts 1/c of K), moving O((N/p)² · (p/c)) = O(N²/(p·c)) = O(N²/√(cP)) words!',
                  },
                  {
                    label: 'Final C-Fiber Reduction Along Depth c',
                    tex: 'W_{\\text{reduce}} = O\\!\\left(\\frac{N^2}{p^2}\\right) = O\\!\\left(\\frac{c\\, N^2}{P}\\right), \\quad \\text{Latency } L = O\\!\\left(\\sqrt{\\frac{P}{c^3}} + \\log c\\right)',
                    note: 'Each layer computes a partial C^(z); ranks at the same (i, j) across the c layers run MPI_Reduce_scatter / MPI_Allreduce of size N²/p² along a c-node fiber.',
                  },
                  {
                    label: 'Optimal c* & 3D Equivalence',
                    tex: 'c = P^{1/3} \\implies p = P^{1/3}, \\quad W_{\\text{total}} = O\\!\\left(\\frac{N^2}{P^{2/3}}\\right), \\quad L = O\\!\\left(\\log P\\right)',
                    note: 'At c = P^(1/3), SUMMA volume N²/√(cP) and fiber reduction cN²/P balance at N²/P^(2/3)—achieving Agarwal’s 3D optimum while interpolating smoothly for any memory budget c ∈ [1, P^(1/3)]!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why It’s Called “2.5D” (Not 3D)">
                  Classic 3D Matmul (Agarwal et al., 1995) strictly requires <MathFormula tex="P^{1/3}\times" /> extra
                  memory (<MathFormula tex="c = P^{1/3}" />)—which often overflows GPU HBM or DRAM when{' '}
                  <MathFormula tex="P = 4{,}096" /> (<MathFormula tex="16\times" /> replication!). Solomonik &amp; Demmel
                  (2011) parameterized <MathFormula tex="c" /> continuously so a cluster with only <MathFormula tex="2\times" />{' '}
                  or <MathFormula tex="4\times" /> spare memory still harvests <MathFormula tex="\sqrt{c}\times" />{' '}
                  bandwidth savings and matches the Ballard–Demmel lower bound everywhere on the Pareto curve!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Plug in a tiny concrete cube (<MathFormula tex="P = 8" /> workers, <MathFormula tex="c = 2" /> layers,{' '}
                <MathFormula tex="p = 2" /> so <MathFormula tex="2 \times 2 \times 2" />) to see 2.5D in action: Layer 0
                multiplies the first half of <MathFormula tex="K" /> (<MathFormula tex="k = 0 \dots K/2 - 1" />) while
                Layer 1 simultaneously multiplies the second half (<MathFormula tex="k = K/2 \dots K - 1" />). Each layer
                needs only 1 SUMMA broadcast step instead of 2, followed by a single 2-rank reduction across depth{' '}
                <MathFormula tex="c = 2" /> to sum partial <MathFormula tex="C" /> tiles!
              </p>
              <p>
                Notice how 2.5D also shines on <strong>non-square Transformer GEMMs</strong> (e.g., Megatron/DeepSpeed
                sequence-parallel or tensor-parallel training): when <MathFormula tex="K" /> is huge or{' '}
                <MathFormula tex="P" /> is large relative to activation size, replicating weights or activations across a{' '}
                <MathFormula tex="c" />-group converts an interconnect-bound 2D matmul back into a compute-bound kernel.
              </p>
            </>
          ),
          references: [
            {
              label: 'Communication-Optimal Parallel 2.5D Matrix Multiplication and LU Factorization Algorithms',
              authors: 'Solomonik, E. & Demmel, J.',
              venue: 'Euro-Par (Lecture Notes in Computer Science, vol. 6853)',
              year: 2011,
            },
          ],
        },
        {
          id: 'panel-critical-path-lookahead',
          title: 'Panel Critical-Path Stalls & Pipelined Look-Ahead Factorizations',
          subtitle: 'Eliminating collective barriers in LU, Cholesky, and QR via asynchronous look-ahead and CALU',
          tag: 'Deep Trade-Offs · Section 6.2.1',
          fragments: 1,
          takeaway:
            'In LU/Cholesky/QR, only 1 process column factors panel k (paying collective pivot/QR barriers); pipelined look-ahead updates column k+1 with top priority to hide panel k+1 behind step-k trailing GEMM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Pipelined Look-Ahead LU Factorization (Depth d = 1) vs. Lockstep Barrier"
                actors={[
                  { id: 'col0', label: 'Proc Col 0', sublabel: 'Owns Panel k' },
                  { id: 'col1', label: 'Proc Col 1', sublabel: 'Owns Panel k+1' },
                  { id: 'col23', label: 'Proc Cols 2..Pc-1', sublabel: 'Trailing Matrix' },
                ]}
                steps={[
                  {
                    from: 'col0',
                    to: 'col0',
                    label: 'Factor Panel k (GETF2 + Pivot Reduce)',
                    detail: 'Only Pr ranks in Col 0 execute tall-skinny LU with partial pivoting (or CALU tournament pivoting to cut latency from O(NB log Pr) to O(log Pr)). Cols 1..Pc-1 wait initially.',
                    cost: 'T_panel',
                    kind: 'fault',
                  },
                  {
                    from: 'col0',
                    to: 'col1',
                    label: 'MPI_Ibcast Panel L_k & Pivot Vector',
                    detail: 'Col 0 broadcasts factored L_k and row-swap indices across row communicators; Col 1 receives L_k immediately.',
                    cost: 'α + β·NB·N/Pr',
                  },
                  {
                    from: 'col1',
                    to: 'col1',
                    label: 'Priority Update on Col 1 + Factor Panel k+1!',
                    detail: 'Col 1 executes TRSM + GEMM ONLY on its own panel width NB, then IMMEDIATELY starts factoring Panel k+1—overlapping with Cols 2..Pc-1!',
                    cost: 'Hidden behind GEMM_k',
                    kind: 'return',
                  },
                  {
                    from: 'col23',
                    to: 'col23',
                    label: 'Bulk Trailing-Matrix GEMM (Concurrent!)',
                    detail: 'While Col 1 factors Panel k+1 (critical path!), Cols 2..Pc-1 run their large BLAS-3 DGEMM on step k, absorbing the panel latency.',
                    cost: 'T_gemm',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Partial Pivoting Latency Trap & Tournament Pivoting (CALU / TSQR)">
                  Standard ScaLAPACK <code>PDGETRF</code> runs an <code>MPI_Allreduce</code> (<code>MAXLOC</code>) on{' '}
                  <em>every single column</em> inside a panel of width <MathFormula tex="N_B" />, paying{' '}
                  <MathFormula tex="O(N_B \log P_r)" /> latency messages per panel!{' '}
                  <strong>Communication-Avoiding LU (CALU)</strong> uses binary-tree <em>tournament pivoting</em> across
                  rows to find <MathFormula tex="N_B" /> good pivots in only <MathFormula tex="O(\log P_r)" /> messages—just
                  like <strong>TSQR (Tall-Skinny QR)</strong> reduces Householder QR panel barriers to a single{' '}
                  <MathFormula tex="O(\log P_r)" /> reduction tree!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 4 steps of the <code>SequenceDiagram</code> above to see how look-ahead removes the critical-path
                bubble:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Fault — Panel k Stall):</strong> Only <code>Proc Col 0</code> owns Panel <MathFormula tex="k" />;
                  everyone else waits while Col 0 runs LU + pivot broadcasts.
                </li>
                <li>
                  <strong>Step 2 (Row Broadcast):</strong> Col 0 sends factored <MathFormula tex="L_k" /> via{' '}
                  <code>MPI_Ibcast</code>; <code>Proc Col 1</code> receives it immediately.
                </li>
                <li>
                  <strong>Steps 3–4 (Concurrent Overlap!):</strong> Instead of updating all columns uniformly, Col 1
                  prioritizes updating <em>only</em> its narrow Panel <MathFormula tex="k+1" /> width <MathFormula tex="N_B" />{' '}
                  and immediately starts factoring Panel <MathFormula tex="k+1" />—while Cols <code>2..Pc-1</code> crunch
                  the huge trailing-matrix <code>DGEMM</code> for step <MathFormula tex="k" />!
                </li>
              </ol>
              <p>
                Also note why <strong>Cholesky</strong> (<MathFormula tex="A = L L^T" />) scales cleaner than{' '}
                <code>LU</code>: symmetric positive-definite matrices need <em>zero pivoting</em>, so the panel stays
                local to a single diagonal <MathFormula tex="N_B \times N_B" /> block.
              </p>
            </>
          ),
          references: [
            {
              label: 'Communication-Optimal Parallel and Sequential QR and LU Factorizations (TSQR & CALU)',
              authors: 'Demmel, J., Grigori, L., Hoemmen, M. & Langou, J.',
              venue: 'SIAM Journal on Scientific Computing (SISC), 34(1)',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-summa-25d-lookahead',
          title: 'Diagnostic Check: 2.5D Scaling & Panel Look-Ahead',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            '2.5D Matmul shrinks per-rank bandwidth by √c when memory permits, and look-ahead hides critical-path panel factorization inside trailing-matrix GEMM.',
          visual: (
            <CheckQuestion
              scenario="A distributed LU solver (HPL-style) on P = 256 nodes runs with NB = 256, depth d = 0 (no look-ahead), and classic column-by-column partial pivoting. Profiling shows 38% of wall-clock time is spent waiting on panel factorizations and MPI_Allreduce pivot steps while 15 out of 16 process columns sit idle."
              prompt="Which combination of algorithmic changes directly eliminates both the 15-column idle stall and the O(NB log Pr) pivot-barrier overhead?"
              options={[
                {
                  id: 'a',
                  label: 'Shrink NB from 256 down to 4 so panels finish faster',
                  detail: 'Tiny NB destroys local BLAS-3 DGEMM arithmetic intensity and triggers 64× more panel rounds.',
                },
                {
                  id: 'b',
                  label: 'Switch from 2D Block-Cyclic to 1D row partitioning so only 1 rank touches each pivot',
                  detail: '1D row partitioning loses √P communication scaling and leaves early ranks permanently idle.',
                },
                {
                  id: 'c',
                  label: 'Enable pipelined look-ahead (d ≥ 1) to overlap panel k+1 with step-k trailing GEMM, and replace per-column pivot Allreduce with Communication-Avoiding tournament pivoting (CALU)',
                  detail: 'Look-ahead prioritizes updating column k+1 and hides panel k+1 behind bulk GEMM; CALU collapses NB pivot reductions into one O(log Pr) tree.',
                },
                {
                  id: 'd',
                  label: 'Replace SUMMA row/col MPI_Ibcast with Cannon’s synchronous ring shifts',
                  detail: 'Cannon only applies to square-grid Matmul, not LU panel pivoting and trailing broadcasts.',
                },
              ]}
              correctId="c"
              explanation="Column-by-column partial pivoting sends NB sequential MPI_Allreduce messages per panel, and lockstep depth d=0 stalls Pc − 1 columns during every panel. Pipelined look-ahead (d=1 or 2) overlaps the next panel’s critical path with trailing-matrix DGEMM, while CALU tournament pivoting (or TSQR for QR) slashes pivot synchronization from O(NB log Pr) down to O(log Pr)."
            />
          ),
          notes: (
            <p>
              Try Preset 3 in the interactive <code>DenseLinAlgCommLab</code> in Section 6.2.2 to watch how look-ahead
              collapses the critical-path gap between consecutive trailing GEMM steps!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-tensor-kernels-and-sizing',
      number: '6.2.2',
      title: '2024–2026 SOTA Tensor Kernels & Production Interconnect/HBM Sizing',
      depth: 'sota',
      summary:
        'Examine CUTLASS/cuBLAS warp-specialized Hopper/Blackwell GEMM and communication-overlapping tensor kernels, size HBM capacity vs. interconnect bandwidth for N × N dense factorizations, and run the DenseLinAlgCommLab.',
      prerequisites: ['Section 6.2.1 (SUMMA, 2.5D Matmul & Look-Ahead Factorizations)'],
      terms: [
        'CUTLASS Warp-Specialized GEMM',
        'TMA (Tensor Memory Accelerator) + WGMMA',
        'Distributed Overlapping Tensor Kernels (cuBLASMp / Flux)',
      ],
      slides: [
        {
          id: 'sota-cutlass-warp-specialized-and-overlap',
          title: '2024–2026 SOTA: CUTLASS Warp-Specialized GEMM & Overlapped Collectives',
          subtitle: 'Producer–consumer warpgroups via Hopper TMA + WGMMA and tile-level NVLink/NVSHMEM overlap',
          tag: '2024–2026 SOTA · Section 6.2.2',
          fragments: 1,
          takeaway:
            'Modern CUTLASS 3.x / cuBLAS decouples DMA Producer warps (TMA multicast) from Math Consumer warpgroups (WGMMA) via circular mbarrier pipelines, and fuses NVLink/NVSHMEM communication per output tile.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.8rem',
                }}
              >
                <div className="panel-box" style={{ borderColor: 'var(--accent)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Single-GPU: Persistent Warp-Specialized GEMM
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    On modern Graphics Processing Units (GPUs, covered in full in Chapter 8), each{' '}
                    <strong>Streaming Multiprocessor (SM)</strong> core complex executes warps of 32 lockstep threads. On
                    NVIDIA Hopper (<code>SM90</code>) and Blackwell (<code>SM100</code>),{' '}
                    <strong>CUTLASS 3.x / cuBLAS</strong> replaces uniform thread-block loops with asymmetric{' '}
                    <strong>Producer–Consumer warpgroups</strong> (groups of 4 warps = 128 threads) inside a persistent
                    kernel:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Producer Warp (DMA):</strong> drops register count (<code>setmaxnreg.dec</code>) and issues
                      asynchronous <strong>TMA (Tensor Memory Accelerator)</strong> hardware 2D/3D multicast loads into
                      circular on-chip shared-memory ring buffers.
                    </li>
                    <li>
                      <strong>Consumer Warpgroups (Math):</strong> boost registers (<code>setmaxnreg.inc</code>) and
                      execute asynchronous <strong>WGMMA (Warpgroup Matrix Multiply-Accumulate)</strong> /{' '}
                      <code>tcgen05.mma</code> Tensor Core instructions synchronized solely via lightweight hardware{' '}
                      <code>mbarrier</code> signals.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Multi-GPU: Tile-Level Overlapping Tensor Kernels
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Bulk-synchronous <code>NCCL AllGather → GEMM</code> or <code>GEMM → ReduceScatter</code> leaves
                    Tensor Cores idle during network transfers. 2024–2026 distributed kernels (
                    <code>cuBLASMp</code>, <code>Flux</code>, PyTorch symmetric memory) fuse them at{' '}
                    <strong>tile granularity</strong>:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>AG + GEMM Overlap:</strong> local tiles compute immediately while remote peer tiles stream
                      via NVLink/RDMA into staged buffers—scheduling tiles in arrival order!
                    </li>
                    <li>
                      <strong>GEMM + RS Overlap:</strong> as soon as an output tile <MathFormula tex="C_{i,j}" /> finishes
                      its <MathFormula tex="K" />-loop epilogue, warp/thread-block (CTA — Cooperative Thread Array) stores
                      push directly into peer NVLink memory via <code>NVSHMEM</code> / P2P atomics while other SMs
                      continue math.
                    </li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Verified SOTA Architecture & Open-Source Engines (2024–2026)">
                  <strong>CUTLASS 3.x / CuTe</strong> (NVIDIA) models hierarchical tile layouts algebraically (
                  <code>Layout(Shape, Stride)</code>) so TMA hardware descriptors and warp-specialized pipelines compose
                  without manual pointer math. Across nodes, <strong>cuBLASMp</strong> (2D block-cyclic multi-GPU BLAS),{' '}
                  <strong>SLATE</strong> (exascale C++ task/GPU ScaLAPACK replacement), and{' '}
                  <strong>Flux / Triton-distributed</strong> (ByteDance, 2024) overlap NVLink/RDMA transfers directly inside
                  epilogue/prologue Tensor Core loops—recovering 1.3×–1.8× end-to-end throughput on tensor-parallel
                  GEMMs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how the Hong–Kung / Ballard–Demmel theory from Section 6.1.2 appears inside a single Hopper/Blackwell
              SM too: <strong>TMA</strong> decouples the slow HBM→SMEM transfer from <strong>WGMMA</strong> math, and
              register-file reallocation (<code>setmaxnreg</code>) maximizes the fast-memory tile footprint{' '}
              <MathFormula tex="M" /> for the consumer warpgroups!
            </p>
          ),
          references: [
            {
              label: 'NVIDIA CUTLASS 3.x: Warp-Specialized Hopper/Blackwell GEMM & CuTe Layouts',
              authors: 'NVIDIA Corporation',
              venue: 'CUDA / CUTLASS Architecture Documentation',
              year: 2025,
            },
            {
              label: 'Flux: Fast Software-based Communication Overlap on GPUs through Kernel Fusion',
              authors: 'Chang, L.-W., Bao, W., Hou, Q., Jiang, C., Zheng, N., et al.',
              venue: 'arXiv:2406.06858 (ByteDance Seed)',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-hbm-interconnect-sizing',
          title: 'Staff Production Application: Sizing Interconnect vs. HBM Capacity',
          subtitle: 'Capacity & Roofline math for N×N FP64 dense factorizations plus cuBLASMp / SLATE CLI checks',
          tag: 'Staff Application · Section 6.2.2',
          fragments: 1,
          takeaway:
            'Always size 2.5D replication c to fit ≤80% of aggregate HBM (leaving LU/QR panel workspace), then check whether fabric bandwidth satisfies BW_req ≥ N²·8 / (√(cP) · T_compute).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Diagnostics: Distributed GEMM / LU Profiling & NVLink/IB Sizing"
                filename="profile_dense_linalg.sh"
                language="bash"
                code={`# 1. Verify NVLink / GPU-Direct RDMA P2P topology before cuBLASMp or SLATE
nvidia-smi topo -m
export NCCL_DEBUG=INFO NCCL_NET_GDR_LEVEL=PIX

# 2. Launch SLATE / cuBLASMp 2D block-cyclic LU with look-ahead depth = 2
mpirun -np 64 --map-by ppr:8:node --bind-to numa \\
  ./slate_lu --dim 262144 --nb 512 --lookahead 2 --p 8 --q 8

# 3. Profile warp-specialized Tensor Core stalls & TMA pipe utilization
ncu --metrics smsp__warp_issue_stalled_wait_per_warp_active.pct,\\
lts__t_sectors_aperture_sysmem_op_read.sum ./gemm_25d_bench`}
                steps={[
                  {
                    title: 'Verify intra-node NVLink & GPUDirect RDMA affinity',
                    lines: [2, 3],
                    tag: 'Topology Audit',
                    explanation:
                      'If peer GPUs fall back to PCIe SYS bounces instead of NVLink/NVSwitch or local PIX RDMA, 2D SUMMA panel broadcasts collapse by 5–10×.',
                  },
                  {
                    title: 'Configure 2D Block-Cyclic grid & Look-Ahead depth',
                    lines: [6, 7],
                    tag: 'Look-Ahead Tuning',
                    explanation:
                      '--nb 512 gives Tensor Cores high arithmetic intensity on GPU trailing GEMMs while --lookahead 2 hides panel LU latency across an 8×8 process grid.',
                  },
                  {
                    title: 'Inspect barrier stalls & unintended sysmem traffic',
                    lines: [10, 11],
                    tag: 'Nsight Compute',
                    explanation:
                      'High warp barrier stall percentages reveal producer/consumer TMA stage starvation (increase SMEM pipeline stages); sysmem reads expose accidental host-pinned fallback.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing Math: N = 262,144 FP64 LU/GEMM on 64 × 80 GiB H100 GPUs">
                  One <MathFormula tex="262{,}144 \times 262{,}144" /> <code>FP64</code> matrix (<MathFormula tex="8\text{ B/elem}" />)
                  occupies <MathFormula tex="512\text{ GiB}" /> (so <MathFormula tex="A, B, C" /> = <MathFormula tex="1.5\text{ TiB}" />).
                  On <MathFormula tex="P = 64" /> GPUs (<MathFormula tex="5.12\text{ TiB}" /> total HBM):{' '}
                  <strong>2D SUMMA (<MathFormula tex="c = 1" />)</strong> uses{' '}
                  <MathFormula tex="1.5 / 64 \approx 23.4\text{ GiB/GPU}" /> (<MathFormula tex="29\%" /> HBM) and moves{' '}
                  <MathFormula tex="2 \times 512 / \sqrt{64} = 128\text{ GiB/GPU}" /> over the fabric.{' '}
                  <strong>2.5D (<MathFormula tex="c = 4" />)</strong> replicates <MathFormula tex="A, B" />{' '}
                  <MathFormula tex="4\times" /> (<MathFormula tex="71.4\text{ GiB/GPU}" /> including 10% workspace—just
                  under <MathFormula tex="80\text{ GiB}" />!), cutting SUMMA broadcast by <MathFormula tex="2\times" />{' '}
                  (to <MathFormula tex="64\text{ GiB}" /> + <MathFormula tex="32\text{ GiB}" /> reduce = <MathFormula tex="96\text{ GiB}" />).
                  Compute takes <MathFormula tex="(2 N^3 / 64) / 28.9\text{ TFLOPS} \approx 19.5\text{ s}" />, so even{' '}
                  <MathFormula tex="50\text{ GB/s}" /> per GPU (<MathFormula tex="1.92\text{ s}" /> comm) stays deeply compute-bound!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two contrasting sizing regimes in the Callout above:
              </p>
              <ol>
                <li>
                  <strong>FP64 (<MathFormula tex="\sim 28.9\text{ TFLOPS/GPU}" />):</strong> Compute takes{' '}
                  <MathFormula tex="19.5\text{ s}" />, whereas 2D SUMMA fabric traffic (<MathFormula tex="128\text{ GiB}" />{' '}
                  at <MathFormula tex="50\text{ GB/s}" />) takes <MathFormula tex="2.56\text{ s}" /> (or{' '}
                  <MathFormula tex="1.92\text{ s}" /> with <MathFormula tex="c=4" />)—so FP64 stays deeply compute-bound.
                </li>
                <li>
                  <strong>FP16/BF16 Tensor Cores (<MathFormula tex="\sim 989\text{ TFLOPS/GPU}" />):</strong> Compute is{' '}
                  <MathFormula tex="34\times" /> faster, shrinking compute time to <MathFormula tex="\sim 0.57\text{ s}" />!
                  Suddenly that same fabric transfer dominates unless you apply 2.5D replication (<code>c = 4</code>)
                  plus tile-level kernel overlap (<code>cuBLASMp</code> / <code>Flux</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dense-linalg-poe-lab',
          title: 'Interactive Lab: 2D Block-Cyclic, 2.5D Bounds, Look-Ahead & HBM Sizing',
          subtitle: 'Predict → Observe → Explain (POE): explore layout utilization, Ballard–Demmel 2.5D replication, and panel look-ahead',
          tag: 'Interactive Lab · Section 6.2.2',
          fragments: 0,
          takeaway:
            '2D Block-Cyclic preserves 100% rank participation, 2.5D trades surplus HBM for √c× lower fabric bytes, and look-ahead hides panel critical-path stalls behind trailing GEMM.',
          visual: <DenseLinAlgCommLab />,
          notes: (
            <>
              <p>Walk through all four presets in Predict–Observe–Explain order:</p>
              <ol>
                <li>
                  <strong>Preset 1 (1D vs 2D Block-Cyclic):</strong> Scrub step <MathFormula tex="k" /> from 0 to 6 and
                  watch contiguous 2D Block idle 3 of 4 workers while 2D Block-Cyclic keeps all 4 active.
                </li>
                <li>
                  <strong>Preset 2 (2D SUMMA vs 2.5D):</strong> Inspect how increasing <MathFormula tex="c" /> from 1 to 4
                  raises per-GPU HBM usage while shrinking fabric transfer bytes.
                </li>
                <li>
                  <strong>Preset 3 (Panel Look-Ahead LU):</strong> Toggle depth <MathFormula tex="d = 0" /> vs.{' '}
                  <MathFormula tex="d = 1" /> to see Column 1 factor Panel <MathFormula tex="k+1" /> concurrently with
                  step-<MathFormula tex="k" /> trailing GEMM.
                </li>
                <li>
                  <strong>Preset 4 (HBM vs Fabric Sizing):</strong> Sweep <MathFormula tex="N, P, c" />, HBM, and fabric
                  bandwidth to spot OOM cliffs and fabric-bound regimes.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-and-hbm-sizing',
          title: 'Diagnostic Check: Warp Specialization, FP16 Roofline & 2.5D Sizing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Higher Tensor Core FLOPS (FP16 vs FP64) lowers compute time T_comp relative to fabric time T_comm, requiring larger 2.5D replication c or tile-fused communication overlap—while respecting HBM workspace limits.',
          visual: (
            <CheckQuestion
              scenario="A cluster of P = 64 GPUs (80 GiB HBM3 each, 50 GB/s inter-node IB per GPU) switches from FP64 LU (30 TFLOPS/GPU) to BF16 dense GEMM (800 TFLOPS/GPU) at N = 131,072 (1 BF16 matrix = 32 GiB). With c = 1 (2D SUMMA), per-GPU HBM use is only 1.5 GiB, compute takes ~0.09 s, and inter-node SUMMA traffic (8 GiB/GPU) takes ~0.16 s (interconnect-bound at 36% Tensor Core efficiency!)."
              prompt="Which sizing & kernel strategy correctly removes this interconnect bottleneck without overflowing HBM?"
              options={[
                {
                  id: 'a',
                  label: 'Increase 2.5D replication to c = 16 so per-rank traffic shrinks by 4×',
                  detail: 'For P = 64, P¹/³ = 4—replicating beyond c = 4 forces an O(c) AllReduce along c that increases total traffic!',
                },
                {
                  id: 'b',
                  label: 'Disable TMA and run uniform non-persistent warps so SMs match the slower IB link',
                  detail: 'Slowing down SM compute hides nothing; it just wastes FLOPS.',
                },
                {
                  id: 'c',
                  label: 'Switch from 2D SUMMA to 1D row partitioning to avoid column broadcasts',
                  detail: '1D partitioning increases per-rank traffic by √P = 8× (to 32 GiB/GPU), worsening the interconnect bottleneck.',
                },
                {
                  id: 'd',
                  label: 'Increase 2.5D replication to c = 4 (3D optimum P¹/³=4, using ~4.5 GiB/GPU HBM—well under 80 GiB) AND use CUTLASS/cuBLASMp tile-level communication-overlapping kernels to hide RDMA behind BF16 WGMMA math',
                  detail: 'At c = 4, HBM is only ~6% full, SUMMA traffic drops while overlapping remote tile transfers with WGMMA restores near-compute-bound throughput.',
                },
              ]}
              correctId="d"
              explanation="At P = 64, the 3D optimum replication factor is c = P¹/³ = 4, which requires only ~4.5 GiB per GPU out of 80 GiB HBM while cutting SUMMA broadcast volume by 2× (total traffic 4 + 2 = 6 GiB vs. 8 GiB, and 4× fewer latency messages!). Pairing c = 4 with tile-level overlapping kernels (cuBLASMp / Flux / CUTLASS warp-specialized TMA + NVSHMEM) hides network transfer directly inside the 0.09 s WGMMA compute window."
            />
          ),
          notes: (
            <p>
              Look how everything from Chapter 6 integrates cleanly: 2D Block-Cyclic balances trailing work, Ballard–Demmel
              bounds dictate the exact <MathFormula tex="1/\sqrt{cP}" /> scaling curve, look-ahead removes panel barriers,
              and modern CUTLASS/cuBLASMp kernels turn theory into saturated Tensor Core silicon.
            </p>
          ),
        },
      ],
    },
  ],
};
