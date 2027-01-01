import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { PgasTaskDataflowLab } from './labs/PgasTaskDataflowLab';

function LegionDataflowSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Legion and Realm task-based dataflow architecture translating Logical Regions and Task Privileges into an asynchronous event-driven execution graph across CPU, GPU, and RDMA NIC lanes"
    >
      <defs>
        <marker id="lg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lg-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Column 1: Logical Regions & Tasks */}
      <rect x="14" y="12" width="236" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Application Tasks &amp; Regions
      </text>
      <text x="28" y="49" fontSize="8.3" fill="var(--text-muted)">
        Sequential semantics; explicit privileges
      </text>

      <rect x="28" y="62" width="208" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="78" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task T1: Stencil(R0: RO, R1: RW)
      </text>
      <text x="132" y="91" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Coherence: EXCLUSIVE
      </text>

      <rect x="28" y="108" width="208" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="132" y="124" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task T2: Reduce(R1: RO, Sum: RED+)
      </text>
      <text x="132" y="137" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Read-after-Write edge T1 → T2
      </text>

      <rect x="28" y="154" width="208" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="132" y="170" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Task T3: Independent(R2: RW)
      </text>
      <text x="132" y="183" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero conflict → runs concurrently!
      </text>

      <line x1="250" y1="107" x2="286" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lg-arr)" />

      {/* Column 2: Mapper & Realm Events */}
      <rect x="290" y="12" width="232" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="304" y="34" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        2. Mapper &amp; Realm Event DAG
      </text>
      <text x="304" y="49" fontSize="8.3" fill="var(--text-muted)">
        Deferred execution + automatic DMA
      </text>

      <rect x="306" y="64" width="200" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="406" y="80" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Event E1 = RDMA_Copy(R0 → HBM)
      </text>
      <text x="406" y="94" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        Triggers T1 on GPU0
      </text>

      <rect x="306" y="112" width="200" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="406" y="128" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Event E2 = T1.done → Launch T2
      </text>
      <text x="406" y="142" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        No global MPI_Barrier!
      </text>

      <text x="406" y="178" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Trace Replay caches DAG (&lt;2 μs/task)
      </text>

      <line x1="522" y1="107" x2="558" y2="107" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lg-arr-ok)" />

      {/* Column 3: Heterogeneous Execution */}
      <rect x="562" y="12" width="244" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="576" y="34" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Overlapped Hardware Lanes
      </text>
      <text x="576" y="49" fontSize="8.3" fill="var(--text-muted)">
        GPU, CPU &amp; RDMA run out-of-order
      </text>

      {[
        { y: 66, label: 'GPU SM Stream', block: 'T1(GPU0) | T2(GPU0)', tone: 'var(--accent)', soft: 'var(--accent-soft)' },
        { y: 106, label: 'RDMA / NVLink DMA', block: 'Copy R0 || Copy R2 (Async)', tone: 'var(--warn)', soft: 'var(--warn-soft)' },
        { y: 146, label: 'CPU / Peer GPU', block: 'T3(CPU/GPU1) Concurrent!', tone: 'var(--ok)', soft: 'var(--ok-soft)' },
      ].map((lane) => (
        <g key={lane.label}>
          <text x="576" y={lane.y + 11} fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {lane.label}
          </text>
          <rect x="576" y={lane.y + 16} width="214" height="20" rx="4" fill={lane.soft} stroke={lane.tone} />
          <text x="683" y={lane.y + 29} textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill={lane.tone}>
            {lane.block}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MortonVsHilbertSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 4x4 Morton Z-order curve with diagonal spatial jumps versus continuous Hilbert space-filling curve preserving face-adjacent locality"
    >
      {/* Left: Morton Z-Order */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        A. Morton (Z-Order) Curve — Bit Interleaving
      </text>
      <text x="30" y="47" fontSize="8.4" fill="var(--text-muted)">
        O(1) bitwise encode (x,y → z), BUT Z-jumps cross diagonally!
      </text>

      {/* 4x4 Morton grid */}
      {[
        [0, 1, 4, 5],
        [2, 3, 6, 7],
        [8, 9, 12, 13],
        [10, 11, 14, 15],
      ].map((row, y) =>
        row.map((idx, x) => (
          <g key={`mz-${x}-${y}`}>
            <rect
              x={84 + x * 56}
              y={58 + y * 26}
              width="48"
              height="22"
              rx="4"
              fill={idx < 4 ? 'var(--accent-soft)' : idx < 8 ? 'var(--ok-soft)' : idx < 12 ? 'var(--warn-soft)' : 'var(--purple-soft)'}
              stroke="var(--border-strong)"
            />
            <text
              x={108 + x * 56}
              y={73 + y * 26}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              z={idx}
            </text>
          </g>
        ))
      )}
      {/* Diagonal jump indicator from z=3 (1,1) to z=4 (2,0) and z=7 (3,1) to z=8 (0,2) */}
      <line x1="164" y1="95" x2="220" y2="69" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="276" y1="95" x2="108" y2="121" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="207" y="180" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Long diagonal jumps (3→4, 7→8) split partitions → extra halo cuts!
      </text>

      {/* Right: Hilbert Curve */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Hilbert Curve — Continuous Face-Adjacent Order
      </text>
      <text x="436" y="47" fontSize="8.4" fill="var(--text-muted)">
        Every step d → d+1 shares a 2D face (Manhattan distance = 1!)
      </text>

      {[
        [0, 3, 4, 5],
        [1, 2, 7, 6],
        [14, 13, 8, 9],
        [15, 12, 11, 10],
      ].map((row, y) =>
        row.map((idx, x) => (
          <g key={`hb-${x}-${y}`}>
            <rect
              x={490 + x * 56}
              y={58 + y * 26}
              width="48"
              height="22"
              rx="4"
              fill={idx < 4 ? 'var(--accent-soft)' : idx < 8 ? 'var(--ok-soft)' : idx < 12 ? 'var(--warn-soft)' : 'var(--purple-soft)'}
              stroke="var(--border-strong)"
            />
            <text
              x={514 + x * 56}
              y={73 + y * 26}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              h={idx}
            </text>
          </g>
        ))
      )}
      <line x1="570" y1="69" x2="626" y2="69" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="626" y1="95" x2="626" y2="121" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="613" y="180" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contiguous 1D intervals stay compact → ~15–30% fewer halo boundaries
      </text>
    </svg>
  );
}

export const taskDataflowAndAdaptiveSfcTopic: Topic = {
  id: 'task-dataflow-and-adaptive-sfc',
  number: '10.2',
  title: 'Task-Based Dataflow Runtimes, Space-Filling Curves & Exascale Diagnostics',
  summary:
    'Orchestrate irregular heterogeneous workflows with Legion/Realm, StarPU, and HPX; partition adaptive meshes with Morton/Hilbert space-filling curves; scale 2024–2026 NVSHMEM fused kernels and exascale task graphs; and debug RMA races and UCX transports.',
  status: 'ready',
  sections: [
    {
      id: 'amt-runtimes-and-sfc-balancing',
      number: '10.2.1',
      title: 'Task-Based Dataflow Runtimes (Legion, StarPU, HPX) & Space-Filling Curves',
      depth: 'internals',
      summary:
        'Replace brittle manual barriers with asynchronous dataflow DAGs over Logical Regions, balance adaptive meshes in O(N) via Morton and Hilbert curves, and bound task-scheduling overhead.',
      prerequisites: [
        'Chapter 2 (parallel-01-work-span): Work–Span Task DAGs',
        'Topic 10.1 (One-Sided RMA & PGAS asynchronous transfers)',
      ],
      terms: [
        'Asynchronous Many-Task (AMT) Runtime',
        'Legion / Realm & StarPU / HPX',
        'Morton (Z-Order) vs. Hilbert Space-Filling Curve',
        'Task Granularity / Scheduling Overhead Bound',
      ],
      slides: [
        {
          id: 'legion-starpu-hpx-architecture',
          title: 'Task-Based Dataflow Runtimes: Legion/Realm, StarPU & HPX',
          subtitle: 'Deferred dataflow execution over Logical Regions vs. manual SPMD barriers',
          tag: 'Core Mechanisms · Section 10.2.1',
          fragments: 1,
          takeaway:
            'Dataflow runtimes decouple correctness (logical task privileges on regions/buffers) from placement (Mapper decisions)—turning explicit MPI_Isend + Barrier plumbing into an automatic Realm event DAG.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LegionDataflowSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.7rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Legion / Realm (Stanford / NVIDIA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Separates hierarchical <strong>Logical Regions</strong> + privileges (<code>READ_ONLY</code>,{' '}
                      <code>WRITE_DISCARD</code>, <code>REDUCE</code>) from a pluggable <strong>Mapper</strong>. Low-level{' '}
                      <code>Realm</code> schedules asynchronous events, DMA copies, and GPU kernels across exascale clusters.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      StarPU (Inria)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Explicit sequential task flow (<code>starpu_task_insert</code>) over data handles, using{' '}
                      <strong>cost-model performance predictors (dmda)</strong> to dynamically route tasks to CPU cores or
                      GPUs with automated H2D/D2H prefetching.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      HPX (Ste||ar Group)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      C++20/23 standards-conforming runtime unifying distributed <strong>AGAS (Active Global Address Space)</strong>,
                      lightweight user-space threads (~1 μs context switch), and composable <code>hpx::future</code> dataflow
                      continuations.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the flow diagram above from left to right: instead of hand-writing brittle{' '}
                <code>MPI_Isend</code> / <code>MPI_Barrier</code> plumbing, the programmer submits logical tasks tagged
                with data privileges (<code>READ_ONLY</code>, <code>WRITE_DISCARD</code>, <code>REDUCE</code>) over
                Logical Regions. The pluggable <strong>Mapper</strong> decides CPU vs. GPU placement, while the lower
                <strong>Realm</strong> runtime builds an asynchronous event DAG and automatically pipelines DMA copies
                behind compute kernels!
              </p>
              <p>
                Notice how <strong>Legion / StarPU / HPX</strong> generalize Chapter 6’s look-ahead LU idea: marking the
                critical-path panel task high priority makes the runtime overlap data prefetching and trailing matrix
                updates without manual priority queues.
              </p>
            </>
          ),
          references: [
            {
              label: 'Legion: Expressing Locality and Independence with Logical Regions',
              authors: 'Bauer, M., Treichler, S., Slaughter, E. & Aiken, A.',
              venue: 'SC ’12: International Conference for High Performance Computing, Networking, Storage and Analysis',
              year: 2012,
            },
            {
              label: 'StarPU: A Unified Platform for Task Scheduling on Heterogeneous Multicore Architectures',
              authors: 'Augonnet, C., Thibault, S., Namyst, R. & Wacrenier, P.-A.',
              venue: 'Concurrency and Computation: Practice and Experience, 23(2)',
              year: 2011,
            },
          ],
        },
        {
          id: 'sfc-morton-hilbert-and-sched-overhead',
          title: 'Space-Filling Curves: Morton Z-Order vs. Hilbert Curve on Adaptive Grids',
          subtitle: 'Balancing Adaptive Mesh Refinement in O(N) via bit-interleaved sort keys instead of O(E) graph partitioners',
          tag: 'Mechanism · Section 10.2.1',
          fragments: 1,
          takeaway:
            'Morton Z-order and Hilbert curves map 2D/3D AMR cells onto a 1D sortable key in O(N); Hilbert eliminates Morton’s diagonal quadrant jumps, keeping partitions contiguous and cutting halo boundaries 15–30%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MortonVsHilbertSvg />
              <Fragment index={1}>
                <Derivation
                  title="AMR Space-Filling Curve (SFC) Partitioning & Surface-to-Volume Cut Bound"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1D Weighted SFC Partitioning (O(N) via Prefix Sum)',
                      tex: '\\text{Map } (x,y,z) \\xrightarrow{\\text{SFC}} s \\in [0, 2^{3L}), \\quad \\text{cut at } \\sum_{i \\in R_r} w_i \\approx \\frac{1}{P} \\sum_{\\text{all}} w_i',
                      note: 'Worked 4×4 trace: interleaving bits of (x, y) turns cell (1,1) = (01₂, 01₂) into Morton index 0011₂ = 3, and (2,0) = (10₂, 00₂) into 0100₂ = 4—a diagonal jump across non-adjacent cells!',
                    },
                    {
                      label: 'Surface-to-Volume Halo Cut Scaling (Hilbert vs. Morton)',
                      tex: 'B_{\\text{cut}} = O\\!\\left( (N_{\\text{local}})^{(d-1)/d} \\right); \\quad B_{\\text{Hilbert}} \\approx 0.70\\text{–}0.85 \\cdot B_{\\text{Morton}}',
                      note: 'On the 4×4 grid, Hilbert steps from index 3 to 4 across a shared grid edge (Manhattan distance = 1 every step), forming compact subdomain blobs with 15–30% less halo surface area.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two 4×4 grid traversals in the diagram above. Every step along the <strong>Hilbert curve</strong>{' '}
                (right) walks cleanly across a shared cell edge (distance 1), so slicing the 1D curve into contiguous
                ranges always creates compact spatial subdomains. By contrast, <strong>Morton Z-order</strong> (left)
                suffers diagonal jumps—for instance stepping from index <code>3</code> at <code>(1,1)</code> diagonally to
                index <code>4</code> at <code>(2,0)</code>, or <code>7 → 8</code> across the full quadrant—splitting one
                rank’s work into disconnected islands with extra ghost halos.
              </p>
              <p>
                Why is Morton still common in octree libraries like <code>p4est</code>? Because in x86/ARM hardware,
                Morton bit-interleaving runs in 2–3 cycles via Intel BMI2 <code>_pdep_u64</code>, making parallel radix
                sorting blazing fast before optionally switching to Hilbert keys when halo bandwidth dominates.
              </p>
            </>
          ),
          references: [
            {
              label: 'p4est: Scalable Algorithms for Parallel Adaptive Mesh Refinement on Forests of Octrees',
              authors: 'Burstedde, C., Wilcox, L. C. & Ghattas, O.',
              venue: 'SIAM Journal on Scientific Computing (SISC), 33(3)',
              year: 2011,
            },
          ],
        },
        {
          id: 'task-granularity-and-trace-memoization',
          title: 'Deep Trade-Offs: Task-Scheduling Overhead Bounds & Trace Memoization',
          subtitle: 'Why 12 μs GPU leaf tasks collapse under unmemoized runtime dependence analysis—and how coarsening fixes it',
          tag: 'Deep Trade-Offs · Section 10.2.1',
          fragments: 1,
          takeaway:
            'Dynamic region dependence checking costs T_sched ≈ 5–30 μs/task on CPU; keeping scheduling overhead below 10% requires coarsening leaf patches so T_task ≥ 9 · T_sched and enabling Legion Trace Memoization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="AMT Runtime Efficiency η = T_task / (T_task + T_sched)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '90% Runtime Efficiency Requirement',
                    tex: '\\eta_{\\text{runtime}} = \\frac{T_{\\text{task}}}{T_{\\text{task}} + T_{\\text{sched}}} \\ge 0.90 \\iff T_{\\text{task}} \\ge 9 \\cdot T_{\\text{sched}}',
                    note: 'Dynamic DAG dependence analysis (checking Logical Region intersections or StarPU handles) costs T_sched ≈ 5–30 μs/task on CPU unless memoized.',
                  },
                  {
                    label: 'Worked Efficiency Comparison: 12 μs vs. 200 μs Patches (T_sched = 22 μs)',
                    tex: '\\eta_{12\\mu\\text{s}} = \\frac{12}{12 + 22} = 35.3\\% \\quad\\longrightarrow\\quad \\eta_{\\text{coarsened + traced}} = \\frac{200}{200 + 2} = 99.0\\%',
                    note: 'Grouping single AMR cells into multi-cell patches (200–500 μs work) + Legion Trace Replay (T_sched ≈ 1–2 μs) eliminates the 65% scheduler bottleneck!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Index-Space Launches & Trace Memoization in Production">
                  Repeating timestep loops (such as CFD or molecular dynamics) execute the exact same Logical Region
                  dependence graph thousands of times. Recording one pass with <strong>Legion Trace Replay</strong> caches
                  pre-built Realm events so subsequent iterations launch entire batches of GPU kernels with only{' '}
                  <code>1–2 μs</code> of CPU overhead per task!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Plug real numbers into the efficiency equation above to build intuition before tuning any task-based
                runtime: if checking region dependencies takes <code>22 μs</code> on a CPU core while each GPU leaf task
                finishes in <code>12 μs</code>, the CPU spends <code>22 / (12 + 22) ≈ 65%</code> of wall time just deciding
                what to run next while the GPU sits starved!
              </p>
              <p>
                Two complementary fixes eliminate that cliff together: <strong>patch coarsening</strong> (bundling many
                AMR cells into <code>200–500 μs</code> GPU kernels) raises the numerator, and{' '}
                <strong>Trace Memoization</strong> slashes CPU scheduling cost to <code>1–2 μs</code>—pushing efficiency
                to <strong>99%</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'check-sfc-and-amt-granularity',
          title: 'Diagnostic Check: SFC Halo Cuts & Task-Graph Scheduling Overhead',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'Hilbert curves beat Morton on cross-rank boundary cuts by avoiding diagonal jumps, and task coarsening + trace memoization prevent AMT scheduling overhead from eclipsing leaf compute.',
          visual: (
            <CheckQuestion
              scenario="A 3D AMR CFD simulation runs on Legion across 128 GPU nodes. Each MPI/Legion time step launches 40,000 tiny single-cell tasks (each taking 12 μs on the GPU), and cells are partitioned using a 1D Morton Z-order curve. Profiling shows 65% of CPU runtime is stuck inside Legion’s dependence-analysis thread, and halo transfers are 25% larger than expected."
              prompt="Which pair of fixes directly resolves both the 65% runtime analysis bottleneck and the 25% excess halo traffic?"
              options={[
                {
                  id: 'a',
                  label: 'Split every 12 μs cell task into 12 separate 1 μs sub-tasks so more threads stay busy',
                  detail: 'Smaller tasks increase Legion scheduling overhead 12×, worsening the bottleneck.',
                },
                {
                  id: 'b',
                  label: 'Insert an MPI_Barrier after every cell task to simplify the dependence graph',
                  detail: 'Global barriers destroy asynchronous overlap and stall on stragglers.',
                },
                {
                  id: 'c',
                  label: 'Replace Legion regions with static 2D blocks without re-balancing the AMR shockwave',
                  detail: 'Static blocks cause catastrophic load imbalance when AMR refines around localized features.',
                },
                {
                  id: 'd',
                  label: 'Coarsen AMR cells into multi-cell patches (so each GPU leaf task runs ≥ 200 μs) + enable Legion Trace Memoization, and switch the 1D partitioning key from Morton Z-order to Hilbert curve order',
                  detail: 'Coarsening + tracing slashes dependence overhead below 5%, and Hilbert’s face-adjacent continuity trims Z-jump halo cuts.',
                },
              ]}
              correctId="d"
              explanation="Launching 12 μs tasks into a dynamic region-dependence engine (~15–25 μs unmemoized analysis per task) makes runtime scheduling dominate compute. Coarsening leaf patches to ≥200 μs and enabling Legion Trace Replay cuts scheduling overhead below ~2–5%. Meanwhile, switching from Morton Z-order (which makes diagonal jumps across octant boundaries) to Hilbert order preserves strict spatial continuity, trimming inter-rank halo boundaries by ~15–30%."
            />
          ),
          notes: (
            <>
              <p>
                Connect both symptoms in the prompt directly to the two mechanisms in Section 10.2.1: <code>12 μs</code>{' '}
                GPU tasks matched against <code>~22 μs</code> unmemoized Legion dependence checking explain why{' '}
                <code>65%</code> of wall time stalls on the runtime thread, while Morton Z-order’s diagonal quadrant jumps
                inflate halo boundaries by <code>~25%</code>.
              </p>
              <p>
                Coarsening cells into <code>≥ 200 μs</code> patches, enabling Trace Memoization, and switching to Hilbert
                SFC solves both bottlenecks—and you can test those exact sliders inside Preset 3 and Preset 4 of{' '}
                <code>PgasTaskDataflowLab</code> below.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-exascale-and-rma-forensics',
      number: '10.2.2',
      title: '2024–2026 Exascale Fused Kernels & Production RMA/UCX/AMT Forensics',
      depth: 'sota',
      summary:
        'Explore 2024–2026 NVSHMEM fused compute–communication kernels and Legion/Realm exascale task graphs (cuPyNumeric), debug RMA window races and UCX transport fallbacks, and run PgasTaskDataflowLab.',
      prerequisites: ['Section 10.2.1 (Legion/StarPU/HPX & Morton/Hilbert SFCs)'],
      terms: [
        'NVSHMEM Fused Compute–Communication Kernels',
        'Legion Trace Memoization & cuPyNumeric (Legate)',
        'UCX Transport Selection (UCX_TLS)',
        'MUST RMA Race Checker',
      ],
      slides: [
        {
          id: 'sota-nvshmem-fused-and-legion-exascale',
          title: '2024–2026 SOTA: NVSHMEM Fused Kernels & Exascale Legion/Realm Graphs',
          subtitle: 'Sub-tile overlap inside persistent GPU kernels and multi-thousand-GPU trace replay',
          tag: '2024–2026 SOTA · Section 10.2.2',
          fragments: 1,
          takeaway:
            '2024–2026 systems fuse NVSHMEM put+signal into compute epilogues for zero-launch token/tile streaming, while Legion/Legate memoizes multi-node task graphs into ~1.5 μs trace replays.',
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
                    1. NVSHMEM Fused Compute–Communication Kernels
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Modern LLM inference and distributed training frameworks (<code>Triton-distributed</code>,{' '}
                    <code>DeepEP</code>-style MoE dispatchers, PyTorch Symmetric Memory) embed{' '}
                    <strong>NVSHMEM</strong> directly inside persistent Tensor Core / Attention kernels:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Tile-Granular Signal-Wait:</strong> Producer GPU emits{' '}
                      <code>nvshmemx_putmem_signal_nbi_warp()</code> on each completed tile; Consumer GPU polls lightweight
                      HBM flag arrays and consumes tiles immediately without kernel boundary barriers!
                    </li>
                    <li>
                      <strong>Zero Host CPU Jitter:</strong> Eliminates Python/CUDA stream launch jitter across 64–256
                      GPUs during low-batch decode or sparse MoE token routing.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Legion / Realm &amp; Legate (cuPyNumeric) Exascale Graphs
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    At exascale (e.g., <strong>S3D</strong> combustion, <strong>HTR</strong> hypersonic solver, and{' '}
                    <strong>NVIDIA Legate / cuPyNumeric</strong>), Python array operations compile into distributed{' '}
                    <code>Legion</code> task graphs:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Legion Trace Memoization:</strong> Once an iterative loop’s region-dependency DAG is
                      analyzed on step 0, subsequent steps replay the cached <code>Realm</code> event + DMA graph at{' '}
                      <MathFormula tex="< 2\,\mu\text{s}" /> per task!
                    </li>
                    <li>
                      <strong>Control Replication:</strong> Distributes the Legion scheduler itself across all nodes so no
                      single Rank-0 coordinator becomes an <MathFormula tex="O(P)" /> bottleneck.
                    </li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Verified SOTA Trajectory (2024–2026)">
                  Together, <strong>NVSHMEM + IBGDA</strong> (fine-grained GPU-initiated RDMA) and{' '}
                  <strong>Legion Control Replication + Tracing</strong> (distributed asynchronous task graphs) represent
                  the post-BSP frontier of parallel computing: compute, memory prefetch, and network transfers execute as
                  a single continuous dataflow fabric across thousands of accelerators.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step back across the entire arc of the book to see where each programming model fits: Chapter 3’s{' '}
                <strong>LogGP</strong> model and Chapter 9’s <strong>α–β</strong> collectives win when all{' '}
                <MathFormula tex="P" /> nodes sync uniform dense tensors on a predictable cadence. Chapter 10’s fused{' '}
                <strong>NVSHMEM / IBGDA</strong> and <strong>Legion / Realm</strong> control replication conquer the
                opposite extreme—irregular MoE routing, AMR shockwaves, and multi-physics graphs where global BSP
                barriers would leave accelerators idle.
              </p>
            </>
          ),
          references: [
            {
              label: 'Realm: An Event-Based Low-Level Runtime for Distributed Memory Architectures',
              authors: 'Treichler, S., Bauer, M. & Aiken, A.',
              venue: 'Parallel Architectures and Compilation Techniques (PACT)',
              year: 2014,
            },
            {
              label: 'cuPyNumeric / Legate: Composable Accelerated Computing at Scale',
              authors: 'Bauer, M. & Garland, M.',
              venue: 'NVIDIA Technical Reports / ACM PPoPP',
              year: 2024,
            },
          ],
        },
        {
          id: 'debugging-rma-ucx-and-amt-traces',
          title: 'Staff Production Diagnostics: RMA Races, UCX Transports & Load Traces',
          subtitle: 'Real CLI forensics using MUST, UCX_LOG_LEVEL, and Legion Prof / Nsight Systems',
          tag: 'Staff Forensics · Section 10.2.2',
          fragments: 1,
          takeaway:
            'Catch silent RMA window races with MUST, audit UCX_TLS to prevent silent TCP/host-bounce fallbacks, and inspect Legion Prof / StarPU FxT traces to separate task-scheduling overhead from true load imbalance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Forensics: RMA Race Detection, UCX Transport Audit & Legion Profiling"
                filename="debug_rma_ucx_legion.sh"
                language="bash"
                code={`# 1. Detect silent MPI-3 RMA window data races & missing Win_flush calls via MUST
mustrun -np 16 --must:distributed ./rma_amr_solver

# 2. Audit UCX transport selection (verify IB rc_x + GPUDirect gdr_copy, not tcp!)
export UCX_LOG_LEVEL=info
export UCX_TLS=rc_x,cuda_copy,cuda_ipc,gdr_copy
mpirun -np 8 ./pgas_nvshmem_app 2>&1 | grep -E "ucp_ep|cuda_ipc|rc_mlx5|tcp"

# 3. Profile Legion task scheduling overhead vs. AMR load imbalance
mpirun -np 64 ./amr_legion -lg:prof 64 -lg:prof_logfile prof_%.gz
legion_prof prof_*.gz --output ./prof_report`}
                steps={[
                  {
                    title: 'Catch RMA races deterministically with MUST',
                    lines: [2],
                    tag: 'RMA Verification',
                    explanation:
                      'MUST instruments MPI-3 RMA windows at runtime, flagging overlapping Put/local stores without exclusive locks or missing Win_flush barriers before target reads.',
                  },
                  {
                    title: 'Inspect & pin UCX transports (prevent silent TCP fallback)',
                    lines: [5, 6, 7],
                    tag: 'UCX Transport',
                    explanation:
                      'UCX_LOG_LEVEL=info prints the exact endpoint protocol negotiated per peer pair. If gdr_copy / cuda_ipc / rc_mlx5 is missing and tcp or posix bounce appears, GPU-Direct RDMA is broken!',
                  },
                  {
                    title: 'Generate Legion Prof timeline for straggler & scheduler audit',
                    lines: [10, 11],
                    tag: 'AMT Trace',
                    explanation:
                      'legion_prof renders per-node CPU/GPU/DMA lanes. Wide gaps on Mapper/Utility threads prove scheduling overhead (enable tracing/coarsening); skewed GPU bars reveal AMR imbalance (fix SFC weights).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing & Triage Checklist">
                  When an irregular PGAS/AMT cluster job underperforms: (1){' '}
                  <strong>Check <code>UCX_TLS</code> &amp; Async Progress:</strong> verify <code>rc_x</code> /{' '}
                  <code>gdr_copy</code> / <code>MPICH_ASYNC_PROGRESS=1</code> so passive RMA doesn’t stall on CPU polling;
                  (2) <strong>Check Doorbell Density:</strong> ensure GPU-initiated <code>NVSHMEM</code> uses{' '}
                  <code>_warp</code> / <code>_block</code> calls; (3){' '}
                  <strong>Check Task Granularity Ratio:</strong> keep <MathFormula tex="T_{\text{task}} \ge 200\,\mu\text{s}" />{' '}
                  (or <MathFormula tex="\ge 20\,\mu\text{s}" /> with Legion Trace Replay) so scheduler overhead stays{' '}
                  <MathFormula tex="< 5\%" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three diagnostic commands in <code>debug_rma_ucx_legion.sh</code> from top to bottom as a
                production runbook:
              </p>
              <ul>
                <li>
                  <strong>Line 2 (<code>mustrun</code>):</strong> Catches missing <code>Win_flush</code> calls and
                  overlapping RMA writes before silent corruption hits science outputs.
                </li>
                <li>
                  <strong>Lines 5–7 (<code>UCX_LOG_LEVEL=info</code>):</strong> Verifies InfiniBand <code>rc_mlx5</code>,{' '}
                  <code>cuda_ipc</code>, and <code>gdr_copy</code> rather than silent <code>tcp</code> fallbacks (for
                  OpenSHMEM/UPC++ on <code>GASNet-EX</code>, similarly audit <code>GASNET_BACKTRACE=1</code> and{' '}
                  <code>GASNET_PSHM_NETWORK</code>).
                </li>
                <li>
                  <strong>Lines 10–11 (<code>legion_prof</code>):</strong> Distinguishes mapper/scheduler CPU gaps (fix
                  with Trace Replay) from skewed GPU task bars (fix with Hilbert SFC weights).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pgas-task-dataflow-poe-lab',
          title: 'Interactive Lab: MPI-3 RMA Consistency, NVSHMEM IBGDA & Morton/Hilbert AMR',
          subtitle: 'Predict → Observe → Explain (POE): explore Win_flush races, doorbell coalescing, and AMR SFC load balancing',
          tag: 'Interactive Lab · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Win_flush + async progress prevents RMA races, warp-coalesced IBGDA avoids PCIe doorbell storms, and Hilbert SFC + trace memoization deliver balanced, low-overhead irregular scaling.',
          visual: <PgasTaskDataflowLab />,
          notes: (
            <>
              <p>Run through all four presets in Predict–Observe–Explain order:</p>
              <ol>
                <li>
                  <strong>Preset 1 (MPI-3 RMA Consistency):</strong> Toggle <code>Win_flush_local</code> vs.{' '}
                  <code>Win_flush</code> and Async Progress to observe torn reads vs. target stalls.
                </li>
                <li>
                  <strong>Preset 2 (NVSHMEM IBGDA):</strong> Compare CPU-MPI proxy round trips against warp-coalesced
                  <code>IBGDA</code> WQE batching.
                </li>
                <li>
                  <strong>Preset 3 (Morton vs Hilbert AMR):</strong> Switch between Static 2D, Morton, and Hilbert across
                  a localized shockwave to compare imbalance and halo boundary edge cuts!
                </li>
                <li>
                  <strong>Preset 4 (AMT + RMA Sandbox):</strong> Adjust leaf task duration, unmemoized DAG analysis
                  time, and Legion Trace Replay to find the exact 10% scheduling overhead cliff.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-rma-ucx-amt-forensics',
          title: 'Diagnostic Check: Debugging UCX Fallback, RMA Stalls & AMR Traces',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Diagnosing irregular distributed runs requires checking UCX transport logs, passive-target async progress, and AMT trace timelines to isolate network vs. scheduler vs. AMR load bottlenecks.',
          visual: (
            <CheckQuestion
              scenario="An adaptive multi-GPU solver using MPI-3 passive-target RMA over UCX shows two symptoms in production: (1) Rank 0’s MPI_Win_flush(1) stalls for 40 ms whenever Rank 1 is inside a long compute kernel, and (2) UCX_LOG_LEVEL=info reports ucp_ep using tcp + cuda_copy instead of rc_mlx5 + cuda_ipc / gdr_copy across nodes."
              prompt="What is causing both symptoms, and how do you resolve them?"
              options={[
                {
                  id: 'a',
                  label: 'TCP is faster than InfiniBand for RMA windows, and MPI_Win_flush intentionally sleeps 40 ms',
                  detail: 'TCP bounces through kernel sockets and CPU memory, cutting throughput 10×+ and raising latency 20×.',
                },
                {
                  id: 'b',
                  label: 'Replace MPI_Win_flush with MPI_Win_flush_local so Rank 0 skips waiting for Rank 1',
                  detail: 'flush_local does not complete remote visibility, introducing silent data races.',
                },
                {
                  id: 'c',
                  label: 'UCX fell back to TCP + host staging (instead of InfiniBand rc_x + GPUDirect gdr_copy) AND passive-target progress is disabled while Rank 1 computes without entering MPI; fix UCX_TLS=rc_x,cuda_copy,cuda_ipc,gdr_copy (with peer/IB driver checks) and enable hardware RDMA offload / async progress',
                  detail: 'Restoring rc_x + gdr_copy gives zero-copy hardware RDMA, and async progress allows Rank 0’s RMA operations to finish even while Rank 1 computes.',
                },
                {
                  id: 'd',
                  label: 'Switch from Hilbert curve partitioning to Static 1D row partitioning',
                  detail: 'Grid partitioning changes work distribution, not UCX transport selection or RMA progress engines.',
                },
              ]}
              correctId="c"
              explanation="Two classic RMA/UCX infrastructure bugs hit together: (1) UCX negotiated tcp + cuda_copy instead of InfiniBand Verbs (rc_x / rc_mlx5) and GPUDirect (gdr_copy / cuda_ipc), forcing slow CPU-socket copies; (2) without hardware RDMA offload or an asynchronous progress thread (MPICH_ASYNC_PROGRESS=1 / UCX active progress), passive-target MPI_Win_flush stalls until the target rank enters an MPI call."
            />
          ),
          notes: (
            <p>
              With Chapter 10 complete, you now span the full Parallel Systems stack—from single-core SIMD lanes and
              MESI cache lines (Chapter 1) up through Work–Span, PRAM/BSP/LogGP, Scan/Work-Stealing, OpenMP/NUMA/SpMV,
              Dense Linear Algebra 2.5D bounds, Irregular Graphs, GPU SIMT/Roofline, Two-Sided MPI Topology, and
              One-Sided PGAS/NVSHMEM + Exascale Task Dataflow Runtimes!
            </p>
          ),
        },
      ],
    },
  ],
};
