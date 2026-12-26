import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function DpSubproblemTreeVsDagSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Divide-and-Conquer disjoint subproblem tree versus Dynamic Programming overlapping subproblems collapsed into a Directed Acyclic Graph"
    >
      <defs>
        <marker id="algo3-tree-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo3-dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Divide-and-Conquer Disjoint Tree */}
      <rect x="12" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Divide-and-Conquer (D&amp;C) — Disjoint Tree
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Subproblems do NOT overlap (e.g., MergeSort slices)
      </text>

      <rect x="148" y="64" width="124" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="210" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(0..7)
      </text>

      <line x1="185" y1="94" x2="122" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo3-tree-arr)" />
      <line x1="235" y1="94" x2="298" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo3-tree-arr)" />

      <rect x="46" y="122" width="136" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="114" y="140" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(0..3)
      </text>
      <rect x="238" y="122" width="136" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="306" y="140" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(4..7)
      </text>

      <rect x="28" y="166" width="364" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="210" y="189" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--accent)">
        Zero shared nodes: caching adds overhead with zero reuse
      </text>

      {/* Right Panel: Dynamic Programming Overlapping DAG */}
      <rect x="432" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Dynamic Programming (DP) — State DAG
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Overlapping subproblems collapse in a Directed Acyclic Graph (DAG)
      </text>

      <rect x="572" y="62" width="116" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="630" y="80" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[4]
      </text>

      <line x1="608" y1="90" x2="546" y2="114" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />
      <line x1="652" y1="90" x2="714" y2="114" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />

      <rect x="478" y="118" width="116" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="536" y="136" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[3]
      </text>
      <rect x="666" y="118" width="116" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="724" y="136" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[2] (reused!)
      </text>

      <line x1="594" y1="132" x2="660" y2="132" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />

      <rect x="448" y="166" width="364" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="630" y="189" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ok)">
        dp[2] computed once &amp; memoized: exponential tree → polynomial DAG
      </text>
    </svg>
  );
}

function StateDagTopologicalSvg() {
  return (
    <svg
      viewBox="0 0 840 164"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Topological ordering of DP states showing bottom-up relaxation from source to sink versus Depth-First Search memoization"
    >
      <defs>
        <marker id="algo3-topo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Topological Evaluation Order: Bottom-Up Table Sweep vs. Top-Down Depth-First Search (DFS) Memoization
      </text>

      {/* Nodes */}
      {[
        { id: 'v0 (base)', x: 40, val: 'dp=0' },
        { id: 'v1', x: 240, val: 'dp=3' },
        { id: 'v2', x: 440, val: 'dp=5' },
        { id: 'v3 (sink)', x: 640, val: 'dp=9' },
      ].map((n) => (
        <g key={n.id}>
          <rect x={n.x} y="54" width="144" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={n.x + 72} y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.x + 72} y="93" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {n.val}
          </text>
        </g>
      ))}

      {/* Arrows */}
      <line x1="184" y1="78" x2="234" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <line x1="384" y1="78" x2="434" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <line x1="584" y1="78" x2="634" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <path d="M 112 54 C 210 28, 410 28, 512 54" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#algo3-topo-arr)" />

      <text x="420" y="136" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every transition u → v goes strictly left-to-right: dp[v] = min/max over predecessors u (no cycles ⇒ well-defined order)
      </text>
    </svg>
  );
}

function EditDistanceGridSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic Programming cell dependency stencil for Longest Common Subsequence and Levenshtein Edit Distance"
    >
      <defs>
        <marker id="algo3-ed-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2D Alignment Stencil at (i, j) — Longest Common Subsequence (LCS) &amp; Levenshtein Edit Distance
      </text>

      {/* Predecessor cells */}
      <rect x="74" y="48" width="170" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="159" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i-1][j-1]
      </text>
      <text x="159" y="88" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Match (+0) / Sub (+1)
      </text>

      <rect x="330" y="48" width="170" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="415" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i-1][j]
      </text>
      <text x="415" y="88" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Delete A[i] (+1)
      </text>

      <rect x="74" y="132" width="170" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="159" y="154" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i][j-1]
      </text>
      <text x="159" y="172" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Insert B[j] (+1)
      </text>

      <rect x="330" y="132" width="170" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="415" y="154" textAnchor="middle" fontSize="11.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i][j]
      </text>
      <text x="415" y="172" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Current prefix state
      </text>

      {/* Stencil arrows */}
      <line x1="244" y1="86" x2="326" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />
      <line x1="415" y1="98" x2="415" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />
      <line x1="244" y1="157" x2="324" y2="157" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />

      {/* Right summary card */}
      <rect x="536" y="48" width="272" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="552" y="72" fontSize="11" fontWeight="700" fill="var(--text)">
        Score-Only vs. Full Traceback
      </text>
      <text x="552" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Full matrix: O(nm) time, O(nm) RAM
      </text>
      <text x="552" y="118" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • 2-row buffer: O(min(n,m)) score only
      </text>
      <text x="552" y="140" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Hirschberg: O(nm) time, O(min(n,m))
      </text>
      <text x="552" y="158" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
          RAM WITH full optimal alignment!
      </text>
    </svg>
  );
}

export const dpFoundationsTopic: Topic = {
  id: 'dp-foundations-classical-recurrences',
  number: '4.1',
  title: 'Optimal Substructure, DAG Formulations & Classical Recurrences',
  summary:
    'Formalize when Dynamic Programming applies, interpret every DP as topological relaxation on a Directed Acyclic Graph, master 0/1 Knapsack rolling arrays, and compress Edit Distance / LCS traceback to linear space via Hirschberg.',
  status: 'ready',
  sections: [
    {
      id: 'dp-axioms-and-dag',
      number: '4.1.1',
      title: 'Optimal Substructure, Overlap & DAG Shortest/Longest Paths',
      depth: 'concept',
      summary:
        'Separate Dynamic Programming from Divide-and-Conquer, verify optimal substructure against cyclic failures, and unify memoization with topological DAG relaxation.',
      prerequisites: ['Chapter 2 (algo-01-amortized)', 'Chapter 1 (DAGs)'],
      terms: [
        'Optimal Substructure',
        'Overlapping Subproblems',
        'Directed Acyclic Graph (DAG)',
        'Memoization vs. Tabulation',
      ],
      slides: [
        {
          id: 'dp-axioms-substructure-overlap',
          title: 'When Dynamic Programming (DP) Applies: Substructure vs. Overlap',
          subtitle: 'Collapsing exponential recursion trees into a polynomial Directed Acyclic Graph (DAG) of states',
          tag: 'Concept · DP Axioms',
          fragments: 2,
          takeaway:
            'Dynamic Programming requires two orthogonal properties: Optimal Substructure (for correctness) and Overlapping Subproblems (for asymptotic speedup over brute force).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DpSubproblemTreeVsDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Optimal Substructure (Correctness)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      An optimal global solution must contain optimal solutions to its subproblems, with{' '}
                      <strong>independent</strong> remaining choices. Shortest paths satisfy this;{' '}
                      <em>longest simple paths</em> on cyclic graphs fail because reusing a vertex forbids subpaths
                      from choosing freely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Overlapping Subproblems (Efficiency)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Recursive expansion hits the exact same state repeatedly. Caching each state in a table converts
                      an exponential recursion tree into a single sweep over{' '}
                      <MathFormula tex="|V_{\text{states}}|" /> unique vertices and{' '}
                      <MathFormula tex="|E_{\text{trans}}|" /> transitions.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coined by Richard Bellman (1957), <strong>Dynamic Programming (DP)</strong> turns sequential decision
                problems into recursive Bellman equations over a compact state space.
              </p>
              <p>
                Two tests prevent invalid or pointless DP formulations:
              </p>
              <ul>
                <li>
                  <strong>Independent Subproblems:</strong> In Longest Simple Path on a graph with cycles, choosing
                  a prefix <MathFormula tex="u \leadsto v" /> consumes vertices that the suffix{' '}
                  <MathFormula tex="v \leadsto t" /> can no longer visit—unless you encode the visited set inside the
                  state (which explodes to <MathFormula tex="O(n \cdot 2^n)" /> bitmask DP).
                </li>
                <li>
                  <strong>Overlap vs. Disjoint D&amp;C:</strong> MergeSort has optimal substructure, yet zero subproblem
                  overlap, so memoizing MergeSort wastes memory without saving work.
                </li>
              </ul>
              <Callout kind="invariant" title="Markov State Principle">
                Your DP state tuple must capture every past decision that constrains future transitions—nothing more,
                nothing less. Extra history bloats space; missing history breaks optimal substructure.
              </Callout>
            </>
          ),
          terms: ['Optimal Substructure', 'Overlapping Subproblems', 'Directed Acyclic Graph (DAG)'],
          references: [
            {
              label: 'Dynamic Programming',
              authors: 'Bellman, R.',
              venue: 'Princeton University Press',
              year: 1957,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Chapter 14: Dynamic Programming)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'dp-as-dag-topological',
          title: 'Every Dynamic Program Is a Path Problem on a State DAG',
          subtitle: 'Topological relaxation unifies bottom-up tabulation and top-down Depth-First Search (DFS) memoization',
          tag: 'Concept · State DAG',
          fragments: 0,
          takeaway:
            'A valid DP transition graph must be acyclic; top-down DFS memoization discovers a reverse topological order lazily, whereas bottom-up loops scan a static topological order sequentially.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateDagTopologicalSvg />
              <Derivation
                title="DP Recurrence as DAG Shortest / Longest Path"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define State Vertices & Transition Edges',
                    tex: 'G = (V, E), \\quad (u \\to v) \\in E \\iff \\text{state } v \\text{ directly depends on } u',
                    note: 'Acyclicity is mandatory: if v depends on u and u depends on v, the recurrence has no well-founded base case.',
                  },
                  {
                    label: 'Topological Relaxation (Bellman Equation)',
                    tex: '\\mathrm{dp}[v] = \\min_{(u \\to v) \\in E} \\bigl(\\mathrm{dp}[u] + w(u, v)\\bigr) \\quad \\text{(or } \\max\\text{)}',
                    note: 'Processing vertices in topological order guarantees every predecessor dp[u] is finalized before dp[v] is computed.',
                  },
                  {
                    label: 'Top-Down Memoization vs. Bottom-Up Tabulation',
                    tex: 'T_{\\text{DP}} = O(|V| + |E|), \\quad \\text{Top-Down visits reachable } V_r \\subseteq V',
                    note: 'Top-down DFS skips unreachable states (great for sparse DAGs) but incurs recursion stack frames; bottom-up enables sequential cache prefetching and rolling-array space drops.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Viewing DP as a <strong>Directed Acyclic Graph (DAG)</strong> immediately explains both runtime bounds
                and implementation trade-offs. Each vertex does work proportional to its in-degree (pull DP) or
                out-degree (push DP), so total runtime is{' '}
                <MathFormula tex="\Theta(|V| + |E|)" />.
              </p>
              <Callout kind="production" title="Cache Locality & Stack Safety">
                In C++/Rust systems code, bottom-up tabulation over contiguous arrays eliminates call-stack overflow
                risk on deep chains (<MathFormula tex="n &gt; 10^5" />) and allows compilers to auto-vectorize inner
                loops or drop old layers from RAM.
              </Callout>
            </>
          ),
          terms: ['Directed Acyclic Graph (DAG)', 'Memoization vs. Tabulation'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 22.2: Single-Source Shortest Paths in DAGs)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'dp-check-substructure',
          title: 'Diagnostic Check: Optimal Substructure & State Cycles',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Longest simple path fails standard vertex-only DP on cyclic graphs because subproblems are coupled by the forbidden visited-vertex set; DAGs have no cycles so vertex-only state suffices.',
          visual: (
            <CheckQuestion
              scenario="You need the Longest Simple Path (no repeated vertices) from s to t in an unweighted graph G with positive edge weights."
              prompt="Why does dp[v] = max_{(u→v)} (dp[u] + w(u, v)) work on a Directed Acyclic Graph (DAG) yet fail on a general graph with cycles?"
              options={[
                {
                  id: 'a',
                  label: 'Cycles couple subpaths via shared vertices, breaking independence',
                  detail: 'A vertex-only state omits which vertices the prefix already consumed.',
                },
                {
                  id: 'b',
                  label: 'Bottom-up tabulation requires negative weights on every cycle',
                  detail: 'Positive edges prevent DFS memoization from terminating on DAGs.',
                },
                {
                  id: 'c',
                  label: 'Shortest paths and longest paths are both intractable on DAGs',
                  detail: 'Topological sorting cannot order vertices with positive weights.',
                },
                {
                  id: 'd',
                  label: 'DAGs have exponential transition edges unless memoized top-down',
                  detail: 'Bottom-up loops revisit vertices multiple times in acyclic graphs.',
                },
              ]}
              correctId="a"
              explanation="On a general graph with cycles, choosing a longest simple prefix s ⇝ u restricts which vertices remain legal in u ⇝ t, violating optimal substructure unless the visited-vertex mask is added to the state (NP-hard in general). On a DAG, no directed path can ever revisit a vertex, so acyclicity guarantees every topological path is automatically simple."
            />
          ),
          notes: (
            <p>
              Option A identifies the exact failure mode: state insufficiency. Adding a bitmask of visited vertices
              restores the Markov property at exponential <MathFormula tex="O(n^2 2^n)" /> cost (Section 4.2.1).
            </p>
          ),
        },
      ],
    },
    {
      id: 'knapsack-lcs-edit-hirschberg',
      number: '4.1.2',
      title: '0/1 Knapsack, LCS, Edit Distance & Hirschberg Linear Space',
      depth: 'mechanism',
      summary:
        'Compress 2D 0/1 Knapsack into a 1D reverse-scanned rolling array, align sequences via LCS and Levenshtein Edit Distance, and recover full alignments in O(min(n, m)) space with Hirschberg.',
      prerequisites: ['Section 4.1.1 (Optimal Substructure & State DAGs)'],
      terms: [
        '0/1 Knapsack',
        'Rolling Array Optimization',
        'Longest Common Subsequence (LCS)',
        'Levenshtein Edit Distance',
        "Hirschberg's Algorithm",
      ],
      slides: [
        {
          id: 'knapsack-01-rolling-array',
          title: '0/1 Knapsack: 2D Table to Reverse-Loop 1D Rolling Array',
          subtitle: 'Why iterating capacity w downward preserves single-use semantics while forward iteration yields Unbounded Knapsack',
          tag: 'Mechanism · Space Compression',
          fragments: 0,
          takeaway:
            'In 1D Knapsack dp[w], scanning w = W down to wt[i] reads untouched row (i−1) values (0/1 Knapsack); scanning w upward reads newly updated row i values (Unbounded Knapsack).',
          visual: (
            <CodeWalkthrough
              title="0/1 Knapsack in O(nW) Time and O(W) Contiguous Space"
              filename="knapsack_01.c"
              language="c"
              code={`int knapsack_01(int n, int W, const int wt[], const int val[], int dp[]) {
    for (int w = 0; w <= W; w++) dp[w] = 0;

    for (int i = 0; i < n; i++) {
        // CRITICAL: Iterate capacity DOWNWARD from W to wt[i]
        for (int w = W; w >= wt[i]; w--) {
            int take = dp[w - wt[i]] + val[i];
            if (take > dp[w]) dp[w] = take;
        }
    }
    return dp[W];
}`}
              steps={[
                {
                  title: '1. Base State Initialization (Row 0)',
                  lines: [2],
                  tag: 'O(W) Space',
                  explanation:
                    'Allocate a single 1D array dp[0..W] initialized to 0. Instead of an n × W matrix, we overwrite dp in-place across all n items.',
                },
                {
                  title: '2. Reverse Capacity Sweep (w = W down to wt[i])',
                  lines: [6],
                  tag: 'Dependency Invariant',
                  explanation:
                    'dp[i][w] depends only on dp[i-1][w] and dp[i-1][w - wt[i]] (strictly smaller indices). Scanning w downward ensures dp[w - wt[i]] still holds row (i-1) when dp[w] is updated.',
                },
                {
                  title: '3. Contrast: Forward Sweep = Unbounded Knapsack',
                  lines: [7, 8],
                  tag: 'Classic Bug / Variant',
                  explanation:
                    'If you accidentally loop w = wt[i]..W upward, dp[w - wt[i]] may already contain item i—allowing item i to be chosen multiple times (the Unbounded Knapsack recurrence).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice that 0/1 Knapsack runs in <MathFormula tex="O(nW)" /> time—which is{' '}
                <strong>pseudo-polynomial</strong>, not polynomial in the bit-length of <MathFormula tex="W" />{' '}
                (<MathFormula tex="\log_2 W" /> bits). If <MathFormula tex="W = 10^9" /> and values are small, flip the
                state to <code>min_weight[value]</code> instead!
              </p>
              <Callout kind="pitfall" title="Space Compression Forfeits Direct Traceback">
                Collapsing the 2D table to 1D drops memory from <MathFormula tex="O(nW)" /> to{' '}
                <MathFormula tex="O(W)" />, which breaks standard parent-pointer reconstruction unless you store
                bitsets or apply divide-and-conquer (Hirschberg style).
              </Callout>
            </>
          ),
          terms: ['0/1 Knapsack', 'Rolling Array Optimization'],
          references: [
            {
              label: 'Knapsack Problems',
              authors: 'Kellerer, H., Pferschy, U. & Pisinger, D.',
              venue: 'Springer',
              year: 2004,
            },
          ],
        },
        {
          id: 'lcs-and-levenshtein-grid',
          title: 'Sequence Alignment: Longest Common Subsequence (LCS) & Edit Distance',
          subtitle: 'Two-dimensional grid DAGs comparing prefix alignments in O(nm) time',
          tag: 'Mechanism · String DP',
          fragments: 2,
          takeaway:
            'LCS maximizes common characters via 2D prefix transitions; Levenshtein Edit Distance minimizes single-character insert, delete, and substitution costs over the exact same O(nm) grid DAG.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EditDistanceGridSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. LCS vs. Levenshtein Recurrence</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For prefixes <MathFormula tex="A[1..i], B[1..j]" />: <strong>LCS</strong> takes{' '}
                      <MathFormula tex="1 + \mathrm{lcs}[i-1][j-1]" /> on match else{' '}
                      <MathFormula tex="\max(\mathrm{lcs}[i-1][j], \mathrm{lcs}[i][j-1])" />.{' '}
                      <strong>Edit Distance</strong> takes <MathFormula tex="\min" /> of Delete, Insert, and
                      Match/Replace (<MathFormula tex="+0" /> or <MathFormula tex="+1" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Memory Bottleneck on Long Sequences</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Aligning two <MathFormula tex="10^5" />-character files or genomes in a full{' '}
                      <code>int32</code> grid consumes <MathFormula tex="40\text{ GiB}" /> of RAM. Keeping two rolling
                      rows of the shorter string shrinks memory to <MathFormula tex="O(\min(n, m))" />—losing only
                      the traceback path.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Wagner &amp; Fischer (1974) formalized the <MathFormula tex="O(nm)" /> dynamic program for Levenshtein
                (1966) Edit Distance. Note the dual relationship when substitution is disallowed (only insert/delete,
                each cost 1): <MathFormula tex="\text{Edit}_{\text{indel}}(A, B) = n + m - 2 \cdot \text{LCS}(A, B)" />.
              </p>
              <Callout kind="invariant" title="Loop Over Shorter String for Rolling Rows">
                Always orient the inner column dimension to <MathFormula tex="\min(n, m)" /> (swapping{' '}
                <MathFormula tex="A" /> and <MathFormula tex="B" /> if <MathFormula tex="m &gt; n" />), keeping the
                working buffer inside L1/L2 CPU cache.
              </Callout>
            </>
          ),
          terms: ['Longest Common Subsequence (LCS)', 'Levenshtein Edit Distance'],
          references: [
            {
              label: 'Binary codes capable of correcting deletions, insertions, and reversals',
              authors: 'Levenshtein, V. I.',
              venue: 'Soviet Physics Doklady, 10(8), pp. 707–710',
              year: 1966,
            },
            {
              label: 'The String-to-String Correction Problem',
              authors: 'Wagner, R. A. & Fischer, M. J.',
              venue: 'Journal of the ACM, 21(1), pp. 168–173',
              year: 1974,
            },
          ],
        },
        {
          id: 'hirschberg-linear-space',
          title: 'Hirschberg’s Algorithm: Full Alignment in O(min(n, m)) Space',
          subtitle: 'Combining Divide-and-Conquer with two 1D DP sweeps to reconstruct the optimal path without storing the grid',
          tag: 'Mechanism · Space-Time Trade-Off',
          fragments: 0,
          takeaway:
            'Hirschberg splits string A at mid = n/2, runs forward and reverse 1D DP sweeps to find optimal split k* in B, and recurses—cutting space from O(nm) to O(min(n, m)) at only 2× total work.',
          visual: (
            <Derivation
              title="Hirschberg Divide-and-Conquer Space Reduction"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Split Row Space at Midpoint mid = floor(n / 2)',
                  tex: '\\mathrm{dist}(A[0..n], B[0..m]) = \\min_{0 \\le k \\le m} \\Bigl( \\mathrm{fwd}(A[0..\\text{mid}], B[0..k]) + \\mathrm{bwd}(A[\\text{mid}..n], B[k..m]) \\Bigr)',
                  note: 'Any shortest path from (0, 0) to (n, m) must cross row mid at some column k*. Finding k* only needs two 1D score arrays!',
                },
                {
                  label: '2. Forward & Reverse O(m) Score Sweeps',
                  tex: 'S_{\\text{top}}[k] = \\mathrm{dp}(\\text{prefix } A_L, B[0..k]), \\quad S_{\\text{bot}}[k] = \\mathrm{dp}(\\text{rev}(A_R), \\text{rev}(B[k..m]))',
                  note: 'Compute S_top in O(m) space, compute S_bot in O(m) space, then pick k* = argmin_k (S_top[k] + S_bot[k]). Reuse the same O(m) scratch arrays.',
                },
                {
                  label: '3. Geometric Series Time Bound (Still O(nm)!)',
                  tex: 'T(n, m) = c\\cdot nm + T\\!\\left(\\tfrac{n}{2}, k^*\\right) + T\\!\\left(\\tfrac{n}{2}, m - k^*\\right) \\le c\\cdot nm \\sum_{d=0}^{\\infty} \\left(\\tfrac{1}{2}\\right)^d = 2 c\\cdot nm',
                  note: 'At depth d, subproblems partition B so their column widths still sum to m, while row heights halve: total work is at most 2× a single DP pass!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Dan Hirschberg (1975) solved a striking paradox: you can reconstruct the exact optimal alignment path—not
                just its scalar cost—using only <MathFormula tex="O(\min(n, m))" /> words of memory, without blowing up
                the <MathFormula tex="O(nm)" /> asymptotic runtime.
              </p>
              <Callout kind="production" title="Base Cases & Cache Reuse">
                When <MathFormula tex="n \le 1" /> or <MathFormula tex="m \le 1" />, emit the trivial alignment directly
                in <MathFormula tex="O(n + m)" />. Reusing two pre-allocated scratch vectors of length{' '}
                <MathFormula tex="m + 1" /> avoids heap allocations inside the recursion.
              </Callout>
            </>
          ),
          terms: ["Hirschberg's Algorithm"],
          references: [
            {
              label: 'A Linear Space Algorithm for Computing Maximal Common Subsequences',
              authors: 'Hirschberg, D. S.',
              venue: 'Communications of the ACM, 18(6), pp. 341–343',
              year: 1975,
            },
          ],
        },
        {
          id: 'dp-check-knapsack-lcs',
          title: 'Diagnostic Check: Rolling-Array Loop Order & Hirschberg Complexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Reversing the 1D Knapsack capacity loop avoids reading same-row updates; Hirschberg recovers full Edit Distance traceback in O(nm) time and O(min(n, m)) space.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements 1D 0/1 Knapsack by looping capacity w UPWARD from wt[i] to W, and implements Hirschberg Edit Distance on strings of lengths n and m."
              prompt="What bug occurs in the upward Knapsack loop, and what is the true time/space bound of Hirschberg’s algorithm?"
              options={[
                {
                  id: 'a',
                  label: 'Upward skips items; Hirschberg takes O(nm log n) time and O(nm) space',
                  detail: 'Halving n at each level adds a logarithmic factor to total DP work.',
                },
                {
                  id: 'b',
                  label: 'Upward reuses items (Unbounded); Hirschberg takes O(nm) time and O(min(n, m)) space',
                  detail: 'Reading overwritten dp[w - wt[i]] picks item i repeatedly; geometric sums give 2nm.',
                },
                {
                  id: 'c',
                  label: 'Upward computes 0/1 safely; Hirschberg takes O(n + m) time and O(1) space',
                  detail: 'Forward and reverse 1D scans skip interior grid cells completely.',
                },
                {
                  id: 'd',
                  label: 'Upward crashes at w = 0; Hirschberg takes O(nm) time and O(n + m log m) space',
                  detail: 'Divide-and-conquer recursion stores full midpoint rows at every depth.',
                },
              ]}
              correctId="b"
              explanation="Looping w upward from wt[i] to W means dp[w - wt[i]] already reflects item i, turning 0/1 Knapsack into Unbounded Knapsack. In Hirschberg, subproblem widths at each recursion depth sum to m while heights halve, forming the geometric series nm(1 + 1/2 + 1/4 + ...) = 2nm = O(nm) time and O(min(n, m)) space."
            />
          ),
          notes: (
            <p>
              Always double-check rolling-array direction whenever <code>dp[j]</code> reads from smaller{' '}
              <code>j - delta</code>: reverse iteration preserves prior-row reads, while forward iteration reads
              current-row updates.
            </p>
          ),
        },
      ],
    },
  ],
};
