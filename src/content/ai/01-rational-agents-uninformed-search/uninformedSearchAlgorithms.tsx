import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart, StateTrace } from '@/primitives';
import { UninformedSearchFrontierLab } from './labs/UninformedSearchFrontierLab';

function FrontierDisciplinesSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of frontier expansion shapes for BFS concentric depth layers, UCS cost contours, DFS deep spine, and Bidirectional meet-in-the-middle spheres"
    >
      {/* BFS */}
      <rect x="12" y="14" width="184" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="104" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        BFS (FIFO Queue)
      </text>
      <circle cx="104" cy="118" r="64" fill="none" stroke="var(--accent-border)" strokeDasharray="4 3" strokeWidth="1.5" />
      <circle cx="104" cy="118" r="42" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="104" cy="118" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="104" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">S</text>
      <circle cx="144" cy="144" r="7" fill="var(--ok)" />
      <text x="157" y="148" fontSize="9.5" fontWeight="700" fill="var(--ok)">G</text>
      <text x="104" y="202" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Expands uniform depth</text>
      <text x="104" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">O(b^d) RAM</text>

      {/* UCS */}
      <rect x="208" y="14" width="184" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="300" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        UCS (Min-Heap g)
      </text>
      <ellipse cx="300" cy="118" rx="68" ry="44" fill="none" stroke="var(--ok-border)" strokeDasharray="4 3" strokeWidth="1.5" />
      <ellipse cx="300" cy="118" rx="44" ry="28" fill="none" stroke="var(--ok)" strokeWidth="1.5" />
      <ellipse cx="300" cy="118" rx="22" ry="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="300" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">S</text>
      <circle cx="348" cy="118" r="7" fill="var(--ok)" />
      <text x="361" y="122" fontSize="9.5" fontWeight="700" fill="var(--ok)">G</text>
      <text x="300" y="202" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Expands cost contours C*</text>
      <text x="300" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Cost-optimal</text>

      {/* DFS / IDS */}
      <rect x="404" y="14" width="184" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="496" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        DFS / IDS (LIFO Stack)
      </text>
      <circle cx="496" cy="68" r="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="496" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">S</text>
      <line x1="496" y1="78" x2="462" y2="112" stroke="var(--warn)" strokeWidth="2" />
      <line x1="496" y1="78" x2="530" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="462" cy="120" r="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <line x1="462" y1="128" x2="444" y2="162" stroke="var(--warn)" strokeWidth="2" />
      <circle cx="444" cy="170" r="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="496" y="202" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Dives along one branch</text>
      <text x="496" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">O(bm) or O(bd) RAM</text>

      {/* Bidirectional */}
      <rect x="600" y="14" width="188" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="694" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Bidirectional Search
      </text>
      <circle cx="654" cy="118" r="42" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="734" cy="118" r="42" fill="var(--purple-soft)" fillOpacity="0.55" stroke="var(--purple)" strokeWidth="1.5" />
      <circle cx="654" cy="118" r="9" fill="var(--accent)" />
      <text x="654" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="734" cy="118" r="9" fill="var(--purple)" />
      <text x="734" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">G</text>
      <circle cx="694" cy="118" r="5" fill="var(--ok)" />
      <text x="694" y="180" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Meet at d/2</text>
      <text x="694" y="202" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Two half-radius balls</text>
      <text x="694" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">O(b^(d/2)) time &amp; RAM</text>
    </svg>
  );
}

export const uninformedSearchAlgorithmsTopic: Topic = {
  id: 'uninformed-search-algorithms',
  number: '1.3',
  title: 'BFS, UCS, DFS, DLS, IDS & Bidirectional Search',
  summary:
    'Master every classical blind search strategy: frontier data structures, worked 6-node weighted traces, completeness and optimality proofs, and memory-vs-time asymptotic bounds.',
  status: 'ready',
  sections: [
    {
      id: 'uninformed-strategies-and-traces',
      number: '1.3.1',
      title: 'Frontier Disciplines & Worked 6-Node Traces',
      depth: 'mechanism',
      summary:
        'How swapping the frontier policy (FIFO, Min-Heap, LIFO, Depth-Limited, Meet-in-the-Middle) changes node expansion order, optimality, and memory.',
      terms: [
        'breadth-first search',
        'uniform-cost search',
        'depth-first search',
        'depth-limited search',
        'iterative deepening search',
        'bidirectional search',
      ],
      slides: [
        {
          id: 'uninformed-vocab-primer',
          title: 'Uninformed Search: Problem Parameters & Vocabulary',
          subtitle: 'Blind search uses zero domain hints about goal distance—only edge costs and successor generation.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Every blind search complexity formula is governed by 4 integers/constants: branching factor b, goal depth d, max depth m, and min edge cost epsilon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Navigating Without a Compass
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Before adding GPS heuristics in Chapter 2, suppose our agent only knows how to list neighbor roads
                  and read edge weights. How should it choose which frontier node to expand next so it doesn&rsquo;t run
                  out of RAM—or return an expensive detour?
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The 4 Complexity Parameters
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong><span className="mono">b</span> (Branching Factor):</strong> Max number of children per node.</li>
                      <li><strong><span className="mono">d</span> (Goal Depth):</strong> Shallowest goal depth (in hops from root).</li>
                      <li><strong><span className="mono">m</span> (Max Depth):</strong> Longest path in the state space (can be <span className="mono">∞</span>!).</li>
                      <li><strong><span className="mono">C*, ε</span> (Cost Params):</strong> Optimal path cost <span className="mono">C*</span> and minimum positive edge cost <span className="mono">ε &gt; 0</span>.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The 4 Evaluation Criteria
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Complete:</strong> Guaranteed to find <em>a</em> solution if one exists?</li>
                      <li><strong>Optimal:</strong> Guaranteed to find the <em>lowest-cost</em> solution (<span className="mono">C*</span>)?</li>
                      <li><strong>Time Complexity:</strong> Total nodes generated/expanded.</li>
                      <li><strong>Space Complexity:</strong> Peak nodes held in RAM (usually the true bottleneck!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the phrase <strong>uninformed</strong> (or <strong>blind</strong>): the algorithm has no estimate of
                how close any node is to a goal—all it can tell is whether a state <em>is</em> a goal (<span className="mono">IsGoal(s)</span>)
                and what it cost to get here (<span className="mono">g(n)</span>).
              </p>
              <p>
                In practice, <strong>Space Complexity</strong> kills blind search long before Time Complexity does: a
                modern CPU can generate millions of states per second, so an <span className="mono">O(bᵈ)</span> frontier
                fills 64 GiB of RAM in seconds!
              </p>
            </>
          ),
        },
        {
          id: 'frontier-disciplines-svg',
          title: 'Five Frontier Disciplines at a Glance',
          subtitle: 'One generic graph-search loop behaves completely differently depending on how the frontier orders candidates.',
          tag: 'Visual Intuition',
          takeaway: 'BFS orders by depth (FIFO), UCS orders by cumulative cost g(n) (min-heap), DFS/IDS dives deep in linear memory (LIFO), and Bidirectional meets halfway.',
          visual: <FrontierDisciplinesSvg />,
          notes: (
            <>
              <ul>
                <li>
                  <strong>BFS (FIFO Queue):</strong> Expands every node at depth 0, then 1, then 2. Finds the{' '}
                  <em>fewest-hop</em> path, which equals cost-optimal <em>only</em> when every action has identical cost.
                </li>
                <li>
                  <strong>UCS (Min-Heap ordered by <span className="mono">g(n)</span>):</strong> Equivalent to Dijkstra&rsquo;s
                  algorithm specialized to a single goal. Expands concentric <em>cost contours</em> instead of hop rings.
                </li>
                <li>
                  <strong>DFS &amp; DLS (LIFO Stack):</strong> Keeps only the current path plus siblings along that path
                  in RAM (<span className="mono">O(bm)</span>). Depth-Limited Search (<span className="mono">DLS</span>)
                  cuts off branches beyond limit <span className="mono">ℓ</span> so infinite paths cannot hang it.
                </li>
                <li>
                  <strong>IDS (Iterative Deepening Search):</strong> Runs <span className="mono">DLS</span> repeatedly for{' '}
                  <span className="mono">ℓ = 0, 1, 2, …</span>—getting BFS&rsquo;s completeness &amp; shallowest-depth
                  optimality at DFS&rsquo;s <span className="mono">O(bd)</span> memory!
                </li>
                <li>
                  <strong>Bidirectional Search:</strong> Runs one search forward from <span className="mono">S</span>{' '}
                  and one backward from <span className="mono">G</span>, slashing work from <span className="mono">bᵈ</span>{' '}
                  to <span className="mono">2·b^(d/2)</span>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'worked-6node-trace',
          title: 'Worked 6-Node Trace: Why BFS Fails Weighted Optimality & UCS Wins',
          subtitle: 'Hand-trace S, A, B, C, D, G where a 2-hop trap costs 18 while a 4-hop detour costs 8.',
          tag: 'Worked Trace',
          takeaway: 'BFS returns the 2-hop S → C → G route (cost 18), whereas UCS postpones popping G until S → A → B → D → G arrives at cost 8.',
          visual: (
            <StateTrace
              title="6-Node Weighted Graph: Edges S-A(2), S-C(9), A-B(2), A-C(1), B-D(2), C-G(9), D-G(2)"
              columns={['Algorithm / Event', 'Frontier / Closed State', 'Comparison']}
              steps={[
                {
                  label: 'Graph Setup',
                  summary: 'Two paths to G: shallow 2-hop S→C→G (cost 18) vs. deep 4-hop S→A→B→D→G (cost 8).',
                  status: 'normal',
                  state: {
                    'BFS Frontier': '[S(g=0, d=0)]',
                    'UCS Min-Heap': '[(0, S)]',
                    'IDS Limit L': 'L=0: [S]',
                    'Best Goal Cost': 'none yet (optimal C* = 8)',
                  },
                },
                {
                  label: 'BFS Pops S, A, then C',
                  summary: 'BFS sees C at depth 1 (g=9), then pops C before B can reach D→G, returning S→C→G!',
                  status: 'fault',
                  state: {
                    'BFS Frontier': 'Popped S, A, C → found G at d=2!',
                    'UCS Min-Heap': '[(3, C), (4, B)] (after relaxing A→C=3)',
                    'IDS Limit L': 'L=2 finds S→C→G (d=2)',
                    'Best Goal Cost': 'BFS = 18 (SUBOPTIMAL by +10!)',
                  },
                },
                {
                  label: 'UCS Pops C(3), Sees G(12)',
                  summary: 'UCS relaxes C→G to g=12, pushes (12, G), and DOES NOT stop because (4, B) is cheaper!',
                  status: 'normal',
                  state: {
                    'BFS Frontier': 'Already terminated with cost 18',
                    'UCS Min-Heap': '[(4, B), (12, G)]',
                    'IDS Limit L': 'Terminated at L=2 (cost 18)',
                    'Best Goal Cost': 'UCS candidate G at g=12 (still in heap)',
                  },
                },
                {
                  label: 'UCS Pops B(4) → D(6) → G(8)',
                  summary: 'D relaxes D→G to g=8 < 12; UCS finally pops (8, G) as minimum and proves optimality!',
                  status: 'ok',
                  state: {
                    'BFS Frontier': 'Returned S→C→G (cost 18)',
                    'UCS Min-Heap': 'Popped (8, G) < (12, G stale)',
                    'IDS Limit L': 'Returned S→C→G (cost 18)',
                    'Best Goal Cost': 'UCS = 8 (S→A→B→D→G OPTIMAL!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through step 2 and step 3 above carefully—this single 6-node graph explains two classic AI pitfalls:
              </p>
              <ol>
                <li>
                  <strong>BFS &amp; IDS measure depth, not cost:</strong> Both stop at <span className="mono">S → C → G</span>{' '}
                  because it has only 2 hops, completely ignoring that edge <span className="mono">S–C</span> costs 9!
                </li>
                <li>
                  <strong>Why UCS goal-tests on POP, not push:</strong> When UCS expands <span className="mono">C</span>{' '}
                  at <span className="mono">g=3</span>, it generates <span className="mono">G</span> at{' '}
                  <span className="mono">g=12</span>. Had it stopped on generation, it would have returned 12! Waiting
                  until <span className="mono">G</span> reaches the top of the min-heap lets{' '}
                  <span className="mono">B(4) → D(6) → G(8)</span> overtake <span className="mono">12</span>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'uninformed-interactive-lab',
          title: 'Interactive Lab: Step Through BFS, UCS, DFS & IDS Live',
          subtitle: 'Watch frontier order, closed sets, and toggle DFS cycle detection OFF to trigger an infinite loop.',
          tag: 'Interactive Lab',
          visual: <UninformedSearchFrontierLab />,
          notes: (
            <>
              <p>
                Try these four quick experiments inside the simulator:
              </p>
              <ol>
                <li>
                  Select <strong>BFS</strong> and step to completion: watch <span className="mono">G</span> get popped
                  via <span className="mono">S → C → G</span> at cost <strong>18</strong>.
                </li>
                <li>
                  Select <strong>UCS</strong>: notice at Step 3 that <span className="mono">A → C</span> relaxes{' '}
                  <span className="mono">C</span> from 9 down to 3, and at Step 4 <span className="mono">G(12)</span>{' '}
                  sits in the heap behind <span className="mono">B(4)</span> until <span className="mono">D(6)</span>{' '}
                  discovers <span className="mono">G(8)</span>.
                </li>
                <li>
                  Select <strong>DFS</strong> with <em>Cycle Detection OFF</em>: watch Tree-Search DFS bounce{' '}
                  <span className="mono">S → A → S → A</span> infinitely. Toggle <em>Cycle Detection ON</em> to watch
                  Graph-Search DFS escape cleanly.
                </li>
                <li>
                  Select <strong>IDS</strong>: watch depth limits <span className="mono">L = 0, 1, 2</span> restart from{' '}
                  <span className="mono">S</span> while storing only the active stack.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'proofs-bounds-and-scaling',
      number: '1.3.2',
      title: 'Completeness/Optimality Proofs, Bounds & Production Scaling',
      depth: 'internals',
      summary:
        'Prove why UCS requires positive step costs, why IDS costs only ~11% overhead at b=10, why Bidirectional search cuts exponents in half, and how production routers scale.',
      terms: [
        'completeness',
        'optimality',
        'IDS overhead',
        'bidirectional termination',
        'epsilon step cost',
      ],
      slides: [
        {
          id: 'uninformed-formal-proofs',
          title: 'Formal Proofs: UCS Optimality, IDS Overhead & Bidirectional Speedup',
          subtitle: 'Every guarantee depends on an explicit precondition—know the exact edge case where each breaks.',
          tag: 'Formal Proofs',
          takeaway: 'UCS is complete and optimal iff every step cost >= epsilon > 0; IDS repeats upper levels yet adds only a b/(b-1) factor over BFS.',
          visual: (
            <Derivation
              title="Completeness, Optimality & Complexity Derivations"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'UCS Optimality on Pop (Inductive Cost Monotonicity)',
                  tex: 'g(\\text{pop}_1) \\le g(\\text{pop}_2) \\le \\dots \\implies g(\\text{first goal popped}) = C^*',
                  note: 'Since every step cost c >= 0, pushing children never creates a priority smaller than the popped parent. Therefore popped g-values are monotonically non-decreasing, so the first goal popped must equal C*.',
                },
                {
                  label: 'UCS Completeness Requires Step Cost Floor epsilon > 0',
                  tex: '\\forall (s, a, s\'),\\; c(s,a,s\') \\ge \\epsilon > 0 \\implies \\text{depth} \\le \\lfloor C^* / \\epsilon \\rfloor',
                  note: 'If 0-cost cycles exist (c = 0), UCS can spin inside an infinite zero-cost branch forever and never reach a positive-cost goal!',
                },
                {
                  label: 'IDS Total Nodes vs. BFS (Why Re-expanding Upper Levels Is Cheap)',
                  tex: 'N_{\\text{IDS}} = (d)b + (d-1)b^2 + \\dots + (1)b^d \\le b^d \\left(\\frac{b}{b-1}\\right)^2 \\quad (\\text{for } b=10,\\; \\text{ratio} \\approx 1.23)',
                  note: 'Most nodes live on the bottom leaf layer d. Even though IDS restarts from depth 0 repeatedly, the bottom layer is expanded once—adding only ~11% (BFS-style goal test on gen) to ~23% overhead for b=10 while saving O(b^d) RAM!',
                },
                {
                  label: 'Bidirectional Search Speedup & Meet-in-the-Middle Condition',
                  tex: '2 \\cdot b^{d/2} \\ll b^d \\quad \\text{AND stop iff } g_F(u) + g_B(v) \\ge \\mu',
                  note: 'In weighted bidirectional Dijkstra, finding the first shared node u does NOT guarantee optimality! You must maintain best total path mu = min(g_F(x)+g_B(x)) and stop only when top_F + top_B >= mu.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two equations here deserve extra attention because they appear in senior algorithms and routing interviews:
              </p>
              <ul>
                <li>
                  <strong>Why IDS isn&rsquo;t wasteful:</strong> At branching factor <span className="mono">b = 10</span>{' '}
                  and depth <span className="mono">d = 5</span>, BFS expands up to <span className="mono">111,110</span>{' '}
                  nodes (keeping them all in RAM), whereas IDS expands <span className="mono">123,450</span> nodes—only
                  11% more CPU work while shrinking peak memory from <span className="mono">10⁵</span> nodes to{' '}
                  <span className="mono">50</span> nodes!
                </li>
                <li>
                  <strong>Weighted Bidirectional Termination (<span className="mono">top_F + top_B ≥ μ</span>):</strong>{' '}
                  In unweighted BFS, meeting at the first shared node immediately gives the shortest hop path. In
                  weighted graphs, the first intersection might belong to a high-cost shortcut while a slightly deeper
                  joint path has lower total sum <span className="mono">μ</span>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'uninformed-complexity-chart',
          title: 'Asymptotic Explosion at b = 10, d = 6 (Log Scale)',
          subtitle: 'Compare memory and node-generation counts across all five uninformed algorithms.',
          tag: 'Complexity Comparison',
          takeaway: 'At b=10, d=6, BFS needs gigabytes of RAM for 10^6+ frontier states, whereas IDS uses ~60 stack frames and Bidirectional touches ~2,000 nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Nodes Held in RAM (Peak Space) for b = 10, d = 6, m = 12"
                defaultScale="log"
                items={[
                  {
                    label: 'BFS / UCS (Frontier + Reached)',
                    sublabel: 'O(b^d) exponential RAM',
                    value: 1111111,
                    displayValue: '~1.11M nodes',
                    tone: 'danger',
                  },
                  {
                    label: 'Bidirectional BFS',
                    sublabel: 'O(b^(d/2)) two half-balls',
                    value: 2222,
                    displayValue: '~2,222 nodes',
                    tone: 'ok',
                  },
                  {
                    label: 'DFS (Tree Path Only, m=12)',
                    sublabel: 'O(b·m) linear in max depth',
                    value: 120,
                    displayValue: '120 nodes',
                    tone: 'warn',
                  },
                  {
                    label: 'IDS (Iterative Deepening)',
                    sublabel: 'O(b·d) linear in goal depth',
                    value: 60,
                    displayValue: '60 nodes',
                    tone: 'accent',
                  },
                ]}
                footnote="Note: BFS/UCS remain O(b^d) in both time and space. IDS achieves O(b·d) space with O(b^d) time. DFS is O(b·m) space but O(b^m) time and incomplete on infinite graphs."
              />

              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                  <thead>
                    <tr>
                      <th>Algorithm</th>
                      <th>Complete?</th>
                      <th>Optimal?</th>
                      <th>Time</th>
                      <th>Space</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>BFS</td><td>Yes (if b finite)</td><td>Yes (if unit cost)</td><td className="mono">O(bᵈ)</td><td className="mono">O(bᵈ)</td></tr>
                    <tr><td>UCS</td><td>Yes (if c ≥ ε &gt; 0)</td><td>Yes (general c ≥ 0)</td><td className="mono">O(b^(1+⌊C*/ε⌋))</td><td className="mono">O(b^(1+⌊C*/ε⌋))</td></tr>
                    <tr><td>DFS (Tree)</td><td>No (loops/∞ depth)</td><td>No</td><td className="mono">O(bᵐ)</td><td className="mono">O(b·m)</td></tr>
                    <tr><td>IDS</td><td>Yes (if b finite)</td><td>Yes (if unit cost)</td><td className="mono">O(bᵈ)</td><td className="mono">O(b·d)</td></tr>
                    <tr><td>Bidirectional</td><td>Yes (reversible G)</td><td>Yes (with μ stop)</td><td className="mono">O(b^(d/2))</td><td className="mono">O(b^(d/2))</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look closely at the trade-off triangle: <strong>BFS/UCS</strong> pay exponential RAM to avoid re-expanding
              states; <strong>IDS</strong> trades modest CPU re-expansion (~11–23% when <span className="mono">b=10</span>)
              to drop RAM from exponential to linear; and <strong>Bidirectional Search</strong> exponentially shrinks{' '}
              <em>both</em> time and RAM whenever the goal state is known explicitly and backward predecessors can be
              generated efficiently.
            </p>
          ),
        },
        {
          id: 'uninformed-production-sota',
          title: 'Production Triage & Modern Large-Graph Search',
          subtitle: 'Why naive Python sets OOM in real state spaces, and how engines deduplicate billions of states.',
          tag: 'Production & SOTA',
          fragments: 2,
          takeaway: 'Production engines keep search tractable via compact bit-packed state keys, Zobrist/Bloom closed sets, and bidirectional meet-in-the-middle bounds.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Common Production Outages
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li><strong>Zero-Cost Loop Hang:</strong> An edge cost <span className="mono">0.0</span> (e.g., free transfer or rounded float cost) causes UCS to spin indefinitely inside a 0-cost cycle.</li>
                    <li><strong>Closed-Set OOM:</strong> Storing full Python <span className="mono">dict</span> state objects in <span className="mono">reached</span> uses ~300+ bytes per state—blowing 32 GiB at ~100M states.</li>
                    <li><strong>Silent Bidirectional Suboptimality:</strong> Stopping weighted bidirectional search on first overlap returns wrong routes when edge weights vary wildly.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Modern Scaling Techniques (2024–2026)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li><strong>Bitboard / Zobrist Hashing:</strong> Compress puzzle/board states into 64-bit integers + flat open-addressed hash tables (10× smaller than object pointers).</li>
                    <li><strong>Frontier Compression / Disk-Backed BFS:</strong> External-memory BFS (like Korf&rsquo;s Rubik&rsquo;s Cube / 15-puzzle solvers) sorts frontier chunks on NVMe SSDs to eliminate RAM ceilings.</li>
                    <li><strong>Meet-in-the-Middle (MM / NBS):</strong> Modern bidirectional frameworks guarantee <span className="mono">C*</span> optimality using lower-bound priority pairings.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Staff Triage Checklist for Search OOMs">
                Before rewriting an algorithm in C++, inspect <strong>state representation size</strong> and{' '}
                <strong>branching symmetry</strong>: canonicalizing symmetric states (e.g., sorting interchangeable
                inventory items) or packing states into 64-bit bitmasks often cuts frontier RAM by 10–100× immediately.
              </Callout>
              <p>
                And whenever you cannot afford <span className="mono">O(bᵈ)</span> closed-set RAM, remember{' '}
                <strong>IDS</strong> (and its heuristic cousin <span className="mono">IDA*</span> in Chapter 2): linear
                stack memory scales cleanly even on constrained embedded planners.
              </p>
            </>
          ),
        },
        {
          id: 'check-uninformed-bounds',
          title: 'Retrieval Check: Uninformed Search Guarantees & Edge Cases',
          subtitle: 'Identify which algorithm stays both optimal and memory-safe under zero-cost edges or tight RAM.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A warehouse routing graph has integer edge weights >= 1 and branching factor b = 10, with shortest solution depth d = 8. The planner runs on an embedded controller with only 4 MiB of RAM. Meanwhile, a second team builds a transit router with bidirectional Dijkstra and stops the instant forward and backward searches expand the same hub node."
              prompt="Which diagnosis correctly identifies BOTH the embedded planner choice and the transit router bug?"
              options={[
                {
                  id: 'a',
                  label: 'Use BFS on the embedded controller (minimal RAM), and the transit router is already optimal upon first hub intersection',
                  detail: 'BFS uses O(b^d) RAM (~10^8 nodes), blowing 4 MiB',
                },
                {
                  id: 'b',
                  label: 'Use Tree-Search DFS on the embedded controller for optimality, and switch transit to IDS',
                  detail: 'DFS is neither complete on cycles nor optimal',
                },
                {
                  id: 'c',
                  label: 'Use UCS on the embedded controller because min-heaps use O(bd) memory',
                  detail: 'UCS also stores O(b^(1+C*/eps)) nodes in RAM',
                },
                {
                  id: 'd',
                  label: 'If unit-cost hops suffice, IDS fits the 4 MiB RAM budget in O(bd) space (otherwise weighted needs memory-bounded search); the transit router has a bug because weighted bidirectional search must track best joint path mu and continue until top_F + top_B >= mu',
                  detail: 'First intersection in weighted bidirectional Dijkstra is NOT guaranteed to be the shortest path',
                },
              ]}
              correctId="d"
              explanation="At b=10, d=8, BFS/UCS need space for ~10^8 nodes (gigabytes), crashing a 4 MiB controller, whereas IDS needs only O(bd) = 80 nodes (optimal for unit costs; for weighted costs, Chapter 2 covers IDA*/SMA*). In weighted bidirectional Dijkstra, stopping on the first shared node can miss a cheaper route through a slightly deeper intersection—you must wait until top_F + top_B >= mu."
            />
          ),
          terms: ['iterative deepening', 'bidirectional termination', 'space complexity', 'optimality'],
          notes: (
            <p>
              With blind search foundations solid, Chapter 2 introduces <strong>heuristics</strong>{' '}
              <span className="mono">h(n)</span> so our frontier stops expanding blindly in all directions and heads
              straight toward the goal.
            </p>
          ),
        },
      ],
    },
  ],
};
