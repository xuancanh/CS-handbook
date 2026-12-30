import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

export function PhaseOrderingVsEGraphSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of destructive rewriting getting stuck in a local optimum on (a * 2) / 2 versus an E-graph preserving both a * 2 and a << 1 in one E-class to simplify to a"
    >
      <defs>
        <marker id="comp11-po-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="226"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        The Phase-Ordering Paradox vs. Non-Destructive E-Graph Rewriting
      </text>

      {/* Left: Destructive Pipeline */}
      <rect x="24" y="46" width="384" height="170" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="40" y="67" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Destructive Pass Pipeline (Order-Dependent!)
      </text>

      <rect x="40" y="84" width="110" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="95" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">(a * 2) / 2</text>
      <text x="95" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Initial IR</text>

      <rect x="180" y="84" width="112" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="236" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">(a &lt;&lt; 1) / 2</text>
      <text x="236" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">*2 erased!</text>

      <rect x="40" y="148" width="352" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="216" y="170" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rule `(x * 2) / 2 -&gt; x` FAILS to match `(a &lt;&lt; 1) / 2`!
      </text>
      <text x="216" y="187" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local optimum: compiler emits shift + signed div!
      </text>

      <line x1="150" y1="106" x2="176" y2="106" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp11-po-arr)" />

      {/* Right: E-Graph */}
      <rect x="432" y="46" width="384" height="170" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="67" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Equality Saturation (Additive E-Classes)
      </text>

      <rect x="448" y="84" width="166" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="531" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">{'c3 = {a * 2, a << 1}'}</text>
      <text x="531" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Both kept simultaneously!</text>

      <rect x="644" y="84" width="156" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="722" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">{'c4 = {c3 / 2, a}'}</text>
      <text x="722" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">R2 still matches!</text>

      <rect x="448" y="148" width="352" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="624" y="170" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cost Extractor picks `a` (0 ops, phase-order free!)
      </text>
      <text x="624" y="187" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exponentially many equivalent programs in compact DAG
      </text>

      <line x1="614" y1="106" x2="640" y2="106" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp11-po-arr)" />
    </svg>
  );
}

export function EggExtractionDagSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Illustration of tree extraction O(E) dynamic programming versus optimal shared-DAG extraction NP-hardness when an expensive subexpression is reused twice"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        E-Graph Extraction: Why Optimal Shared-DAG Extraction is NP-Hard
      </text>

      <rect x="24" y="48" width="386" height="158" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Tree Cost (Local Greedy / Bottom-Up DP — O(|E|))
      </text>
      <text x="40" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Assumes every parent pays full cost of its children:
      </text>
      <text x="40" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'cost(f(c1, c1)) = cost(f) + 2 * cost(c1)'}
      </text>
      <text x="40" y="144" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fast &amp; exact for AST trees, but misses CSE sharing
      </text>
      <text x="40" y="164" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        when `c1` can be computed once and reused!
      </text>

      <rect x="430" y="48" width="386" height="158" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        DAG Cost (With Sharing / CSE — NP-Hard!)
      </text>
      <text x="446" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        If root uses `c1` twice, `c1` is paid ONLY ONCE!
      </text>
      <text x="446" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Selecting E-nodes to maximize overlap reduces from
      </text>
      <text x="446" y="138" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Minimum Set Cover (NP-hard; needs ILP / heuristics!)
      </text>
      <text x="446" y="164" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Production: bottom-up greedy + ILP (`egg` / `extraction-gym`)
      </text>
    </svg>
  );
}

export const egraphsCongruenceAndSuperoptTopic: Topic = {
  id: 'egraphs-congruence-superopt',
  number: '9.1',
  title: 'Equality Saturation (E-Graphs), Congruence Closure & Superoptimization',
  summary:
    'Solve the classic compiler phase-ordering paradox with non-destructive E-graphs and congruence closure, understand egg\'s deferred `rebuild()` amortized invariant maintenance, analyze why optimal DAG extraction is NP-hard, and compare enumerative vs. stochastic superoptimization (Souper & STOKE).',
  status: 'ready',
  sections: [
    {
      id: 'phase-ordering-and-congruence-closure',
      number: '9.1.1',
      title: 'The Phase-Ordering Paradox & E-Graph Congruence Closure',
      depth: 'concept',
      summary:
        'See why destructive in-place rewrite passes get trapped in local optima depending on pass order, and trace how an E-graph groups equivalent E-nodes into E-classes closed under congruence.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: GVN, SCCP & Peephole Optimizations)',
        'Chapter 5 (comp-08-loop-polyhedral: Operator Strength Reduction)',
      ],
      terms: [
        'Phase-Ordering Problem',
        'E-Graph (E-Classes & E-Nodes)',
        'Congruence Closure',
      ],
      slides: [
        {
          id: 'phase-ordering-paradox',
          title: 'The Phase-Ordering Paradox in Destructive Rewriting',
          subtitle:
            'Why running Pass A before Pass B blocks Pass B—yet running Pass B before Pass A blocks Pass A elsewhere',
          tag: 'Concept · Phase Ordering',
          fragments: 2,
          takeaway:
            'Destructive IR rewrites erase the old expression when applying a rule, making optimization quality sensitive to pass order; Equality Saturation keeps all equivalent forms simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PhaseOrderingVsEGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Pass Pipelines Fight Each Other</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a traditional compiler, Strength Reduction turns <code>a * 2</code> into{' '}
                      <code>a &lt;&lt; 1</code> in-place. If Algebraic Simplification runs afterward,
                      the <code>* 2</code> node is gone—so <code>(a * 2) / 2 → a</code> misses!
                      Yet running Algebraic Simplification first misses expressions exposed only
                      after inlining, GVN, or loop unrolling. LLVM literally runs{' '}
                      <code>InstCombine</code> up to 8 times across <code>-O3</code> to mitigate
                      this!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Equality Saturation: Add, Never Delete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of overwriting <code>a * 2</code>, an <strong>E-graph</strong> (Equivalence
                      Graph) adds <code>a &lt;&lt; 1</code> into the same <strong>E-class</strong>{' '}
                      <code>c3</code>. Every downstream rule can now match EITHER <code>a * 2</code>{' '}
                      OR <code>a &lt;&lt; 1</code>, postponing the final choice until one global
                      cost-based extraction step!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Another famous phase-ordering conflict is <strong>inlining vs. dead-code / GVN</strong>{' '}
              or <strong>LICM vs. vectorization</strong>. Equality Saturation (Tate et al., 2009)
              eliminates the ordering dilemma among algebraic, arithmetic, and peephole rules by
              saturating all rules simultaneously until a fixed point is reached.
            </p>
          ),
          references: [
            {
              label: 'Equality Saturation: A New Approach to Optimization',
              authors: 'Tate, R., Stepp, M., Tatlock, Z. & Lerner, S.',
              venue: 'ACM POPL, pp. 264–276',
              year: 2009,
              note: 'Pioneered E-graph equality saturation as a phase-order-free compiler optimizer.',
            },
          ],
          terms: ['Phase-Ordering Problem'],
        },
        {
          id: 'egraph-invariants-congruence-closure',
          title: 'E-Graph Anatomy & Congruence Closure on a 4-Node Example',
          subtitle:
            'How E-nodes point to E-classes (never raw children) and how Union-Find + congruence closure propagate equivalences automatically',
          tag: 'Concept · E-Graph Structure',
          fragments: 2,
          takeaway:
            'An E-graph is a bipartite structure of E-classes containing E-nodes whose children are E-class IDs; congruence closure guarantees that if x ≡ y, then f(x) ≡ f(y) for every operator f.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Tracing E-Classes & Congruence Closure on `(a * 2) / 2`"
                columns={['E-Class / Invariant', 'Contents / Union-Find State', 'Step Effect']}
                steps={[
                  {
                    label: 'Init E-Graph',
                    summary: 'Insert bottom-up with hashconsing: each leaf and operator gets its own E-class.',
                    status: 'normal',
                    state: {
                      c1: '{ a }',
                      c2: '{ 2 }',
                      c3: '{ mul(c1, c2) }',
                      c4: '{ div(c3, c2) }',
                      Congruence: 'Every E-node children are canonical E-class IDs',
                    },
                  },
                  {
                    label: 'Add a << 1 & Union',
                    summary: 'Rule `x * 2 => x << 1` adds `c5={1}`, `shl(c1, c5)` and unions it with c3!',
                    status: 'normal',
                    state: {
                      c1: '{ a }',
                      c2: '{ 2 }  |  c5: { 1 }',
                      c3: '{ mul(c1, c2), shl(c1, c5) }',
                      c4: '{ div(c3, c2) }',
                      Congruence: 'c4 automatically covers BOTH (a*2)/2 and (a<<1)/2!',
                    },
                  },
                  {
                    label: 'Apply (x*2)/2 => x',
                    summary: 'Rule matches `div(mul(c1, c2), c2)` in c4 and unions c4 with c1!',
                    status: 'ok',
                    state: {
                      'c1 (= c4)': '{ a, div(c3, c2) }',
                      c2: '{ 2 }  |  c5: { 1 }',
                      c3: '{ mul(c1, c2), shl(c1, c5) }',
                      'Parent Congruence': 'Any parent `g(c4)` and `g(c1)` now share canonical child ID -> merged!',
                      Congruence: 'Saturated! Root class contains `a` (cost = 1).',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Two Core E-Graph Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Hashcons Invariant:</strong> No two identical canonical E-nodes exist
                      anywhere—identical <code>op(c_i, c_j)</code> always maps to one E-class.<br />
                      • <strong>Congruence Invariant:</strong> If <code>c_a ≡ c_b</code>, then{' '}
                      <code>f(c_a)</code> and <code>f(c_b)</code> MUST reside in the same E-class!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Congruence Multiplies Rewrites Exponentially
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Notice that <code>c4</code> never had to duplicate <code>div((a*2), 2)</code>{' '}
                      and <code>div((a&lt;&lt;1), 2)</code>! Storing one node{' '}
                      <code>div(c3, c2)</code> automatically represents the Cartesian product of all
                      members in <code>c3</code> and <code>c2</code>—packing millions of equivalent
                      expressions into kilobytes of RAM!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Wait: can E-graphs contain cycles? YES! Adding a commutativity or identity rule like{' '}
              <code>x ≡ x + 0</code> creates a self-loop where <code>c1</code> contains{' '}
              <code>add(c1, c_zero)</code>. That is why E-graph extraction must guard against
              infinite cyclic paths by rejecting cycles or scoring bottom-up from leaves!
            </p>
          ),
          terms: ['E-Graph (E-Classes & E-Nodes)', 'Congruence Closure'],
        },
        {
          id: 'check-ch9-1-1',
          title: 'Diagnostic Check: Phase Ordering & E-Graph Congruence Invariants',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'E-graphs represent exponentially many equivalent expressions compactly because E-nodes point to E-classes rather than concrete AST children.',
          visual: (
            <CheckQuestion
              scenario="A middle-end pass sees `y = (a * 4) >> 2`. If Strength Reduction destructively converts `a * 4` to `a << 2`, a later pass expecting `(x * 4) >> 2` fails to simplify it to `a`. An engineer replaces the destructive pass with an E-graph."
              prompt="How does the E-graph allow BOTH `a * 4` and `a << 2` to participate in later pattern matches without exponential memory copy?"
              options={[
                {
                  id: 'a',
                  label: 'It clones the entire function CFG for every rewrite rule and runs all permutations in parallel',
                  detail: 'Each rule receives a separate private AST copy.',
                },
                {
                  id: 'b',
                  label: 'It unions `mul(c_a, c_4)` and `shl(c_a, c_2)` into one shared E-class `c3`; parent `shr(c3, c_2)` points to `c3`, exposing both forms in O(1)',
                  detail: 'E-nodes store E-class IDs as children, so parent nodes implicitly cover every member of `c3`.',
                },
                {
                  id: 'c',
                  label: 'It deletes `mul` immediately and rewrites every rule pattern dynamically at compile time',
                  detail: 'E-graphs run destructive mutation while auto-translating rule LHS patterns.',
                },
                {
                  id: 'd',
                  label: 'It runs an SMT solver before `a * 4` to guess which pass should execute first',
                  detail: 'Phase ordering is resolved by choosing one fixed pass permutation upfront.',
                },
              ]}
              correctId="b"
              explanation="In an E-graph, E-nodes reference E-class IDs instead of concrete child trees. Unioning `mul(c_a, c_4)` and `shl(c_a, c_2)` into `c3` lets the single parent node `shr(c3, c_2)` match both `(a * 4) >> 2` and `(a << 2) >> 2` without duplicating parent subtrees."
            />
          ),
          notes: (
            <p>
              Section 9.1.2 now examines how the <code>egg</code> engine amortizes congruence
              maintenance via deferred <code>rebuild()</code>, why optimal DAG extraction is
              NP-hard, and how superoptimizers (<code>Souper</code>, <code>STOKE</code>) discover
              new rewrite rules automatically!
            </p>
          ),
        },
      ],
    },
    {
      id: 'egg-rebuild-extraction-and-superopt',
      number: '9.1.2',
      title: 'Equality Saturation (egg), Extraction NP-Hardness & Superoptimization',
      depth: 'mechanism',
      summary:
        'Trace egg\'s three-phase loop (E-Matching -> Apply -> Amortized Rebuild), prove why optimal shared-DAG extraction is NP-hard, and contrast enumerative CEGIS superoptimization (Souper) with MCMC stochastic search (STOKE).',
      prerequisites: ['Section 9.1.1 (Phase-Ordering Paradox & Congruence Closure)'],
      terms: [
        'Equality Saturation (egg)',
        'Deferred Rebuild (Amortized Congruence)',
        'DAG Extraction NP-Hardness',
        'Superoptimization (Souper & STOKE)',
      ],
      slides: [
        {
          id: 'egg-match-apply-rebuild',
          title: 'Inside `egg`: E-Matching, Deferred `rebuild()` & Amortized Congruence',
          subtitle:
            'Why maintaining congruence eagerly on every `union()` is slow—and how batching `rebuild()` gives 10–100x faster saturation',
          tag: 'Mechanism · egg Engine',
          fragments: 2,
          takeaway:
            'The `egg` loop separates Read-only E-Matching (`Match`), batch Union (`Apply`), and amortized Congruence Repair (`Rebuild`)—deferring hashcons re-canonicalization to once per iteration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="The `egg` Equality Saturation Iteration & Congruence Invariant"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Read-Only E-Matching (Relational Join / Pattern Search)',
                    tex: '\\text{Matches} = \\{(p, \\sigma) \\mid \\text{LHS}_p[\\sigma] \\in \\text{E-Graph}\\}',
                    note: 'Searches the read-only E-graph cleanly without mutating classes mid-pass (avoids cascading invalidation).',
                  },
                  {
                    label: '2. Batch Apply (Add RHS + Union E-Classes)',
                    tex: '\\forall (p, \\sigma): \\; \\text{union}(\\sigma(\\text{root}), \\; \\text{add}(\\text{RHS}_p[\\sigma])), \\quad \\text{worklist} \\leftarrow \\text{dirty classes}',
                    note: 'Unions may temporarily break the hashcons invariant when two parent E-nodes become congruent.',
                  },
                  {
                    label: '3. Deferred Rebuild (Canonicalize + Propagate Parents)',
                    tex: '\\text{while dirty } \\neq \\emptyset: \\; \\text{canonicalize}(n), \\; \\text{if hashcons}[n] \\neq \\bot \\implies \\text{union}(c_1, c_2)',
                    note: 'Re-hashes only parents of merged classes upward until both hashcons and congruence invariants hold!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Eager Congruence Hurts</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If 10,000 matches trigger in one iteration, repairing parent hashcons tables
                      immediately on every single <code>union()</code> repeatedly re-hashes the
                      same parent E-nodes. <code>egg</code> records dirty classes in a deduplicated
                      worklist and repairs upward once per round in <code>rebuild()</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. E-Class Analyses (Lattice Metadata Inside E-Graphs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>egg</code> attaches an <strong>Abstract Interpretation</strong>{' '}
                      lattice (e.g., constant value, known bits, interval) directly to each
                      E-class! When two classes union, their analysis data joins via{' '}
                      <code>join(d1, d2)</code>—letting constant folding run automatically inside
                      the E-graph!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Modern <code>egg</code> (Willsey et al., POPL 2021) also replaces naive recursive
              backtracking E-matching with <strong>relational E-matching</strong> (compiling
              patterns into worst-case optimal database joins over the E-graph relations!), yielding
              orders-of-magnitude speedups on multi-variable patterns like{' '}
              <code>(a + b) * (a - b)</code>.
            </p>
          ),
          references: [
            {
              label: 'egg: Fast and Extensible Equality Saturation',
              authors: 'Willsey, M. et al.',
              venue: 'ACM POPL, Article 23',
              year: 2021,
              note: 'Introduces amortized deferred rebuild(), e-class analyses, and fast extensible equality saturation.',
            },
          ],
          terms: ['Equality Saturation (egg)', 'Deferred Rebuild (Amortized Congruence)'],
        },
        {
          id: 'extraction-np-hardness',
          title: 'E-Graph Extraction & Why Optimal Shared-DAG Extraction is NP-Hard',
          subtitle:
            'Moving from a cyclic equivalence universe back to one concrete minimum-cost IR program',
          tag: 'Mechanism · Cost Extraction',
          fragments: 2,
          takeaway:
            'Tree extraction runs in O(|E|) bottom-up, ignoring common subexpression sharing; optimal DAG extraction with shared subexpressions reduces from Minimum Set Cover and is NP-hard.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EggExtractionDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Greedy Tree Extraction (`O(|E| log |E|)`)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintain <code>best_cost[c]</code> initialized to <code>∞</code> and relax
                      edges Dijkstra/Bellman-Ford style: whenever all children of an E-node{' '}
                      <code>n</code> have finite cost, update{' '}
                      <code>best[c] = min(best[c], w(n) + Σ best[child])</code>. Fast, guarantees
                      acyclic output, and works great for pure AST size!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Real Compilers Need DAG / ILP Extraction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In SSA IR, values are <strong>DAGs</strong> (one computation reused by many
                      consumers). Picking a cheap-in-isolation node that prevents sharing an
                      already-computed subexpression increases total instructions! Exact DAG
                      extraction encodes E-node choice as 0/1 ILP constraints (with cycle-breaking
                      topological order) or uses fast bottom-up / simulated-annealing heuristics (
                      <code>extraction-gym</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Saturation Blowup & Resource Caps">
                Associativity <code>(a + b) + c == a + (b + c)</code> and distributivity{' '}
                <code>a * (b + c) == a*b + a*c</code> generate <strong>Catalan-exponential</strong>{' '}
                numbers of E-nodes! Production E-graph optimizers enforce strict node/iteration
                caps (e.g., 10,000 nodes or 30 iterations) or use acyclic E-graphs (Section 9.2.2).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Wait: how does ILP prevent selecting a self-loop cycle like <code>c1 = add(c1, 0)</code>{' '}
              during extraction? By adding integer level variables <code>L[c]</code> enforcing{' '}
              <code>L[parent] &gt; L[child]</code> for every chosen active E-node edge—guaranteeing
              a valid topological DAG!
            </p>
          ),
          terms: ['DAG Extraction NP-Hardness'],
        },
        {
          id: 'superoptimization-souper-stoke',
          title: 'Enumerative & Stochastic Superoptimization (`Souper` & `STOKE`)',
          subtitle:
            'Discovering branchless bit-twiddling and LLVM peepholes automatically beyond human-authored rules',
          tag: 'Mechanism · Superoptimization',
          fragments: 0,
          takeaway:
            'Superoptimizers search the space of short instruction sequences for semantically equivalent faster code: `Souper` uses enumerative CEGIS + Z3 over LLVM bitvectors, while `STOKE` uses MCMC stochastic search over x86-64.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Classic Superoptimization Discovery: Branchless Bit-Twiddling & LLVM Peepholes"
                filename="superopt_examples.c"
                language="c"
                code={`// 1. Original branchy / multi-op sequence:
int32_t abs_branch(int32_t x) {
  return (x < 0) ? -x : x;       // Branch misprediction risk!
}

// 2. Superoptimizer (STOKE / Hacker's Delight) discovered sequence:
int32_t abs_branchless(int32_t x) {
  int32_t mask = x >> 31;        // Arithmetic shift: 0 or -1 (0xFFFFFFFF)
  return (x ^ mask) - mask;      // 3 ALU ops, 0 branches!
}

// 3. Souper LLVM IR discovery (synthesized + Z3 CEGIS verified):
//    (x & y) + (x | y)  ==>  x + y   (for all 2^64 pairs of 64-bit ints!)`}
                steps={[
                  {
                    title: 'Branchy Target Spec',
                    lines: [2, 3, 4],
                    tag: 'Spec S(x)',
                    explanation:
                      'Superoptimization takes an existing basic block `S(x)` as the ground-truth semantic specification.',
                  },
                  {
                    title: 'STOKE MCMC Assembly Search',
                    lines: [7, 8, 9, 10],
                    tag: 'STOKE (MCMC)',
                    explanation:
                      'STOKE randomly mutates opcodes/registers via Markov Chain Monte Carlo, scoring candidates by fast test-vector correctness + latency, then proves exact equivalence via Z3.',
                  },
                  {
                    title: 'Souper CEGIS Synthesis',
                    lines: [12, 13],
                    tag: 'Souper (CEGIS)',
                    explanation:
                      'Souper enumerates small LLVM dataflow DAGs using Counterexample-Guided Inductive Synthesis (CEGIS) backed by Z3 to harvest verified peephole rules for InstCombine!',
                  },
                ]}
              />
              <MetricChart
                title="Superoptimizer Search Regimes"
                defaultScale="log"
                items={[
                  {
                    label: 'Enumerative CEGIS (`Souper` / `Rosette`)',
                    sublabel: 'Complete up to ~4–6 instructions; synthesizes verified LLVM IR rules offline',
                    value: 5,
                    displayValue: '4–6 ops (complete)',
                    tone: 'accent',
                  },
                  {
                    label: 'Stochastic MCMC (`STOKE`)',
                    sublabel: 'Explores 10–30 x86-64 instructions using test cases + SMT equivalence check',
                    value: 25,
                    displayValue: '10–30 ops (probabilistic)',
                    tone: 'ok',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Because both <code>Souper</code> and <code>STOKE</code> call an SMT solver (like Z3)
              in the inner/final verification loop, they are normally run <strong>offline</strong> to
              harvest new peephole rules that get checked into LLVM <code>InstCombine</code> or
              runtime kernels—rather than inside a user&apos;s interactive debug build!
            </p>
          ),
          references: [
            {
              label: 'Stochastic Superoptimization',
              authors: 'Schkufza, E., Sharma, R. & Aiken, A.',
              venue: 'ACM ASPLOS, pp. 305–316',
              year: 2013,
              note: 'Introduces STOKE MCMC stochastic search + SMT verification for x86-64 loops.',
            },
            {
              label: 'A Synthesizing Superoptimizer for LLVM (Souper)',
              authors: 'Sasnauskas, R. et al.',
              venue: 'arXiv:1711.04422',
              year: 2017,
              note: 'Uses CEGIS + Z3 bitvectors to mine verified LLVM IR peephole optimizations.',
            },
          ],
          terms: ['Superoptimization (Souper & STOKE)'],
        },
        {
          id: 'check-ch9-1-2',
          title: 'Diagnostic Check: egg Rebuild, Extraction NP-Hardness & Superoptimization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'egg batches congruence closure in deferred `rebuild()` passes; tree extraction is O(|E|) whereas shared-DAG extraction is NP-hard.',
          visual: (
            <CheckQuestion
              scenario="An E-graph saturates an arithmetic kernel where an expensive subexpression `sqrt(a*a + b*b)` appears in two sibling branches of the root expression. A simple bottom-up tree extractor picks an alternative expansion instead of reusing `sqrt(...)`."
              prompt="Why did the tree extractor miss the shared reuse, and why can't a general O(|E|) DP solver guarantee optimal shared-DAG extraction?"
              options={[
                {
                  id: 'a',
                  label: 'Because `egg` deletes shared E-nodes during `rebuild()` to eliminate cycles',
                  detail: '`rebuild()` removes any E-class referenced by more than one parent.',
                },
                {
                  id: 'b',
                  label: 'Because `Souper` CEGIS disables DAG sharing when bitvectors exceed 32 bits',
                  detail: 'Superoptimizers convert all DAGs into expanded AST trees.',
                },
                {
                  id: 'c',
                  label: 'Because tree extraction double-counts shared children instead of amortizing one evaluation; optimal shared-DAG extraction reduces from Set Cover and is NP-hard',
                  detail: 'Choosing E-nodes to maximize subexpression overlap across multiple parents is NP-hard, requiring ILP or heuristics.',
                },
                {
                  id: 'd',
                  label: 'Because E-matching cannot match expressions with common subexpressions',
                  detail: 'E-graphs forbid two parents from pointing to the same child E-class.',
                },
              ]}
              correctId="c"
              explanation="Bottom-up tree extractors score each E-node by summing its children's costs independently—double-counting shared subexpressions. Optimal DAG extraction must track which E-classes are already paid for across the whole selected subgraph (reducing from Minimum Set Cover, which is NP-hard), so production tools use ILP or greedy/annealing DAG heuristics."
            />
          ),
          notes: (
            <p>
              Topic 9.2 now turns to formal compiler verification (<code>Alive2</code>{' '}
              <code>undef</code>/<code>poison</code>/UB refinement), the{' '}
              <strong>Salsa Red–Green incremental query compiler</strong> bridge, and 2024–2026
              Cranelift <code>aegraphs</code> + MLIR <code>eqsat</code> SOTA!
            </p>
          ),
        },
      ],
    },
  ],
};
