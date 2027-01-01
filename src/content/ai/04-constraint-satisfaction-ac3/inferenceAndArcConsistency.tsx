import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, StateTrace } from '@/primitives';
import { CspArcConsistencyLab } from './labs/CspArcConsistencyLab';

const AC3_CODE = `from collections import deque

def revise(domains, xi, xj, satisfies):
    revised = False
    for x in list(domains[xi]):
        # Does there exist y in D[xj] satisfying constraint(xi=x, xj=y)?
        if not any(satisfies(xi, x, xj, y) for y in domains[xj]):
            domains[xi].remove(x)
            revised = True
    return revised

def ac3(variables, neighbors, domains, satisfies):
    queue = deque((xi, xj) for xi in variables for xj in neighbors[xi])
    while queue:
        xi, xj = queue.popleft()
        if revise(domains, xi, xj, satisfies):
            if not domains[xi]:
                return False  # Domain wipeout -> UNSATISFIABLE!
            for xk in neighbors[xi]:
                if xk != xj:
                    queue.append((xk, xi))
    return True`;

export const inferenceAndArcConsistencyTopic: Topic = {
  id: 'inference-and-arc-consistency',
  number: '4.2',
  title: 'Forward Checking & AC-3 Arc Consistency O(ed³)',
  summary:
    'Propagate domain reductions before branching: compare 1-hop Forward Checking against full AC-3 cascades, prove O(ed³) runtime, trace Sudoku pruning, and contrast k-consistency.',
  status: 'ready',
  sections: [
    {
      id: 'fc-and-ac3',
      number: '4.2.1',
      title: 'Forward Checking, AC-3 & O(ed³) Proof',
      depth: 'mechanism',
      summary:
        'Why Forward Checking misses 2-hop conflicts between unassigned variables, how AC-3 worklist propagation catches wipeouts in O(ed^3), and when k-consistency is needed.',
      terms: [
        'forward checking',
        'arc consistency',
        'AC-3',
        'MAC',
        'domain wipeout',
        'k-consistency',
        'path consistency',
      ],
      slides: [
        {
          id: 'inference-primer',
          title: 'Constraint Propagation: Forward Checking vs. AC-3 (Primer)',
          subtitle: 'Instead of discovering dead ends only after assigning variables, prune illegal values ahead of time.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Forward Checking only checks arcs touching the newly assigned variable; AC-3 propagates shrinking domains transitively across the whole constraint graph.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Formal Definition: When Is Directed Arc (Xᵢ → Xⱼ) Consistent?
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Variable <span className="mono">Xᵢ</span> is <strong>arc-consistent</strong> with respect to{' '}
                  <span className="mono">Xⱼ</span> if for <em>every</em> value <span className="mono">x ∈ D[Xᵢ]</span>,
                  there exists at least one valid partner (<em>support</em>) <span className="mono">y ∈ D[Xⱼ]</span>{' '}
                  satisfying the binary constraint between <span className="mono">Xᵢ</span> and <span className="mono">Xⱼ</span>.
                  If <span className="mono">x</span> has zero partners in <span className="mono">D[Xⱼ]</span>, delete{' '}
                  <span className="mono">x</span> from <span className="mono">D[Xᵢ]</span>!
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Forward Checking (1-Hop Only)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li>Whenever you assign <span className="mono">X = v</span>, delete inconsistent values from the domains of <span className="mono">X</span>&rsquo;s <em>direct unassigned neighbors</em>.</li>
                      <li><strong>Blind Spot:</strong> Suppose <span className="mono">NT</span> shrinks to <span className="mono">{'{Blue}'}</span> and <span className="mono">SA</span> shrinks to <span className="mono">{'{Blue}'}</span> after assigning <span className="mono">WA=Red, Q=Green</span>! Forward Checking stops after 1 hop and does NOT notice that <span className="mono">NT != SA</span> makes both <span className="mono">{'{Blue}'}</span> impossible!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      AC-3 &amp; MAC (Maintaining Arc Consistency)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li><strong>AC-3:</strong> Whenever <span className="mono">D[Xᵢ]</span> loses a value, re-enqueue all incoming arcs <span className="mono">(Xₖ → Xᵢ)</span> so reductions cascade across neighbors!</li>
                      <li><strong>MAC:</strong> Running <span className="mono">AC-3</span> after every backtracking variable assignment catches the <span className="mono">NT={'{B}'}, SA={'{B}'}</span> clash immediately with zero extra search depth!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of Forward Checking as <em>1-step lookahead</em> and <strong>MAC (Backtracking + AC-3)</strong> as{' '}
              <em>transitive domino propagation</em>. In hard puzzles like 9×9 Sudoku, MAC solves most newspaper puzzles
              without making a single guess!
            </p>
          ),
        },
        {
          id: 'ac3-interactive-lab',
          title: 'Interactive Lab: Watch AC-3 Cascade & Detect Domain Wipeouts',
          subtitle: 'Step arc-by-arc through a solvable Map Coloring cascade and an unsatisfiable 4-Clique trap.',
          tag: 'Interactive Lab',
          visual: <CspArcConsistencyLab />,
          notes: (
            <>
              <p>
                Run both scenarios in the simulator above:
              </p>
              <ol>
                <li>
                  In <strong>Map 3-Coloring (WA=R, NT=G, Q=R)</strong>, click <em>Step Arc</em>: watch{' '}
                  <span className="mono">SA → WA</span> prune Red, <span className="mono">SA → NT</span> prune Green,
                  forcing <span className="mono">SA = {'{B}'}</span>, which then re-queues <span className="mono">NSW → SA</span>{' '}
                  and forces <span className="mono">NSW = {'{G}'}</span>!
                </li>
                <li>
                  Switch to <strong>4-Clique Trap (X1=R, X4=G)</strong>: watch <span className="mono">X2</span> and{' '}
                  <span className="mono">X3</span> both shrink to <span className="mono">{'{B}'}</span>, then clash on{' '}
                  <span className="mono">X3 → X2</span> to produce <span className="mono">D[X3] = ∅</span> (UNSATISFIABLE
                  proved with zero guessing!).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ac3-code-and-complexity-proof',
          title: 'AC-3 Algorithm & Exact O(ed³) Time Complexity Proof',
          subtitle: 'Why an arc can be re-queued up to d times, yielding O(e · d³) worst-case runtime.',
          tag: 'Code & Complexity',
          takeaway: 'With e undirected edges (2e arcs) and max domain size d, each arc enters the AC-3 queue at most d times and Revise checks at most d^2 pairs -> O(ed^3) total time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="AC-3 Constraint Propagation Algorithm (Mackworth, 1977)"
                filename="ac3.py"
                language="python"
                code={AC3_CODE}
                steps={[
                  {
                    title: 'Revise(Xi -> Xj): Check Support in O(d²)',
                    lines: [3, 4, 5, 6, 7, 8, 9, 10],
                    tag: 'Support Check',
                    explanation:
                      'For each of <= d values x in D[Xi], scan <= d values y in D[Xj] looking for at least one valid pair. Worst case: O(d^2) checks per Revise call.',
                  },
                  {
                    title: 'Initialize Queue with All 2e Directed Arcs',
                    lines: [12, 13],
                    tag: 'Init Queue',
                    explanation:
                      'Every undirected edge {Xi, Xj} yields two directed arcs (Xi, Xj) and (Xj, Xi) in the FIFO worklist.',
                  },
                  {
                    title: 'Propagate Pruning & Abort on Wipeout',
                    lines: [14, 15, 16, 17, 18, 19, 20, 21, 22],
                    tag: 'Cascade Loop',
                    explanation:
                      'Only if D[Xi] actually shrank do we re-enqueue neighbor arcs (Xk, Xi) (excluding xj since Xj just checked Xi). Empty D[Xi] immediately returns False (UNSAT).',
                  },
                ]}
              />

              <Derivation
                title="Exact O(ed³) Proof for AC-3"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Count Maximum Re-Insertions of Any Directed Arc (Xk, Xi)',
                    tex: '|D[X_i]| \\le d \\implies D[X_i] \\text{ can shrink at most } d \\text{ times!}',
                    note: 'Each time D[Xi] loses >= 1 value, we enqueue (Xk, Xi). Because domains never grow during AC-3, (Xk, Xi) can be re-queued at most d times!',
                  },
                  {
                    label: '2. Multiply Total Arc Pops × Cost per Revise',
                    tex: '\\text{Time} = \\underbrace{(2e \\text{ arcs}) \\times d}_{\\text{max queue pops}} \\times \\underbrace{O(d^2)}_{\\text{Revise}(X_k, X_i)} = O(e\\, d^3)',
                    note: 'Notice: if the constraint is strictly != (inequality), Revise runs in O(d) (just check if |D[Xj]| == 1!), dropping total runtime to O(ed^2)—and AC-4 achieves O(ed^2) for general constraints via support counters.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Keep both bounds clear: for <em>arbitrary</em> binary relation tables, general <span className="mono">AC-3</span>{' '}
              takes <span className="mono">O(e · d³)</span> worst-case time (while Mackworth &amp; Freuder&rsquo;s{' '}
              <span className="mono">AC-4</span> drops this to <span className="mono">O(e · d²)</span> at the cost of{' '}
              <span className="mono">O(e · d²)</span> support-counter memory). For simple <span className="mono">!=</span>{' '}
              (coloring/Sudoku) edges, checking whether <span className="mono">D[Xⱼ]</span> is a singleton takes{' '}
              <span className="mono">O(1)</span>!
            </p>
          ),
          references: [
            {
              label: 'Consistency in Networks of Relations (AC-3)',
              authors: 'Alan K. Mackworth',
              venue: 'Artificial Intelligence',
              year: 1977,
            },
          ],
        },
        {
          id: 'worked-sudoku-ac3',
          title: 'Worked Example: AC-3 + Naked Pairs on a 4×4 Mini-Sudoku',
          subtitle: 'Watch binary AC-3 solve forced cells, then see where global AllDifferent / Naked-Pair reasoning takes over.',
          tag: 'Sudoku Walkthrough',
          takeaway: 'Binary AC-3 solves naked singles in Sudoku immediately, whereas higher-order patterns (Naked Pairs / Hidden Singles) require global AllDifferent or Path Consistency.',
          visual: (
            <StateTrace
              title="4×4 Mini-Sudoku (Values {1,2,3,4}): Row 1 = [_, _, 3, 4], Col 1 = [_, 2, _, _], Box 1 = [[_, _], [2, 1]]"
              columns={['Cell(s)', 'Domain State', 'Rule Triggered']}
              steps={[
                {
                  label: 'Initial Domains (Row 1, Col 1..2)',
                  summary: 'R1C3=3, R1C4=4, R2C1=2, R2C2=1 are given clues inside Row 1 and Box 1.',
                  status: 'normal',
                  state: {
                    R1C1: '{1, 2, 3, 4}',
                    R1C2: '{1, 2, 3, 4}',
                    'Row 1 Clues': 'R1C3={3}, R1C4={4}',
                    'Box 1 Clues': 'R2C1={2}, R2C2={1}',
                  },
                },
                {
                  label: 'AC-3 on Row 1 Arcs (R1C1, R1C2 -> Clues)',
                  summary: 'R1C3=3 and R1C4=4 prune {3, 4} from both R1C1 and R1C2.',
                  status: 'normal',
                  state: {
                    R1C1: '{1, 2}',
                    R1C2: '{1, 2}',
                    'Row 1 Clues': 'R1C3={3}, R1C4={4}',
                    'Box 1 Clues': 'R2C1={2}, R2C2={1}',
                  },
                },
                {
                  label: 'AC-3 on Box 1 Arcs (R1C1->R2C1={2})',
                  summary: 'Wait: R2C1=2 is in Box 1 AND Col 1! R1C1 loses 2 -> singleton {1}! Box 1 also has R2C2=1 -> R1C2 loses 1 -> singleton {2}!',
                  status: 'ok',
                  state: {
                    R1C1: '{1} (Naked Single!)',
                    R1C2: '{2} (Naked Single!)',
                    'Row 1 Solved': '[1, 2, 3, 4] — zero backtracking!',
                    'Box 1 Solved': '[[1, 2], [2, 1]]? Wait: R2C1=2, R2C2=1 -> Box 1 has {1,2,2,1}?!',
                  },
                },
                {
                  label: 'Wait! Check Box 1 Invariant!',
                  summary: 'Oops! In a 4x4 Sudoku, Box 1 is 2x2 containing R1C1, R1C2, R2C1, R2C2! If R2C1=2 and R2C2=1, AC-3 on Box 1 removes BOTH 1 and 2 from R1C1 & R1C2 -> WIPEOUT!',
                  status: 'fault',
                  state: {
                    R1C1: '∅ (R1C3/4 removed 3,4; R2C1/2 removed 1,2!)',
                    R1C2: '∅',
                    'AC-3 Verdict': 'PROVED INVALID PUZZLE CLUES in 0 guesses!',
                    'Valid Clue Fix': 'If R2C1=4, R2C2=3 instead -> R1C1={1}, R1C2={2} valid!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at Step 3–4—what a great catch by <span className="mono">AC-3</span>! Because Box 1 already held{' '}
                <span className="mono">1</span> and <span className="mono">2</span>, and Row 1 already held{' '}
                <span className="mono">3</span> and <span className="mono">4</span>, <span className="mono">R1C1</span>{' '}
                had zero legal numbers left (<span className="mono">D[R1C1] = ∅</span>), instantly proving those clues
                incompatible!
              </p>
              <Callout kind="invariant" title="When Binary AC-3 Isn't Enough on Valid Sudoku">
                Suppose two cells in Row 1 share domain <span className="mono">{'{1, 2}'}</span> (a{' '}
                <strong>Naked Pair</strong>) while a third cell in Row 1 has <span className="mono">{'{1, 2, 5}'}</span>.
                Binary <span className="mono">AC-3</span> stops because <span className="mono">5</span>,{' '}
                <span className="mono">1</span>, and <span className="mono">2</span> each have individual pairwise
                partners! Only 3-consistency / global <span className="mono">AllDifferent</span> sees that{' '}
                <span className="mono">{'{1, 2}'}</span> are locked to the first two cells, forcing cell 3 to{' '}
                <span className="mono">{'{5}'}</span>.
              </Callout>
            </>
          ),
        },
        {
          id: 'k-consistency-and-check',
          title: 'k-Consistency Hierarchy & Retrieval Check',
          subtitle: 'Understand 1-consistency (node), 2-consistency (arc), 3-consistency (path), and strong k-consistency.',
          tag: 'Retrieval Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  The k-Consistency Ladder
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>1-Consistent (Node):</strong> Every single variable&rsquo;s domain satisfies unary constraints.{' '}
                  <strong>2-Consistent (Arc / AC-3):</strong> Any 1-variable assignment extends consistently to any 2nd
                  neighbor. <strong>3-Consistent (Path / PC-2):</strong> Any consistent 2-variable pair extends to any 3rd
                  variable (catches the 3-clique 2-coloring bug!). <strong>Strong n-Consistent:</strong>{' '}
                  <span className="mono">k</span>-consistent for all <span className="mono">k ≤ n</span> → backtrack-free
                  solution in <span className="mono">O(nd)</span>, though computing it is exponential in worst case!
                </div>
              </div>

              <CheckQuestion
                scenario="A 3-node triangle graph (A—B—C—A) has inequality (!=) constraints on all three edges, and every node starts with a 2-color domain D = {Red, Blue}."
                prompt="What happens when you run AC-3 on this triangle, and why?"
                options={[
                  {
                    id: 'a',
                    label: 'AC-3 immediately wipes out D[A] = empty and reports UNSATISFIABLE',
                    detail: '2-coloring a 3-cycle is UNSAT, yet every pairwise arc still has support',
                  },
                  {
                    id: 'b',
                    label: 'AC-3 loops forever because the graph has a cycle',
                    detail: 'Domains never grow, so AC-3 always terminates in at most O(ed^3) steps',
                  },
                  {
                    id: 'c',
                    label: 'AC-3 terminates and reports arc-consistent with D = {Red, Blue} for all three nodes, missing the global UNSAT because Red has support Blue and Blue has support Red on every single edge (3-consistency / backtracking is needed)',
                    detail: '2-consistency only checks pairs, not 3-variable cycles',
                  },
                  {
                    id: 'd',
                    label: 'AC-3 shrinks all domains to size 1 and solves the triangle',
                    detail: 'No domain shrinks when all pairs have valid support',
                  },
                ]}
                correctId="c"
                explanation="Arc consistency (2-consistency) checks each binary edge independently: for A=Red, B=Blue is valid; for A=Blue, B=Red is valid. Thus AC-3 removes zero values and terminates in 6 arc checks! Detecting that a 3-clique cannot be 2-colored requires Path Consistency (3-consistency) or one step of backtracking + propagation."
              />
            </div>
          ),
          terms: ['2-consistency', '3-consistency', 'path consistency', 'AC-3 limit'],
          notes: (
            <p>
              This classic 3-clique 2-coloring example proves cleanly why <strong>AC-3 is incomplete on its own</strong>:
              arc consistency is an ultra-fast polynomial (<span className="mono">O(ed³)</span>) filter that runs inside
              backtracking search, not a full replacement for search on cyclic graphs! Section 4.3 next shows when graph
              structure <em>does</em> eliminate exponential search.
            </p>
          ),
        },
      ],
    },
  ],
};
