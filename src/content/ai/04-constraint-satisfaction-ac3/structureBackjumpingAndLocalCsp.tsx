import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function CutsetConditioningSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Australia constraint graph split by removing single cutset variable SA, turning the remaining chain WA-NT-Q-NSW-V into a backtrack-free tree"
    >
      <defs>
        <marker id="csArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Original cyclic graph */}
      <rect x="14" y="14" width="330" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="179" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Cyclic Graph (Cutset = {'{SA}'})
      </text>

      {[
        [66, 118, 130, 72],
        [130, 72, 224, 72],
        [224, 72, 286, 118],
        [286, 118, 224, 168],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="2" />
      ))}
      {[
        [66, 118, 176, 146],
        [130, 72, 176, 146],
        [224, 72, 176, 146],
        [286, 118, 176, 146],
        [224, 168, 176, 146],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={`sa-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      ))}

      {[
        { id: 'WA', x: 66, y: 118 },
        { id: 'NT', x: 130, y: 72 },
        { id: 'Q', x: 224, y: 72 },
        { id: 'NSW', x: 286, y: 118 },
        { id: 'V', x: 224, y: 168 },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={15} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      <circle cx="176" cy="146" r={17} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="176" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SA
      </text>
      <text x="179" y="196" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Pin SA = c (d=3 choices) &amp; delete its edges!
      </text>

      {/* Arrow */}
      <line x1="350" y1="110" x2="394" y2="110" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#csArr)" />
      <text x="372" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Fix SA</text>

      {/* Right: Remaining Tree */}
      <rect x="400" y="14" width="366" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="583" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Residual Tree (Solved in O(n·d²) Time!)
      </text>

      {[446, 514, 582, 650].map((x, i) => (
        <line key={i} x1={x + 16} y1="108" x2={x + 52} y2="108" stroke="var(--ok)" strokeWidth="2.2" />
      ))}

      {[
        { id: 'WA', x: 446 },
        { id: 'NT', x: 514 },
        { id: 'Q', x: 582 },
        { id: 'NSW', x: 650 },
        { id: 'V', x: 718 },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy="108" r={16} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
          <text x={n.x} y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {n.id}
          </text>
        </g>
      ))}

      <text x="583" y="154" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-secondary)">
        1. Backward pass: Directed Arc Consistency (V → WA)
      </text>
      <text x="583" y="170" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-secondary)">
        2. Forward pass: Greedy assignment WA → V with ZERO backtracks!
      </text>
      <text x="583" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Total Complexity: O(d^c · (n - c) · d²) = O(3¹ · 5 · 9)
      </text>
    </svg>
  );
}

export const structureBackjumpingAndLocalCspTopic: Topic = {
  id: 'structure-backjumping-and-local-csp',
  number: '4.3',
  title: 'Backjumping, Cutset Conditioning, Treewidth & Min-Conflicts',
  summary:
    'Jump straight over irrelevant choices with Conflict-Directed Backjumping, solve trees in linear time via cutset conditioning and treewidth bounds, and solve million-queen CSPs with O(1) Min-Conflicts.',
  status: 'ready',
  sections: [
    {
      id: 'cbj-treewidth-minconflicts',
      number: '4.3.1',
      title: 'Backjumping, Graph Decomposition & O(1) Min-Conflicts',
      depth: 'internals',
      summary:
        'Why chronological backtracking thrashes on independent subproblems, how bounded treewidth yields polynomial CSPs, and why Min-Conflicts conquers dense N-Queens.',
      terms: [
        'conflict-directed backjumping',
        'tree-structured CSP',
        'cycle cutset',
        'treewidth',
        'min-conflicts',
        'phase transition',
      ],
      slides: [
        {
          id: 'cbj-vs-chronological',
          title: 'Chronological Thrashing vs. Conflict-Directed Backjumping (CBJ)',
          subtitle: 'When a failure has nothing to do with the most recent variable, don’t waste exponential work flipping it!',
          tag: 'Intelligent Backtracking',
          fragments: 2,
          takeaway: 'Conflict-Directed Backjumping maintains a conflict set conf(X) of earlier variables that restricted D[X] and jumps directly to the deepest culprit in conf(X).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Chronological Backtracking Thrash
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.52 }}>
                    Order: Q=Red, NSW=Green, V=Blue, T=Red, SA=?<br />
                    SA borders Q(R), NSW(G), V(B) → D[SA] = ∅!<br />
                    Chronological BT steps back 1 level to T!<br />
                    Tries T=Green → SA still ∅!<br />
                    Tries T=Blue → SA still ∅!!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Tasmania (<span className="mono">T</span>) has <em>zero edges</em> to <span className="mono">SA</span>!
                    If 20 independent variables sit between <span className="mono">V</span> and{' '}
                    <span className="mono">SA</span>, chronological backtracking needlessly tries all{' '}
                    <span className="mono">3²⁰</span> combinations!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Conflict-Directed Backjumping (Prosser, 1993)
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.45rem', lineHeight: 1.52 }}>
                    conf(SA) = {'{Q, NSW, V}'} (T NOT in conf!)<br />
                    Deepest culprit in conf(SA) is V.<br />
                    CBJ jumps straight over T back to V,<br />
                    and merges conf(V) ← conf(V) ∪ conf(SA) \ {'{V}'}!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Merging conflict sets ensures chained failures backjump past <em>all</em> irrelevant middle layers!
                    (And in modern SAT/CP solvers, this generalizes to <strong>clause learning</strong>, Chapter 5!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice an important subtlety: Forward Checking already spots <span className="mono">D[SA] = ∅</span> as
              soon as <span className="mono">V = Blue</span> is assigned (before reaching <span className="mono">T</span>),
              so FC catches many 1-hop thrashing traps. Yet multi-hop conflicts through intermediate variables still
              defeat plain FC—which is why <strong>CBJ</strong> (and SAT/CP conflict clause learning in Chapter 5) remains
              indispensable.
            </p>
          ),
        },
        {
          id: 'tree-cutset-and-treewidth',
          title: 'Exploiting Structure: Tree CSPs, Cutset Conditioning & Treewidth',
          subtitle: 'Any tree-shaped CSP solves in linear time O(nd²) — and nearly-tree graphs inherit bounded-exponent tractability.',
          tag: 'Graph Structure',
          takeaway: 'Removing a cycle cutset S of size c turns the graph into a tree solvable in O(d^c (n-c) d^2); more generally, treewidth w bounds solver time to O(n d^(w+1)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CutsetConditioningSvg />

              <Derivation
                title="Structural Tractability Bounds"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Tree-Structured CSP Solver (No Backtracking!)',
                    tex: '\\text{Time} = O(n\\, d^2), \\quad \\text{Space} = O(n\\, d)',
                    note: 'Pick any root, topologically order parent -> child (n-1 edges). Run 1 backward pass making every arc (parent -> child) consistent in reverse order, then 1 forward pass picking any remaining valid value per node!',
                  },
                  {
                    label: '2. Cycle Cutset Conditioning (Cutset Size c)',
                    tex: '\\text{Time} = O\\big(d^c \\cdot (n - c)\\, d^2\\big)',
                    note: 'Find a small vertex subset S (size c) whose removal breaks all cycles. Try all d^c assignments to S; for each, prune neighbors and solve the remaining tree in O((n-c) d^2)!',
                  },
                  {
                    label: '3. Tree Decomposition & Bounded Treewidth w',
                    tex: '\\text{Time} = O\\big(n \\cdot d^{w+1}\\big), \\quad w = \\max |\\text{bag}| - 1',
                    note: 'Group overlapping constraints into bags arranged as a meta-tree. Merging each bag into a mega-variable of size <= w+1 yields a tree CSP of domain size <= d^(w+1)—polynomial whenever treewidth w is bounded!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Think of <strong>treewidth <span className="mono">w</span></strong> as measuring &ldquo;how close to a tree
              is this constraint graph?&rdquo; A tree has <span className="mono">w = 1</span> (complexity{' '}
              <span className="mono">O(nd²)</span>); a simple cycle has <span className="mono">w = 2</span>; a{' '}
              <span className="mono">k</span>-clique has <span className="mono">w = k − 1</span>. Real-world circuit
              layouts and road networks often have remarkably tiny treewidth even at millions of nodes!
            </p>
          ),
        },
        {
          id: 'min-conflicts-and-sota',
          title: 'O(1) Min-Conflicts Local Search & 2024–2026 Industrial CP-SAT',
          subtitle: 'Why Min-Conflicts solves 1,000,000-Queens in constant ~50 steps—and how modern industrial solvers blend CP + SAT.',
          tag: 'Local CSP & SOTA',
          fragments: 2,
          takeaway: 'Min-Conflicts repairs conflicted variables greedily in O(1) incremental updates, solving million-queen CSPs in ~50 steps away from the narrow critical phase transition.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Min-Conflicts Heuristic (Minton et al., 1992)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li>Start with a complete assignment (e.g., 1 queen per column).</li>
                    <li>Pick a random <strong>conflicted</strong> variable <span className="mono">Xᵢ</span>.</li>
                    <li>Assign <span className="mono">Xᵢ</span> the value <span className="mono">v ∈ Dᵢ</span> that{' '}
                      <strong>minimizes total constraint conflicts</strong> (breaking ties randomly).</li>
                  </ol>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    With incremental row/diagonal conflict counters (<span className="mono">O(1)</span> lookup per move!),
                    Min-Conflicts solves <strong>1,000,000-Queens</strong> in ~50 steps—<em>independent of N</em>!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2024–2026 Industrial CSPs &amp; Phase Transitions
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>Lazy Clause Generation / CP-SAT (OR-Tools):</strong> Modern shift-rostering, sports-scheduling, and factory routing engines embed global <span className="mono">AllDifferent</span> / <span className="mono">Cumulative</span> propagators inside a CDCL SAT conflict-learning engine (Chapter 5)!</li>
                    <li><strong>Phase Transition Cliff:</strong> Randomly generated CSPs are easy when under-constrained (many solutions) and easy when over-constrained (instant AC-3 wipeout), spiking sharply at a critical clause-to-variable ratio where 50% of instances are SAT.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <Callout kind="pitfall" title="When O(1) Min-Conflicts Fails">
              Min-Conflicts shines on dense, under-constrained, symmetry-rich CSPs like <span className="mono">N</span>-Queens
              and online schedule repair (when a flight cancels and you want minimal edits to an existing timetable).
              However, Min-Conflicts <strong>cannot prove unsatisfiability</strong> and gets trapped on tightly
              constrained puzzles (like hard Sudoku or phase-transition 3-coloring) where exact backtracking + propagation
              wins.
            </Callout>
          ),
        },
        {
          id: 'check-structure-and-minconflicts',
          title: 'Retrieval Check: Cutsets, Backjumping & Min-Conflicts',
          subtitle: 'Choose the optimal solver strategy across three distinct CSP topologies.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A platform runs three CSP workloads: (1) a sensor-network configuration graph that becomes a tree once 2 gateway nodes are fixed; (2) an airline crew schedule repair after a storm, needing valid reassignments for 50,000 flights in < 2 seconds where many feasible schedules exist; and (3) a tightly constrained cryptographic puzzle that may have zero solutions."
              prompt="Which solver pairing matches each workload accurately?"
              options={[
                {
                  id: 'a',
                  label: 'Use Min-Conflicts for all three workloads because it runs in O(1) per step',
                  detail: 'Min-Conflicts cannot prove UNSAT on workload (3) and gets trapped on tight puzzles',
                },
                {
                  id: 'b',
                  label: 'Use plain chronological DFS without AC-3 for (1), IDDFS for (2), and Hill Climbing for (3)',
                  detail: 'Ignores tree structure on (1) and cannot prove UNSAT on (3)',
                },
                {
                  id: 'c',
                  label: 'Use Cycle Cutset Conditioning on (2) and Min-Conflicts on (3)',
                  detail: '50,000-flight schedule has huge cutset; tight UNSAT puzzle needs exact solver',
                },
                {
                  id: 'd',
                  label: 'Use Cycle Cutset Conditioning (O(d^2 · n · d^2)) on (1), incremental Min-Conflicts local repair on (2), and exact Backtracking + AC-3 / Global Propagators / Conflict Learning on (3)',
                  detail: 'Exploits cutset size c=2 on (1), dense feasible repair on (2), and exact UNSAT proof on (3)',
                },
              ]}
              correctId="d"
              explanation="With cutset size c = 2, Cycle Cutset Conditioning solves (1) in just d^2 passes of an O(n d^2) tree solver. Workload (2) has abundant feasible repairs and massive scale, ideal for incremental Min-Conflicts starting from the pre-storm schedule. Workload (3) is tightly constrained and possibly UNSAT, requiring exact complete search with AC-3 propagation and conflict learning."
            />
          ),
          terms: ['cycle cutset', 'min-conflicts', 'AC-3', 'conflict learning'],
          notes: (
            <p>
              You have now mastered Chapters 1–4: from rational PEAS agents and blind search, through admissible{' '}
              <span className="mono">A*</span> heuristics and black-box Simulated Annealing / CMA-ES, to structured CSP
              propagation and decomposition. Chapter 5 builds directly on conflict-directed backjumping to unveil modern{' '}
              <strong>CDCL SAT Solvers</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
