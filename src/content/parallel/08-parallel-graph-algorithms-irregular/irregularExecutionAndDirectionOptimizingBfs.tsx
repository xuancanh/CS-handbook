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

function CsrIrregularLocalitySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of dense regular stencil unit-stride memory access versus CSR irregular indirect gathers and power-law hub degree skew"
    >
      {/* Left: Regular Stencil */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Regular Dense Array / Stencil (Ch. 5)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Unit-stride contiguous loads, predictable HWPF, balanced static tiles
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`reg-${i}`}>
          <rect x={32 + i * 58} y="66" width="52" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={58 + i * 58} y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            A[i+{i}]
          </text>
        </g>
      ))}
      <rect x="32" y="112" width="348" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 Cache Line = 8 contiguous doubles → 100% spatial use
      </text>
      <text x="206" y="147" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        8-wide AVX2 / NEON loads + constant work per loop iteration
      </text>
      <text x="206" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1 Hit Rate &gt; 98% · Zero atomic CAS contention
      </text>

      {/* Right: CSR Graph */}
      <rect x="420" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. CSR Adjacency Graph (Data-Driven &amp; Irregular)
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Double indirection visited[col_idx[e]] + power-law degree skew
      </text>

      <rect x="436" y="64" width="160" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="516" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        col_idx: [4019, 12, 88921, 519]
      </text>

      {/* Random scatter lines */}
      <line x1="464" y1="90" x2="472" y2="128" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="498" y1="90" x2="646" y2="128" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="538" y1="90" x2="736" y2="128" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="572" y1="90" x2="554" y2="128" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />

      {[460, 540, 626, 712].map((x, idx) => (
        <g key={`sc-${idx}`}>
          <rect x={x} y="128" width="70" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x={x + 35} y="145" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            vis[{['12', '519', '4019', '88k'][idx]}]
          </text>
        </g>
      ))}
      <text x="614" y="177" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4 different 64B cache lines → 4× DRAM misses + CAS!
      </text>
      <text x="614" y="195" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Power-law hub: 1% vertices hold 50%+ edges → static loop stalls
      </text>
    </svg>
  );
}

function PushVsPullBfsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Push top-down BFS checking all outgoing frontier edges with atomic CAS versus Pull bottom-up BFS checking incoming edges of unvisited vertices with early exit and zero atomics"
    >
      {/* Left: Push */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Push (Top-Down) — Sparse Frontiers
      </text>
      <text x="28" y="48" fontSize="9" fill="var(--text-muted)">
        Active u ∈ F pushes to all out-neighbors v; requires atomic CAS!
      </text>
      <circle cx="88" cy="108" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="88" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u ∈ F
      </text>
      {[68, 108, 148].map((y, i) => (
        <g key={`push-v-${i}`}>
          <line x1="106" y1="108" x2="210" y2={y} stroke="var(--warn)" strokeWidth="1.5" />
          <circle cx="228" cy={y} r="13" fill={i === 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={i === 1 ? 'var(--danger)' : 'var(--border-strong)'} />
          <text x="228" y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            v{i}
          </text>
        </g>
      ))}
      <text x="318" y="112" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CAS race on v1!
      </text>
      <text x="206" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Checks ALL m_f edges; fast when n_f ≪ V
      </text>

      {/* Right: Pull */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Pull (Bottom-Up) — Dense Mid-Levels
      </text>
      <text x="436" y="48" fontSize="9" fill="var(--text-muted)">
        Unvisited v ∈ U checks in-neighbors; breaks on FIRST u ∈ F (0 atomics!)
      </text>
      <circle cx="716" cy="108" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="716" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v ∈ U
      </text>
      {[68, 108, 148].map((y, i) => (
        <g key={`pull-u-${i}`}>
          <line
            x1="566"
            y1={y}
            x2="698"
            y2="108"
            stroke={i === 0 ? 'var(--ok)' : 'var(--border)'}
            strokeWidth={i === 0 ? 2 : 1.1}
            strokeDasharray={i > 0 ? '3 3' : undefined}
          />
          <circle cx="548" cy={y} r="13" fill={i === 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={i === 0 ? 'var(--accent)' : 'var(--border)'} />
          <text x="548" y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            u{i}
          </text>
        </g>
      ))}
      <text x="478" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        u0 ∈ F → BREAK!
      </text>
      <text x="478" y="112" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        u1, u2 skipped!
      </text>
      <text x="614" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Owner-computes parent[v] → 0 CAS atomics!
      </text>
    </svg>
  );
}

export const irregularExecutionAndDirectionOptimizingBfsTopic: Topic = {
  id: 'irregular-execution-and-direction-optimizing-bfs',
  number: '7.1',
  title: 'Irregular Graph Execution, Push–Pull Frontiers & Direction-Optimizing BFS',
  summary:
    'Understand why Compressed Sparse Row (CSR) graphs break SIMD vectorization, L1 spatial locality, and static loops; quantify power-law hub skew and atomic CAS contention on visited bitmaps; derive Push vs. Pull frontier complexity; and master Beamer Direction-Optimizing BFS (α/β thresholds) plus Ligra and GraphIt.',
  status: 'ready',
  sections: [
    {
      id: 'why-csr-breaks-simd-locality-and-static-balance',
      number: '7.1.1',
      title: 'Why CSR Graphs Break SIMD, Spatial Locality & Static Loop Balance',
      depth: 'concept',
      summary:
        'Contrast regular stencil arrays against CSR adjacency graphs: non-unit-stride gathers, LLC miss spikes on visited[], power-law hub straggler threads, and atomic Compare-And-Swap (CAS) cache-line contention.',
      prerequisites: [
        'Chapter 1 (parallel-04-threads-simd): Cache lines, SIMD vector lanes & MESI false sharing',
        'Chapter 5 (parallel-05-openmp-stencils): CSR Sparse Matrix representation & Merge-Based load balance',
      ],
      terms: [
        'Data-Driven Irregular Parallelism',
        'Power-Law Degree Skew',
        'Atomic CAS Contention (visited[] Bitmap)',
        'Last-Level Cache (LLC) Miss Spike',
      ],
      slides: [
        {
          id: 'csr-5-vertex-onramp',
          title: 'First-Principles On-Ramp: How CSR Stores Graphs & Why Accesses Scatter',
          subtitle: 'Hand-tracing a 5-vertex Compressed Sparse Row (CSR) graph before analyzing SIMD, cache, and contention cliffs',
          tag: 'Concept · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'Compressed Sparse Row (CSR) packs all adjacency lists end-to-end into col_idx[] indexed by row_ptr[]—saving memory, but forcing irregular indirect hops visited[col_idx[e]].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Plain-English Irregular Graph Vocabulary
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Compressed Sparse Row (CSR):</strong> Stores variable-length neighbor lists cleanly using two
                      flat arrays: <code>row_ptr[0..V]</code> (where vertex <MathFormula tex="u" />’s slice begins) and{' '}
                      <code>col_idx[0..E−1]</code> (its neighbor vertex IDs).
                    </li>
                    <li>
                      <strong>Frontier (<MathFormula tex="F" />):</strong> The subset of active vertices discovered at the
                      current BFS hop.
                    </li>
                    <li>
                      <strong>Power-Law Skew:</strong> Real social/web graphs have millions of degree-4 nodes and a few
                      celebrity <em>hubs</em> with 1,000,000+ edges.
                    </li>
                  </ul>
                </div>
                <StateTrace
                  title="5-Vertex Directed Graph in CSR (V = 5, E = 8 Edges)"
                  columns={['Vertex / Array', 'CSR Storage & Neighbor Slice', 'Memory Behavior']}
                  steps={[
                    {
                      label: 'Adjacency Lists',
                      summary: 'V0→{1,3}, V1→{4}, V2→{0,3}, V3→{2}, V4→{1,3}. Edge count varies (1 to 2 here; 1 to 10⁶ in web graphs).',
                      state: {
                        'row_ptr[0..5]': '[0, 2, 3, 5, 6, 8]',
                        'col_idx[0..7]': '[1, 3, | 4, | 0, 3, | 2, | 1, 3]',
                      },
                    },
                    {
                      label: 'Scan V0’s Slice',
                      summary: 'Thread reads row_ptr[0]=0 .. row_ptr[1]=2, then inspects col_idx[0]=1 and col_idx[1]=3.',
                      state: {
                        'col_idx Read': 'Sequential (good): reads 1, then 3',
                        'visited[] Probe': 'visited[1], then visited[3] (random jumps in large graphs!)',
                      },
                    },
                    {
                      label: 'Scale to V = 100M',
                      status: 'fault',
                      summary: 'Neighbors [4019, 12, 88921, 519] jump across 4 unrelated 64-byte cache lines in DRAM!',
                      state: {
                        'col_idx[] Read': 'Streaming (high spatial locality)',
                        'visited[col_idx[e]]': 'Random DRAM misses + potential hub CAS storms!',
                      },
                    },
                  ]}
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Data-Driven vs. Topology-Driven</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Chapter 5’s stencils, every array index <code>A[y][x+1]</code> was known at compile time. In
                      graphs, which vertex wakes up next depends on runtime input data inside <code>col_idx[]</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Double Indirection Penalty
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Accessing <code>visited[col_idx[e]]</code> requires two dependent memory loads: fetch{' '}
                      <code>v = col_idx[e]</code>, wait, then fetch <code>visited[v]</code>—defeating hardware stream
                      prefetchers!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 5-vertex CSR <code>StateTrace</code> on the right step by step:
              </p>
              <ol>
                <li>
                  <strong>Reading <code>row_ptr</code> and <code>col_idx</code>:</strong> Vertex <code>V0</code>’s
                  neighbors live in <code>col_idx[row_ptr[0] .. row_ptr[1]) = col_idx[0..2)</code>, which holds{' '}
                  <code>[1, 3]</code>. Vertex <code>V2</code>’s neighbors live in <code>col_idx[3..5) = [0, 3]</code>.
                </li>
                <li>
                  <strong>Where locality breaks:</strong> Reading <code>col_idx[]</code> itself is contiguous and
                  cache-friendly. The bottleneck hits immediately on the <em>next</em> step: probing{' '}
                  <code>visited[col_idx[e]]</code>! When <MathFormula tex="V = 10^8" />, adjacent entries in{' '}
                  <code>col_idx</code> point to completely distant memory locations, pulling entire 64-byte cache lines
                  for a single 4-byte or 1-bit lookup.
                </li>
              </ol>
            </>
          ),
          terms: ['Data-Driven Irregular Parallelism'],
        },
        {
          id: 'csr-breaks-simd-and-l1',
          title: 'Why CSR Adjacency Graphs Break SIMD, Spatial Locality & Static Loops',
          subtitle: 'Moving from predictable affine array indices to pointer-chasing irregular frontiers',
          tag: 'Concept · Irregular Execution',
          fragments: 2,
          takeaway:
            'CSR graph traversals defeat SIMD vectorization via indirect gather/scatter, thrash L1/LLC via random visited[col_idx[e]] lookups, and break static OpenMP for-loops under power-law degree skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CsrIrregularLocalitySvg />
              <div className="lab-grid-3">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--warn)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--warn)' }}>
                      1. Broken SIMD Lanes
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Neighbors <code>col_idx[e]</code> are unsorted random integers; AVX2 <code>vpgatherdd</code>{' '}
                      still issues 8 separate scalar cache lookups and stalls on mask conflicts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--danger)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--danger)' }}>
                      2. Destroyed L1 Spatial Locality
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Every edge reads 1 bit or 4 bytes in <code>visited[v]</code> / <code>dist[v]</code>, pulling a
                      whole 64-byte cache line from DRAM with only 1.5%–6% spatial utilization!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
                      3. Static Loop Skew
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      In scale-free web/social graphs (<MathFormula tex="\deg \propto k^{-\gamma}" />), a hub with{' '}
                      <MathFormula tex="10^6" /> edges traps one thread while peers finish degree-4 vertices and idle.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>CsrIrregularLocalitySvg</code> above to see why graph engines invert the
                hardware assumptions of Chapters 1 and 5:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Regular Stencil):</strong> Loads contiguous slices <code>A[i+0..i+5]</code>, using
                  100% of every 64-byte cache line and letting 8-wide AVX2 / NEON instructions and hardware prefetchers
                  hit &gt; 98% L1 cache rates.
                </li>
                <li>
                  <strong>Panel B (CSR Graph):</strong> Reading <code>col_idx = [4019, 12, 88921, 519]</code> triggers 4
                  scattered probes into <code>visited[]</code> across 4 different 64B cache lines (dashed red arrows)—only
                  1.5%–6% of each fetched line is used! Meanwhile, power-law hubs trap static loop threads while peer
                  cores sit idle.
                </li>
              </ul>
              <p>
                In a 100M-vertex CSR graph, random <code>dist[col_idx[e]]</code> probes miss L1, L2, and often LLC—turning
                compute into <strong>latency-bound DRAM Memory-Level Parallelism (MLP)</strong> limited by how many
                outstanding cache misses each core’s Line Fill Buffers (LFBs) can track!
              </p>
            </>
          ),
          terms: ['Data-Driven Irregular Parallelism', 'Power-Law Degree Skew', 'Last-Level Cache (LLC) Miss Spike'],
          references: [
            {
              label: 'A Quantitative Study of Irregular Graph Algorithms on Multicore Architectures',
              authors: 'Beamer, S., Asanović, K., & Patterson, D.',
              venue: 'IEEE International Symposium on Workload Characterization (IISWC)',
              year: 2015,
            },
          ],
        },
        {
          id: 'power-law-cas-contention-and-bitmaps',
          title: 'Power-Law Hub Contention & Atomic CAS Storms on visited[]',
          subtitle: 'Why naive atomic Compare-And-Swap on visited[] saturates coherence interconnects around hub vertices',
          tag: 'Internals & Trade-Offs · Atomic Contention',
          fragments: 0,
          takeaway:
            'When thousands of threads concurrently CAS the same hub’s 64-byte visited[] cache line, MESI RFO bouncing explodes; Test-and-Test-and-Set (TTAS) plus 64-bit bitmaps cut atomic traffic by orders of magnitude.',
          visual: (
            <MetricChart
              title="64-Thread BFS Hub Contention: Cycles per Edge Update on Popular Hub Vertex"
              defaultScale="log"
              items={[
                { label: 'Uncontended L1 Hit (no CAS)', value: 4, displayValue: '4 cyc', tone: 'ok' },
                { label: 'TTAS Read-Check Hit (already visited)', value: 9, displayValue: '9 cyc (shared S-state)', tone: 'ok' },
                { label: 'Uncontended Atomic CAS (local socket)', value: 28, displayValue: '28 cyc', tone: 'accent' },
                { label: 'Contended Cross-Socket CAS (64 threads)', value: 840, displayValue: '~840 cyc (MESI RFO storm)', tone: 'danger' },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In Top-Down Push BFS, multiple frontier vertices frequently share a popular neighbor{' '}
                <MathFormula tex="v_{\text{hub}}" />. If every thread blindly executes{' '}
                <code>__sync_bool_compare_and_swap(&amp;parent[v], -1, u)</code>:
              </p>
              <ol>
                <li>
                  Even though <code>v</code> was already visited on the first edge, <strong>every subsequent thread’s CAS
                  forces an exclusive Read-For-Ownership (RFO)</strong> cache-line invalidation across sockets!
                </li>
                <li>
                  <strong>Fix 1 — Test-and-Test-and-Set (TTAS):</strong> Guard every CAS with a non-atomic read:{' '}
                  <code>if (parent[v] == -1 &amp;&amp; CAS(&amp;parent[v], -1, u))</code>. Once <code>parent[v] != -1</code>,
                  all cores hold the cache line in shared <code>S</code>-state with zero RFOs!
                </li>
                <li>
                  <strong>Fix 2 — 64-bit Bitmap Packing:</strong> Pack 64 vertices per <code>uint64_t</code> word (512
                  vertices per 64B cache line). A 100M-vertex bitmap shrinks from 400 MiB to <strong>12.5 MiB</strong>,
                  fitting cleanly inside a modern server CPU’s Last-Level Cache (LLC)!
                </li>
              </ol>
              <Callout kind="pitfall" title="False Sharing on Adjacent Bitmap Words">
                Even with TTAS, if two adjacent unvisited vertices share the same <code>uint64_t</code> word,{' '}
                <code>__sync_fetch_and_or</code> atomics serialize on that 64-bit word. Bitmap updates still shine once
                most vertices are visited—and Bottom-Up Pull eliminates atomics altogether!
              </Callout>
            </>
          ),
          terms: ['Atomic CAS Contention (visited[] Bitmap)', 'Last-Level Cache (LLC) Miss Spike'],
          references: [
            {
              label: 'Direction-Optimizing Breadth-First Search',
              authors: 'Beamer, S., Asanović, K., & Patterson, D.',
              venue: 'ACM/IEEE Supercomputing (SC)',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-csr-irregular-bottlenecks',
          title: 'Diagnostic Check: CSR Memory & Contention Bottlenecks',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Guard every visited[] atomic CAS with a plain read (TTAS) and pack visited flags into an LLC-resident bitmap to eliminate RFO storms and DRAM misses.',
          visual: (
            <CheckQuestion
              scenario="A 64-thread OpenMP BFS uses an int64_t visited[V] array (800 MiB for V = 100M) and unconditionally calls __atomic_compare_exchange_n(&visited[v], &expected, 1, ...) on every outgoing edge."
              prompt="Which pair of fixes directly eliminates both the cross-socket RFO storm and the LLC capacity miss spike?"
              options={[
                {
                  id: 'a',
                  label: 'Pad visited[v] to 64 bytes per vertex and use static OpenMP scheduling',
                  detail: 'Separating vertices onto distinct cache lines shrinks the working set.',
                },
                {
                  id: 'b',
                  label: 'Add a non-atomic read guard (TTAS) before CAS and compress visited[] into a 1-bit-per-vertex bitmap (12.5 MiB)',
                  detail: 'Plain reads stay in Shared MESI state and a 12.5 MiB bitmap fits inside server LLC.',
                },
                {
                  id: 'c',
                  label: 'Replace CAS with a single global pthread_mutex_t protecting visited[]',
                  detail: 'Mutexes serialize cache misses cleanly.',
                },
                {
                  id: 'd',
                  label: 'Convert CSR to a dense V × V matrix so AVX-512 vectorizes the accesses',
                  detail: 'A 100M × 100M dense matrix fits inside L1 cache.',
                },
              ]}
              correctId="b"
              explanation="An 800 MiB visited[] array spills out of LLC, triggering DRAM latency stalls on nearly every random col_idx[e] lookup; packing 1 bit per vertex shrinks it 64× to 12.5 MiB (LLC-resident!). Meanwhile, guarding CAS with `if (!test_bit(v))` (Test-and-Test-and-Set) lets cores hit Shared S-state on already-visited hubs instead of issuing exclusive RFO invalidations."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the numbers behind both fixes:
              </p>
              <ol>
                <li>
                  <strong>Size shrink (<MathFormula tex="64\times" />):</strong> An 800 MiB <code>int64_t</code> array
                  exceeds server L3/LLC (~100–300 MiB), forcing DRAM misses on almost every lookup. Packing 1 bit per
                  vertex shrinks it to <MathFormula tex="100\text{M} / 8 = 12.5\text{ MiB}" />, fitting 512 vertices per
                  64B cache line inside LLC!
                </li>
                <li>
                  <strong>Contention fix (TTAS):</strong> Checking <code>if (!test_bit(v))</code> with a plain read
                  first keeps already-visited hub lines in Shared <code>S</code>-state across all 64 cores instead of
                  firing 840-cycle cross-socket RFO invalidations.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'push-pull-beamer-and-ligra-graphit',
      number: '7.1.2',
      title: 'Push vs. Pull Frontiers, Beamer Direction-Optimizing BFS & Ligra/GraphIt',
      depth: 'mechanism',
      summary:
        'Derive Push vs. Pull frontier work complexity, establish Beamer’s α and β switching heuristics, and connect to declarative sparse/dense edgeMap execution in Ligra and GraphIt.',
      prerequisites: ['Section 7.1.1 (CSR Locality, Skew & TTAS Bitmap Guards)'],
      terms: [
        'Push (Top-Down) vs. Pull (Bottom-Up)',
        'Beamer Direction-Optimizing BFS (α, β)',
        'Ligra / GraphIt (vertexSubset & edgeMap)',
      ],
      slides: [
        {
          id: 'push-vs-pull-complexity',
          title: 'Push (Top-Down) vs. Pull (Bottom-Up) Frontier Complexity',
          subtitle: 'Why reversing edge direction at mid-diameter levels eliminates 90% of work and 100% of atomics',
          tag: 'Mechanism · Frontier Traversal',
          fragments: 1,
          takeaway:
            'Push checks Σ_{u∈F} deg(u) edges with atomic CAS; Pull checks incoming edges of unvisited U, exiting on the FIRST neighbor in F with zero atomics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PushVsPullBfsSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--accent)' }}>
                  <span className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--accent)' }}>
                    Small-World Diameter Trap:{' '}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In a 1M-vertex social graph, BFS Levels 3 and 4 touch <MathFormula tex="85\%+" /> of all edges!
                    Top-Down Push scans every edge between already-visited hubs redundantly; Bottom-Up Pull only
                    probes the small shrinking set of <em>unvisited</em> vertices <MathFormula tex="U" /> and stops at
                    the first hit.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>PushVsPullBfsSvg</code> above side by side:
              </p>
              <ul>
                <li>
                  <strong>Panel A — Top-Down (Push):</strong> Active frontier vertex <MathFormula tex="u \in F" /> pushes
                  to all outgoing neighbors <code>v0, v1, v2</code>—requiring an atomic <code>CAS</code> on{' '}
                  <code>parent[v1]</code> in case another frontier node pushes to <code>v1</code> simultaneously. Push
                  scans <MathFormula tex="W_{\text{push}} = \sum_{u \in F_t} \deg^+(u) = m_f" /> edges, ideal when{' '}
                  <MathFormula tex="|F_t| \ll V" />.
                </li>
                <li>
                  <strong>Panel B — Bottom-Up (Pull):</strong> Flip the arrows! Each <em>unvisited</em> vertex{' '}
                  <MathFormula tex="v \in U" /> checks its incoming edges <code>u0, u1, u2</code>. The instant it sees{' '}
                  <code>u0 ∈ F</code>, it sets its own <code>parent[v] = u0</code> (zero CAS atomics!) and{' '}
                  <strong>breaks immediately</strong>—skipping <code>u1, u2</code> completely! When 50% of vertices are
                  in <MathFormula tex="F" />, expected probes per unvisited vertex drop to ~2!
                </li>
              </ul>
            </>
          ),
          terms: ['Push (Top-Down) vs. Pull (Bottom-Up)'],
          references: [
            {
              label: 'Direction-Optimizing Breadth-First Search',
              authors: 'Beamer, S., Asanović, K., & Patterson, D.',
              venue: 'ACM/IEEE Supercomputing (SC)',
              year: 2012,
            },
          ],
        },
        {
          id: 'beamer-alpha-beta-derivation',
          title: 'Beamer Direction-Optimizing BFS: Exact α and β Switching Thresholds',
          subtitle: 'Hysteresis switching criteria between Top-Down Push and Bottom-Up Pull',
          tag: 'Formal Theory · Crossover Bounds',
          fragments: 0,
          takeaway:
            'Beamer switches Push → Pull when frontier edges m_f exceed m_u / α (default α = 14) and returns Pull → Push when frontier vertices n_f drop below V / β (default β = 24).',
          visual: (
            <Derivation
              title="Beamer (2012) Direction-Optimizing BFS Crossover Rules"
              steps={[
                {
                  label: '1. Frontier & Unvisited Edge Counters',
                  tex: 'n_f = |F_t|, \\quad m_f = \\sum_{u \\in F_t} \\deg(u), \\quad m_u = \\sum_{v \\in U_t} \\deg(v) = |E| - \\sum_{s \\le t} m_f^{(s)}',
                  note: 'Track frontier vertex count n_f, outgoing frontier edges m_f, and remaining unvisited edge volume m_u via simple O(1) parallel reductions per level.',
                },
                {
                  label: '2. Top-Down → Bottom-Up Switch (Growing Frontier)',
                  tex: '\\text{Switch } \\text{Push} \\to \\text{Pull} \\quad \\text{iff} \\quad m_f > \\frac{m_u}{\\alpha} \\quad (\\text{canonical } \\alpha \\approx 14)',
                  note: 'When frontier edges exceed 1/α of remaining unvisited edges, Push would burn m_f checks mostly hitting already-visited hubs, whereas Pull finds parents in ~1–3 probes.',
                },
                {
                  label: '3. Bottom-Up → Top-Down Switch (Shrinking Frontier)',
                  tex: '\\text{Switch } \\text{Pull} \\to \\text{Push} \\quad \\text{iff} \\quad n_f < \\frac{V}{\\beta} \\quad (\\text{canonical } \\beta \\approx 24)',
                  note: 'As the frontier shrinks below V/β on the tail levels, scanning all remaining unvisited vertices for a tiny F_t wastes work—so hysteresis flips back to Push.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why two different parameters (<MathFormula tex="\alpha" /> vs. <MathFormula tex="\beta" />) instead of one?</strong>{' '}
                Because switching right at the boundary without hysteresis risks oscillating, and the cost metrics differ:
              </p>
              <ul>
                <li>
                  <strong>Growing phase (<MathFormula tex="\alpha" />):</strong> Uses <em>edge counts</em> (<MathFormula tex="m_f" /> vs.{' '}
                  <MathFormula tex="m_u" />) because a single hub entering <MathFormula tex="F_t" /> spikes <MathFormula tex="m_f" />{' '}
                  even while <MathFormula tex="n_f" /> looks small!
                </li>
                <li>
                  <strong>Shrinking phase (<MathFormula tex="\beta" />):</strong> Uses <em>vertex count</em> (<MathFormula tex="n_f" /> vs.{' '}
                  <MathFormula tex="V" />) because once <MathFormula tex="n_f" /> is tiny, the chance an unvisited
                  vertex connects to <MathFormula tex="F_t" /> is low, forcing Pull to scan full adjacency lists without
                  early exits.
                </li>
              </ul>
            </>
          ),
          terms: ['Beamer Direction-Optimizing BFS (α, β)'],
          references: [
            {
              label: 'Direction-Optimizing Breadth-First Search',
              authors: 'Beamer, S., Asanović, K., & Patterson, D.',
              venue: 'ACM/IEEE Supercomputing (SC)',
              year: 2012,
            },
          ],
        },
        {
          id: 'ligra-and-graphit-dsl',
          title: 'Ligra & GraphIt: vertexSubset & edgeMap Sparse–Dense Duality',
          subtitle: 'Abstracting Push–Pull crossover, bitmap compression, and schedule synthesis into a clean graph DSL',
          tag: 'SOTA & Mechanisms · Graph DSLs',
          fragments: 0,
          takeaway:
            'Ligra’s edgeMap automatically executes EdgeMapSparse (Push) when |U| + Σ deg(U) < E/20 and EdgeMapDense (Pull) otherwise; GraphIt separates algorithm logic from Push/Pull/NUMA/bitvector scheduling.',
          visual: (
            <CodeWalkthrough
              title="Ligra edgeMap Dual Execution (Sparse Push vs. Dense Pull)"
              filename="ligra_edgemap.cpp"
              language="c"
              code={`// Ligra (Shun & Blelloch, PPoPP '13): vertexSubset + edgeMap abstraction
VertexSubset edgeMap(const Graph& G, const VertexSubset& U, EdgeFn F) {
    // 1. Threshold check: sum of frontier vertices + out-degrees vs. |E| / 20
    if (U.size() + U.out_degree_sum(G) > G.num_edges() / 20) {
        // Dense Pull (Bottom-Up): iterate v in [0..V) where cond(v) holds
        parallel_for (vid v = 0; v < G.V; ++v) {
            if (!F.cond(v)) continue;
            for (vid u : G.in_neighbors(v)) {
                if (U.contains(u) && F.update(u, v)) { // Zero atomics!
                    next_bitmap.set(v);
                    if (!F.cond(v)) break;             // Early exit!
                }
            }
        }
        return VertexSubset::from_dense_bitmap(next_bitmap);
    }
    // 2. Sparse Push (Top-Down): flatten frontier edges + atomic CAS + filter
    return edgeMapSparse_atomic_compact(G, U, F);
}`}
              steps={[
                {
                  title: '1. Automatic Sparse–Dense Threshold (m / 20)',
                  lines: [2, 3, 4],
                  tag: 'Ligra Dual Mode',
                  explanation:
                    'Ligra computes |U| + Σ deg(U) in O(log V) span via parallel prefix sum. When active work exceeds |E| / 20 (analogous to Beamer’s α), edgeMap switches seamlessly from Sparse Push to Dense Pull.',
                },
                {
                  title: '2. Dense Pull With Early Exit & Bitmap Output',
                  lines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                  tag: 'Zero Atomics',
                  explanation:
                    'Each thread owns distinct destination vertices v (or 64-vertex bitmap words), scanning incoming edges and breaking as soon as F.cond(v) turns false (first visited neighbor found!).',
                },
                {
                  title: '3. GraphIt Schedule Separation (MIT, OOPSLA ’18)',
                  lines: [17, 18],
                  tag: '2018–2026 Compiler DSL',
                  explanation:
                    'GraphIt extends Ligra by decoupling algorithm specification from scheduling: engineers tune SparsePush vs. DensePull, bitvector vs. bool array, NUMA segmenting, and edge-grain load balance without rewriting BFS/PR/CC logic.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Ligra</strong> (Shun &amp; Blelloch, PPoPP 2013) generalizes Beamer’s BFS insight to{' '}
                <em>any</em> graph traversal (PageRank-Delta, Bellman–Ford, Betweenness Centrality, Radii) via just two
                building blocks: <code>vertexSubset</code> and <code>edgeMap(G, U, F)</code>.
              </p>
              <Callout kind="research" title="GraphIt & Julienne: Compiler-Driven Direction Optimization">
                <strong>GraphIt</strong> (Zhang et al., OOPSLA 2018) builds a schedule space exploring over{' '}
                <MathFormula tex="10^4" /> valid combinations of Push/Pull direction, cache-aware segmented bucketed
                updates (preventing LLC thrashing on random writes by partitioning vertices into L3-sized segments!),
                and NUMA-aware CSR replication—often delivering <MathFormula tex="2\text{–}4\times" /> speedups over
                hand-tuned C++ baselines.
              </Callout>
            </>
          ),
          terms: ['Ligra / GraphIt (vertexSubset & edgeMap)', 'Push (Top-Down) vs. Pull (Bottom-Up)'],
          references: [
            {
              label: 'Ligra: A Lightweight Graph Processing Framework for Shared Memory',
              authors: 'Shun, J. & Blelloch, G. E.',
              venue: 'ACM SIGPLAN Symposium on Principles and Practice of Parallel Programming (PPoPP)',
              year: 2013,
            },
            {
              label: 'GraphIt: A High-Performance Graph DSL',
              authors: 'Zhang, Y., Yang, M., Baghdadi, R., Kamil, S., Shun, J., & Amarasinghe, S.',
              venue: 'ACM OOPSLA',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-beamer-crossover',
          title: 'Diagnostic Check: Beamer Direction-Optimizing BFS Crossover',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Trigger Push → Pull when m_f > m_u / α (frontier edges explode) and Pull → Push when n_f < V / β (frontier shrinks).',
          visual: (
            <CheckQuestion
              scenario="A Beamer Direction-Optimizing BFS runs on a graph with V = 10,000,000 vertices and E = 200,000,000 edges (α = 14, β = 24). At Level 3, the active frontier holds n_f = 950,000 vertices and m_f = 65,000,000 outgoing edges, with m_u = 130,000,000 unvisited edges remaining."
              prompt="Which direction does Level 3 execute, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Top-Down Push, because n_f < V / 2',
                  detail: 'Only vertex count determines the Push → Pull transition.',
                },
                {
                  id: 'b',
                  label: 'Top-Down Push, because 65M < 130M',
                  detail: 'Push switches only when m_f exceeds total m_u.',
                },
                {
                  id: 'c',
                  label: 'Bottom-Up Pull, because m_f (65M) > m_u / α (130M / 14 ≈ 9.29M)',
                  detail: 'Push would waste tens of millions of atomic CAS checks; Pull exits early per unvisited vertex.',
                },
                {
                  id: 'd',
                  label: 'Bottom-Up Pull, because n_f < V / β triggers Pull mode',
                  detail: 'The β threshold switches from Push into Pull.',
                },
              ]}
              correctId="c"
              explanation="The Push → Pull condition checks edge volume: m_f > m_u / α. Here m_u / 14 = 130M / 14 ≈ 9.29M, and m_f = 65M is 7× above that threshold! Thus Level 3 immediately switches to Bottom-Up Pull (zero CAS atomics + early exit). Later, when the frontier shrinks below V / β = 10M / 24 ≈ 416.7k vertices, β switches back to Push."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two Beamer thresholds cleanly:
              </p>
              <ol>
                <li>
                  <strong>Push → Pull (<MathFormula tex="\alpha = 14" />):</strong> Check edge volume{' '}
                  <MathFormula tex="m_f > m_u / \alpha" />. Here{' '}
                  <MathFormula tex="130\text{M} / 14 \approx 9.29\text{M}" />, and <MathFormula tex="m_f = 65\text{M}" />{' '}
                  is <MathFormula tex="7\times" /> larger—so Level 3 immediately flips to Bottom-Up Pull!
                </li>
                <li>
                  <strong>Pull → Push (<MathFormula tex="\beta = 24" />):</strong> Later on the shrinking tail, once
                  frontier vertex count drops below <MathFormula tex="V / \beta = 10\text{M} / 24 \approx 416.7\text{k}" />,
                  hysteresis flips back to Top-Down Push.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
