import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function OpenMpVsRayonSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Open Multi-Processing (OpenMP) fork-join thread team barriers versus Rust Rayon adaptive binary-splitting work-stealing"
    >
      {/* Left: OpenMP Fork-Join */}
      <rect x="14" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Open Multi-Processing (OpenMP) — Fork–Join Team
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        #pragma omp parallel for splits index range [0, N) across P threads
      </text>

      {/* Master thread -> Fork -> 4 Workers -> Implicit Barrier */}
      <rect x="30" y="64" width="66" height="104" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="63" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Master
      </text>
      <text x="63" y="126" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        FORK
      </text>

      {[0, 1, 2, 3].map((t) => (
        <g key={`omp-w-${t}`}>
          <rect x="114" y={64 + t * 27} width="192" height="21" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="210" y={78 + t * 27} textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            T{t}: {t === 0 ? 'static / dynamic / guided' : `chunk slice #${t}`}
          </text>
        </g>
      ))}

      <rect x="320" y="64" width="64" height="104" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="352" y="112" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Implicit
      </text>
      <text x="352" y="126" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Barrier
      </text>

      <rect x="30" y="178" width="354" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Manual safety: programmer marks shared / private / reduction
      </text>

      {/* Right: Rust Rayon */}
      <rect x="420" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Rust Rayon — Adaptive Recursive Work-Stealing
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        par_iter() splits ranges lazily via Chase–Lev deque stealing
      </text>

      {/* Binary split tree */}
      <rect x="546" y="62" width="134" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="613" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Range [0, N)
      </text>

      <line x1="576" y1="86" x2="520" y2="104" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="650" y1="86" x2="706" y2="104" stroke="var(--teal)" strokeWidth="1.4" />

      <rect x="444" y="104" width="152" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="520" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Left [0, N/2) local
      </text>

      <rect x="630" y="104" width="152" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="706" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Right [N/2, N) stolen!
      </text>

      <rect x="436" y="138" width="354" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="157" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero idle thieves → sequential loop; busy thief → splits half again
      </text>

      <rect x="436" y="178" width="354" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="196" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Compile-time data-race freedom via Send + Sync borrow rules
      </text>
    </svg>
  );
}

function NumaDualSocketSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-socket Non-Uniform Memory Access (NUMA) architecture showing local Integrated Memory Controllers (IMC) and cross-socket QuickPath/Ultra Path Interconnect (QPI/UPI)"
    >
      <defs>
        <marker id="numa-intro-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Socket 0 */}
      <rect x="14" y="10" width="322" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Socket 0 (NUMA Node 0)
      </text>
      <rect x="30" y="44" width="290" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="175" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cores 0–31 · Private L1/L2 + Shared LLC
      </text>
      <rect x="30" y="92" width="290" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="175" y="112" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Integrated Memory Controller (IMC 0)
      </text>
      <rect x="30" y="136" width="290" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="175" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Local DRAM 0 (~85 ns · ~200 GB/s)
      </text>
      <text x="175" y="182" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Serial init() pins 100% of pages here!
      </text>

      {/* QPI / UPI Bridge */}
      <rect x="348" y="64" width="124" height="86" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="88" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        QPI / UPI / IF
      </text>
      <text x="410" y="105" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Cross-Socket Link
      </text>
      <text x="410" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~150 ns · ~80 GB/s
      </text>
      <text x="410" y="139" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        2× hop bottleneck
      </text>

      <line x1="484" y1="62" x2="452" y2="86" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#numa-intro-arr)" />
      <line x1="348" y1="108" x2="322" y2="108" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#numa-intro-arr)" />

      {/* Socket 1 */}
      <rect x="484" y="10" width="322" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="500" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Socket 1 (NUMA Node 1)
      </text>
      <rect x="500" y="44" width="290" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="645" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cores 32–63 · Private L1/L2 + Shared LLC
      </text>
      <rect x="500" y="92" width="290" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="645" y="112" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Integrated Memory Controller (IMC 1)
      </text>
      <rect x="500" y="136" width="290" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="645" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local DRAM 1 (~85 ns · ~200 GB/s)
      </text>
      <text x="645" y="182" textAnchor="middle" fontSize="9" fill="var(--warn)">
        0% utilized if Thread 0 touched all pages!
      </text>
    </svg>
  );
}

export const openmpRayonAndNumaFirstTouchTopic: Topic = {
  id: 'openmp-rayon-numa-first-touch',
  number: '5.1',
  title: 'OpenMP & Rayon Fork-Join Engines and NUMA First-Touch Placement',
  summary:
    'Master declarative shared-memory loop scheduling in Open Multi-Processing (OpenMP) and Rust Rayon, derive scheduling overhead vs. tail-imbalance bounds, and diagnose Linux Non-Uniform Memory Access (NUMA) first-touch bandwidth collapse.',
  status: 'ready',
  sections: [
    {
      id: 'openmp-rayon-fork-join-scheduling',
      number: '5.1.1',
      title: 'Fork-Join Loop Scheduling: OpenMP Static/Dynamic/Guided vs. Rust Rayon',
      depth: 'mechanism',
      summary:
        'Compare declarative loop parallelism in Open Multi-Processing (OpenMP) against adaptive binary-splitting work-stealing in Rust Rayon, deriving chunk-size trade-offs between scheduling overhead and straggler load imbalance.',
      prerequisites: [
        'Chapter 2 (parallel-01-work-span): Work T₁, Span T∞, Brent’s Scheduling Theorem',
        'Chapter 4 (parallel-02-primitives): Chase–Lev work-stealing deques & coarsening',
      ],
      terms: [
        'Open Multi-Processing (OpenMP)',
        'Static / Dynamic / Guided Scheduling',
        'Collapse Clause',
        'Rust Rayon par_iter()',
        'Adaptive Binary Splitting',
      ],
      slides: [
        {
          id: 'openmp-vs-rayon-model',
          title: 'Declarative Fork-Join Loops: OpenMP Pragmas vs. Rust Rayon',
          subtitle: 'Turning independent loops into parallel task Directed Acyclic Graphs (DAGs) without manual pthread plumbing',
          tag: 'Concept & Mechanism · Section 5.1.1',
          fragments: 2,
          takeaway:
            'OpenMP schedules index ranges at runtime via static, dynamic, or guided policies with programmer-declared safety; Rust Rayon uses lazy binary splitting over work-stealing deques with compile-time Send/Sync guarantees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <OpenMpVsRayonSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      OpenMP Schedule Policies
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <code>schedule(static[, C])</code> pre-assigns chunks in O(1) with zero atomic contention and preserves
                      cache/memory affinity. <code>dynamic, C</code> pulls chunks from a shared atomic queue (fixes skew, adds
                      overhead). <code>guided</code> shrinks chunks exponentially toward the tail.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Rust Rayon Adaptive Splitting
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <code>slice.par_iter()</code> does <em>not</em> pre-commit a fixed chunk size <code>C</code>. When all
                      workers are busy, a thread executes its entire slice as a fast, zero-overhead serial loop; when a thief
                      goes idle, the victim splits its remaining range in half via <code>IndexedParallelIterator::split_at</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>OpenMpVsRayonSvg</code> above from left to right:
              </p>
              <ul>
                <li>
                  <strong>Panel A (OpenMP Fork–Join Team):</strong> A single <code>Master</code> thread hits{' '}
                  <code>#pragma omp parallel for</code>, forks threads <code>T0..T3</code> across contiguous or dynamic
                  chunks of <code>[0, N)</code>, and waits at the orange <strong>Implicit Barrier</strong> at loop exit.
                  OpenMP gives explicit control over chunk affinity (<code>static</code>, <code>dynamic</code>,{' '}
                  <code>guided</code>, <code>collapse(k)</code>), but forgetting a <code>private</code> or{' '}
                  <code>reduction</code> clause causes a silent data race.
                </li>
                <li>
                  <strong>Panel B (Rust Rayon Binary Splitting):</strong> <code>par_iter()</code> starts with one
                  contiguous slice <code>Range [0, N)</code>. While all workers are busy, it executes sequentially with
                  zero queue overhead; only when an idle thief steals from a Chase–Lev deque does the victim split{' '}
                  <code>[0, N)</code> in half (<code>[0, N/2)</code> local, <code>[N/2, N)</code> stolen). Rust’s{' '}
                  <code>Send + Sync</code> rules reject data races at compile time!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'OpenMP: An Industry Standard API for Shared-Memory Programming',
              authors: 'Dagum, L. & Menon, R.',
              venue: 'IEEE Computational Science & Engineering, 5(1), pp. 46–55',
              year: 1998,
            },
            {
              label: 'OpenMP Application Programming Interface Version 5.2 (Loop Construct & Schedule Clause)',
              authors: 'OpenMP Architecture Review Board',
              venue: 'openmp.org Specification',
              year: 2021,
            },
          ],
        },
        {
          id: 'openmp-schedule-code-walkthrough',
          title: 'Worked Code: OpenMP static, dynamic, guided & collapse(2)',
          subtitle: 'Tracing exact iteration assignments and avoiding atomic queue bottlenecks',
          tag: 'Mechanism · Code Walkthrough',
          fragments: 0,
          takeaway:
            'Use collapse(2) to expose N×M parallelism when outer loop count is smaller than core count, and reserve dynamic/guided for genuinely non-uniform iteration costs.',
          visual: (
            <CodeWalkthrough
              title="OpenMP Loop Scheduling & Collapse Patterns (C)"
              filename="omp_schedules.c"
              language="c"
              code={`#include <omp.h>

// 1. Uniform compute + cache/NUMA affinity -> static (0 queue overhead)
void saxpy_static(int n, float a, const float *x, float *y) {
    #pragma omp parallel for schedule(static)
    for (int i = 0; i < n; i++) {
        y[i] = a * x[i] + y[i];
    }
}

// 2. Irregular work per row (e.g. Mandelbrot / triangular) -> guided
double row_work_guided(int n, const double *A, double *out) {
    double total = 0.0;
    #pragma omp parallel for schedule(guided, 4) reduction(+:total)
    for (int i = 0; i < n; i++) {
        double acc = 0.0;
        for (int j = i; j < n; j++) acc += A[i * n + j];
        out[i] = acc;
        total += acc;
    }
    return total;
}

// 3. Nested 2D grid with small outer dimension (e.g., 16x4096 on 64 cores)
void grid_collapse(int ny, int nx, double *grid) {
    #pragma omp parallel for collapse(2) schedule(static)
    for (int y = 0; y < ny; y++) {
        for (int x = 0; x < nx; x++) {
            grid[y * nx + x] *= 0.5;
        }
    }
}`}
              steps={[
                {
                  title: 'schedule(static) for uniform arrays',
                  lines: [4, 5, 6, 7],
                  tag: 'Zero Overhead',
                  explanation:
                    'When omitted, default is usually static (P equal contiguous blocks of size ⌈n/P⌉). Each thread computes its slice locally without atomic queue operations, maximizing hardware prefetching and NUMA page locality.',
                },
                {
                  title: 'schedule(guided, 4) for triangular skew',
                  lines: [12, 13, 14, 15, 16, 17],
                  tag: 'Tail Balancing',
                  explanation:
                    'Inner loop j runs from i to n, so row 0 does n ops while row n−1 does 1 op. Coarse static blocks starve early-finishing threads; guided issues big chunks initially (low atomic overhead) and shrinks down to chunk 4 near the tail.',
                },
                {
                  title: 'reduction(+:total) prevents false sharing',
                  lines: [13, 18, 20],
                  tag: 'Race-Free',
                  explanation:
                    'OpenMP gives each thread a private accumulator initialized to 0.0 and combines them once at the implicit barrier. Updating a shared double total without reduction would cause a data race or 64-byte cache-line ping-pong.',
                },
                {
                  title: 'collapse(2) flattens shallow outer loops',
                  lines: [24, 25, 26, 27],
                  tag: 'Exposing Parallelism',
                  explanation:
                    'If ny = 16 and P = 64 cores, parallelizing only the outer y-loop leaves 48 cores idle! collapse(2) merges (y, x) into a single ny × nx = 65,536-iteration space so all 64 cores receive contiguous 1024-element strips.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle pitfall with <code>schedule(dynamic, 1)</code>: every single loop iteration performs an atomic
                fetch-and-add on a shared OpenMP runtime counter. Across 64 cores on a multi-socket machine, a single contended
                counter takes ~40–150 ns per access—longer than a lightweight arithmetic loop body! Always pass a coarsened chunk
                size (e.g., <code>dynamic, 64</code>) or use <code>guided</code> so atomic synchronization amortizes over thousands
                of instructions.
              </p>
            </>
          ),
        },
        {
          id: 'rayon-adaptive-splitting-code',
          title: 'Rust Rayon: Compile-Time Safety & Adaptive Binary Splitting',
          subtitle: 'How ParallelIterator replaces manual chunk tuning and reduction clauses',
          tag: 'Mechanism · Rust Rayon',
          fragments: 1,
          takeaway:
            'Rayon eliminates openmp-style reduction bugs at compile time via Rust ownership and automatically coarsens uniform loops while splitting skewed subranges on thief demand.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Rust Rayon Parallel Iterators & Adaptive Granularity"
                filename="rayon_patterns.rs"
                language="rust"
                code={`use rayon::prelude::*;

// 1. Parallel dot product: zero manual reduction clause needed
pub fn dot_product(a: &[f64], b: &[f64]) -> f64 {
    a.par_iter()
        .zip(b.par_iter())
        .map(|(&x, &y)| x * y)
        .sum()
}

// 2. Fine-grained override when inner work is tiny (with_min_len)
pub fn saxpy_coarsened(a: f32, x: &[f32], y: &mut [f32]) {
    y.par_iter_mut()
        .with_min_len(4096) // prevents splitting below 16 KiB cache block
        .zip(x.par_iter())
        .for_each(|(yi, &xi)| *yi = a * xi + *yi);
}

// 3. Irregular row cost: Rayon steals halves automatically
pub fn triangular_sums(n: usize, mat: &[f64]) -> Vec<f64> {
    (0..n)
        .into_par_iter()
        .map(|i| mat[i * n + i..(i + 1) * n].iter().sum())
        .collect()
}`}
                steps={[
                  {
                    title: 'Type-safe map-reduce with par_iter().sum()',
                    lines: [4, 5, 6, 7, 8],
                    tag: 'Send + Sync',
                    explanation:
                      'Rust proves at compile time that &[f64] can be shared across threads without mutation. sum() performs a lock-free binary reduction tree across split tasks without an explicit reduction pragma.',
                  },
                  {
                    title: 'with_min_len(4096) enforces cache-line coarsening',
                    lines: [12, 13, 14, 15, 16],
                    tag: 'Granularity Control',
                    explanation:
                      'For cheap operations like SAXPY, splitting down to 1 element wastes stack frames and steals. with_min_len(4096) guarantees each leaf slice spans ≥ 16 KiB (256 cache lines), keeping SIMD auto-vectorization intact.',
                  },
                  {
                    title: 'Lazy split_at heals triangular skew',
                    lines: [20, 21, 22, 23, 24],
                    tag: 'Work-Stealing',
                    explanation:
                      'Threads that finish short late rows (i ≈ n) immediately steal half of the remaining heavy early rows from busy victims’ Chase–Lev deques—achieving dynamic balance without static chunk guessing.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Where Rayon’s Work-Stealing Still Hurts: NUMA & Iterative Reuse">
                  Because work-stealing deliberately migrates chunks to idle cores on <em>any</em> socket, a multi-timestep
                  solver calling <code>par_iter()</code> every iteration can lose <strong>L2/LLC cache affinity</strong> and
                  cross-NUMA locality unless threads are pinned inside a socket-local pool or static range partitioning is used.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Rayon’s splitter actually combines two tricks: it starts with a small initial split budget proportional to the
                thread count, and <em>only</em> splits further when a worker’s deque is stolen from (or after a depth bound).
                Remember floating-point reductions too: parallel tree reductions in both OpenMP <code>reduction(+:s)</code> and
                Rayon <code>.sum()</code> reassociate additions, so IEEE-754 floating-point results can differ in the lowest bits
                across thread counts!
              </p>
            </>
          ),
          references: [
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D. & Leiserson, C. E.',
              venue: 'Journal of the ACM (JACM), 46(5), pp. 720–748',
              year: 1999,
            },
          ],
        },
        {
          id: 'schedule-chunk-derivation',
          title: 'Formal Bounds: Chunk-Size Optimization & Guided Exponential Decay',
          subtitle: 'Hand-traceable worked model balancing atomic queue overhead against tail stragglers',
          tag: 'Formal Theory · Section 5.1.1',
          fragments: 1,
          takeaway:
            'Guided scheduling decays chunk sizes geometrically as R_k / (2P), achieving O(P log(N/P)) total synchronization events while bounding tail imbalance to C_min.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Deriving Optimal Dynamic Chunk Size C* and Guided Task Count"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Total Makespan Model with Chunk Overhead',
                    tex: 'T_P(C) \\le \\frac{W + \\lceil N / C \\rceil \\cdot c_s}{P} + C \\cdot w_{\\max}',
                    note: 'W = total loop work, c_s = atomic dequeue cost per chunk, C·w_max = worst-case final chunk straggler.',
                  },
                  {
                    label: 'Minimize T_P(C) with Respect to Chunk Size C',
                    tex: '\\frac{d}{dC}\\left(\\frac{N \\cdot c_s}{P \\cdot C} + C \\cdot w_{\\max}\\right) = 0 \\implies C^* = \\sqrt{\\frac{N \\cdot c_s}{P \\cdot w_{\\max}}}',
                    note: 'Larger queue overhead c_s demands bigger chunks C*; higher per-iteration skew w_max demands smaller chunks.',
                  },
                  {
                    label: 'OpenMP Guided Schedule Recurrence',
                    tex: 'C_k = \\max\\!\\left(C_{\\min},\\; \\left\\lceil \\frac{R_k}{2P} \\right\\rceil\\right), \\quad R_{k+1} = R_k - C_k',
                    note: 'R_k is remaining unscheduled iterations. Each chunk consumes ~1/(2P) of remaining work—shrinking smoothly!',
                  },
                  {
                    label: 'Logarithmic Synchronization Bound',
                    tex: 'K_{\\text{chunks}} = O\\!\\left(P \\ln\\frac{N}{P \\cdot C_{\\min}}\\right)',
                    note: 'Instead of N/C_min dynamic queue hits, guided takes only O(P log N) atomic dequeues while matching dynamic tail balance.',
                  },
                ]}
              />
              <Fragment index={1}>
                <StateTrace
                  title="Hand Trace: schedule(guided, 2) for N = 64 Iterations on P = 4 Threads"
                  columns={['Schedule Step', 'Chunk Issued & Remaining R', 'Trace Status']}
                  steps={[
                    {
                      label: 'Chunk 1 (T0)',
                      summary: 'R₀ = 64 remaining → ⌈64 / (2·4)⌉ = 8 iterations assigned to Thread 0.',
                      status: 'normal',
                      state: {
                        'Remaining R': '64 → 56',
                        'Chunk Size C₁': '8 iterations [0..8)',
                        'Tail Risk': '56 left (ample slack)',
                      },
                    },
                    {
                      label: 'Chunks 2–4',
                      summary: 'T1 gets ⌈56/8⌉ = 7, T2 gets ⌈49/8⌉ = 7, T3 gets ⌈42/8⌉ = 6. Only 4 atomic ops for 44% of loop!',
                      status: 'normal',
                      state: {
                        'Remaining R': '56 → 36',
                        'Chunks C₂..C₄': '7, 7, 6 iterations',
                        'Tail Risk': '36 left',
                      },
                    },
                    {
                      label: 'Mid-Run Decay',
                      summary: 'At R = 16 remaining, chunks shrink to ⌈16/8⌉ = 2 iterations (= C_min).',
                      status: 'normal',
                      state: {
                        'Remaining R': '16 → 14',
                        'Chunk Size': '2 iterations (hit C_min)',
                        'Tail Risk': 'Bounded ≤ 2·w_max',
                      },
                    },
                    {
                      label: 'Completion',
                      summary: 'Total atomic dequeues: ~19 chunks instead of 32 (for dynamic,2) or 64 (for dynamic,1), with ≤ 2-iter tail skew!',
                      status: 'ok',
                      state: {
                        'Remaining R': '0 (done)',
                        'Total Dequeues': '19 chunks (O(P log N))',
                        'Tail Risk': '≤ 2 iterations',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Wait—when can <code>guided</code> fail? If the <strong>very first</strong> iterations hold 90% of the work (for
                example, Row 0 in a decreasing-cost loop or a giant power-law graph hub), <code>guided</code> gives Thread 0 a
                huge chunk <MathFormula tex="N/(2P)" /> right at the start, trapping Thread 0 on the heaviest work while other
                threads finish tiny tail chunks! For monotonic decreasing loops, either <code>static, 1</code> (cyclic
                interleaving) or sorting/splitting individual inner work (<code>Merge-Based</code>, covered in Topic 5.2) wins.
              </p>
            </>
          ),
        },
        {
          id: 'check-openmp-schedule',
          title: 'Diagnostic Check: Choosing an OpenMP Schedule for Triangular Loops',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Coarse static chunks leave early-finishing threads idle on triangular loops; cyclic static,1 or guided balances iteration cost, while dynamic,1 explodes atomic contention on tiny inner loops.',
          visual: (
            <CheckQuestion
              scenario="You parallelize an upper-triangular pairwise distance loop: for (i = 0; i < 4096; i++) for (j = i; j < 4096; j++) work(i, j); on 32 cores using #pragma omp parallel for. Initially you used default schedule(static) (128 contiguous rows per thread)."
              prompt="Why does default schedule(static) achieve poor parallel efficiency, and which fix avoids both tail stragglers and atomic counter contention?"
              options={[
                {
                  id: 'a',
                  label: 'Thread 0 gets rows 0..127 (~516k inner steps) while Thread 31 gets rows 3968..4095 (~8k steps); schedule(static, 1) or guided balances all 32 cores',
                  detail: 'Interleaving 1 row at a time cyclically (static, 1) gives zero atomic overhead and nearly identical row sums per thread.',
                },
                {
                  id: 'b',
                  label: 'schedule(static) uses an atomic lock per iteration; switching to schedule(dynamic, 1) removes synchronization',
                  detail: 'Reversed: static has zero atomic ops; dynamic, 1 adds an atomic counter dequeue per iteration.',
                },
                {
                  id: 'c',
                  label: 'collapse(2) makes every (i, j) pair independent even when j depends on i',
                  detail: 'OpenMP collapse(2) requires rectangular loop bounds; triangular bounds j = i..N are not valid for collapse.',
                },
                {
                  id: 'd',
                  label: 'Adding reduction(+:i) doubles the outer loop speed without changing chunking',
                  detail: 'Loop index i is private automatically and cannot be a reduction variable.',
                },
              ]}
              correctId="a"
              explanation="In an upper-triangular loop, row i performs (N − i) inner steps. Coarse static blocks (128 consecutive rows) give Thread 0 roughly 64× more work than Thread 31! Switching to schedule(static, 1) (cyclic round-robin: Thread t gets rows t, t+32, t+64, ...) balances total work across all 32 threads with zero atomic queue contention—or schedule(guided, 4) balances dynamically if per-element cost varies."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the iteration counts across rows <code>i = 0..4095</code>:
              </p>
              <ol>
                <li>
                  <strong>Why coarse <code>static</code> fails:</strong> Thread 0 receives rows <code>0..127</code> (each
                  doing ~4,000+ inner steps, ~516k total), whereas Thread 31 receives rows <code>3968..4095</code> (averaging
                  64 steps, ~8k total)—64× imbalance!
                </li>
                <li>
                  <strong>Why cyclic <code>schedule(static, 1)</code> wins:</strong> Assigning 1 row round-robin (Thread{' '}
                  <code>t</code> takes rows <code>t, t+32, t+64, ...</code>) gives every thread nearly identical total
                  work with zero shared atomic counter contention. Use <code>guided</code> when per-element cost inside
                  the loop is also unpredictable.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'numa-first-touch-page-placement',
      number: '5.1.2',
      title: 'The Silent NUMA Killer: Linux First-Touch Page Placement & Cross-Socket Saturation',
      depth: 'internals',
      summary:
        'Uncover how Linux Non-Uniform Memory Access (NUMA) virtual-to-physical page faults pin memory on Socket 0 during serial array initialization, saturating cross-socket interconnects, and how parallel first-touch initialization plus Staff CLI diagnostics restore full memory bandwidth.',
      prerequisites: ['Section 5.1.1 (OpenMP static scheduling & thread affinity)'],
      terms: [
        'Non-Uniform Memory Access (NUMA)',
        'First-Touch Memory Policy',
        'QuickPath / Ultra Path Interconnect (QPI/UPI)',
        'Integrated Memory Controller (IMC)',
        'numastat / numactl',
        'Compute Express Link (CXL) Tiering',
      ],
      slides: [
        {
          id: 'numa-topology-basics',
          title: 'The Silent NUMA Killer: Dual-Socket Topology & Cross-Socket Bottlenecks',
          subtitle: 'Why a 400 GB/s dual-socket server drops to < 200 GB/s when pages live on Socket 0',
          tag: 'Internals · Hardware Topology',
          fragments: 2,
          takeaway:
            'Each CPU socket owns local DRAM channels via its Integrated Memory Controller (IMC); cross-socket reads traverse QPI/UPI/Infinity Fabric with ~2× latency and share a narrower interconnect.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <NumaDualSocketSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Local Access (Balanced 50/50)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Socket 0 cores read DRAM 0 (~200 GB/s) and Socket 1 cores read DRAM 1 (~200 GB/s) in parallel. Both
                      IMCs operate at full saturation → <strong>400 GB/s aggregate</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Remote Spill (100% on Node 0)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      All 32 cores on Socket 1 cross the QPI/UPI link (~80 GB/s) to compete with Socket 0 at IMC 0. IMC 1 sits
                      completely idle, capping total bandwidth below <strong>200 GB/s</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the physical traffic paths inside <code>NumaDualSocketSvg</code> above:
              </p>
              <ol>
                <li>
                  <strong>Local vs. Remote Paths:</strong> Socket 0 (Cores 0–31) connects directly to{' '}
                  <code>IMC 0 → Local DRAM 0</code> (~85 ns, ~200 GB/s). Socket 1 (Cores 32–63) connects directly to{' '}
                  <code>IMC 1 → Local DRAM 1</code> (~200 GB/s). Between the two sockets sits the narrow red{' '}
                  <code>QPI / UPI / Infinity Fabric</code> bridge (~150 ns, ~80 GB/s).
                </li>
                <li>
                  <strong>The Silent Collapse:</strong> Follow the red arrows from Socket 1 across the bridge to DRAM 0.
                  If 100% of an array’s physical memory pages reside on Node 0, Socket 1 cores flood the ~80 GB/s bridge
                  and fight Socket 0 cores at <code>IMC 0</code>—while <code>DRAM 1</code>’s 200 GB/s sits completely
                  idle! Note that even single-socket multi-chiplet AMD EPYC CPUs in <strong>NPS2/NPS4</strong> mode
                  expose multiple NUMA domains.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'NUMA (Non-Uniform Memory Access): An Overview',
              authors: 'Lameter, C.',
              venue: 'ACM Queue, 11(7), pp. 40–51',
              year: 2013,
            },
          ],
        },
        {
          id: 'linux-first-touch-fault',
          title: 'Kernel Internals: Linux First-Touch Page-Fault Allocation Policy',
          subtitle: 'Why malloc() allocates zero RAM and Thread 0 silently traps every physical page on Node 0',
          tag: 'Internals · OS Virtual Memory',
          fragments: 2,
          takeaway:
            'Linux backs virtual pages lazily on the first write fault on the NUMA node of the faulting CPU core; initializing arrays serially before a parallel loop pins 100% of pages to one socket.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Kernel Virtual Memory Trace: Serial memset() vs. Parallel First-Touch"
                columns={['Kernel Event', 'Page Table & Physical Frame State', 'Effect']}
                steps={[
                  {
                    label: '1. malloc(32 GiB)',
                    summary: 'Operating System (OS) adds a virtual vm_area_struct via mmap(MAP_ANONYMOUS). Zero physical DRAM frames allocated!',
                    status: 'normal',
                    state: {
                      'Virtual Mapping': '0x7f00_0000_0000 .. +32 GiB',
                      'Page Table Entries (PTEs)': 'Not present (0 physical frames)',
                      'Node 0 / Node 1 RAM': '0 GiB / 0 GiB',
                    },
                  },
                  {
                    label: '2. Serial Init (Thread 0)',
                    summary: 'Master thread on Socket 0 executes for (i=0; i<N; i++) A[i] = 0.0. Every 4 KiB page faults on Core 0!',
                    status: 'fault',
                    state: {
                      'Virtual Mapping': 'Faults 8,388,608 × 4 KiB pages',
                      'Page Table Entries (PTEs)': 'alloc_pages_vma() → numa_node_id() = 0',
                      'Node 0 / Node 1 RAM': '32.0 GiB / 0.0 GiB (TRAP!)',
                    },
                  },
                  {
                    label: '3. Parallel Compute (64 Threads)',
                    summary: 'Threads 32..63 on Socket 1 access A[N/2..N). PTEs already exist pointing to Node 0 → 100% remote traffic!',
                    status: 'fault',
                    state: {
                      'Socket 1 Accesses': 'Cross QPI/UPI on every LLC miss',
                      'Page Table Entries (PTEs)': 'Pinned permanently on Node 0',
                      'Node 0 / Node 1 RAM': '32.0 GiB / 0.0 GiB (2× slower)',
                    },
                  },
                  {
                    label: '4. Parallel First-Touch Fix',
                    summary: 'Touch A[i] = 0.0 inside #pragma omp parallel for schedule(static) with pinned threads matching compute.',
                    status: 'ok',
                    state: {
                      'Socket 0 Faults': 'First 16 GiB → Node 0 DRAM',
                      'Socket 1 Faults': 'Second 16 GiB → Node 1 DRAM',
                      'Node 0 / Node 1 RAM': '16.0 GiB / 16.0 GiB (Full BW!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="invariant" title="Matching Schedule + Thread Pinning">
                    Parallel first-touch only works if (1) the init loop uses the <strong>same schedule</strong> (e.g.,{' '}
                    <code>static</code>) as the compute loop, and (2) OS thread migration is prevented with{' '}
                    <code>OMP_PROC_BIND=true</code> (or <code>close</code>/<code>spread</code>) and <code>OMP_PLACES=cores</code>.
                  </Callout>
                </Fragment>
                <Fragment index={2}>
                  <Callout kind="pitfall" title="Subtle Trap: C++ std::vector Zero-Init & Read-Faults">
                    Calling <code>std::vector&lt;double&gt; v(N)</code> runs a <em>serial</em> zero-fill constructor on Thread 0!
                    Conversely, reading an uninitialized anonymous page maps to a single shared read-only kernel zero-page until
                    the first <strong>write</strong> fault allocates a real NUMA frame.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                What about <code>calloc()</code>? On Linux glibc, large <code>calloc()</code> calls (&gt; <code>MMAP_THRESHOLD</code>,
                typically 128 KiB+) use <code>mmap(MAP_ANONYMOUS)</code>, which returns kernel-zeroed pages lazily on first write!
                Smaller allocations recycled from the heap arena (<code>brk</code> / <code>tcache</code>) may <em>already</em> be
                backed by physical frames from whichever thread freed them earlier—another hidden source of Node 0 skew in
                long-lived services.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: NUMA Memory Policy (MPOL_DEFAULT / First-Touch)',
              authors: 'The Linux Kernel Developers',
              venue: 'docs.kernel.org/admin-guide/mm/numa_memory_policy.html',
              year: 2024,
            },
          ],
        },
        {
          id: 'first-touch-code-and-bandwidth',
          title: 'Worked Code & Bandwidth Sizing: Serial vs. Parallel First-Touch',
          subtitle: 'Measuring STREAM Triad bandwidth across local, interleaved, and cross-socket pinning',
          tag: 'Mechanism & Measurement · Section 5.1.2',
          fragments: 1,
          takeaway:
            'Parallel first-touch doubles dual-socket STREAM bandwidth compared to serial initialization; numactl --interleave=all is a clean fallback (~65–75% peak) for irregular access patterns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Fixing NUMA First-Touch in C / OpenMP (malloc + Parallel Touch)"
                filename="numa_first_touch.c"
                language="c"
                code={`#include <stdlib.h>
#include <omp.h>

void stream_triad_numa_safe(size_t n, double scalar) {
    // 1. Virtual reservation ONLY (malloc, NOT std::vector fill or serial memset!)
    double *a = (double *)aligned_alloc(64, n * sizeof(double));
    double *b = (double *)aligned_alloc(64, n * sizeof(double));
    double *c = (double *)aligned_alloc(64, n * sizeof(double));

    // 2. Parallel First-Touch: matches compute schedule(static) & pinned threads
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < n; i++) {
        a[i] = 0.0;
        b[i] = 1.0;
        c[i] = 2.0;
    }

    // 3. Compute kernel hits 100% local DRAM on every NUMA socket
    #pragma omp parallel for schedule(static)
    for (size_t i = 0; i < n; i++) {
        a[i] = b[i] + scalar * c[i];
    }
}`}
                steps={[
                  {
                    title: 'Reserve virtual addresses without touching pages',
                    lines: [6, 7, 8],
                    tag: 'Virtual Only',
                    explanation:
                      'aligned_alloc reserves virtual address space without writing memory. Zero physical pages are mapped to any NUMA node yet.',
                  },
                  {
                    title: 'Parallel first-touch with identical schedule',
                    lines: [11, 12, 13, 14, 15, 16],
                    tag: 'First-Touch',
                    explanation:
                      'With OMP_PROC_BIND=close OMP_PLACES=cores, indices [0, n/2) fault on Socket 0 cores (pinned to Node 0 DRAM) and [n/2, n) fault on Socket 1 cores (pinned to Node 1 DRAM).',
                  },
                  {
                    title: 'Compute loop stays local on both sockets',
                    lines: [19, 20, 21, 22],
                    tag: '2× Bandwidth',
                    explanation:
                      'Because schedule(static) gives each thread the exact same index range [start, end), every LLC miss resolves in the thread’s local IMC with zero QPI/UPI stalls.',
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Representative Dual-Socket 64-Core STREAM Triad Bandwidth (2 × 200 GB/s DRAM, 80 GB/s UPI)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Serial Init (100% Node 0)',
                      sublabel: 'Socket 1 chokes on UPI + contends at IMC 0',
                      value: 145,
                      displayValue: '~145 GB/s (38%)',
                      tone: 'danger',
                    },
                    {
                      label: 'numactl --interleave=all',
                      sublabel: 'Round-robin 4 KiB pages (50% remote traffic)',
                      value: 255,
                      displayValue: '~255 GB/s (67%)',
                      tone: 'warn',
                    },
                    {
                      label: 'Parallel First-Touch + Pinned',
                      sublabel: '100% local IMC accesses on Socket 0 & Socket 1',
                      value: 380,
                      displayValue: '~380 GB/s (100%)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="When access patterns are random (e.g., pointer-chasing graphs) so static alignment is impossible, numactl --interleave=all prevents 1-IMC hot-spotting and reliably recovers ~65–70% of dual-socket bandwidth."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps of <code>numa_first_touch.c</code> and the 3 bars of the STREAM Triad chart below
                it:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Lines 6–8):</strong> <code>aligned_alloc</code> reserves virtual addresses without
                  faulting physical RAM pages onto any NUMA node.
                </li>
                <li>
                  <strong>Step 2 (Lines 11–16):</strong> Running the initialization loop with the <em>exact same</em>{' '}
                  <code>#pragma omp parallel for schedule(static)</code> and pinned threads faults the first half of
                  each array onto Node 0 DRAM and the second half onto Node 1 DRAM.
                </li>
                <li>
                  <strong>Reading the 3 Bandwidth Bars:</strong> Serial init traps all pages on Node 0 (~145 GB/s);{' '}
                  <code>numactl --interleave=all</code> spreads 4 KiB pages round-robin (50% local, 50% remote → ~255 GB/s,
                  an instant zero-recompile win for legacy binaries or random-access graphs); parallel first-touch reaches
                  full ~380 GB/s!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'staff-numa-sota-and-cli',
          title: '2024–2026 SOTA & Staff Playbook: CXL Tiered Memory & CLI Diagnostics',
          subtitle: 'Debugging page placement with numastat/perf, Transparent Huge Pages (THP), and CPU-less CXL nodes',
          tag: 'SOTA & Staff App · Section 5.1.2',
          fragments: 2,
          takeaway:
            'In 2024–2026 servers, Compute Express Link (CXL) memory expanders appear as CPU-less NUMA nodes; inspect placement with numastat -p, lock OpenMP affinity with OMP_PROC_BIND, and watch THP false-node pinning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Staff Engineer NUMA Diagnostic & Pinning Commands"
                filename="numa_playbook.sh"
                language="bash"
                code={`# 1. Inspect socket topology, distances, and CPU-less CXL NUMA nodes
numactl -H

# 2. Check live per-node resident pages (MiB) of a running solver PID
numastat -p $(pgrep -n solver_bin)

# 3. Measure cross-socket node misses & kernel NUMA page migrations
perf stat -e LLC-load-misses,node-load-misses ./solver_bin
grep numa_migrations /proc/$(pgrep -n solver_bin)/sched

# 4. Production OpenMP affinity + first-touch launch
OMP_NUM_THREADS=64 OMP_PLACES=cores OMP_PROC_BIND=close ./solver_bin

# 5. Fallback for serial-init binaries / irregular random graphs
numactl --interleave=all ./legacy_analytics_bin`}
                steps={[
                  {
                    title: 'Map NUMA distances & spot CPU-less CXL tiers',
                    lines: [2],
                    tag: 'Discovery',
                    explanation:
                      'numactl -H prints node distances (e.g., 10 local, 21 cross-socket, 32+ CXL expander) and flags CPU-less nodes with "node X cpus:" empty.',
                  },
                  {
                    title: 'Catch silent Socket-0 pinning in 1 second',
                    lines: [5],
                    tag: 'Smoking Gun',
                    explanation:
                      'If numastat -p shows 64,000 MiB on Node 0 and 12 MiB on Node 1 during a 64-core run, a serial initializer or allocator arena pinned the working set on Node 0.',
                  },
                  {
                    title: 'Pin OpenMP threads with OMP_PLACES & OMP_PROC_BIND',
                    lines: [12],
                    tag: 'Prevention',
                    explanation:
                      'OMP_PROC_BIND=close fills Socket 0 cores before Socket 1 (best when threads < cores/socket); spread distributes evenly across sockets (best for memory-bandwidth kernels using all sockets).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="research" title="2024–2026 SOTA: CXL Tiered NUMA & Auto-Tiering">
                    Modern servers attach <strong>Compute Express Link (CXL)</strong> Type-3 memory expanders as{' '}
                    <em>CPU-less NUMA nodes</em> (~170–250 ns latency). Linux 6.x memory tiering (<code>numa_balancing=2</code>)
                    demotes cold pages to CXL and promotes hot pages to local DDR5 via page-fault hint scans, while keeping
                    first-touch on local DRAM for active compute threads.
                  </Callout>
                </Fragment>
                <Fragment index={2}>
                  <Callout kind="pitfall" title="Transparent Huge Pages (THP) 2 MiB NUMA Amplification">
                    With 2 MiB <strong>Transparent Huge Pages (THP)</strong> enabled, touching just <em>one byte</em> on Thread 0
                    pins an entire 2 MiB contiguous chunk (512 × 4 KiB pages) on Node 0—amplifying cross-socket skew when
                    multiple threads share small slices of one slab!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 5 CLI commands in <code>numa_playbook.sh</code> as a live triage checklist:
              </p>
              <ol>
                <li>
                  <strong><code>numactl -H</code>:</strong> Lists sockets, CPU-less CXL memory nodes, and cross-node
                  distance penalties (<code>10</code> local vs. <code>21</code> cross-socket vs. <code>32+</code> CXL).
                </li>
                <li>
                  <strong><code>numastat -p &lt;pid&gt;</code>:</strong> Immediately exposes silent Node-0 pinning if
                  one column holds ~100% of resident MiB.
                </li>
                <li>
                  <strong><code>OMP_PROC_BIND=spread</code> vs. <code>close</code>:</strong> When running 16 threads on a
                  64-core dual-socket host for a memory-bandwidth kernel, <code>spread</code> puts 8 threads on Socket 0
                  and 8 on Socket 1—unlocking <strong>both</strong> sockets’ DRAM controllers (2× memory bandwidth!)
                  instead of packing all 16 threads onto Socket 0!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-numa-first-touch',
          title: 'Diagnostic Check: Debugging a 2× Bandwidth Collapse on a 2-Socket Server',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'When 64-thread bandwidth stalls at the 32-thread single-socket ceiling and numastat shows 99% pages on Node 0, serial initialization pinned all pages via Linux first-touch.',
          visual: (
            <CheckQuestion
              scenario="A 2-socket, 64-core server (32 cores and 200 GB/s DRAM per socket) runs a memory-bound stencil solver. Scaling from 1 to 32 threads reaches 185 GB/s, but scaling to 64 threads drops throughput to 148 GB/s. Running numastat -p <pid> reports 48,120 MiB on Node 0 and 18 MiB on Node 1."
              prompt="What is the root cause of the 64-thread collapse, and which change restores full ~380 GB/s dual-socket bandwidth?"
              options={[
                {
                  id: 'a',
                  label: 'OpenMP false sharing on the loop counter; fix by switching from static to dynamic,1',
                  detail: 'Loop counters are thread-private; dynamic,1 adds queue contention without moving DRAM pages.',
                },
                {
                  id: 'b',
                  label: 'Serial initialization pinned all pages on Node 0 via Linux first-touch; fix by initializing arrays in a parallel loop matching the compute schedule with OMP_PROC_BIND=close',
                  detail: 'Parallel first-touch places half the pages on Node 0 and half on Node 1, eliminating QPI/UPI saturation.',
                },
                {
                  id: 'c',
                  label: 'malloc() allocated memory exclusively in L3 cache; fix by replacing malloc() with calloc()',
                  detail: 'malloc() reserves virtual space only, and calloc() still faults on whichever thread touches pages first.',
                },
                {
                  id: 'd',
                  label: 'Socket 1 DRAM is slower than Socket 0 DRAM by hardware design; fix by disabling Socket 1',
                  detail: 'Both sockets have symmetric 200 GB/s local IMCs; Node 1 simply held 0% of the array pages.',
                },
              ]}
              correctId="b"
              explanation="numastat -p proves 99.96% of physical memory resides on Node 0. Because the grid was initialized serially on Thread 0 (on Socket 0), Linux first-touch mapped every 4 KiB page to Node 0 DRAM. At 64 threads, Socket 1’s 32 cores saturated the cross-socket UPI link and contended with Socket 0 at IMC 0. Initializing the arrays in a parallel loop with matching schedule(static) and pinned threads (OMP_PROC_BIND) splits pages 50/50 across Node 0 and Node 1."
            />
          ),
          notes: (
            <>
              <p>
                Connect the two smoking-gun numbers in the scenario:
              </p>
              <ol>
                <li>
                  <strong>Symptom 1 (185 GB/s at 32 threads → 148 GB/s at 64 threads):</strong> Scaling beyond 1 socket
                  actually <em>dropped</em> aggregate bandwidth below a single socket’s 200 GB/s!
                </li>
                <li>
                  <strong>Symptom 2 (<code>numastat -p</code> = 48,120 MiB Node 0, 18 MiB Node 1):</strong> Thread 0
                  initialized the grid serially, pinning 99.96% of 4 KiB pages on Node 0 via Linux first-touch.
                  Parallelizing initialization with matching <code>schedule(static)</code> and pinned threads splits
                  pages 50/50 across both IMCs, restoring ~380 GB/s.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
