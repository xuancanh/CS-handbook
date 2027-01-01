import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function ConstraintGraphSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Australia map 3-coloring constraint graph on the left and a 4x4 Sudoku hypergraph/global AllDifferent constraint on the right"
    >
      {/* Left: Australia Map CSP */}
      <rect x="14" y="14" width="380" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="204" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Binary Constraint Graph (Australia !=)
      </text>

      {/* Edges */}
      {[
        [72, 128, 152, 74],   // WA-NT
        [72, 128, 185, 146],  // WA-SA
        [152, 74, 185, 146],  // NT-SA
        [152, 74, 255, 76],   // NT-Q
        [185, 146, 255, 76],  // SA-Q
        [185, 146, 275, 138], // SA-NSW
        [255, 76, 275, 138],  // Q-NSW
        [185, 146, 240, 188], // SA-V
        [275, 138, 240, 188], // NSW-V
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="1.8" />
      ))}

      {[
        { id: 'WA', x: 72, y: 128 },
        { id: 'NT', x: 152, y: 74 },
        { id: 'SA', x: 185, y: 146, hi: true },
        { id: 'Q', x: 255, y: 76 },
        { id: 'NSW', x: 275, y: 138 },
        { id: 'V', x: 240, y: 188 },
        { id: 'T', x: 342, y: 188 },
      ].map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r={16}
            fill={n.hi ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={n.hi ? 'var(--warn)' : 'var(--accent)'}
            strokeWidth={n.hi ? 2.4 : 1.6}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <text x="204" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        SA has highest Degree (5); T is an independent component!
      </text>

      {/* Right: Global AllDifferent */}
      <rect x="410" y="14" width="356" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="588" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Global Constraint: AllDifferent(Row, Col, Box)
      </text>
      <rect x="444" y="54" width="288" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="588" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        AllDiff(X₁, X₂, X₃, X₄) on D = {'{1,2,3}'}
      </text>
      <text x="588" y="89" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        4 vars in 3 values → Immediately UNSAT (Pigeonhole!)
      </text>

      <rect x="444" y="112" width="288" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="588" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Pairwise Binary != Misses Global Traps!
      </text>
      <text x="588" y="149" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Each pair (Xᵢ != Xⱼ) looks locally consistent with D={'{1,2,3}'},
      </text>
      <text x="588" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        yet Hall&apos;s Marriage Theorem detects zero global matching!
      </text>
      <text x="588" y="202" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Keep global constraints intact instead of binarizing blindly!
      </text>
    </svg>
  );
}

export const cspFormulationAndBacktrackingTopic: Topic = {
  id: 'csp-formulation-and-backtracking',
  number: '4.1',
  title: 'Constraint Graphs, Global Constraints & Backtracking Heuristics',
  summary:
    'Factor states into variables and domains, exploit variable commutativity in Backtracking Search, and slash search trees with MRV, Degree, and LCV heuristics.',
  status: 'ready',
  sections: [
    {
      id: 'csp-basics-and-heuristics',
      number: '4.1.1',
      title: 'CSP Formulation & Variable/Value Ordering Heuristics',
      depth: 'concept',
      summary:
        'Why factored Constraint Satisfaction Problems collapse branching factors via commutativity, why global constraints beat binary decomposition, and how MRV/LCV pick variables and values.',
      terms: [
        'constraint satisfaction problem',
        'constraint graph',
        'global constraint',
        'AllDifferent',
        'minimum remaining values',
        'degree heuristic',
        'least constraining value',
      ],
      slides: [
        {
          id: 'csp-vocab-primer',
          title: 'Factored Representations: The CSP Triple (Vocabulary Primer)',
          subtitle: 'Stop treating states as opaque black boxes—expose variables X, domains D, and constraints C to the solver.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'A CSP is a triple (X, D, C): variables X_i, domains D_i, and constraints C_j; exposing this structure enables domain pruning before blind search.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Scheduling 200 University Exams Without Clashes
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If a general search algorithm only knows &ldquo;is this full timetable valid?&rdquo;, it cannot prune
                  impossible rooms early. By exposing individual variables (<span className="mono">Exam_CS101 = Tue_9AM</span>)
                  and explicit rules (<span className="mono">Exam_A != Exam_B</span>), a solver eliminates broken
                  branches the instant an assignment conflicts.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Formal CSP Triple ⟨X, D, C⟩
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Variables <span className="mono">X = {'{X₁, …, Xₙ}'}</span>:</strong> Unknown slots to assign.</li>
                      <li><strong>Domains <span className="mono">D = {'{D₁, …, Dₙ}'}</span>:</strong> Legal values per variable (size <span className="mono">d</span>).</li>
                      <li><strong>Constraints <span className="mono">C</span>:</strong> Pairs <span className="mono">⟨scope, rel⟩</span> restricting simultaneous assignments.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Constraint Arity Types
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>Unary:</strong> Restricts 1 variable (<span className="mono">SA != Green</span>)—fold straight into <span className="mono">D[SA]</span> at init!</li>
                      <li><strong>Binary:</strong> Links 2 variables (<span className="mono">WA != NT</span>)—edges in the Constraint Graph.</li>
                      <li><strong>Global (Higher-Order):</strong> Arbitrary variable count, e.g., <span className="mono">AllDifferent(Row 1)</span> in Sudoku!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice one massive structural gift in CSPs: <strong>commutativity</strong>! Because assigning{' '}
              <span className="mono">WA = Red</span> then <span className="mono">NT = Green</span> produces the exact
              same partial state as <span className="mono">NT = Green</span> then <span className="mono">WA = Red</span>,
              Backtracking Search only needs to pick <em>one</em> unassigned variable at each depth—shrinking tree leaves
              from <span className="mono">n! · dⁿ</span> down to <span className="mono">dⁿ</span>!
            </p>
          ),
          references: [
            {
              label: 'Handbook of Constraint Programming',
              authors: 'Francesca Rossi, Peter van Beek, Toby Walsh',
              year: 2006,
              note: 'Standard reference on global constraints, propagation, and backtracking.',
            },
          ],
        },
        {
          id: 'constraint-graph-and-global',
          title: 'Constraint Graphs & Why Global Constraints Matter',
          subtitle: 'Binarizing AllDifferent into pairwise != edges loses global pigeonhole pruning power.',
          tag: 'Graph Structure',
          takeaway: 'Never needlessly shatter global constraints like AllDifferent into pairwise != edges; dedicated global propagators catch multi-variable impossibilities instantly.',
          visual: <ConstraintGraphSvg />,
          notes: (
            <>
              <p>
                Compare the two panels:
              </p>
              <ul>
                <li>
                  <strong>Left (Australia Map Coloring):</strong> Every border is a binary <span className="mono">!=</span>{' '}
                  edge. Notice <span className="mono">SA</span> touches 5 states while Tasmania (<span className="mono">T</span>)
                  is completely disconnected—meaning <span className="mono">T</span> can be colored independently!
                </li>
                <li>
                  <strong>Right (<span className="mono">AllDifferent</span> Trap):</strong> Suppose 4 variables share
                  domain <span className="mono">{'{1, 2, 3}'}</span>. Looking at any <em>pair</em>{' '}
                  <span className="mono">(Xᵢ != Xⱼ)</span> locally, every number still has a valid partner! Yet a global{' '}
                  <span className="mono">AllDifferent</span> propagator checks maximum bipartite matching (Hall&rsquo;s
                  theorem) and rejects the branch in <span className="mono">O(1)</span> search nodes.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'mrv-degree-lcv-trace',
          title: 'Worked Example: MRV, Degree & LCV Heuristics on Australia',
          subtitle: 'Fail-first for choosing WHICH variable to assign next; fail-last for choosing WHICH value to try first.',
          tag: 'Worked Heuristics',
          fragments: 2,
          takeaway: 'Pick the variable with the fewest legal values (MRV, breaking ties by highest Degree), then pick the value that eliminates the fewest choices from neighbors (LCV).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Variable Order: Fail-First (MRV + Degree)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li><strong>MRV (Minimum Remaining Values):</strong> Pick the unassigned variable with the <em>smallest current legal domain</em>. If a variable is doomed to fail, discover it NOW instead of after branching 10 levels deep!</li>
                      <li><strong>Degree Tie-Breaker:</strong> When MRV ties (e.g., at root where all domains have size 3), pick the variable touching the <em>most unassigned neighbors</em> (<span className="mono">SA</span> with degree 5!).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Value Order: Fail-Last (LCV)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <strong>Least Constraining Value (LCV):</strong> Once a variable <span className="mono">X</span> is
                      chosen, try the value that <em>rules out the fewest remaining choices</em> among neighbors of{' '}
                      <span className="mono">X</span>! Why opposite to MRV? We only need <em>one</em> valid assignment
                      (not all of them), so pick the easiest path first—whereas for variables, <em>every</em> variable
                      must eventually succeed, so tackle the hardest bottleneck first!
                    </p>
                  </div>
                </Fragment>
              </div>

              <StateTrace
                title="Worked LCV Example: Suppose WA=Red, NT=Green, and we pick Q next (D[Q]={Red, Blue})"
                columns={['Candidate Value for Q', 'Neighbor Domains Impacted', 'Heuristic Choice']}
                steps={[
                  {
                    label: 'Option 1: Try Q = Blue',
                    summary: 'Q borders NT(Green), SA(Blue only! since WA=Red & NT=Green), and NSW({Red,Green,Blue}).',
                    status: 'fault',
                    state: {
                      'Q = Blue': 'Eliminates Blue from SA -> D[SA] becomes EMPTY (0 choices)!',
                      'Remaining Choices': 'Wipes out SA immediately',
                      Verdict: 'REJECTED by LCV (0 remaining for SA)',
                    },
                  },
                  {
                    label: 'Option 2: Try Q = Red',
                    summary: 'SA already lost Red from WA=Red, so Q=Red leaves SA={Blue} and removes Red from NSW.',
                    status: 'ok',
                    state: {
                      'Q = Red': 'SA keeps {Blue}; NSW keeps {Green, Blue}',
                      'Remaining Choices': 'Leaves maximum flexibility (3 total values)',
                      Verdict: 'PICKED FIRST by LCV -> solves map with ZERO backtracks!',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Memorize the crisp slogan: <strong>&ldquo;Variables: Fail-First (MRV / Degree); Values: Fail-Last (LCV).&rdquo;</strong>{' '}
              Wait—one subtle catch on <strong>LCV</strong>: LCV helps only when the problem is <em>satisfiable</em> (so
              finding one valid solution faster skips the dead branches). If the CSP is <em>unsatisfiable</em> (or you
              need ALL solutions), value ordering doesn&rsquo;t change the total tree size!
            </p>
          ),
        },
        {
          id: 'check-csp-heuristics',
          title: 'Retrieval Check: Variable vs. Value Heuristics',
          subtitle: 'Apply MRV, Degree tie-breaking, and LCV to choose the exact next backtracking step.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="In a 3-coloring CSP with colors {R, G, B}, partial assignment leaves four unassigned variables: V1 (domain {G}, borders 1 unassigned neighbor), V2 (domain {R, B}, borders 4 unassigned neighbors), V3 (domain {R, B}, borders 2 unassigned neighbors), and V4 (domain {R, G, B}, borders 5 unassigned neighbors)."
              prompt="Which variable do MRV + Degree select next, and why does MRV take priority over Degree?"
              options={[
                {
                  id: 'a',
                  label: 'Select V1 first because MRV picks the smallest remaining domain (size 1, forced unit propagation) to fail-first or propagate immediately; Degree only breaks ties among equal-size MRV domains (e.g., V2 over V3)',
                  detail: 'MRV is primary fail-first selector; Degree breaks ties',
                },
                {
                  id: 'b',
                  label: 'Select V4 first because Degree 5 is highest, maximizing constraint propagation across all neighbors',
                  detail: 'Degree is only a tie-breaker after MRV; picking size-3 V4 creates 3x branching unnecessarily',
                },
                {
                  id: 'c',
                  label: 'Select V2 first using LCV to leave the most choices for neighbors',
                  detail: 'LCV orders values for a chosen variable, not variables',
                },
                {
                  id: 'd',
                  label: 'Select V1 last because it only has 1 choice and cannot fail',
                  detail: 'Forcing V1={G} immediately shrinks its neighbor domains and avoids wasted branching elsewhere',
                },
              ]}
              correctId="a"
              explanation="MRV (Minimum Remaining Values) always comes first: V1 has domain size 1, so assigning V1=G adds zero branching factor while immediately propagating constraints to its neighbor. Degree only breaks ties when multiple variables share the minimum domain size (here V2 would beat V3 if V1 weren't present)."
            />
          ),
          terms: ['MRV', 'degree heuristic', 'LCV', 'fail-first'],
          notes: (
            <p>
              Notice how <span className="mono">MRV</span> naturally performs <em>unit propagation</em>: any variable
              whose legal domain drops to size 1 gets assigned immediately with branching factor 1! Next, Section 4.2
              shows how <strong>Forward Checking</strong> and <strong>AC-3</strong> shrink those domains automatically
              before we ever guess.
            </p>
          ),
        },
      ],
    },
  ],
};
