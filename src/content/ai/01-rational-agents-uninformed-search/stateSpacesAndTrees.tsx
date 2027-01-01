import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function StateSpaceVsSearchTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a 4-node cyclic state space graph and its infinitely unrolling search tree when cycles are not pruned"
    >
      <defs>
        <marker id="stArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="stTrap" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: State Space Graph */}
      <rect x="14" y="14" width="315" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="171" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. State Space Graph (4 Distinct States)
      </text>
      <text x="171" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Each world configuration appears ONCE
      </text>

      {/* Undirected/bidirectional edges */}
      <line x1="86" y1="125" x2="162" y2="85" stroke="var(--accent)" strokeWidth="2" />
      <line x1="86" y1="125" x2="162" y2="168" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="176" y1="95" x2="176" y2="155" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="192" y1="85" x2="262" y2="125" stroke="var(--ok)" strokeWidth="2" />
      <line x1="192" y1="168" x2="262" y2="125" stroke="var(--border-strong)" strokeWidth="2" />

      {[
        { id: 'S', x: 70, y: 125, fill: 'var(--accent-soft)', stroke: 'var(--accent)', fg: 'var(--accent)' },
        { id: 'A', x: 176, y: 80, fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', fg: 'var(--text)' },
        { id: 'B', x: 176, y: 172, fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', fg: 'var(--text)' },
        { id: 'G', x: 278, y: 125, fill: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={19} fill={n.fill} stroke={n.stroke} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={n.fg}>
            {n.id}
          </text>
        </g>
      ))}
      <text x="171" y="216" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Undirected edge S ↔ A creates a 2-step cycle!
      </text>

      {/* Right: Unrolled Search Tree */}
      <rect x="350" y="14" width="436" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="568" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        2. Unrolled Search Tree (Infinite Without Cycle Check!)
      </text>
      <text x="568" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Each tree node = a PATH from S, so states repeat exponentially
      </text>

      {/* Depth 0: S */}
      <line x1="568" y1="84" x2="468" y2="118" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#stTrap)" />
      <line x1="568" y1="84" x2="668" y2="118" stroke="var(--border-strong)" strokeWidth="1.8" />
      <circle cx="568" cy="76" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="568" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">S</text>

      {/* Depth 1: A, B */}
      <line x1="468" y1="138" x2="412" y2="174" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#stTrap)" />
      <line x1="468" y1="138" x2="468" y2="174" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="468" y1="138" x2="524" y2="174" stroke="var(--ok)" strokeWidth="1.8" />
      <circle cx="468" cy="128" r="14" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="468" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">A</text>

      <line x1="668" cy="128" x2="625" y2="174" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="668" y1="138" x2="710" y2="174" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="668" cy="128" r="14" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="668" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B</text>

      {/* Depth 2 */}
      {[
        { id: 'S!', x: 408, stroke: 'var(--danger)', fill: 'var(--danger-soft)', fg: 'var(--danger)' },
        { id: 'B', x: 468, stroke: 'var(--border-strong)', fill: 'var(--bg-elevated)', fg: 'var(--text)' },
        { id: 'G', x: 526, stroke: 'var(--ok)', fill: 'var(--ok-soft)', fg: 'var(--ok)' },
        { id: 'S!', x: 625, stroke: 'var(--danger)', fill: 'var(--danger-soft)', fg: 'var(--danger)' },
        { id: 'G', x: 710, stroke: 'var(--ok)', fill: 'var(--ok-soft)', fg: 'var(--ok)' },
      ].map((n, idx) => (
        <g key={`${n.id}-${idx}`}>
          <circle cx={n.x} cy={184} r="13" fill={n.fill} stroke={n.stroke} strokeWidth="1.8" />
          <text x={n.x} y={188} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={n.fg}>
            {n.id}
          </text>
        </g>
      ))}

      <text x="568" y="218" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">
        S → A → S → A → … repeats infinitely unless Reached/Closed blocks S!
      </text>
    </svg>
  );
}

const GRAPH_SEARCH_CODE = `import heapq

def uniform_cost_graph_search(start, is_goal, neighbors):
    # Priority queue entries: (path_cost_g, state, path)
    frontier = [(0, start, [start])]
    # Best known cost g(s) to reach each state so far
    best_g = {start: 0}
    closed = set()

    while frontier:
        g, state, path = heapq.heappop(frontier)
        if state in closed:
            continue  # Skip stale duplicate heap entry
        closed.add(state)

        if is_goal(state):  # Goal test ONLY on pop!
            return path, g

        for next_state, step_cost in neighbors(state):
            if next_state in closed:
                continue
            cand_g = g + step_cost
            if cand_g < best_g.get(next_state, float("inf")):
                best_g[next_state] = cand_g
                heapq.heappush(frontier, (cand_g, next_state, path + [next_state]))
    return None, float("inf")`;

export const stateSpacesAndTreesTopic: Topic = {
  id: 'state-spaces-and-trees',
  number: '1.2',
  title: 'State Spaces vs. Search Trees & Cycle-Detection Traps',
  summary:
    'Formalize search problems as 5-tuples, distinguish physical state graphs from unrolled search trees, and avoid subtle cycle-detection and premature-pruning bugs.',
  status: 'ready',
  sections: [
    {
      id: 'problem-formulation-and-traps',
      number: '1.2.1',
      title: 'Problem Formulation, Search Trees & Graph-Search Traps',
      depth: 'concept',
      summary:
        'How state spaces collapse exponential paths, why naive tree search diverges on cycles, and why naive boolean visited sets break cost-optimal search.',
      terms: [
        'state space',
        'search tree',
        'frontier',
        'reached set',
        'closed set',
        'redundant path',
        'cycle trap',
      ],
      slides: [
        {
          id: 'search-problem-primer',
          title: 'Formulating a Search Problem (5-Tuple Primer)',
          subtitle: 'Before searching, strip away irrelevant world detail into an abstract state transition model.',
          tag: 'Problem Formulation',
          fragments: 2,
          takeaway: 'Every deterministic search problem reduces to 5 components: Initial State, Actions, Transition Model, Goal Test, and Step Cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Abstraction Before Computation
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  When routing a delivery van from Warehouse <span className="mono">S</span> to Customer{' '}
                  <span className="mono">G</span>, the solver does not need tree leaf colors or radio volume.
                  Formulating a problem means choosing the minimal <strong>state representation</strong> and rules that
                  preserve exact solution costs.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The 5 Formal Components
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Initial State (<span className="mono">s₀</span>):</strong> Starting configuration.</li>
                      <li><strong>Actions(<span className="mono">s</span>):</strong> Legal moves from state <span className="mono">s</span>.</li>
                      <li><strong>Transition Model (<span className="mono">Result(s, a)</span>):</strong> Next state <span className="mono">s&apos;</span> after action <span className="mono">a</span>.</li>
                      <li><strong>Goal Test (<span className="mono">IsGoal(s)</span>):</strong> Boolean check for target state(s).</li>
                      <li><strong>Action Cost (<span className="mono">c(s, a, s&apos;) &gt; 0</span>):</strong> Non-negative step cost.</li>
                    </ol>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Search Data Structures
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Search Node:</strong> Wrapper holding <span className="mono">(state, parent, action, path_cost g, depth)</span>.</li>
                      <li><strong>Frontier (Open Set):</strong> Boundary of generated but not yet expanded nodes.</li>
                      <li><strong>Reached / Closed Set:</strong> States already discovered/expanded to prevent redundant work.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical distinction between a <strong>state</strong> and a <strong>search node</strong>:
              </p>
              <ul>
                <li>
                  A <strong>state</strong> is a physical configuration in the world (for example, &ldquo;van is at
                  Intersection C&rdquo;).
                </li>
                <li>
                  A <strong>search node</strong> is a bookkeeping data structure inside the solver representing a{' '}
                  <em>specific path</em> from <span className="mono">s₀</span> to that state, storing{' '}
                  <span className="mono">parent</span> pointers and cumulative cost <span className="mono">g(n)</span>.
                  Two different search nodes can wrap the exact same state via two different routes!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'state-space-vs-tree-diagram',
          title: 'State Space Graph vs. Unrolled Search Tree',
          subtitle: 'Why a tiny 4-state graph unrolls into an infinite search tree if you forget cycle detection.',
          tag: 'Core Contrast',
          takeaway: 'A finite cyclic state space has finite states |V|, yet its unrolled search tree has infinitely many paths unless graph search tracks reached states.',
          visual: <StateSpaceVsSearchTreeSvg />,
          notes: (
            <>
              <p>
                Compare the left and right panels carefully:
              </p>
              <ul>
                <li>
                  <strong>Left (State Space Graph):</strong> Has only <strong>4 vertices</strong> (<span className="mono">S, A, B, G</span>). Each world state appears once. Because roads are two-way (<span className="mono">S ↔ A</span>), the graph contains cycles.
                </li>
                <li>
                  <strong>Right (Search Tree):</strong> Unrolls all possible action sequences starting at{' '}
                  <span className="mono">S</span>. Depth 0 has <span className="mono">S</span>; depth 1 expands{' '}
                  <span className="mono">A, B</span>; depth 2 immediately generates <span className="mono">S!</span> again
                  from both <span className="mono">A</span> and <span className="mono">B</span>.
                </li>
              </ul>
              <p>
                On a <span className="mono">10 × 10</span> grid (only <span className="mono">100</span> states!), an
                unpruned search tree of depth 20 already has up to <span className="mono">4²⁰ ≈ 1.1 × 10¹²</span>{' '}
                nodes—almost all of them redundant revisits!
              </p>
            </>
          ),
        },
        {
          id: 'cycle-and-pruning-traps',
          title: 'Worked Example: Two Subtle Cycle & Pruning Traps',
          subtitle: 'Why simply keeping a boolean visited set fixes Tree Search loops—yet silently breaks optimal weighted search!',
          tag: 'Worked Traps',
          fragments: 2,
          takeaway: 'A naive boolean visited-on-generation set breaks weighted search when a long cheap path arrives after a short expensive path.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Trap 1: Missing Cycle Check (Tree Search)
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.5 }}>
                    Edges: S ↔ A (1), A → G (5)<br />
                    DFS pushes [A, ...]. Pops A.<br />
                    Pushes S (first alphabetically!), G.<br />
                    Pops S → pushes A → pops A → pops S…
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Even though <span className="mono">G</span> sits just 2 steps away, depth-first Tree Search loops{' '}
                    <span className="mono">S → A → S → A</span> forever and is <strong>incomplete</strong> on cyclic
                    graphs.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Trap 2: Naive Boolean Visited-on-Push
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.5 }}>
                    Edges: S→C (9), S→A (2), A→C (1), C→G (9)<br />
                    1. Pop S: marks C &amp; A visited! (g(C)=9)<br />
                    2. Pop A: sees C at g=3 &lt; 9,<br />
                    &nbsp;&nbsp;&nbsp;but C in visited → DROPPED!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Marking <span className="mono">visited.add(C)</span> on generation blocks the cheaper{' '}
                    <span className="mono">S→A→C</span> (<span className="mono">g=3</span>) update! Weighted search
                    must store <span className="mono">best_g[s]</span> and only close on <strong>pop</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Both traps routinely bite engineers implementing graph search from memory:
              </p>
              <ul>
                <li>
                  <strong>Trap 1 (Infinite Loops):</strong> Happens whenever your frontier is LIFO (DFS) or when the goal
                  is unreachable in BFS without a <span className="mono">reached</span> set. Always distinguish{' '}
                  <em>path-cycle checking</em> (walking parent pointers or maintaining a current-path set for linear-space
                  DFS/IDS) from <em>global graph-search deduplication</em> (keeping <span className="mono">reached</span>{' '}
                  in memory).
                </li>
                <li>
                  <strong>Trap 2 (Premature Pruning):</strong> In unweighted BFS, the first time a node is generated, it is
                  guaranteed to have minimum hop depth, so marking <span className="mono">visited</span> on push is safe.
                  In <em>weighted</em> graphs (UCS / Dijkstra / <span className="mono">A*</span>), the first path to
                  generate a node can be arbitrarily expensive—so you must compare <span className="mono">cand_g &lt; best_g[s]</span>{' '}
                  and only finalize (<span className="mono">closed.add(s)</span>) + goal-test when{' '}
                  <span className="mono">s</span> is <strong>popped</strong> at the minimum priority!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'graph-search-code-walkthrough',
          title: 'Reference Implementation: Safe Weighted Graph Search',
          subtitle: 'Step through how best_g and closed work together with a lazy-deletion min-heap.',
          tag: 'Code Walkthrough',
          takeaway: 'Using a lazy-deletion min-heap with best_g[state] and closed-on-pop avoids O(N) heap decrease-key scans in Python/C++.',
          visual: (
            <CodeWalkthrough
              title="Safe Uniform-Cost Graph Search (Lazy-Deletion Heap)"
              filename="ucs_graph_search.py"
              language="python"
              code={GRAPH_SEARCH_CODE}
              steps={[
                {
                  title: 'Initialize Heap & best_g Map',
                  lines: [4, 5, 6, 7, 8],
                  tag: 'Init',
                  explanation:
                    'frontier is a min-heap ordered by cumulative cost g. best_g tracks the lowest g discovered so far for each state; closed tracks states whose optimal g is finalized.',
                },
                {
                  title: 'Pop & Skip Stale Heap Entries',
                  lines: [10, 11, 12, 13, 14],
                  tag: 'Lazy Delete',
                  explanation:
                    'Instead of mutating entries inside Python heapq, we push improved duplicates and simply skip any popped state already in closed.',
                },
                {
                  title: 'Goal Test ONLY on Pop',
                  lines: [16, 17],
                  tag: 'Optimality Invariant',
                  explanation:
                    'Because every remaining heap entry has cost >= g, popping a goal state guarantees no cheaper path to any goal can exist (assuming step_cost >= 0).',
                },
                {
                  title: 'Relax Neighbors via best_g',
                  lines: [19, 20, 21, 22, 23, 24],
                  tag: 'Edge Relaxation',
                  explanation:
                    'Skip already-closed neighbors, and only push next_state when cand_g strictly beats best_g[next_state].',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why standard libraries like Python&rsquo;s <span className="mono">heapq</span> and C++&rsquo;s{' '}
                <span className="mono">std::priority_queue</span> do not expose a <span className="mono">decrease_key</span>{' '}
                method: pushing a new tuple with the better <span className="mono">cand_g</span> and skipping stale pops
                via <span className="mono">if state in closed: continue</span> preserves <span className="mono">O(E log V)</span>{' '}
                asymptotics with dramatically simpler, cache-friendlier code.
              </p>
              <MathFormula tex="g(n') = g(n) + c(n, a, n'), \quad \text{push iff } g(n') < \text{best\_g}[n']" display />
            </>
          ),
        },
        {
          id: 'check-state-space-traps',
          title: 'Retrieval Check: State Spaces & Graph-Search Traps',
          subtitle: 'Spot why a weighted router returns suboptimal paths when converted from BFS.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer converts a hop-count BFS router into a latency-weighted router by switching the queue to a min-heap ordered by cumulative latency g(n). However, they leave two lines unchanged from BFS: (1) marking visited.add(neighbor) immediately upon generating a neighbor, and (2) returning immediately if is_goal(neighbor) during expansion."
              prompt="What happens on a weighted network graph?"
              options={[
                {
                  id: 'a',
                  label: 'The router loops infinitely on cycles because min-heaps cannot handle undirected edges',
                  detail: 'visited.add prevents cycles, so infinite loops do not happen here',
                },
                {
                  id: 'b',
                  label: 'It remains 100% optimal because the min-heap always orders nodes by g(n)',
                  detail: 'Early goal-test on push ignores cheaper pending paths still in the heap',
                },
                {
                  id: 'c',
                  label: 'Both lines can return suboptimal paths: visited-on-push drops cheaper routes discovered later, and goal-test-on-push returns the first generated goal path rather than the lowest-cost popped path',
                  detail: 'Weighted search requires best_g relaxation and goal-testing only on pop',
                },
                {
                  id: 'd',
                  label: 'The min-heap degenerates into O(2^V) memory even with visited.add',
                  detail: 'visited.add caps insertions at most once per vertex',
                },
              ]}
              correctId="c"
              explanation="In weighted graphs, the first path to touch a node (either an intermediate node or the goal itself) is not guaranteed to be the cheapest path. Marking visited on generation blocks later edge relaxations, and goal-testing on generation returns immediately before cheaper paths in the priority queue are popped."
            />
          ),
          terms: ['visited-on-push', 'goal-test-on-pop', 'edge relaxation', 'lazy deletion'],
          notes: (
            <p>
              Both bugs stem from carrying unweighted BFS assumptions into weighted search: in BFS, hop depth grows
              monotonically by +1 per layer, so first-seen equals optimal. With arbitrary positive edge weights, only
              pop-order is monotonic in <span className="mono">g</span>.
            </p>
          ),
        },
      ],
    },
  ],
};
