import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { ParallelGraphBfsLab } from './labs/ParallelGraphBfsLab';

function CcMstMisSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shiloach-Vishkin hooking and pointer jumping, Parallel Boruvka minimum outgoing edge contraction, and Luby randomized Maximal Independent Set"
    >
      {/* A. Shiloach-Vishkin + Afforest */}
      <rect x="12" y="10" width="258" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="141" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Shiloach–Vishkin / Afforest CC
      </text>
      <text x="141" y="46" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Hook high root → low root + Shortcut p[u]
      </text>
      <circle cx="141" cy="78" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="141" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0
      </text>
      {[84, 141, 198].map((x, i) => (
        <g key={`sv-${i}`}>
          <line x1={x} y1="118" x2="141" y2="92" stroke="var(--accent)" strokeWidth="1.4" />
          <circle cx={x} cy="130" r="12" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={x} y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {i + 1}
          </text>
        </g>
      ))}
      <rect x="26" y="156" width="230" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="141" y="173" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Afforest: sample k=2 edges first
      </text>
      <text x="141" y="190" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Skip remaining edges inside giant root!
      </text>

      {/* B. Parallel Boruvka MST */}
      <rect x="282" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Parallel Borůvka MST
      </text>
      <text x="410" y="46" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Every component picks min outgoing edge
      </text>
      <rect x="302" y="68" width="76" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="340" y="95" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Comp A
      </text>
      <rect x="442" y="68" width="76" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="480" y="95" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Comp B
      </text>
      <line x1="378" y1="86" x2="442" y2="86" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="410" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w=3 (min!)
      </text>
      <line x1="378" y1="102" x2="442" y2="102" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="410" y="116" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        w=9
      </text>
      <rect x="296" y="156" width="228" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="173" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Components halve each round → ≤ log₂ V
      </text>
      <text x="410" y="190" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Break ties consistently (edge ID) → cycle-free
      </text>

      {/* C. Luby's MIS */}
      <rect x="550" y="10" width="258" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="679" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        3. Luby’s MIS (Symmetry Breaking)
      </text>
      <text x="679" y="46" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Random priority r(v); local maxima win round
      </text>
      <line x1="612" y1="96" x2="679" y2="74" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="679" y1="74" x2="746" y2="96" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="612" y1="96" x2="746" y2="96" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[
        { x: 612, y: 96, t: '0.91✓', win: true },
        { x: 679, y: 74, t: '0.42×', win: false },
        { x: 746, y: 96, t: '0.18×', win: false },
      ].map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="17" fill={n.win ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={n.win ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <rect x="564" y="156" width="230" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="679" y="173" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Winner + all its neighbors drop out
      </text>
      <text x="679" y="190" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        O(log V) expected rounds, O(E log V) work
      </text>
    </svg>
  );
}

function MerrillAnd2dPartitionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GPU Merrill scan-based warp and CTA expansion compared to 2D checkerboard multi-GPU graph partitioning"
    >
      {/* Left: Merrill GPU Expansion */}
      <rect x="12" y="10" width="404" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Merrill GPU Warp &amp; CTA Load Balancing (PPoPP ’12)
      </text>
      <text x="26" y="47" fontSize="8.9" fill="var(--text-muted)">
        Route frontier vertices by degree tier + prefix-sum edge flattening
      </text>
      {[
        { title: 'deg ≤ 32 → Warp Gather', desc: '32 threads cooperate via __shfl_sync / shared mem', color: 'var(--accent)', y: 62 },
        { title: 'deg > 256 → CTA (Block) Gather', desc: 'Entire 256-thread block expands 1 hub coalesced!', color: 'var(--ok)', y: 110 },
        { title: 'Scan-Based Flattening', desc: 'Exclusive prefix scan packs all edges into balanced tiles', color: 'var(--purple)', y: 158 },
      ].map((b) => (
        <g key={b.title}>
          <rect x="26" y={b.y} width="376" height="40" rx="6" fill="var(--bg-subtle)" stroke={b.color} strokeWidth="1.3" />
          <text x="38" y={b.y + 16} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={b.color}>
            {b.title}
          </text>
          <text x="38" y={b.y + 31} fontSize="8.4" fill="var(--text-secondary)">
            {b.desc}
          </text>
        </g>
      ))}

      {/* Right: 1D vs 2D Graph Partitioning */}
      <rect x="430" y="10" width="378" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="444" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Multi-GPU 2D Checkerboard Partitioning
      </text>
      <text x="444" y="47" fontSize="8.9" fill="var(--text-muted)">
        Bounds vertex state replication to O(√P) instead of O(P) in 1D!
      </text>

      {/* 3x3 2D grid */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <g key={`p-${r}-${c}`}>
            <rect
              x={462 + c * 52}
              y={64 + r * 38}
              width="46"
              height="32"
              rx="4"
              fill={r === 1 ? 'var(--ok-soft)' : c === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={r === 1 || c === 1 ? 'var(--accent)' : 'var(--border-strong)'}
            />
            <text x={485 + c * 52} y={84 + r * 38} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              G({r},{c})
            </text>
          </g>
        ))
      )}

      <rect x="634" y="64" width="158" height="114" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="713" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2D vs. 1D METIS
      </text>
      <text x="713" y="104" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        METIS minimizes edge-cut
      </text>
      <text x="713" y="119" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        on meshes; fails on hubs.
      </text>
      <text x="713" y="140" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        2D vertex-cut: each GPU
      </text>
      <text x="713" y="155" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        row/col syncs √P peers!
      </text>
      <text x="540" y="196" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2D cuts AllReduce traffic from O(P) to O(√P) per rank
      </text>
    </svg>
  );
}

export const connectedComponentsMstMisAndGpuGraphsTopic: Topic = {
  id: 'connected-components-mst-mis-and-gpu-graphs',
  number: '7.2',
  title: 'Connected Components, MST/MIS, GPU Load Balancing & GraphBLAS',
  summary:
    'Scale beyond BFS to core irregular graph kernels: Shiloach–Vishkin and Afforest Connected Components (neighbor sampling + giant-component skipping), Parallel Borůvka MST, Luby’s randomized MIS, Merrill GPU Warp/CTA scan-based expansion, SuiteSparse:GraphBLAS semirings, Gunrock/cuGraph, and 2D/METIS multi-GPU partitioning.',
  status: 'ready',
  sections: [
    {
      id: 'connected-components-boruvka-and-luby-mis',
      number: '7.2.1',
      title: 'Shiloach–Vishkin / Afforest CC, Parallel Borůvka MST & Luby’s MIS',
      depth: 'mechanism',
      summary:
        'Connect PRAM pointer jumping (Chapter 3) directly to real parallel graph algorithms: Shiloach–Vishkin hooking + shortcutting, Afforest giant-component skipping, Parallel Borůvka MST contraction, and Luby’s O(log V)-round Maximal Independent Set.',
      prerequisites: [
        'Chapter 3 (parallel-07-pram-bsp-logp): Wyllie Pointer Jumping & Rake/Compress',
        'Topic 7.1 (CSR irregularity & Push–Pull frontiers)',
      ],
      terms: [
        'Shiloach–Vishkin Connected Components',
        'Afforest (Subgraph Sampling & Giant-Component Skip)',
        'Parallel Borůvka Minimum Spanning Tree (MST)',
        'Luby’s Maximal Independent Set (MIS)',
      ],
      slides: [
        {
          id: 'cc-mst-mis-overview',
          title: 'Core Irregular Graph Algorithms: CC, Parallel Borůvka MST & Luby’s MIS',
          subtitle: 'Replacing sequential Union-Find, Kruskal, and greedy MIS with O(log V)-round parallel algorithms',
          tag: 'Mechanism · Parallel Graph Kernels',
          fragments: 2,
          takeaway:
            'Shiloach–Vishkin hooks trees and shortcuts pointers in O(log V) rounds; Borůvka contracts min-weight outgoing edges in ≤ log₂ V rounds; Luby’s MIS breaks symmetry with random priorities in O(log V) expected rounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CcMstMisSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--ok)' }}>
                    <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Parallel Borůvka MST (O(E log V) Work, O(log² V) Span)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Unlike Prim (inherently sequential single-root queue) or Kruskal (global sort), Borůvka lets{' '}
                      <em>every</em> super-vertex independently pick its lightest cross-component edge in parallel,
                      merging at least half the components each round!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--warn)' }}>
                    <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--warn)' }}>
                      Luby’s MIS (1985, RNC² Classic)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Lexicographic greedy MIS is P-complete! Luby assigns independent random hashes{' '}
                      <MathFormula tex="r(v)" />; vertices strictly larger than all active neighbors enter the MIS in
                      parallel, deleting at least <MathFormula tex="1/2" /> of all edges per round in expectation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three panels of <code>CcMstMisSvg</code> above from left to right—each replaces a
                sequential priority queue or union-find loop with an <MathFormula tex="O(\log V)" />-round local rule:
              </p>
              <ol>
                <li>
                  <strong>1. Shiloach–Vishkin / Afforest (CC):</strong> Vertices hook larger component IDs into smaller
                  IDs and shortcut pointers (`p[u] = p[p[u]]`). Afforest adds <MathFormula tex="k = 2" /> neighbor
                  sampling first to identify the giant component and skip scanning its internal edges.
                </li>
                <li>
                  <strong>2. Parallel Borůvka (MST):</strong> Every component independently selects its minimum-weight
                  outgoing edge (here <code>w=3</code> beats <code>w=9</code>) and merges concurrently—halving
                  component count every round for at most <MathFormula tex="\log_2 V" /> rounds!
                </li>
                <li>
                  <strong>3. Luby’s MIS:</strong> Look at the 3-vertex triangle with random scores{' '}
                  <code>0.91, 0.42, 0.18</code>. Because <code>0.91</code> is strictly larger than both neighbors, it
                  enters the Maximal Independent Set immediately and deletes itself plus neighbors <code>0.42, 0.18</code>—eliminating
                  at least half the edges in expectation per round!
                </li>
              </ol>
            </>
          ),
          terms: ['Parallel Borůvka Minimum Spanning Tree (MST)', 'Luby’s Maximal Independent Set (MIS)'],
          references: [
            {
              label: 'A Simple Parallel Algorithm for the Maximal Independent Set Problem',
              authors: 'Luby, M.',
              venue: 'SIAM Journal on Computing, 15(4), pp. 1036–1053',
              year: 1986,
            },
          ],
        },
        {
          id: 'shiloach-vishkin-and-afforest-trace',
          title: 'Shiloach–Vishkin Hooking + Pointer Jumping & Afforest Sampling',
          subtitle: 'Tracing parent[] convergence and understanding how giant-component skipping saves 75%+ edge reads',
          tag: 'Mechanism · Execution Trace',
          fragments: 0,
          takeaway:
            'Shiloach–Vishkin alternates Hooking (larger component root points to smaller root) and Pointer Jumping (p[u] = p[p[u]]); Afforest samples k edges first and skips vertices already in the giant component.',
          visual: (
            <StateTrace
              title="Shiloach–Vishkin CC on Edges {(0,2), (2,4), (4,5), (1,3)} (6 Vertices)"
              columns={['Array / Metric', 'Values [0, 1, 2, 3, 4, 5]', 'Step Effect']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Every vertex starts as its own single-node star tree: p[v] = v.',
                  status: 'normal',
                  state: {
                    'p[0..5]': '[0, 1, 2, 3, 4, 5]',
                    'Active Components': '6 components (all roots)',
                  },
                },
                {
                  label: 'Round 1: Hook',
                  summary: 'For each edge (u,v), if p[u] ≠ p[v], hook larger root to smaller root via atomic min/CAS.',
                  status: 'normal',
                  state: {
                    'p[0..5]': '[0, 1, 0, 1, 2, 4]',
                    'Active Components': 'Chain 5→4→2→0 and star 3→1',
                  },
                },
                {
                  label: 'Round 1: Shortcut',
                  summary: 'Pointer Jumping (Wyllie): every vertex executes p[v] = p[p[v]] in parallel.',
                  status: 'normal',
                  state: {
                    'p[0..5]': '[0, 1, 0, 1, 0, 2]',
                    'Active Components': '4 jumps straight to 0; 5 jumps to 2',
                  },
                },
                {
                  label: 'Round 2: Shortcut Done',
                  summary: 'One more pointer-jumping pass flattens vertex 5 to root 0 → 0 hooks remain!',
                  status: 'ok',
                  state: {
                    'p[0..5]': '[0, 1, 0, 1, 0, 0]',
                    'Active Components': 'Converged: {0,2,4,5} and {1,3}',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How Afforest (GAP Benchmark Suite) Accelerates Shiloach–Vishkin:</strong>
              </p>
              <ol>
                <li>
                  In real social, web, and citation graphs, <MathFormula tex="80\text{–}99\%" /> of vertices belong to a
                  single giant connected component.
                </li>
                <li>
                  Afforest first runs <strong>Subgraph Sampling</strong>: for rounds <MathFormula tex="r = 0 \dots k-1" />{' '}
                  (typically <MathFormula tex="k = 2" />), each vertex <MathFormula tex="u" /> hooks <em>only its{' '}
                  <MathFormula tex="r" />-th neighbor</em> followed by pointer compression (<code>compress()</code>).
                </li>
                <li>
                  Next, Afforest samples ~1,024 random vertices to find the statistical <strong>mode component ID{' '}
                  <MathFormula tex="c_{\text{giant}}" /></strong>.
                </li>
                <li>
                  Finally, during the full-graph sweep, any vertex with <MathFormula tex="p[u] == c_{\text{giant}}" />{' '}
                  <strong>skips scanning its entire adjacency list</strong>! Small satellite components and remaining
                  bridges still hook onto <MathFormula tex="c_{\text{giant}}" /> from their side, guaranteeing 100%
                  exactness while cutting memory traffic by <MathFormula tex="4\text{–}8\times" />!
                </li>
              </ol>
              <Callout kind="production" title="GAPBS & Asynchronous Rem’s Algorithm">
                In shared-memory C++ (GAP Benchmark Suite), Afforest replaces two-pass lockstep pointer jumping with{' '}
                <strong>lock-free asynchronous linking</strong> (Rem’s splicing / Jayanti–Tarjan disjoint-set CAS) so
                threads never wait for global round barriers between hook and compress steps!
              </Callout>
            </>
          ),
          terms: ['Shiloach–Vishkin Connected Components', 'Afforest (Subgraph Sampling & Giant-Component Skip)'],
          references: [
            {
              label: 'Optimizing Parallel Graph Connectivity Computation via Subgraph Sampling (Afforest)',
              authors: 'Sutton, M., Ben-Nun, T., & Barak, A.',
              venue: 'IEEE International Parallel and Distributed Processing Symposium (IPDPS)',
              year: 2018,
            },
            {
              label: 'An O(log n) Parallel Connectivity Algorithm',
              authors: 'Shiloach, Y. & Vishkin, U.',
              venue: 'Journal of Algorithms, 3(1), pp. 57–67',
              year: 1982,
            },
          ],
        },
        {
          id: 'boruvka-mst-and-luby-mis-worked-trace',
          title: 'Worked Traces: Parallel Borůvka MST & Luby’s Randomized MIS',
          subtitle: 'Hand-tracing 4-component Borůvka edge contraction and Luby’s symmetry-breaking round on small concrete graphs',
          tag: 'Mechanism · Concrete Traces',
          fragments: 2,
          takeaway:
            'Borůvka merges components without global sorting by picking each super-vertex’s lightest outgoing edge (breaking ties by edge ID to avoid cycles); Luby’s MIS breaks symmetric ties via random per-vertex priorities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Worked Trace: Parallel Borůvka MST on 4-Vertex Square {A–B:2, B–C:5, C–D:1, D–A:4, A–C:3}"
                columns={['Borůvka Round', 'Min Outgoing Edge per Component', 'Merged Super-Vertices & MST Edges']}
                steps={[
                  {
                    label: 'Round 0 (4 Comp)',
                    summary: 'Every vertex starts as its own singleton component: {A}, {B}, {C}, {D}.',
                    state: {
                      'Components': '{A}, {B}, {C}, {D} (4 total)',
                      'MST Edges': '∅',
                    },
                  },
                  {
                    label: 'Round 1 (Parallel Min)',
                    summary: 'All 4 components pick their lightest outgoing edge simultaneously: A→B(2), B→A(2), C→D(1), D→C(1).',
                    state: {
                      'Picked Edges': '{A–B (w=2), C–D (w=1)} (note A–B picked twice, deduped)',
                      'Components Left': '{A, B} and {C, D} (4 → 2 components!)',
                    },
                  },
                  {
                    label: 'Round 2 (Merge Final)',
                    status: 'ok',
                    summary: '{A,B} picks lightest edge to {C,D}: A–C(3) vs B–C(5) vs D–A(4) → A–C(3) wins!',
                    state: {
                      'Picked Edge': 'A–C (w=3)',
                      'Final MST (Total w=6)': '{A–B(2), C–D(1), A–C(3)} in 2 rounds!',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Breaking Equal-Weight Cycles in Borůvka</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If a triangle has equal weights <code>(w=5, w=5, w=5)</code>, could three components pick a cycle{' '}
                      <code>A→B, B→C, C→A</code>? Yes—unless we break ties consistently by{' '}
                      <strong>lexicographic (weight, edge_id)</strong>! A strict total order guarantees zero cycles!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Luby’s MIS Uses Random Priorities
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In a deterministic ring of identical nodes, every node looks identical and cannot pick an
                      independent set simultaneously. Assigning independent random hashes{' '}
                      <MathFormula tex="r(v) \in [0, 1)" /> lets every strict local maximum{' '}
                      <MathFormula tex="r(v) &gt; \max_{u \in N(v)} r(u)" /> join the MIS safely in parallel!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-vertex Borůvka <code>StateTrace</code> above step by step:
              </p>
              <ol>
                <li>
                  <strong>Round 1:</strong> Each of the 4 singleton components scans its own incident edges in parallel.{' '}
                  <code>A</code> and <code>B</code> both pick <code>A–B (w=2)</code>, while <code>C</code> and{' '}
                  <code>D</code> both pick <code>C–D (w=1)</code>. Notice that 4 components collapsed to 2 components in
                  one parallel step—component count at least halves every round!
                </li>
                <li>
                  <strong>Round 2:</strong> Super-vertex <code>{'{A,B}'}</code> and super-vertex <code>{'{C,D}'}</code>{' '}
                  both find the minimum-weight cross-component edge <code>A–C (w=3)</code>, finishing the MST of total
                  weight <MathFormula tex="2 + 1 + 3 = 6" /> in <MathFormula tex="2 = \log_2 4" /> rounds!
                </li>
              </ol>
              <p>
                On a <MathFormula tex="V" />-vertex graph, Borůvka takes at most <MathFormula tex="\lceil \log_2 V \rceil" />{' '}
                rounds (<MathFormula tex="O(E \log V)" /> work, <MathFormula tex="O(\log^2 V)" /> span).
              </p>
            </>
          ),
          terms: ['Parallel Borůvka Minimum Spanning Tree (MST)', 'Luby’s Maximal Independent Set (MIS)'],
        },
        {
          id: 'check-afforest-and-boruvka',
          title: 'Diagnostic Check: Afforest Giant-Component Skipping & Parallel MST',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Afforest remains 100% exact even when skipping vertices already in c_giant because non-giant endpoints still scan all their incident edges and hook into c_giant.',
          visual: (
            <CheckQuestion
              scenario="During Afforest’s final full-graph pass on an undirected CSR graph, vertex u already has p[u] == c_giant, so Afforest skips u’s entire adjacency list. Suppose u has a bridge edge (u, v) to a small satellite vertex v whose p[v] ≠ c_giant."
              prompt="Why does Afforest still correctly merge v into c_giant without scanning u’s adjacency list?"
              options={[
                {
                  id: 'a',
                  label: 'Afforest is an approximate heuristic that drops rare satellite bridges',
                  detail: 'Subgraph sampling trades 1–2% accuracy for speed.',
                },
                {
                  id: 'b',
                  label: 'Because v has p[v] ≠ c_giant, v does NOT skip its adjacency list and discovers edge (v, u) from its side!',
                  detail: 'In an undirected graph, edge {u, v} appears in v’s neighbor list too, hooking v into c_giant.',
                },
                {
                  id: 'c',
                  label: 'A separate BFS verifies all skipped vertices afterwards',
                  detail: 'Afforest always runs a full-graph BFS check at the end.',
                },
                {
                  id: 'd',
                  label: 'Pointer jumping automatically merges disconnected components without inspecting edges',
                  detail: 'p[v] = p[p[v]] crosses component boundaries.',
                },
              ]}
              correctId="b"
              explanation="Afforest is 100% exact on undirected graphs! If u is in c_giant and v is not, u skips its neighbors, but v has p[v] ≠ c_giant so v scans every neighbor in its own adjacency list—including u—and hooks p[v] into c_giant. Only edges where BOTH endpoints are already in c_giant are skipped by both sides."
            />
          ),
          notes: (
            <>
              <p>
                Keep the exact undirected invariant in mind: every edge <MathFormula tex="\{u, v\}" /> lives in{' '}
                <em>both</em> <code>u</code>’s and <code>v</code>’s CSR lists.
              </p>
              <p>
                Because <code>u</code> is already inside <code>c_giant</code>, <code>u</code> skips scanning its edges;
                because satellite vertex <code>v</code> has <code>p[v] ≠ c_giant</code>, <code>v</code> still scans all
                its edges—including <code>(v, u)</code>—and hooks into <code>c_giant</code> with 100% exactness!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'gpu-load-balance-graphblas-and-partitioning',
      number: '7.2.2',
      title: 'GPU Warp/CTA Load Balancing, GraphBLAS Semirings, Partitioning & Lab',
      depth: 'internals',
      summary:
        'Master Merrill scan-based GPU Warp/CTA frontier expansion, SuiteSparse:GraphBLAS semiring sparse linear algebra (A ⊕.⊗ x), Gunrock / NVIDIA cuGraph, profiling LLC & CAS bottlenecks, and 2D/METIS multi-GPU graph partitioning.',
      prerequisites: ['Section 7.2.1 (CC/MST/MIS) & Section 7.1.2 (Push–Pull Duality)'],
      terms: [
        'Merrill Scan-Based Warp/CTA Load Balancing',
        'SuiteSparse:GraphBLAS (Semiring A ⊕.⊗ x)',
        'Gunrock / NVIDIA cuGraph',
        '2D Checkerboard vs. METIS Partitioning',
      ],
      slides: [
        {
          id: 'merrill-gpu-and-2d-partitioning',
          title: 'GPU Warp/CTA Load Balancing (Merrill) & 2D/METIS Partitioning',
          subtitle: 'Preventing 31-lane SIMT starvation on hub vertices and bounding multi-GPU communication to O(√P)',
          tag: 'Internals · GPU & Multi-GPU Execution',
          fragments: 1,
          takeaway:
            'Merrill scan-based expansion maps tiny vertices to threads, medium hubs to 32-thread warps, and mega-hubs to full CTAs; 2D checkerboard partitioning bounds multi-GPU vertex replication to O(√P).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MerrillAnd2dPartitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Quick Primer: GPU Warps &amp; CTAs (Full Detail in Ch. 8)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A Graphics Processing Unit (GPU) executes 32 threads in lockstep as a <strong>warp</strong>, grouped
                      into a thread block called a <strong>CTA (Cooperative Thread Array)</strong>. If 1 thread in a warp
                      gets a 50k-edge hub, the other 31 threads wait idle! Merrill groups hub edges across whole warps
                      or CTAs and reads adjacent memory in coalesced 128-byte bursts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--ok)' }}>
                    <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Why 1D METIS Breaks on Scale-Free Graphs
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      METIS (k-way multilevel edge-cut) shines on regular 2D/3D finite-element meshes with bounded degree,
                      but on power-law graphs a 1D row cut leaves hubs touching all <MathFormula tex="P" /> GPUs.{' '}
                      <strong>2D checkerboard partitioning</strong> (vertex-cut) limits every vertex’s replica sync to{' '}
                      <MathFormula tex="\sqrt{P}" /> GPUs along its row/column!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B of <code>MerrillAnd2dPartitionSvg</code> above:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Merrill GPU Expansion):</strong> Instead of assigning 1 GPU thread per vertex, Merrill,
                  Garland &amp; Grimshaw (PPoPP 2012) route frontier vertices by degree tier: tiny vertices run per-thread,
                  medium vertices share a 32-thread <strong>warp</strong> (exchanging offsets via{' '}
                  <code>__shfl_sync</code> register shuffles), and mega-hubs (&gt;256 edges) recruit an entire{' '}
                  <strong>CTA (thread block)</strong> via prefix-sum flattening so all threads expand contiguous edges in
                  128-byte coalesced transactions!
                </li>
                <li>
                  <strong>Panel B (Multi-GPU 2D Checkerboard):</strong> Notice the highlighted row and column around{' '}
                  <code>G(1,1)</code>: placing edges on a <MathFormula tex="\sqrt{P} \times \sqrt{P}" /> grid ensures a
                  vertex only replicates across its 1 row + 1 column (<MathFormula tex="O(\sqrt{P})" /> peers) instead of
                  all <MathFormula tex="P" /> GPUs!
                </li>
              </ol>
            </>
          ),
          terms: ['Merrill Scan-Based Warp/CTA Load Balancing', '2D Checkerboard vs. METIS Partitioning'],
          references: [
            {
              label: 'Scalable GPU Graph Traversal (Merrill Scan-Based Expansion)',
              authors: 'Merrill, D., Garland, M., & Grimshaw, A.',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2012,
            },
          ],
        },
        {
          id: 'graphblas-semirings-and-cugraph',
          title: 'SuiteSparse:GraphBLAS Semirings (A ⊕.⊗ x) & Gunrock / NVIDIA cuGraph',
          subtitle: 'Expressing BFS, SSSP, PageRank, and Triangle Counting as masked sparse matrix–vector operations',
          tag: '2024–2026 SOTA · Algebraic Graph Engines',
          fragments: 0,
          takeaway:
            'SuiteSparse:GraphBLAS unifies Push–Pull graph traversal under masked sparse matrix multiplication (v<~mask> = Aᵀ ⊕.⊗ u), while Gunrock and NVIDIA cuGraph bring operator-driven / RAFT-accelerated execution to GPUs.',
          visual: (
            <CodeWalkthrough
              title="SuiteSparse:GraphBLAS Semiring BFS & Masked Push–Pull Duality"
              filename="graphblas_bfs_semiring.c"
              language="c"
              code={`// SuiteSparse:GraphBLAS (Tim Davis): BFS via Masked Sparse MatVec (v = A^T * q)
// Semiring: (ANY, SECOND) over Boolean/Index types -> parent[v] = u
GrB_Vector frontier, parent, level; // sparse frontier vector q
GrB_Matrix A;                       // adjacency matrix (CSR + CSC internal)

for (int64_t depth = 1; nvals > 0; ++depth) {
    // Structural complement mask (!parent) prevents revisiting known vertices!
    // Engine automatically picks Push (sparse q * A) vs Pull (dense !parent * A^T)
    GrB_vxm(frontier, parent, GrB_NULL,
            GxB_ANY_SECONDI_INT64, frontier, A, GrB_DESC_RC);
    // Assign depth to newly discovered frontier entries
    GrB_assign(level, frontier, GrB_NULL, depth, GrB_ALL, n, GrB_DESC_S);
    GrB_assign(parent, frontier, GrB_NULL, frontier, GrB_ALL, n, GrB_DESC_S);
    GrB_Vector_nvals(&nvals, frontier);
}`}
              steps={[
                {
                  title: '1. Graph Traversal as Semiring SpMV (⊕.⊗)',
                  lines: [1, 2, 3, 4],
                  tag: 'Linear Algebra Duality',
                  explanation:
                    'Replacing standard (+, ×) with (min, +) yields Bellman–Ford Shortest Paths; replacing (+, ×) with (ANY, SECOND_INDEX) yields BFS parent discovery! Sparse frontier vector q multiplies adjacency matrix A.',
                },
                {
                  title: '2. Structural Complement Mask (!parent) = Built-In Push/Pull',
                  lines: [7, 8, 9, 10],
                  tag: 'SuiteSparse:GraphBLAS',
                  explanation:
                    'Passing parent as the structural complement mask (GrB_DESC_RC) tells GraphBLAS: skip any output vertex v already in parent! When q is sparse, GraphBLAS runs Push (saxpy); when q grows dense and !parent shrinks, it switches automatically to Pull (dot-product with early exit)!',
                },
                {
                  title: '3. Gunrock & NVIDIA cuGraph (GPU Engines)',
                  lines: [11, 12, 13, 14],
                  tag: 'GPU SOTA (2024–2026)',
                  explanation:
                    'On GPUs, Gunrock (UC Davis) models graph algorithms as Advance + Filter + Compute frontier operators with Merrill load balancing, while NVIDIA cuGraph / pylibcugraph builds on CUDA + RAPIDS RAFT primitives (and multi-GPU NCCL 2D partitioning) for billion-edge analytics.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How Profiling Works in Production Graph Pipelines:</strong>
              </p>
              <ul>
                <li>
                  <strong>Detecting Push–Pull Threshold Miscalibration:</strong> Log per-BFS-level{' '}
                  <code>(n_f, m_f, elapsed_ms, mode)</code>. If mid-level Push takes <MathFormula tex="10\times" />{' '}
                  longer than Level 0 + Level 6 combined, <MathFormula tex="\alpha" /> is set too high (never switching to
                  Pull!).
                </li>
                <li>
                  <strong>Diagnosing LLC Miss Spikes &amp; CAS Contention:</strong> Run{' '}
                  <code>perf stat -e LLC-load-misses,LLC-loads,instructions,cycles ./bfs</code> (to observe LLC miss
                  spikes during random CSR gathers) and <code>perf c2c record -F 60000</code> (to catch HITM cache-line
                  bouncing from missing TTAS guards or unpadded bitmap counters).
                </li>
              </ul>
              <Callout kind="production" title="GraphBLAS + Gunrock / cuGraph Selection Rule">
                For single-node multi-core CPU analytics with rich linear-algebraic expressiveness (PageRank, Louvain,
                Triangle Counting via <MathFormula tex="L \cdot U" /> masked GEMM), <strong>SuiteSparse:GraphBLAS</strong>{' '}
                gives near-hand-tuned C++ speed in 15 lines of code. For multi-billion-edge GPU clusters,{' '}
                <strong>NVIDIA cuGraph</strong> combines 2D matrix partitioning with warp/CTA Merrill balancing over
                NVLink/NCCL.
              </Callout>
            </>
          ),
          terms: ['SuiteSparse:GraphBLAS (Semiring A ⊕.⊗ x)', 'Gunrock / NVIDIA cuGraph'],
          references: [
            {
              label: 'Algorithm 1000: SuiteSparse:GraphBLAS: Graph Algorithms in the Language of Sparse Linear Algebra',
              authors: 'Davis, T. A.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 45(4)',
              year: 2019,
            },
            {
              label: 'Gunrock: GPU Graph Analytics',
              authors: 'Wang, Y. et al.',
              venue: 'ACM Transactions on Parallel Computing (TOPC), 4(1)',
              year: 2017,
            },
          ],
        },
        {
          id: 'lab-parallel-graph-bfs',
          title: 'Interactive Lab: Push–Pull Crossover, Merrill Skew & Afforest Skip',
          subtitle: 'Simulate Beamer α/β BFS thresholds, hub-degree GPU balancing, and Afforest giant-component skipping',
          tag: 'Interactive Lab · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Combining Beamer Push–Pull direction switching, Merrill prefix-scan edge balancing, and Afforest neighbor sampling cuts irregular graph memory traffic by 4×–10×.',
          visual: <ParallelGraphBfsLab />,
          notes: (
            <>
              <p>
                Explore the three core irregular execution mechanisms and test your own parameters in the sandbox:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Beamer Push–Pull):</strong> Notice how Level 3–4 account for &gt;85% of Push-Only
                  work, and how Bottom-Up Pull collapses them by nearly <MathFormula tex="10\times" />.
                </li>
                <li>
                  <strong>Preset 2 (Hub Skew &amp; Merrill Scan):</strong> See how vertex-static scheduling leaves 3 of 4
                  workers idle behind hub <code>V0</code>, whereas Merrill scan cuts span from 18 down to 7.
                </li>
                <li>
                  <strong>Preset 3 (Afforest CC):</strong> Verify how <MathFormula tex="k = 2" /> sampling avoids
                  scanning ~78% of edges inside the giant component.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-merrill-and-graphblas',
          title: 'Diagnostic Check: GPU Load Balancing & Multi-GPU Partitioning',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Merrill scan-based expansion eliminates hub warp starvation via prefix-sum edge flattening; 2D checkerboard partitioning caps vertex replication at O(√P) across GPUs.',
          visual: (
            <CheckQuestion
              scenario="You are porting a scale-free graph BFS (max degree = 800,000, avg degree = 18) to an 8-GPU NVLink cluster. Currently, 1D vertex partitioning + thread-per-vertex CUDA Push runs 12× slower than expected, with high warp stall cycles."
              prompt="Which architectural change fixes both the intra-GPU warp starvation and the multi-GPU communication blowup?"
              options={[
                {
                  id: 'a',
                  label: 'Keep 1D METIS partitioning and increase CUDA block size from 256 to 1024',
                  detail: 'Larger thread blocks automatically balance degree-800,000 hubs within a warp.',
                },
                {
                  id: 'b',
                  label: 'Run sequential DFS on CPU 0 before launching GPU kernels',
                  detail: 'Pre-ordering vertices by DFS removes power-law degree skew.',
                },
                {
                  id: 'c',
                  label: 'Use GraphBLAS without masks so every GPU computes dense matrix products',
                  detail: 'Dropping structural masks reduces redundant neighbor checks.',
                },
                {
                  id: 'd',
                  label: 'Adopt Merrill scan-based Warp/CTA edge expansion within each GPU and 2D checkerboard partitioning across the 8 GPUs',
                  detail: 'Scan flattening spreads hub edges across entire warps/CTAs, and 2D cuts boundary sync from O(P) to O(√P).',
                },
              ]}
              correctId="d"
              explanation="Thread-per-vertex leaves 31 lanes in a warp idle whenever one lane hits a degree-800k hub; Merrill scan-based Warp/CTA expansion flattens edges via prefix sum so entire CTAs process hubs in coalesced tiles. Across 8 GPUs, 1D partitioning forces hubs to broadcast to all P − 1 peers, whereas 2D checkerboard partitioning restricts frontier exchanges to row/column peers of size O(√P)."
            />
          ),
          notes: (
            <p>
              With irregular graph algorithms mastered, Chapter 8 dives directly into the GPU SIMT warp execution,
              32-bank shared-memory swizzling, Roofline bounds, and NVLink collective hardware that power cuGraph and
              Gunrock underneath!
            </p>
          ),
        },
      ],
    },
  ],
};
