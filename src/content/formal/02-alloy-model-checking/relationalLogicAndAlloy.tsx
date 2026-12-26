import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function RelationalUniverseSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Alloy uniform relational data model showing unary sets of atoms, binary relation tuples, and relational join evaluation"
    >
      <defs>
        <marker id="rel-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rel-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Unary Sets & Binary Tuples */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Everything Is a Relation (Set of Tuples)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Scalars are 1-element unary sets; fields are binary/n-ary tuple tables
      </text>

      {/* User unary set */}
      <rect x="28" y="64" width="166" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="111" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        User (arity 1)
      </text>
      <text x="111" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'{(U0), (U1)}'}
      </text>
      <text x="111" y="116" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        scalar u = {'{(U0)}'}
      </text>

      {/* role binary relation */}
      <rect x="210" y="64" width="176" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="298" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        role (arity 2)
      </text>
      <text x="298" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'{(U0, Dev), (U1, Ops)}'}
      </text>
      <text x="298" y="116" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Subset of User x Role
      </text>

      {/* grant ternary relation */}
      <rect x="28" y="138" width="358" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="158" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        grant: Role -&gt; Action -&gt; Resource (arity 3)
      </text>
      <text x="207" y="177" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'{(Dev, Read, RepoA), (Ops, Write, ProdDB)}'}
      </text>

      {/* Right Panel: Relational Join Pipeline */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Relational Join (.) Replaces Nested Loops
      </text>
      <text x="436" y="49" fontSize="9.8" fill="var(--text-muted)">
        Match inner column &amp; drop join atom: (U0) . (U0, Dev) = (Dev)
      </text>

      <rect x="436" y="68" width="94" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="483" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u
      </text>
      <text x="483" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'{(U0)}'}
      </text>

      <line x1="530" y1="90" x2="562" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#rel-arr)" />

      <rect x="568" y="68" width="104" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="620" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u.role
      </text>
      <text x="620" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'{(Dev)}'}
      </text>

      <line x1="672" y1="90" x2="704" y2="90" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#rel-arr-ok)" />

      <rect x="710" y="68" width="82" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="751" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u.role.grant
      </text>
      <text x="751" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        (Read,RepoA)
      </text>

      <rect x="436" y="130" width="356" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="150" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        No Null Pointer Exceptions!
      </text>
      <text x="614" y="167" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        If u has no role, u.role simply evaluates to empty set {'{}'} —
      </text>
      <text x="614" y="182" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        and empty.grant = empty without runtime errors or special cases.
      </text>
    </svg>
  );
}

function SmallScopeBoundarySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Small-Scope Hypothesis showing exhaustive search inside bounded universe scope k versus unbounded verification beyond scope k"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Small-Scope Hypothesis (SSH): Exhaustive Search up to Scope k vs. Unbounded Domain
      </text>

      {/* Left: Bounded Scope k */}
      <rect x="30" y="50" width="442" height="138" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="48" y="72" fontSize="11" fontWeight="700" fill="var(--accent)">
        Bounded Scope (1 &lt;= atoms &lt;= k, e.g. k = 4 or 5)
      </text>
      <text x="48" y="90" fontSize="9.8" fill="var(--text-secondary)">
        Boolean Satisfiability (SAT) checks EVERY possible graph up to k atoms
      </text>

      <rect x="48" y="104" width="126" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="111" y="124" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k = 2..3
      </text>
      <text x="111" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Self-loops, missing
      </text>
      <text x="111" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        base cases, cycles
      </text>

      <rect x="188" y="104" width="130" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="253" y="124" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k = 4..5
      </text>
      <text x="253" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Split rings, 2-hop
      </text>
      <text x="253" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        forwarding / RBAC bugs
      </text>

      <rect x="332" y="104" width="124" height="68" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="394" y="124" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        SAT Result
      </text>
      <text x="394" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Instant witness
      </text>
      <text x="394" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        or UNSAT (&lt;= k)
      </text>

      {/* Boundary Divider */}
      <line x1="490" y1="48" x2="490" y2="188" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="466" y="42" width="48" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="490" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        LIMIT
      </text>

      {/* Right: Unbounded Domain */}
      <rect x="510" y="50" width="280" height="138" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="526" y="72" fontSize="11" fontWeight="700" fill="var(--danger)">
        Unbounded Domain (N &gt; k)
      </text>
      <text x="526" y="90" fontSize="9.8" fill="var(--text-secondary)">
        NOT checked by bounded Alloy `check`!
      </text>

      <rect x="526" y="104" width="248" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="650" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        UNSAT != Unbounded Proof
      </text>
      <text x="650" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1st-order relational logic is undecidable in general.
      </text>
      <text x="650" y="157" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Need induction (SMT/IC3) for all N.
      </text>
    </svg>
  );
}

function SymmetryBreakingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of searching all k factorial isomorphic permutations without Symmetry-Breaking Predicates versus pruning to one canonical lex-leader graph"
    >
      {/* Left: Without SBP */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        A. Without SBP: k! Redundant Copies (k = 3 -&gt; 6x)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Relabeling identical atoms wastes solver conflicts on isomorphic graphs
      </text>

      {[
        { title: 'N0 -&gt; N1', x: 30 },
        { title: 'N1 -&gt; N0', x: 150 },
        { title: 'N2 -&gt; N0', x: 270 },
      ].map((g, i) => (
        <g key={i}>
          <rect x={g.x} y="64" width="108" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x={g.x + 54} y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {g.title.replace('&gt;', '>')}
          </text>
          <text x={g.x + 54} y="114" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            Permutation #{i + 1}
          </text>
        </g>
      ))}
      <text x="207" y="164" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        For k = 8 atoms: 8! = 40,320 equivalent labelings explored!
      </text>

      {/* Right: With SBP */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. With SBP (Lex-Leader Clauses): 1 Canonical Class
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        Extra CNF clauses enforce row0 &lt;= row1 &lt;= row2 in binary order
      </text>

      <rect x="436" y="64" width="156" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="514" y="90" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        N0 -&gt; N1 (Kept!)
      </text>
      <text x="514" y="110" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Canonical lex-leader
      </text>

      <rect x="610" y="64" width="178" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="699" y="90" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5 Other Copies
      </text>
      <text x="699" y="110" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Pruned by unit propagation
      </text>

      <text x="613" y="164" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Equisatisfiable: never eliminates all counterexamples!
      </text>
    </svg>
  );
}

const ALLOY_RBAC_CODE = `// Role-Based Access Control (RBAC) in Alloy
abstract sig Role { inherits: set Role, grants: set Perm }
one sig Guest, Editor, Admin extends Role {}
sig User { assigned: some Role }
sig Perm {}

fact NoPrivilegeCycles {
  // No Role can transitively inherit from itself
  no r: Role | r in r.^inherits
  Guest.grants != Admin.grants
}

pred CanUse(u: User, p: Perm) {
  // Join user -> roles -> reflexive-transitive inherits -> perms
  p in u.assigned.*inherits.grants
}

assert GuestCannotUseAdminPerm {
  all u: User, p: Admin.grants |
    u.assigned = Guest and p not in Guest.grants => not CanUse[u, p]
}

run SanityWorld { some u: User | CanUse[u, Perm] } for 4
check GuestCannotUseAdminPerm for 4`;

export const relationalLogicAndAlloyTopic: Topic = {
  id: 'relational-logic-and-alloy',
  number: '3.1',
  title: 'Relational Logic, Alloy & Bounded SAT Analysis',
  summary:
    'Model software abstractions uniformly as sets and relations in First-Order Logic (FOL), write sig/fact/pred/assert specifications in Alloy, and compile bounded relational queries into Conjunctive Normal Form (CNF) via Kodkod.',
  status: 'ready',
  sections: [
    {
      id: 'relational-logic-and-alloy-syntax',
      number: '3.1.1',
      title: 'Relational First-Order Logic & Alloy Modeling',
      depth: 'concept',
      summary:
        'Unify sets, scalars, fields, and graphs as tuples of atoms, master Alloy declarations (sig, fact, pred, assert), and detect vacuous specifications.',
      prerequisites: [
        'Chapter 2 (State-Transition Systems, Invariants vs. Temporal Properties)',
        'Basic set theory (union, intersection, subsets, relations)',
      ],
      terms: [
        'Relational First-Order Logic (FOL)',
        'Signature (sig)',
        'Fact vs. Predicate vs. Assertion',
        'Relational Join (.)',
        'Transitive Closure (^)',
        'Vacuous Truth',
      ],
      slides: [
        {
          id: 'everything-is-a-relation',
          title: 'Everything Is a Relation: Atoms, Tuples & Alloy’s Core Model',
          subtitle: 'Replacing pointers, objects, and Structured Query Language (SQL) tables with one uniform algebra of relations in First-Order Logic (FOL)',
          tag: 'Concept · Relational Model',
          fragments: 2,
          takeaway:
            'In Alloy, every signature, scalar, and field is a relation (a set of fixed-arity tuples over indivisible atoms), making relational join (.) total and null-free.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RelationalUniverseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Uniform Relational Semantics</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike object-oriented classes or Structured Query Language (SQL) tables with <code>NULL</code>,
                      Alloy treats a set as a 1-column relation, a scalar as a 1-tuple singleton, and a field{' '}
                      <code>r: A -&gt; B</code> as a 2-column tuple set—enabling clean Boolean Satisfiability (SAT) encoding.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Join (.) Never Dereferences Null
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Relational join <MathFormula tex="R . S" /> matches the last column of <MathFormula tex="R" /> with
                      the first column of <MathFormula tex="S" /> and drops the shared atom. If no match exists, the
                      result is simply the empty relation <MathFormula tex="\emptyset" />—zero exceptions!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                TLA+ (Chapter 2) excels at modeling dynamic state traces over time, whereas <strong>Alloy</strong>{' '}
                shines at verifying rich <em>structural invariants</em>: network topologies, file-system trees,
                distributed locks, and Role-Based Access Control (RBAC) graphs.
              </p>
              <p>
                Because every Alloy expression denotes a relation, navigation is associative and set-valued:
                if <code>u</code> is a single <code>User</code>, <code>u.assigned</code> returns all assigned{' '}
                <code>Role</code>s; if <code>Users</code> is a set of users, <code>Users.assigned</code> returns the
                union of all their roles in one expression.
              </p>
              <Callout kind="invariant" title="Atoms Are Uninterpreted and Immutable">
                Atoms in Alloy have no internal fields—they are pure identities (like <code>User$0</code>,{' '}
                <code>Role$1</code>). All structure lives externally in the relations connecting them, which allows
                the solver to permute atom labels freely during symmetry breaking.
              </Callout>
            </>
          ),
          terms: ['Relational First-Order Logic (FOL)', 'Relational Join (.)'],
          references: [
            {
              label: 'Alloy: A Lightweight Object Modelling Notation',
              authors: 'Jackson, D.',
              venue: 'ACM Transactions on Software Engineering and Methodology (TOSEM), 11(2), pp. 256–290',
              year: 2002,
            },
            {
              label: 'Software Abstractions: Logic, Language, and Analysis (2nd ed.)',
              authors: 'Jackson, D.',
              venue: 'MIT Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'alloy-sig-fact-pred-assert',
          title: 'Alloy Building Blocks: sig, fact, pred, assert & check/run',
          subtitle: 'Modeling a Role-Based Access Control (RBAC) hierarchy and avoiding Unsatisfiable (UNSAT) vacuous specs',
          tag: 'Concept · Alloy Syntax',
          fragments: 0,
          takeaway:
            'Signatures (sig) declare types and fields, facts restrict valid worlds, predicates (pred) name reusable formulas for `run`, and assertions (assert) test invariants via `check`.',
          visual: (
            <CodeWalkthrough
              title="RBAC Hierarchy & Privilege Escalation Check in Alloy"
              filename="rbac_hierarchy.als"
              language="c"
              code={ALLOY_RBAC_CODE}
              steps={[
                {
                  title: 'Declare Signatures & Fields (sig)',
                  lines: [2, 3, 4, 5],
                  tag: 'Domains',
                  explanation:
                    '`sig` introduces atom sets and binary relations (`inherits`, `grants`, `assigned`). Multiplicity keywords (`one`, `lone`, `some`, `set`) constrain tuple counts directly on field declarations.',
                },
                {
                  title: 'Constrain Valid Worlds (fact)',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Axioms',
                  explanation:
                    'A `fact` is ALWAYS assumed true across every instance. Here `no r: Role | r in r.^inherits` forbids inheritance cycles via transitive closure (`^`). Never put contradictory facts—they collapse valid worlds to zero!',
                },
                {
                  title: 'Parameterize Reusable Logic (pred)',
                  lines: [13, 14, 15, 16],
                  tag: 'Predicate',
                  explanation:
                    'A `pred` is a named Boolean formula that is NOT enforced globally; it only holds where invoked (in `run`, `fact`, or `assert`). Here `*inherits` includes 0 or more inheritance hops.',
                },
                {
                  title: 'Verify & Sanity-Check (assert / run / check)',
                  lines: [18, 19, 20, 21, 23, 24],
                  tag: 'Analysis',
                  explanation:
                    'Always execute `run SanityWorld` FIRST to prove at least one non-trivial instance satisfies your `fact`s, then run `check GuestCannotUseAdminPerm for 4` to search for counterexamples.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the crisp engineering distinction between the four core Alloy keywords:
              </p>
              <ul>
                <li>
                  <code>sig</code> defines the vocabulary (sets of atoms and relation arrows between them).
                </li>
                <li>
                  <code>fact</code> defines the <em>environment assumptions</em> (every generated example or
                  counterexample MUST obey all <code>fact</code>s).
                </li>
                <li>
                  <code>pred</code> defines a reusable relation/formula template (used for operations, preconditions,
                  or sanity witness queries).
                </li>
                <li>
                  <code>assert</code> states a property you <em>claim</em> follows from your <code>sig</code> and{' '}
                  <code>fact</code> definitions. When you run <code>check</code>, Alloy looks for an instance
                  satisfying all <code>fact</code>s AND <code>not (assert)</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Vacuous Truth Trap">
                If your <code>fact</code> blocks accidentally contradict each other (e.g., requiring a graph to be
                both non-empty and acyclic with every node having out-degree 1 in a finite universe), zero instances
                satisfy the facts. Consequently, <code>check AnyAssertion</code> returns <strong>UNSAT (0 counterexamples)</strong>{' '}
                because <em>False implies anything</em>! Always pair every <code>check</code> with a non-trivial{' '}
                <code>run</code> sanity witness.
              </Callout>
            </>
          ),
          terms: ['Signature (sig)', 'Fact vs. Predicate vs. Assertion', 'Vacuous Truth'],
        },
        {
          id: 'relational-algebra-operators',
          title: 'Relational Algebra Operators & Deriving Reachability Invariants',
          subtitle: 'Expressing graph cycles, reachability, and inverses cleanly without recursive loops',
          tag: 'Concept · Relational Calculus',
          fragments: 0,
          takeaway:
            'Transpose (~), transitive closure (^), and reflexive-transitive closure (*) lift first-order relational logic to finite-graph reachability in one compact expression.',
          visual: (
            <Derivation
              title="Deriving Tree & Acyclicity Invariants in Relational Algebra"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Transpose (~R) flips every pair (a, b) to (b, a)',
                  tex: '\\sim R = \\{(b, a) \\mid (a, b) \\in R\\}',
                  note: 'Lets you navigate backwards: `u.~manager` finds all direct reports of `u`, and `parent = ~child` enforces bidirectional consistency in one line.',
                },
                {
                  label: 'Transitive Closure (^R) sums all non-empty paths',
                  tex: '\\hat{}R = R \\cup (R . R) \\cup (R . R . R) \\cup \\dots',
                  note: 'Reaches every node at distance >= 1. Standard pure First-Order Logic cannot express transitive closure, so Alloy includes `^` as a primitive operator.',
                },
                {
                  label: 'Reflexive-Transitive Closure (*R) adds identity iden',
                  tex: '*R = \\text{iden} \\cup \\hat{}R, \\quad \\text{where } \\text{iden} = \\{(a, a) \\mid a \\in \\text{univ}\\}',
                  note: 'Includes 0-hop self-reachability (`n in n.*next` is always true), ideal for expressing "all nodes reachable from root, including root itself."',
                },
                {
                  label: 'Acyclicity & Connected Tree Invariant in 2 Lines',
                  tex: '(\\text{no } n : \\text{Node} \\mid n \\in n.\\hat{}\\text{next}) \\;\\land\\; (\\text{Node} \\subseteq \\text{Root}.*\\text{next})',
                  note: 'First clause forbids any node from reaching itself in >=1 hops (Directed Acyclic Graph, DAG); second guarantees every node is reachable from Root (connected spanning graph).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why did Daniel Jackson build Alloy around Tarski’s <strong>relational calculus</strong> plus transitive
                closure instead of classic predicate logic? Because writing graph reachability with explicit quantifiers
                (<code>∃x₁, x₂, ...</code>) is verbose and error-prone, whereas <code>n in root.*edges</code> reads
                like path navigation while remaining declarative.
              </p>
              <Callout kind="invariant" title="Set Multiplicity Subtlety: `some` vs `one` vs `lone`">
                In Alloy, <code>one x</code> means cardinality <code>|x| = 1</code>, <code>lone x</code> means{' '}
                <code>|x| &le; 1</code> (at most one), and <code>some x</code> means <code>|x| &ge; 1</code> (non-empty).
                Forgetting <code>some</code> in <code>all n: Node | ...</code> can hide bugs when <code>Node</code> is
                empty—another reason to verify non-emptiness in your <code>run</code> predicate!
              </Callout>
            </>
          ),
          terms: ['Transitive Closure (^)'],
          references: [
            {
              label: 'A Formalization of Set Theory without Variables',
              authors: 'Tarski, A. & Givant, S.',
              venue: 'American Mathematical Society Colloquium Publications, Vol. 41',
              year: 1987,
            },
          ],
        },
        {
          id: 'check-alloy-modeling-concepts',
          title: 'Diagnostic Check: Alloy Semantics & Vacuous Specs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Over-constrained `fact` blocks shrink the valid instance space to zero, causing `check` to pass vacuously; `run` sanity checks verify satisfiability.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes an Alloy model of a lock manager with `sig Lock { holder: lone Thread }`, adds two `fact` blocks that inadvertently contradict each other for non-empty `Lock`, and runs `check NoDeadlock for 5`. Alloy outputs: 'No counterexample found. Assertion may be valid.'"
              prompt="Why is trusting `No counterexample found` dangerous here, and which Alloy command diagnoses this exact failure?"
              options={[
                {
                  id: 'a',
                  label: 'Because `lone` allows 2 holders; switch to `one` and re-run `check`',
                  detail: '`lone` means at most one (0 or 1), not two.',
                },
                {
                  id: 'b',
                  label: 'The facts are unsatisfiable (0 valid worlds); run a non-trivial `run` witness',
                  detail: 'Contradictory facts make `facts => assert` vacuously true; `run {}` exposes 0 instances.',
                },
                {
                  id: 'c',
                  label: 'Alloy ignores `fact` blocks during `check` and only evaluates `pred`',
                  detail: '`check` enforces all `fact` blocks when searching for counterexamples.',
                },
                {
                  id: 'd',
                  label: 'Transitive closure `^` only unfolds up to 2 hops unless `run` is given',
                  detail: 'Transitive closure unfolds up to the full scope `k`, not 2 hops.',
                },
              ]}
              correctId="b"
              explanation="When `fact` blocks contradict each other, zero models satisfy the assumptions (`facts = False`). Searching for `facts && not(assert)` is trivially Unsatisfiable (UNSAT), making `check` report 'No counterexample found' vacuously. Running a sanity `run { some Lock }` immediately reveals 'No instance found', catching the bug."
            />
          ),
          notes: (
            <>
              <p>
                Every practicing Alloy engineer adopts a two-step discipline: first run an existential{' '}
                <code>run</code> predicate showing realistic scenarios exist (e.g., 2 threads competing for a lock),
                and only then trust <code>check</code> on safety assertions.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'small-scope-and-kodkod-sat',
      number: '3.1.2',
      title: 'The Small-Scope Hypothesis & Kodkod SAT Compilation',
      depth: 'mechanism',
      summary:
        'Understand the Small-Scope Hypothesis (SSH), trace how Kodkod compiles bounded relational logic into Conjunctive Normal Form (CNF) Boolean matrices, and see how Symmetry-Breaking Predicates (SBP) prune factorial search blowups.',
      prerequisites: ['Section 3.1.1 (Relational FOL, sig/fact/pred/assert, closures)'],
      terms: [
        'Small-Scope Hypothesis (SSH)',
        'Kodkod',
        'Conjunctive Normal Form (CNF)',
        'Boolean Satisfiability (SAT)',
        'Symmetry-Breaking Predicates (SBP)',
      ],
      slides: [
        {
          id: 'small-scope-hypothesis',
          title: 'The Small-Scope Hypothesis: Why Bugs Hide in Small Universes',
          subtitle: 'Exhaustively falsifying all topologies up to Small-Scope Hypothesis (SSH) bound k via Boolean Satisfiability (SAT) vs. Unsatisfiable (UNSAT) limits',
          tag: 'Mechanism · Bounded Verification',
          fragments: 2,
          takeaway:
            'The Small-Scope Hypothesis observes that most structural design bugs manifest in small instances (k <= 5 atoms), but bounded UNSAT is never a proof for N > k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SmallScopeBoundarySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Empirical Basis of SSH</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Andoni et al. (2003) mutated real specifications and showed over 90% of structural logic bugs—missing
                      guards, cyclic pointers, authorization leaks—surface at scope <MathFormula tex="k \le 5" />.
                      Unlike random fuzzing, Alloy checks <em>every</em> graph topology inside scope{' '}
                      <MathFormula tex="k" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Sound Falsification, Not Complete Proof
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <code>check ... for 4</code> returns SAT, the counterexample is 100% real. If it returns
                      Unsatisfiable (UNSAT), the assertion holds up to 4 atoms—yet a bug needing 5+ atoms (like a
                      Byzantine quorum with <MathFormula tex="3f + 1 = 4" /> vs <MathFormula tex="7" />) stays hidden!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why doesn’t Alloy just prove assertions for unbounded <MathFormula tex="N" />? By Church–Turing /
                Trakhtenbrot’s theorem, validity of arbitrary First-Order Logic with relational closure over finite
                structures is <strong>undecidable</strong>. Fixing a finite scope <MathFormula tex="k" /> makes the
                problem <strong>NP-complete (decidable)</strong> and reducible to propositional SAT!
              </p>
              <Callout kind="production" title="Choosing Scope k in Practice">
                Start with small scopes (<code>for 3</code> or <code>for 4</code>) during rapid iteration so solver
                feedback takes milliseconds, then crank critical signatures up (<code>for 6 but 4 Node</code>) in CI.
                Think carefully about the minimum number of actors needed to trigger a race (e.g., 2 clients + 2 servers
                + 2 keys = scope 6).
              </Callout>
            </>
          ),
          terms: ['Small-Scope Hypothesis (SSH)'],
          references: [
            {
              label: 'Evaluating the "Small Scope Hypothesis"',
              authors: 'Andoni, A., Daniliuc, D., Khurshid, S. & Marinov, D.',
              venue: 'MIT CSAIL Technical Report (and POPL Student Research)',
              year: 2003,
            },
          ],
        },
        {
          id: 'kodkod-cnf-compilation',
          title: 'Kodkod Compilation: Relational Formulas to CNF Boolean Matrices',
          subtitle: 'How Kodkod lowers sets, joins, and closures into Conjunctive Normal Form (CNF) for black-box Boolean Satisfiability (SAT) solvers',
          tag: 'Mechanism · Kodkod Engine',
          fragments: 0,
          takeaway:
            'Kodkod encodes each bounded arity-r relation as a k^r Boolean variable tensor, unrolls joins and closures into circuit gates, and emits 3-CNF clauses via Tseitin transformation.',
          visual: (
            <Derivation
              title="Kodkod Pipeline: From Alloy Relation R to 3-CNF SAT Clauses"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Fix Atom Universe & Allocate Bit-Matrix Variables',
                  tex: '|A| = k \\implies R \\subseteq A \\times A \\text{ becomes } M_R \\in \\{0, 1\\}^{k \\times k} \\text{ with } x_{i,j} \\in \\text{Bool}',
                  note: 'Variable x_{i,j} is TRUE iff tuple (A_i, A_j) belongs to relation R. Partial bounds (`lower <= R <= upper`) fix known 0s and 1s at compile time to eliminate variables!',
                },
                {
                  label: 'Lower Relational Join (.) to Matrix Multiplication',
                  tex: '(M_R \\cdot M_S)[i, m] \\;=\\; \\bigvee_{j=0}^{k-1} \\left( x_{i,j} \\land y_{j,m} \\right)',
                  note: 'Every relational operator maps cleanly to Boolean algebra: union is OR, intersection is AND, difference is AND-NOT, and join is Boolean matrix product.',
                },
                {
                  label: 'Unroll Transitive Closure (^R) via Iterative Squaring',
                  tex: 'M^{(1)} = M_R, \\quad M^{(2^{p+1})} = M^{(2^p)} \\lor \\left( M^{(2^p)} \\cdot M^{(2^p)} \\right), \\quad \\hat{}R = M^{(2^{\\lceil \\log_2 k \\rceil})}',
                  note: 'Instead of k sequential multiplications, iterative squaring computes all paths up to length k in only O(log k) matrix-squaring stages!',
                },
                {
                  label: 'Tseitin Gate Flattening to Linear-Size 3-CNF',
                  tex: 'g \\leftrightarrow (a \\land b) \\;\\equiv\\; (\\neg g \\lor a) \\land (\\neg g \\lor b) \\land (g \\lor \\neg a \\lor \\neg b)',
                  note: 'Introducing one fresh auxiliary variable g per gate avoids exponential distributive blowup, handing clean 3-CNF clauses to a black-box SAT solver oracle (e.g., MiniSat, CaDiCaL—whose internal Conflict-Driven Clause Learning mechanics we unpack in Chapter 4).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>ternary or 4-ary relations</strong> are expensive in Alloy: a 4-ary relation at scope{' '}
                <code>k = 10</code> allocates <MathFormula tex="10^4 = 10,000" /> Boolean variables before a single
                formula is expanded! Factoring high-arity relations into chained binary relations (or tightening
                signature scopes with <code>but</code>) keeps Kodkod matrices compact.
              </p>
              <Callout kind="research" title="Why Tseitin Transformation Matters">
                Naively distributing OR over AND to convert arbitrary Boolean circuits into Conjunctive Normal Form
                can blow up formula size exponentially. The <strong>Tseitin transformation</strong> preserves
                equisatisfiability in strictly <em>linear</em> clause count by naming every internal circuit wire with a
                fresh Boolean variable.
              </Callout>
            </>
          ),
          terms: ['Kodkod', 'Conjunctive Normal Form (CNF)', 'Boolean Satisfiability (SAT)'],
          references: [
            {
              label: 'Kodkod: A Relational Model Finder',
              authors: 'Torlak, E. & Jackson, D.',
              venue: 'Tools and Algorithms for the Construction and Analysis of Systems (TACAS), LNCS 4424, pp. 632–647',
              year: 2007,
            },
          ],
        },
        {
          id: 'kodkod-symmetry-breaking',
          title: 'Upper/Lower Bounds & Symmetry-Breaking Predicates (SBP)',
          subtitle: 'Pruning k! isomorphic atom permutations without losing a single counterexample',
          tag: 'Mechanism · Symmetry Pruning',
          fragments: 2,
          takeaway:
            'Kodkod shrinks SAT variables with partial lower/upper bounds and injects lex-leader Symmetry-Breaking Predicates (SBP) so isomorphic atom permutations are pruned early.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SymmetryBreakingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Partial Relation Bounds</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When exact atoms are fixed (e.g., <code>one sig Admin, Guest</code> or pre-populated topology
                      edges), Kodkod sets <code>lower == upper</code> for constant tuples. Constant <code>0</code>/<code>1</code>{' '}
                      entries fold away before SAT solving even begins.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Lex-Leader Symmetry Breaking
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because uninterpreted atoms in <code>sig Node</code> are indistinguishable, swapping{' '}
                      <code>N0</code> and <code>N1</code> preserves every formula. Adding <strong>SBP</strong> clauses
                      forces the solver to accept only lexicographically canonical adjacency matrices—pruning{' '}
                      <MathFormula tex="k!" /> redundant branches.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a 6-node distributed protocol fails with a 2-node partition. Without symmetry breaking, if the
                solver backtracks or enumerates instances, there are <MathFormula tex="\binom{6}{2} \times 4! = 360" />{' '}
                relabeled variants of the exact same bug. Even when proving UNSAT (no bug in scope 6), a SAT solver
                without SBP can re-discover the same contradiction under thousands of atom permutations (we unpack
                internal CDCL implication-graph and 1-UIP clause learning in Chapter 4).
              </p>
              <Callout kind="invariant" title="Soundness of SBP">
                Symmetry-breaking predicates are added as <em>conjunctive constraints</em> to the SAT problem. Because
                every equivalence class of isomorphic graphs contains at least one lexicographically minimal
                representative, SBP preserves satisfiability (<code>SAT &lt;=&gt; SAT</code>) identically.
              </Callout>
            </>
          ),
          terms: ['Symmetry-Breaking Predicates (SBP)'],
          references: [
            {
              label: 'Symmetry-Breaking Predicates for Search Problems',
              authors: 'Crawford, J., Ginsberg, M., Luks, E. & Roy, A.',
              venue: 'Knowledge Representation and Reasoning (KR), pp. 148–159',
              year: 1996,
            },
          ],
        },
        {
          id: 'check-kodkod-encoding',
          title: 'Diagnostic Check: Kodkod Matrix Encoding & Scope Soundness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Kodkod encodes each arity-r relation over scope k as k^r SAT variables and guarantees bounded completeness up to k, never unbounded soundness above k.',
          visual: (
            <CheckQuestion
              scenario="You model a ternary routing relation `route: Router -> Dest -> NextHop` in Alloy and execute `check LoopFree for 6`. Kodkod reports UNSAT in 1.4 seconds."
              prompt="How many Boolean variables does Kodkod allocate for `route` (before bounds folding), and what does the UNSAT result prove?"
              options={[
                {
                  id: 'a',
                  label: '18 Boolean variables (3 x 6); proves LoopFree for all networks of any size',
                  detail: 'Ternary relations scale cubically in scope k, not linearly.',
                },
                {
                  id: 'b',
                  label: '36 Boolean variables (6^2); proves LoopFree up to 6 routers only',
                  detail: '6^2 corresponds to a binary relation; ternary requires 6^3.',
                },
                {
                  id: 'c',
                  label: '216 Boolean variables (6^3); proves LoopFree for all N >= 6 by induction',
                  detail: 'Bounded SAT does not perform mathematical induction over N.',
                },
                {
                  id: 'd',
                  label: '216 Boolean variables (6^3); proves no loop exists with <= 6 atoms per sig',
                  detail: '6 x 6 x 6 = 216 tuple slots; UNSAT only rules out counterexamples within scope 6.',
                },
              ]}
              correctId="d"
              explanation="A ternary relation over a scope of 6 atoms per signature spans 6 x 6 x 6 = 216 possible tuples, each represented by one Boolean variable before partial-bounds folding. Returning UNSAT proves zero counterexamples exist with <= 6 atoms per signature—it says nothing about bugs requiring 7 or more routers."
            />
          ),
          notes: (
            <>
              <p>
                Notice why high-arity relations scale as <MathFormula tex="k^r" />: keeping relations binary (
                <MathFormula tex="k^2" />) or splitting large signatures via explicit <code>but</code> bounds dramatically
                accelerates SAT solving.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
