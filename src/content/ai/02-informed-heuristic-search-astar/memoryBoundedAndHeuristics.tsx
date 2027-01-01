import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

const IDASTAR_CODE = `def ida_star(start, is_goal, neighbors, h):
    bound = h(start)
    path = [start]
    on_path = {start}

    def dfs(g, bound):
        node = path[-1]
        f = g + h(node)
        if f > bound:
            return f  # Exceeded f-contour; report min overshoot
        if is_goal(node):
            return "FOUND"

        min_next = float("inf")
        for nb, step_cost in neighbors(node):
            if nb in on_path:
                continue
            path.append(nb)
            on_path.add(nb)
            res = dfs(g + step_cost, bound)
            if res == "FOUND":
                return "FOUND"
            if res < min_next:
                min_next = res
            on_path.remove(nb)
            path.pop()
        return min_next

    while True:
        res = dfs(0, bound)
        if res == "FOUND":
            return list(path), bound
        if res == float("inf"):
            return None, float("inf")
        bound = res  # Next f-contour = smallest pruned f`;

export const memoryBoundedAndHeuristicsTopic: Topic = {
  id: 'memory-bounded-and-heuristics',
  number: '2.2',
  title: 'IDA*, SMA*, Pattern Databases & Landmark Heuristics',
  summary:
    'Break A*’s O(b^d) RAM ceiling using IDA* f-contours and SMA* parent backups, then engineer razor-sharp admissible heuristics via relaxed models, additive Pattern Databases, and Landmarks.',
  status: 'ready',
  sections: [
    {
      id: 'ida-star-and-sma-star',
      number: '2.2.1',
      title: 'Memory-Bounded Search: IDA* and SMA*',
      depth: 'mechanism',
      summary:
        'Replace BFS-style A* open/closed tables with iterative f-limit depth-first contours (IDA*) or bounded priority queues that back up forgotten f-values (SMA*).',
      terms: ['IDA*', 'f-contour', 'f-limit thrashing', 'SMA*', 'forgotten f-backup'],
      slides: [
        {
          id: 'memory-wall-primer',
          title: 'The O(b^d) Memory Wall & Memory-Bounded Vocabulary',
          subtitle: 'Standard A* runs out of RAM long before it runs out of CPU time—even on a 15-puzzle.',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway: 'A* stores every generated state in Open/Closed; IDA* shrinks RAM to O(bd) by thresholding on f = g + h instead of hop depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Why Standard A* Crashes on Combinatorial Puzzles
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Solving a random 24-puzzle or Rubik&rsquo;s Cube with <span className="mono">A*</span> generates
                  billions of states inside the <span className="mono">f ≤ C*</span> contour. At ~64 bytes per state,
                  even 1 billion open/closed entries demand 64 GiB of RAM—crashing the solver while the CPU is barely
                  warmed up.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      IDA* (Iterative Deepening A*)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Key Idea:</strong> Just as IDS replaces BFS&rsquo;s FIFO queue with depth limits <span className="mono">ℓ</span>, <span className="mono">IDA*</span> replaces <span className="mono">A*</span>&rsquo;s heap with an <span className="mono">f</span>-cost limit <span className="mono">bound</span>!</li>
                      <li><strong>Cutoff Rule:</strong> Prune any branch where <span className="mono">f(n) = g(n) + h(n) &gt; bound</span>.</li>
                      <li><strong>Next Contour:</strong> Update <span className="mono">bound ← min</span> of all pruned <span className="mono">f</span>-values from the previous pass.</li>
                      <li><strong>RAM:</strong> <span className="mono">O(b·d)</span> — linear in solution depth!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      SMA* (Simplified Memory-Bounded A*)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Key Idea:</strong> Use <em>all</em> available RAM (e.g., 4 GiB cap <span className="mono">M</span>) as an <span className="mono">A*</span> frontier—don&rsquo;t throw away cheap states if memory isn&rsquo;t full!</li>
                      <li><strong>Eviction Rule:</strong> When full, drop the <strong>worst (highest-<span className="mono">f</span>) leaf</strong> from the open tree.</li>
                      <li><strong>Parent Backup:</strong> Store the evicted leaf&rsquo;s <span className="mono">f</span>-value inside its parent so we remember how promising that forgotten subtree was!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of <span className="mono">IDA*</span> (Korf, 1985) and <span className="mono">SMA*</span> (Russell,
              1992) as two opposite strategies for living under a strict RAM ceiling: <span className="mono">IDA*</span>{' '}
              uses almost <em>zero</em> memory (only the current DFS call stack), whereas <span className="mono">SMA*</span>{' '}
              fills 100% of your allocated memory budget first and only forgets the least promising fringe nodes when
              forced.
            </p>
          ),
          references: [
            {
              label: 'Depth-First Iterative-Deepening: An Optimal Admissible Tree Search',
              authors: 'Richard E. Korf',
              venue: 'Artificial Intelligence',
              year: 1985,
              note: 'Introduced IDA* and proved optimal 15-puzzle solving within tiny memory.',
            },
          ],
        },
        {
          id: 'idastar-code-walkthrough',
          title: 'IDA* Implementation & Contour Update Mechanics',
          subtitle: 'Step through how IDA* tracks min_next across pruned leaves without a priority queue.',
          tag: 'Code Walkthrough',
          takeaway: 'IDA* needs zero Open/Closed hash maps—only a current-path cycle guard and the smallest f-value that exceeded bound.',
          visual: (
            <CodeWalkthrough
              title="Iterative Deepening A* (IDA*)"
              filename="ida_star.py"
              language="python"
              code={IDASTAR_CODE}
              steps={[
                {
                  title: 'Initialize First f-Contour at h(start)',
                  lines: [2, 3, 4],
                  tag: 'Init',
                  explanation:
                    'Because g(start)=0 and h is admissible, no solution can cost less than h(start). on_path prevents cycling along the active DFS stack.',
                },
                {
                  title: 'Prune Branches Exceeding bound',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Contour Cutoff',
                  explanation:
                    'If f > bound, immediately return f so the caller knows the tightest next contour threshold. Goal test happens only when f <= bound.',
                },
                {
                  title: 'Track Tightest Overshoot min_next',
                  lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
                  tag: 'DFS Recursion',
                  explanation:
                    'Explore each neighbor not already on the current DFS path, keeping the smallest pruned f returned across all child subtrees.',
                },
                {
                  title: 'Advance bound to Next f-Contour',
                  lines: [28, 29, 30, 31, 32, 33, 34],
                  tag: 'Outer Loop',
                  explanation:
                    'Each outer pass increases bound strictly to res (min_next). With admissible h, the first pass returning FOUND equals C*.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how clean <span className="mono">IDA*</span> is—no heap allocations, tremendous CPU L1 cache
              locality on the recursion stack, and <span className="mono">O(b·d)</span> RAM!
            </p>
          ),
        },
        {
          id: 'idastar-thrashing-and-sma',
          title: 'Worked Example: IDA* Real-Valued Thrashing vs. SMA* Backups',
          subtitle: 'Why IDA* stalls on continuous edge weights, and how SMA* remembers pruned subtrees.',
          tag: 'Edge Cases & Trade-Offs',
          fragments: 2,
          takeaway: 'On graphs with real-valued costs or many cycles (2D grids), IDA* either thrashes (1 new node per pass) or revisits diamonds; SMA* avoids re-work up to RAM M.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    IDA* Failure Mode: Real-Cost Thrashing
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.5 }}>
                    f values along frontier: 10.00, 10.01, 10.02, …<br />
                    Pass 1 (bound=10.00): expands 1 node.<br />
                    Pass 2 (bound=10.01): re-expands all + 1 node!<br />
                    Total work for N nodes = O(N²)!!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If every node has a distinct floating-point <span className="mono">f</span>, incrementing{' '}
                    <span className="mono">bound</span> to the next single <span className="mono">f</span> forces{' '}
                    <span className="mono">O(N²)</span> re-expansions! Fix: quantize costs or jump{' '}
                    <span className="mono">bound</span> by at least <span className="mono">Δ</span> (IDA*-CR).
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    How SMA* Backs Up Forgotten Subtrees
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.5 }}>
                    Max RAM = 3 nodes. Parent S has A(f=12), B(f=15).<br />
                    RAM full → Evict worst leaf B(f=15).<br />
                    Parent S caches forgotten_f(B) = 15.<br />
                    If A&apos;s subtree worsens to f=18 &gt; 15,<br />
                    SMA* regenerates B(f=15)!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <span className="mono">SMA*</span> is complete &amp; optimal whenever the optimal path length fits
                    in <span className="mono">M</span> nodes, though on cyclic grids it can still thrash if{' '}
                    <span className="mono">M</span> is much smaller than the <span className="mono">C*</span> frontier.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In addition to real-valued thrashing, remember a second major caveat of <span className="mono">IDA*</span>:{' '}
                because <span className="mono">IDA*</span> has no global <span className="mono">closed</span> table, on
                graphs with many short cycles or diamond grids (like a 4-connected 2D grid where multiple paths reach
                cell <span className="mono">(x, y)</span>), <span className="mono">IDA*</span> re-discovers the same
                grid cells exponentially many times! That is why <span className="mono">IDA*</span> shines on{' '}
                <em>tree-like</em> state spaces (15-puzzle, Rubik&rsquo;s Cube) while 2D road/grid maps use{' '}
                <span className="mono">A*</span> or hierarchical graphs.
              </p>
            </>
          ),
        },
        {
          id: 'ida-vs-astar-rule',
          title: 'Choosing Between A*, IDA*, and SMA* in Practice',
          subtitle: 'Match memory architecture to graph topology: sparse trees vs. dense diamond grids.',
          tag: 'Selection Guide',
          takeaway: 'Use A* on dense road/grid graphs with transposition cycles; use IDA* (with small transposition table) on deep puzzle trees that overflow RAM.',
          visual: (
            <div className="panel-box">
              <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Algorithm</th>
                    <th>Peak RAM</th>
                    <th>Duplicate / Diamond Handling</th>
                    <th>Best-Fit Domain</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>A*</strong></td>
                    <td className="mono">O(bᵈ) (All Open+Closed)</td>
                    <td>Full <span className="mono">best_g</span> deduplication</td>
                    <td>Road maps, game grids, robot 2D/3D lattices</td>
                  </tr>
                  <tr>
                    <td><strong>IDA*</strong></td>
                    <td className="mono">O(b·d) (DFS stack only)</td>
                    <td>Path-only (needs small cache for diamonds)</td>
                    <td>15/24-puzzle, Rubik&rsquo;s Cube, unit-cost trees</td>
                  </tr>
                  <tr>
                    <td><strong>SMA*</strong></td>
                    <td className="mono">O(M) (Fixed cap M)</td>
                    <td>Keeps best M nodes + parent backups</td>
                    <td>Strict memory budgets where C* &lt; M</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Hybrid solvers in puzzle AI (e.g., Korf&rsquo;s Rubik&rsquo;s Cube solvers) combine{' '}
              <span className="mono">IDA*</span> with a fixed-size <em>transposition table</em> (a small cache storing
              recent <span className="mono">(hash, bound)</span> pairs without resizing) plus{' '}
              <strong>Pattern Databases</strong>—the exact topic of Section 2.2.2!
            </p>
          ),
        },
      ],
    },
    {
      id: 'pattern-databases-and-landmarks',
      number: '2.2.2',
      title: 'Heuristic Engineering: Pattern Databases & Landmarks',
      depth: 'internals',
      summary:
        'Measure heuristic quality via effective branching factor b*, prove dominance h2 >= h1, and construct ultra-accurate admissible heuristics using additive Pattern Databases and ALT Landmarks.',
      terms: ['dominance', 'effective branching factor', 'relaxed problem', 'pattern database', 'ALT landmarks'],
      slides: [
        {
          id: 'dominance-and-b-star',
          title: 'Heuristic Dominance & Effective Branching Factor b*',
          subtitle: 'Higher admissible heuristics strictly prune more of the search tree—and we can take max() safely.',
          tag: 'Heuristic Theory',
          fragments: 2,
          takeaway: 'If h2(n) >= h1(n) everywhere (h2 dominates h1), A* with h2 expands a subset of the nodes expanded by h1; max(h1, h2) is always safe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Dominance &amp; Safe Combination
                    </div>
                    <MathFormula tex="h_2(n) \ge h_1(n) \;\forall n \implies \text{Expansions}(h_2) \subseteq \text{Expansions}(h_1)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because <span className="mono">A*</span> expands every node with <span className="mono">f(n) &lt; C*</span>{' '}
                      (i.e. <span className="mono">h(n) &lt; C* − g(n)</span>), raising <span className="mono">h</span>{' '}
                      toward <span className="mono">h*</span> strictly shrinks the expanded contour. Moreover, for any
                      admissible <span className="mono">h₁, …, hₖ</span>, <span className="mono">h(n) = max(h₁(n), …, hₖ(n))</span>{' '}
                      is both admissible and consistent (if components are consistent)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Effective Branching Factor b*
                    </div>
                    <MathFormula tex="N + 1 = 1 + b^* + (b^*)^2 + \dots + (b^*)^d" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If <span className="mono">A*</span> solves depth <span className="mono">d = 12</span> using{' '}
                      <span className="mono">N</span> nodes, <span className="mono">b*</span> is the branching factor of
                      a uniform tree of depth <span className="mono">d</span> with <span className="mono">N</span> nodes.
                      On the 8-puzzle (<span className="mono">d=12</span>): IDS needs ~3.6M nodes (<span className="mono">b*≈3.0</span>),
                      Misplaced Tiles needs ~227 (<span className="mono">b*≈1.42</span>), Manhattan needs ~73 (<span className="mono">b*≈1.24</span>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the astonishing leverage of <span className="mono">h</span>: even though Manhattan distance is just a
              few integer subtractions, shrinking <span className="mono">b*</span> from <span className="mono">3.0</span>{' '}
              down to <span className="mono">1.24</span> reduces search nodes at depth 12 by nearly{' '}
              <strong>50,000×</strong>!
            </p>
          ),
        },
        {
          id: 'pdb-and-landmarks-derivation',
          title: 'Additive Pattern Databases (PDBs) & ALT Landmarks',
          subtitle: 'How to synthesize tight, admissible, consistent heuristics automatically for puzzles and road graphs.',
          tag: 'Admissible Engineering',
          takeaway: 'Disjoint Pattern Databases sum exact subproblem costs without double-counting moves; ALT Landmarks exploit the triangle inequality from precomputed hub distances.',
          visual: (
            <Derivation
              title="Two Modern Families of Admissible Heuristics"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Relaxed Problems (Drop Constraints → Admissible Lower Bound)',
                  tex: 'h_{\\text{relaxed}}(s) = C^*_{\\text{relaxed}}(s) \\le C^*_{\\text{original}}(s)',
                  note: 'Every legal solution in the original problem remains legal in a problem with fewer rules (e.g., sliding tiles can pass through each other -> Manhattan Distance).',
                },
                {
                  label: '2. Disjoint Additive Pattern Databases (Culberson & Schaeffer; Korf & Felner)',
                  tex: 'h_{\\text{PDB}}(s) = \\sum_{i=1}^{k} \\text{PDB}_i(\\pi_i(s)) \\le h^*(s)',
                  note: 'Partition tiles/cubies into disjoint subsets P_i. Precompute a backward BFS table for each subset counting ONLY moves of tiles inside P_i. Because each physical move moves 1 tile (belonging to 1 subset), summing PDB_i never double-counts!',
                },
                {
                  label: '3. ALT Landmarks via Triangle Inequality (Goldberg & Harrelson, 2005)',
                  tex: 'd(u, G) \\ge \\max_{L \\in \\mathcal{L}} \\max\\big(d(L, G) - d(L, u),\\; d(u, L) - d(G, L)\\big)',
                  note: 'Precompute exact shortest distances from ~16 well-placed Landmarks L to every node in the road graph. At query time, O(|L|) array lookups yield a tight, consistent heuristic for ANY (u, G) pair!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two breakthroughs transformed real-world <span className="mono">A*</span> performance:
              </p>
              <ul>
                <li>
                  <strong>Additive Pattern Databases (PDBs):</strong> For a 15-puzzle (<span className="mono">10¹³</span>{' '}
                  states), splitting tiles into two 7-tile/8-tile disjoint groups lets each PDB fit comfortably in RAM
                  and solves random 15-puzzles optimally in <em>milliseconds</em> instead of days! (Watch the trap: if
                  PDBs count moves of <em>other</em> tiles, you may only take <span className="mono">max</span>, NOT{' '}
                  <span className="mono">sum</span>!).
                </li>
                <li>
                  <strong>ALT (<span className="mono">A*</span> + Landmarks + Triangle Inequality):</strong> Straight-line
                  Euclidean distance fails badly when rivers, mountains, or highway speeds distort travel time. By
                  precomputing distances to 16–32 perimeter <em>Landmarks</em>, ALT converts graph topology into a fast,
                  strictly consistent heuristic!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Disjoint Pattern Database Heuristics',
              authors: 'Richard E. Korf, Ariel Felner',
              venue: 'Artificial Intelligence',
              year: 2002,
            },
            {
              label: 'Computing the Shortest Path: A* Search Meets Graph Theory (ALT)',
              authors: 'Andrew V. Goldberg, Chris Harrelson',
              venue: 'SODA',
              year: 2005,
            },
          ],
        },
        {
          id: 'check-pdb-and-landmarks',
          title: 'Retrieval Check: Combining Pattern Databases & Landmarks',
          subtitle: 'Verify when two admissible heuristics can be summed vs. maxed without breaking optimality.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A solver engineer builds two Pattern Databases for the 15-puzzle: PDB_A stores exact moves required to solve tiles {1..8} (including moves made by tiles {9..15} to get out of the way), and PDB_B stores exact moves required to solve tiles {9..15} (also including moves of {1..8}). They propose h(s) = PDB_A(s) + PDB_B(s)."
              prompt="Why is h(s) = PDB_A(s) + PDB_B(s) unsafe for optimal A*, and how must they fix it?"
              options={[
                {
                  id: 'a',
                  label: 'It underestimates h* too much; multiplying by 2 makes it optimal',
                  detail: 'Summing overlapping costs overestimates rather than underestimates',
                },
                {
                  id: 'b',
                  label: 'Because both PDBs count moves of all 15 tiles, summing them double-counts shared moves and violates admissibility (h > h*); either take max(PDB_A, PDB_B) or count ONLY moves of tiles inside each disjoint subset',
                  detail: 'Additivity holds ONLY when each action cost is partitioned disjointly across databases',
                },
                {
                  id: 'c',
                  label: 'PDBs cannot be used in A* because they depend on the goal state',
                  detail: 'Standard heuristics always depend on the goal state',
                },
                {
                  id: 'd',
                  label: 'Using IDA* automatically makes summing non-disjoint PDBs optimal',
                  detail: 'IDA* still requires an admissible heuristic for optimality',
                },
              ]}
              correctId="b"
              explanation="When PDB_A counts moves of tiles {9..15} and PDB_B also counts moves of tiles {9..15}, adding PDB_A + PDB_B counts those moves twice, making h(s) > h*(s) (inadmissible). You may only sum heuristics whose action costs are disjointly partitioned (counting 0 cost for tiles outside the subset), or otherwise take max(PDB_A, PDB_B)."
            />
          ),
          terms: ['additive pattern database', 'disjoint partition', 'admissibility', 'max combination'],
          notes: (
            <p>
              This distinction—<em>disjoint action-cost partitioning</em> for <span className="mono">sum</span> vs.{' '}
              <em>general admissibility</em> for <span className="mono">max</span>—is the golden rule of composite
              heuristic design.
            </p>
          ),
        },
      ],
    },
  ],
};
