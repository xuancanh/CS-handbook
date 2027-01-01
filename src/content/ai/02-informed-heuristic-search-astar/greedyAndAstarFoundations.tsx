import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';
import { AstarHeuristicAdmissibilityLab } from './labs/AstarHeuristicAdmissibilityLab';

function UcsGreedyAstarContoursSvg() {
  return (
    <svg
      viewBox="0 0 800 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of UCS blind circles, Greedy Best-First trapped in a U-shaped obstacle, and A* expanding a tight ellipse toward the goal"
    >
      {/* UCS */}
      <rect x="14" y="14" width="244" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="136" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. UCS: f(n) = g(n)
      </text>
      <circle cx="96" cy="122" r="58" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent-border)" strokeDasharray="4 3" />
      <circle cx="96" cy="122" r="36" fill="var(--accent-soft)" fillOpacity="0.6" stroke="var(--accent)" />
      <circle cx="96" cy="122" r="8" fill="var(--accent)" />
      <text x="96" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="176" cy="122" r="8" fill="var(--ok)" />
      <text x="176" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">G</text>
      <text x="136" y="196" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Optimal, wastes work away from G</text>

      {/* Greedy */}
      <rect x="278" y="14" width="244" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="400" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Greedy Best-First: f(n) = h(n)
      </text>
      {/* U-shaped wall */}
      <path d="M 380 78 L 418 78 L 418 164 L 380 164" fill="none" stroke="var(--danger)" strokeWidth="5" strokeLinecap="round" />
      {/* Detour path */}
      <path d="M 322 122 L 408 122 L 408 64 L 468 122" fill="none" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
      <circle cx="322" cy="122" r="8" fill="var(--accent)" />
      <text x="322" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="468" cy="122" r="8" fill="var(--ok)" />
      <text x="468" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">G</text>
      <text x="400" y="196" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Fast, charges straight into dead ends!</text>

      {/* A* */}
      <rect x="542" y="14" width="244" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="664" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. A*: f(n) = g(n) + h(n)
      </text>
      <ellipse cx="664" cy="122" rx="78" ry="34" fill="var(--ok-soft)" fillOpacity="0.55" stroke="var(--ok)" strokeWidth="1.6" />
      <path d="M 604 122 Q 664 96 724 122" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="604" cy="122" r="8" fill="var(--accent)" />
      <text x="604" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="724" cy="122" r="8" fill="var(--ok)" />
      <text x="724" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">G</text>
      <text x="664" y="196" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">Focuses along S→G &amp; stays optimal</text>
    </svg>
  );
}

export const greedyAndAstarFoundationsTopic: Topic = {
  id: 'greedy-and-astar-foundations',
  number: '2.1',
  title: 'Greedy Best-First vs. A* and Admissibility Proofs',
  summary:
    'Combine past path cost g(n) with future heuristic estimates h(n), contrast Greedy search traps with A*, and prove exact optimality under admissibility and consistency.',
  status: 'ready',
  sections: [
    {
      id: 'greedy-vs-astar',
      number: '2.1.1',
      title: 'Greedy Best-First vs. A* Search (f = g + h)',
      depth: 'concept',
      summary:
        'Why adding a compass h(n) turns blind concentric expansion into goal-directed search, and why ignoring g(n) breaks optimality.',
      terms: ['heuristic function', 'greedy best-first', 'A* search', 'admissible heuristic', 'consistent heuristic'],
      slides: [
        {
          id: 'astar-vocab-primer',
          title: 'Informed Search: Heuristics & Evaluation Functions (Primer)',
          subtitle: 'Give the frontier a compass h(n) estimating remaining distance to the goal.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'A* scores every candidate node by f(n) = g(n) + h(n): exact cost paid so far plus optimistic remaining estimate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Crossing a Continent With UCS
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If you route from San Francisco to New York with Uniform-Cost Search, UCS blindly expands every
                  coastal road north to Seattle and south to Mexico before reaching Kansas. Adding straight-line
                  geographic distance as a hint lets the solver bias toward the East Coast immediately.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Functions Defined
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong><span className="mono">g(n)</span>:</strong> Exact cumulative path cost from start <span className="mono">S</span> to node <span className="mono">n</span>.</li>
                      <li><strong><span className="mono">h(n)</span> (Heuristic):</strong> Estimated cost from <span className="mono">n</span> to closest goal (<span className="mono">h(G) = 0</span>).</li>
                      <li><strong><span className="mono">h*(n)</span> (Oracle Cost):</strong> True optimal remaining cost from <span className="mono">n</span> to goal.</li>
                      <li><strong><span className="mono">f(n) = g(n) + h(n)</span>:</strong> Estimated total cost of cheapest path through <span className="mono">n</span>.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Two Safety Conditions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Admissible (<span className="mono">h(n) ≤ h*(n)</span>):</strong> Optimistic! Never overestimates true remaining cost to goal.</li>
                      <li><strong>Consistent / Monotonic (<span className="mono">h(n) ≤ c(n, n&apos;) + h(n&apos;)</span>):</strong> Triangle inequality across every edge <span className="mono">(n, n&apos;)</span>.</li>
                      <li><strong>Hierarchy:</strong> Every consistent heuristic (with <span className="mono">h(G)=0</span>) is automatically admissible, but not vice versa!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the clean mathematical symmetry:
              </p>
              <ul>
                <li>
                  <strong>Uniform-Cost Search:</strong> <span className="mono">f(n) = g(n)</span> (ignores future).
                </li>
                <li>
                  <strong>Greedy Best-First Search:</strong> <span className="mono">f(n) = h(n)</span> (ignores sunk cost{' '}
                  <span className="mono">g</span>!).
                </li>
                <li>
                  <strong>A* Search (Hart, Nilsson &amp; Raphael, 1968):</strong>{' '}
                  <span className="mono">f(n) = g(n) + h(n)</span> (balances sunk cost and optimistic future estimate).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Formal Basis for the Heuristic Determination of Minimum Cost Paths',
              authors: 'Peter E. Hart, Nils J. Nilsson, Bertram Raphael',
              venue: 'IEEE Trans. Systems Science and Cybernetics',
              year: 1968,
              note: 'Introduced A*, admissibility, and consistency.',
            },
          ],
        },
        {
          id: 'greedy-vs-astar-contours',
          title: 'Visualizing Search Effort: UCS vs. Greedy vs. A*',
          subtitle: 'Why ignoring g(n) causes Greedy search to charge into U-shaped dead ends and miss shorter detours.',
          tag: 'Visual Contrast',
          takeaway: 'Greedy Best-First minimizes h(n) only, getting lured into deceptive cul-de-sacs; A* anchors f(n) with g(n) so dead-end costs grow and push search around obstacles.',
          visual: <UcsGreedyAstarContoursSvg />,
          notes: (
            <>
              <p>
                Follow what happens in Panel 2 (Greedy Best-First) when an obstacle sits between <span className="mono">S</span>{' '}
                and <span className="mono">G</span>:
              </p>
              <ol>
                <li>
                  Straight-line distance <span className="mono">h(n)</span> decreases monotonically as the agent walks
                  straight right into the pocket of the red wall.
                </li>
                <li>
                  Once it hits the wall, Greedy eventually climbs out, or worse—if a sneaky shortcut back-edge existed
                  from the start at cost 100 while an upper bypass cost 12, Greedy ignores the 100 sunk cost and returns
                  the bloated path!
                </li>
                <li>
                  In Panel 3, <strong>A*</strong> pays attention to <span className="mono">g(n) + h(n)</span>, forming
                  an oriented ellipse along <span className="mono">S → G</span> that stays optimal while pruning nodes
                  pointing backward.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'worked-greedy-vs-astar',
          title: 'Worked Example: Greedy Fails While A* Recovers Optimal Cost 7',
          subtitle: 'Hand-trace a 6-node directed graph where A looks close to G locally (h=1) yet hides a costly edge.',
          tag: 'Worked Trace',
          fragments: 2,
          takeaway: 'Greedy pops A first because h(A)=1 < h(B)=5 and rushes into C→D→G (cost 8), whereas A* checks f(B)=7 < f(C)=8 and takes S→B→C→D→G (cost 7).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Graph &amp; Heuristic Table
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, lineHeight: 1.55 }}>
                    Edges: S→A(1), S→B(2), A→C(3), B→C(1), C→D(2), D→G(2)<br />
                    Consistent h: S:6, A:5, B:5, C:4, D:2, G:0<br />
                    Greedy lure h&apos;: A:1, B:5, C:4, D:2, G:0 (still h &lt;= h*!)
                  </div>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    With <span className="mono">h&apos;(A)=1</span>, Greedy (<span className="mono">f=h&apos;</span>) sees{' '}
                    <span className="mono">h&apos;(A)=1 &lt; h&apos;(B)=5</span>, expands{' '}
                    <span className="mono">A → C(g=4, h=4) → D(g=6, h=2) → G(g=8)</span>!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    A* Trace (Consistent h)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>Pop <span className="mono">S(f=6)</span> → Open: <span className="mono">A(g=1,h=5,f=6), B(g=2,h=5,f=7)</span>.</li>
                    <li>Pop <span className="mono">A(f=6)</span> → Open: <span className="mono">B(f=7), C(g=4,h=4,f=8)</span>.</li>
                    <li>Pop <span className="mono">B(f=7)</span> → Relaxes <span className="mono">C</span> from <span className="mono">g=4</span> down to <span className="mono">g=3, f=7</span>!</li>
                    <li>Pop <span className="mono">C(f=7) → D(f=7) → G(g=7, f=7)</span>: <strong>Optimal!</strong></li>
                  </ol>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how <span className="mono">f = g + h</span> saves us automatically at Step 2–3: even though{' '}
              <span className="mono">A</span> initially tied or looked slightly better than <span className="mono">B</span>,
              once <span className="mono">A</span> tries to cross the expensive edge <span className="mono">A → C(3)</span>,
              its <span className="mono">f(C)</span> jumps to <span className="mono">4 + 4 = 8</span>, allowing{' '}
              <span className="mono">B(f = 7)</span> to win the priority queue!
            </p>
          ),
        },
        {
          id: 'astar-interactive-lab',
          title: 'Interactive Lab: Admissibility, Consistency & Weighted A*',
          subtitle: 'Switch between Consistent, Inconsistent, and Inadmissible heuristics and test the Closed-Set re-open trap.',
          tag: 'Interactive Lab',
          visual: <AstarHeuristicAdmissibilityLab />,
          notes: (
            <>
              <p>
                Run these three quick experiments in the lab above:
              </p>
              <ol>
                <li>
                  Select <strong>Admissible &amp; Consistent</strong> (<span className="mono">w = 1.0</span>): watch{' '}
                  <span className="mono">f</span> values stay monotonically non-decreasing (<span className="mono">6 → 6 → 7 → 7 → 7 → 7</span>)
                  and find optimal cost <strong>7</strong> with zero re-expansions.
                </li>
                <li>
                  Select <strong>Admissible, Inconsistent</strong> with <em>Re-open OFF</em>: watch{' '}
                  <span className="mono">C</span> get popped early and closed at <span className="mono">g = 4</span>,
                  blocking <span className="mono">B</span>&rsquo;s cheaper <span className="mono">g = 3</span> update and
                  returning suboptimal cost <strong>8</strong>! Toggle <em>Re-open ON</em> to recover cost <strong>7</strong>.
                </li>
                <li>
                  Select <strong>Inadmissible</strong> (or slide <span className="mono">w = 2.5</span>): overestimating{' '}
                  <span className="mono">h(B)</span> prunes the optimal branch even with re-opening enabled!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'admissibility-consistency-proofs',
      number: '2.1.2',
      title: 'Exact Proofs of Admissibility & Consistency',
      depth: 'internals',
      summary:
        'Prove why admissibility guarantees Tree-Search optimality, why consistency makes f-values monotonic so Graph-Search never needs re-expansion, and trace the inconsistent closed-set failure.',
      terms: ['admissibility proof', 'consistency proof', 'triangle inequality', 'f-contour', 'node re-expansion'],
      slides: [
        {
          id: 'astar-optimality-proof',
          title: 'Exact Proofs: Admissibility (Tree) & Consistency (Graph)',
          subtitle: 'Step through the four-line contradiction proofs that underpin every optimal A* router.',
          tag: 'Formal Proofs',
          takeaway: 'Admissibility (h <= h*) guarantees Tree-Search A* optimality; Consistency (h(u) <= c(u,v) + h(v)) guarantees Graph-Search A* optimality on first pop.',
          visual: (
            <Derivation
              title="Exact Optimality Proofs for A*"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Theorem 1 (Tree-Search Optimality under Admissibility)',
                  tex: '\\text{Suppose suboptimal goal } G_2 \\text{ with } g(G_2) > C^* \\text{ is about to be popped.}',
                  note: 'Since G_2 is a goal, h(G_2) = 0, so f(G_2) = g(G_2) > C*.',
                },
                {
                  label: 'Ancestor on Optimal Path Still in Frontier',
                  tex: '\\exists\\, n \\in \\text{Frontier on optimal path } P^* \\implies f(n) = g^*(n) + h(n) \\le g^*(n) + h^*(n) = C^*',
                  note: 'By admissibility h(n) <= h*(n) and because n lies on P*, g(n) = g*(n). Thus f(n) <= C* < f(G_2), so n MUST be popped before G_2 — contradiction!',
                },
                {
                  label: 'Theorem 2 (f-Monotonicity under Consistency)',
                  tex: 'h(n) \\le c(n, n\') + h(n\') \\implies f(n\') = g(n) + c(n,n\') + h(n\') \\ge g(n) + h(n) = f(n)',
                  note: 'Along any edge (n, n\'), f never decreases! Thus A* pops nodes in non-decreasing f-contours (f <= C*), and the first pop of any state s has g(s) = g*(s).',
                },
                {
                  label: 'Corollary (Why Graph-Search Closed Sets Are Safe Iff Consistent)',
                  tex: 's \\in \\text{Closed} \\implies g(s) = g^*(s) \\quad (\\text{no re-openings ever needed!})',
                  note: 'If h is admissible yet inconsistent, an ancestor on P* can temporarily have higher f than a bad path, closing a node prematurely with g > g* unless re-opening is implemented.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Memorize the crisp intuition behind Theorem 1 and Theorem 2:
              </p>
              <ul>
                <li>
                  <strong>Admissibility</strong> bounds the <em>entire path</em> from <span className="mono">n</span> to
                  the goal (<span className="mono">h(n) ≤ h*(n)</span>). It keeps an ancestor <span className="mono">n</span>{' '}
                  on the optimal path <span className="mono">P*</span> looking at least as good as <span className="mono">C*</span>,
                  so Tree-Search <span className="mono">A*</span> can never pop a suboptimal goal <span className="mono">G₂</span>{' '}
                  first.
                </li>
                <li>
                  <strong>Consistency</strong> is a <em>local per-edge</em> triangle inequality (<span className="mono">h(n) ≤ c(n, n&apos;) + h(n&apos;)</span>).
                  It ensures <span className="mono">f</span> never dips along a path, which is exactly what Dijkstra-style
                  closed sets need so no node is ever finalized at a suboptimal cost.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'inconsistent-counterexample-trace',
          title: 'Trace: How an Admissible Inconsistent Heuristic Breaks 1-Pop Closed Sets',
          subtitle: 'Step through h = {S:6, A:1, B:4, C:1, D:2, G:0} where h <= h* everywhere yet h(B)=4 > c(B,C)+h(C)=2.',
          tag: 'Edge-Case Trace',
          takeaway: 'If your learned or composite heuristic violates consistency, either apply Pathmax f(n\') = max(f(n), g(n\')+h(n\')) or allow closed-set re-openings.',
          visual: (
            <StateTrace
              title="Inconsistent Admissible Trace (1-Pop Closed Set Failure vs. Re-Open Fix)"
              columns={['Event', 'Open / Closed State', 'Invariant Check']}
              steps={[
                {
                  label: 'Expand S (f=6)',
                  summary: 'S pushes A(g=1, h=1, f=2) and B(g=2, h=4, f=6).',
                  status: 'normal',
                  state: {
                    Open: '[A(f=2), B(f=6)]',
                    Closed: '{S: 0}',
                    'f-Contour': 'f=6 -> drops to f=2 at A! (inconsistent)',
                  },
                },
                {
                  label: 'Expand A (f=2)',
                  summary: 'A relaxes C to g=4, h=1, f=5. Notice f(C)=5 < f(B)=6!',
                  status: 'normal',
                  state: {
                    Open: '[C(f=5, g=4), B(f=6, g=2)]',
                    Closed: '{S: 0, A: 1}',
                    'f-Contour': 'Non-monotonic dip lets suboptimal C beat B',
                  },
                },
                {
                  label: 'Trap: C Closed at g=4!',
                  summary: 'C pops before B and enters Closed with g=4, pushing D(g=6, f=8).',
                  status: 'fault',
                  state: {
                    Open: '[B(f=6, g=2), D(f=8, g=6)]',
                    Closed: '{S: 0, A: 1, C: 4 (SUBOPTIMAL!)}',
                    'f-Contour': 'B→C would give g(C)=3 < 4!',
                  },
                },
                {
                  label: 'Expand B (f=6): Recovery vs. Failure',
                  summary: 'B discovers C at g=3 < 4. Naive Closed Set drops it (returns 8); Re-opening updates C to g=3 (returns 7)!',
                  status: 'ok',
                  state: {
                    Open: 'Re-open OFF: [D(f=8)] -> G=8 | Re-open ON: [C(f=4,g=3)] -> G=7',
                    Closed: 'C removed from Closed if Re-open ON',
                    'f-Contour': 'Worst-case O(2^V) re-expansions without BPMX/Pathmax',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Warning: Exponential Re-Expansions Without Consistency">
                Even if you enable Closed-Set re-opening, an inconsistent admissible heuristic can cause{' '}
                <span className="mono">A*</span> to re-expand the same subgraph exponentially many times (<span className="mono">Ω(2^N)</span>{' '}
                in adversarial graphs, Martelli 1977). When building heuristics from neural networks or max-combinations,
                either enforce consistency (e.g., Landmark triangle bounds) or use <strong>Pathmax / BPMX</strong>{' '}
                (<span className="mono">f(n&apos;) = max(f(n), g(n&apos;) + h(n&apos;))</span>) to curb re-expansions.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-astar-admissibility',
          title: 'Retrieval Check: Admissibility, Consistency & Re-Opening',
          subtitle: 'Identify the exact failure mode when a hand-crafted heuristic breaks triangle inequality.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A game-engine pathfinder uses Graph-Search A* with a standard 1-pop closed set (never re-opening closed nodes). Its heuristic satisfies 0 <= h(n) <= h*(n) for every tile, but across portal teleports it drops sharply from h(u) = 50 to h(v) = 5 over a teleport edge of cost c(u, v) = 2."
              prompt="Which statement accurately describes the pathfinder's behavior?"
              options={[
                {
                  id: 'a',
                  label: 'The heuristic is admissible yet inconsistent (50 > 2 + 5), so a 1-pop closed set can finalize v on a suboptimal path before the optimal route through u arrives',
                  detail: 'Admissibility alone only guarantees Tree-Search A* optimality, not 1-pop Graph-Search',
                },
                {
                  id: 'b',
                  label: 'Because h <= h* holds everywhere, Graph-Search A* with a 1-pop closed set is strictly guaranteed to return the optimal path',
                  detail: '1-pop closed sets require consistency (monotonicity), not merely admissibility',
                },
                {
                  id: 'c',
                  label: 'Teleport edges violate admissibility because edge cost 2 is smaller than h(v) = 5',
                  detail: 'Admissibility compares h(n) to h*(n), not to individual edge weights',
                },
                {
                  id: 'd',
                  label: 'Switching to Greedy Best-First Search fixes the teleport bug while keeping path costs optimal',
                  detail: 'Greedy Best-First ignores g(n) and is not optimal',
                },
              ]}
              correctId="a"
              explanation="Across the teleport edge (u, v), h(u) = 50 > c(u, v) + h(v) = 2 + 5 = 7, violating consistency. Without consistency, f(n) can decrease along a path, letting a suboptimal route reach and close v first. Fix it either by allowing closed-set re-openings on better g or by making the teleport heuristic portal-aware (consistent)."
            />
          ),
          terms: ['consistency', 'teleport heuristic', '1-pop closed set', 'admissibility'],
          notes: (
            <p>
              Teleportation / fast-travel edges are one of the most common real-world causes of inconsistent heuristics
              in game AI: Euclidean distance assumes you walk across the map, forgetting that a cheap portal jumps
              across continents!
            </p>
          ),
        },
      ],
    },
  ],
};
