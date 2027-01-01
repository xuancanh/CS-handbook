import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function RandomVsSymbolicSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of random fuzzing stalling on a 32-bit magic-constant guard versus symbolic execution solving path constraints and rubric oracles handling non-deterministic outputs"
    >
      <defs>
        <marker id="sym-f-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sym-f-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Two Walls Where Random Fuzzing &amp; Exact Unit Assertions Break Down
      </text>

      {/* Left: Magic Constant Wall */}
      <rect x="22" y="42" width="376" height="154" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="36" y="61" fontSize="10" fontWeight="700" fill="var(--danger)">
        Wall 1: Flat-Feedback Branches (if x == 0xdeadbeef)
      </text>
      <rect x="36" y="72" width="154" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="113" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Random PBT / Fuzzer
      </text>
      <text x="113" y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        P(hit) = 1 / 2^32
      </text>
      <text x="113" y="120" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        ~4.29 billion guesses
      </text>

      <line x1="190" y1="99" x2="218" y2="99" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sym-f-arr)" />

      <rect x="222" y="72" width="162" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="303" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Symbolic / SMT Solver
      </text>
      <text x="303" y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        (x_0 == 0xdeadbeef)
      </text>
      <text x="303" y="120" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Solved in ~1 ms (1 query)
      </text>

      <text x="36" y="148" fontSize="8.3" fill="var(--text-secondary)">
        Symbolic execution replaces random sampling with algebraic constraints
      </text>
      <text x="36" y="164" fontSize="8.3" fill="var(--text-secondary)">
        over symbolic input variables, solving exact bitvectors directly.
      </text>
      <text x="36" y="182" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Solution: KLEE / SymCC + Z3 / STP -&gt; seed AFL++
      </text>

      {/* Right: Non-Deterministic Outputs */}
      <rect x="414" y="42" width="384" height="154" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="428" y="61" fontSize="10" fontWeight="700" fill="var(--purple)">
        Wall 2: Stochastic Pipelines &amp; LLM Outputs
      </text>
      <rect x="428" y="72" width="160" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="508" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Exact assert == &quot;...&quot;
      </text>
      <text x="508" y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fails on valid rephrase
      </text>
      <text x="508" y="120" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        1-to-many valid outputs
      </text>

      <line x1="588" y1="99" x2="616" y2="99" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#sym-f-ok)" />

      <rect x="620" y="72" width="164" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="702" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contract + Judge Gate
      </text>
      <text x="702" y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Schema + Invariance
      </text>
      <text x="702" y="120" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Calibrated rubric kappa
      </text>

      <text x="428" y="148" fontSize="8.3" fill="var(--text-secondary)">
        ML/LLM features and data pipelines admit multiple valid outputs per
      </text>
      <text x="428" y="164" fontSize="8.3" fill="var(--text-secondary)">
        input; tests verify schemas, invariants, and statistical drift bounds.
      </text>
      <text x="428" y="182" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Solution: Model Oracles, Rubrics &amp; Quarantine
      </text>
    </svg>
  );
}

function SubsumptionLatticeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Coverage subsumption lattice comparing Prime-Path, All-DU-Paths, All-Uses, All-Defs, Branch/Edge, and Statement/Node coverage"
    >
      <defs>
        <marker id="lat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        CFG Structural &amp; Data-Flow Subsumption Hierarchy (Ammann &amp; Offutt)
      </text>

      {/* Left: CFG Subsumption Hierarchy */}
      <rect x="120" y="42" width="166" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="203" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Prime-Path Coverage
      </text>

      <rect x="330" y="42" width="166" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="413" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        All-DU-Paths Coverage
      </text>

      <line x1="203" y1="74" x2="203" y2="96" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lat-arr)" />
      <line x1="413" y1="74" x2="413" y2="96" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lat-arr)" />

      <rect x="120" y="98" width="166" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="203" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Edge-Pair Coverage
      </text>

      <rect x="330" y="98" width="166" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="413" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        All-Uses (Every DU-Pair)
      </text>

      <line x1="203" y1="130" x2="288" y2="152" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lat-arr)" />
      <line x1="413" y1="130" x2="328" y2="152" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#lat-arr)" />

      <rect x="220" y="154" width="176" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="308" y="170" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Edge (Branch) &gt; Node (Stmt)
      </text>
      <text x="308" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Subsumed by All-Uses &amp; Prime-Path
      </text>

      {/* Right Box: All-Defs & Symbolic Bridge */}
      <rect x="524" y="42" width="272" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="538" y="61" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Data-Flow &amp; Symbolic Execution Link
      </text>
      <text x="538" y="80" fontSize="8.2" fill="var(--text-secondary)">
        • All-Defs: &gt;= 1 def-clear path from def(v)
      </text>
      <text x="538" y="95" fontSize="8.2" fill="var(--text-secondary)">
        • All-Uses: every (def, c-use/p-use) pair
      </text>
      <text x="538" y="110" fontSize="8.2" fill="var(--text-secondary)">
        • Prime Path: maximal simple path (no inner repeat)
      </text>
      <text x="538" y="132" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Symbolic Soundness: solved Pi is genuinely
      </text>
      <text x="538" y="147" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        feasible (0 false-positive paths under exact model)
      </text>
      <text x="538" y="166" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        Completeness: sacrificed by timeouts &amp; aliasing
      </text>
    </svg>
  );
}

const CONCOLIC_SAMPLE_C = `int check_voucher(uint32_t magic, int32_t qty, int32_t price) {
  int discount = 0;                       // d0: def(discount)
  if (qty > 10) {                         // b1: p-use(qty)
    discount = 20;                        // d1: def(discount)
  }
  if (magic == 0xdeadbeef) {              // b2: magic-constant wall!
    int total = qty * price - discount;   // u1: c-use(discount, qty, price)
    if (total < 0) return -1;             // b3: bug/refund underflow!
    return total;
  }
  return qty * price;                     // u2: skips discount!
}`;

export const symbolicConcolicAndCfgDataFlowTopic: Topic = {
  id: 'symbolic-concolic-cfg-dataflow',
  number: '5.1',
  title: 'Symbolic Execution, Concolic Engines & CFG Data-Flow Coverage',
  summary:
    'Why random fuzzing stalls on 32-bit magic constants, Control-Flow Graph Prime-Path and Data-Flow (All-Defs, All-Uses, DU-pair) coverage subsumption, classic KLEE vs. concolic DART/CUTE/SymCC execution over SMT solvers, path-explosion and memory-aliasing trade-offs, and hybrid concolic + Rust Kani/MIRI SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'path-constraints-cfg-dataflow-subsumption',
      number: '5.1.1',
      title: 'Path Constraints, CFG Prime-Path & Data-Flow Subsumption',
      depth: 'concept',
      summary:
        'Contrast random input generation against algebraic path-constraint solving, formalize Control-Flow Graph Prime-Path and Data-Flow (All-Defs, All-Uses, DU-pair) coverage subsumption, and distinguish symbolic soundness from completeness.',
      prerequisites: ['Chapter 4 (testing-02-pbt-fuzzing: Property-Based Testing & Coverage-Guided Fuzzing)'],
      terms: [
        'Path Constraint',
        'Prime-Path Coverage',
        'Definition-Use (DU) Pair',
        'All-Defs / All-Uses Subsumption',
        'Soundness vs. Completeness',
      ],
      slides: [
        {
          id: 'magic-constant-and-nondeterminism-walls',
          title: 'Why Random PBT & Fuzzing Stall on Magic Constants (and Non-Determinism)',
          subtitle: 'From 1 / 2^32 blind search to algebraic path constraints and calibrated oracles',
          tag: 'Basics · Section 5.1.1',
          fragments: 2,
          takeaway:
            'Random fuzzers stall on narrow equality guards like (x == 0xdeadbeef) because bit-flips receive flat feedback, while stochastic ML/LLM outputs break exact-equality assertions—requiring constraint solving and calibrated oracles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <RandomVsSymbolicSvg />
              </Fragment>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Worked Trace: The 0xdeadbeef Guard
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose <code>check_voucher(magic, qty, price)</code> checks <code>if (magic == 0xdeadbeef)</code>.
                      Even at 10,000 exec/s, uniform random sampling expects{' '}
                      <MathFormula tex="2^{31} / 10^4 \approx 59.6\text{ hours}" /> on average before hitting that exact
                      32-bit integer once—and <code>AFL++</code>&apos;s edge bitmap gives zero partial credit for matching
                      1, 2, or 3 bytes unless assisted.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Symbolic Algebra &amp; Stochastic Oracles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Symbolic execution treats <code>magic</code> as an unconstrained symbol{' '}
                      <MathFormula tex="\alpha" /> and turns the branch into an equation{' '}
                      <MathFormula tex="\alpha = \text{0xdeadbeef}" />, solved in milliseconds by a{' '}
                      <strong>Satisfiability Modulo Theories (SMT)</strong> solver (an automated math solver for logic,
                      integers, and fixed-width bitvectors). Conversely, for stochastic data pipelines and Large
                      Language Models (LLMs), Topic 5.2 replaces brittle exact-string assertions with schemas, invariance
                      checks, and calibrated rubric judges.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two halves of <code>RandomVsSymbolicSvg</code>: on the left, a random fuzzer guessing{' '}
                <code>magic == 0xdeadbeef</code> faces a <MathFormula tex="1 / 2^{32}" /> probability cliff because
                the comparison gives zero feedback when 1, 2, or 3 bytes happen to match. Turning that branch into an
                algebraic equation over a symbolic variable <MathFormula tex="\alpha" /> lets an SMT solver compute{' '}
                <code>0xdeadbeef</code> in a single millisecond query.
              </p>
              <p>
                On the right, stochastic machine learning pipelines and Large Language Models (LLMs) admit many valid
                outputs for the same prompt—so exact string equality breaks on harmless rephrasings, requiring schema
                contracts and calibrated evaluation rubrics instead.
              </p>
              <Callout kind="invariant" title="Two Complementary Paradigms">
                <ul>
                  <li>
                    <strong>Constraint-Driven Verification (Topic 5.1):</strong> Invert branch predicates into formal
                    path constraints <MathFormula tex="\Pi" /> and ask an SMT solver for a concrete witness input.
                  </li>
                  <li>
                    <strong>Model, Snapshot &amp; Stochastic Oracles (Topic 5.2):</strong> Verify multi-step stateful
                    protocols, structured ASTs, non-deterministic LLM outputs, and flaky Continuous Integration (CI)
                    suites at scale.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Path Constraint', 'Satisfiability Modulo Theories (SMT)'],
        },
        {
          id: 'du-pair-worked-trace',
          title: 'Worked Trace: How 100% Branch Coverage Misses Definition-Use (DU) Bugs',
          subtitle: 'Tracing def(discount) across independent conditionals on check_voucher before building the lattice',
          tag: 'Basics · Worked Trace',
          fragments: 0,
          takeaway:
            'Two separate tests can hit 100% of statements and branches while never passing a variable definition from branch 1 into a computation inside branch 2.',
          visual: (
            <CodeWalkthrough
              title="Definition-Use (DU-Pair) Blind Spot on check_voucher"
              filename="check_voucher.c"
              language="c"
              code={CONCOLIC_SAMPLE_C}
              steps={[
                {
                  title: '1. Variable Definitions (d0 and d1)',
                  lines: [2, 3, 4],
                  tag: 'Definitions',
                  explanation:
                    'Variable discount gets defined twice: initialized to 0 at line 2 (d0), and overwritten with 20 inside `if (qty > 10)` at line 4 (d1).',
                },
                {
                  title: '2. Predicate Uses (p-use) & Computation Uses (c-use)',
                  lines: [6, 7, 11],
                  tag: 'Uses',
                  explanation:
                    'Conditionals like `qty > 10` are predicate uses (p-uses). Arithmetic expressions like `qty * price - discount` at line 7 (u1) and line 11 (u2) are computation uses (c-uses).',
                },
                {
                  title: '3. Why 100% Branch Coverage Still Misses (d1, u1)',
                  lines: [3, 4, 6, 7, 11],
                  tag: 'Data-Flow Gap',
                  explanation:
                    'Test A (qty=15, magic=0) covers b1=true, b2=false -> hits d1 and u2. Test B (qty=5, magic=0xdeadbeef) covers b1=false, b2=true -> hits d0 and u1. Both branches are 100% covered, yet (d1 -> u1) was NEVER paired together!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through lines 1–12 of <code>check_voucher.c</code> by hand. A <strong>DU-pair</strong>{' '}
                <code>(d, u)</code> pairs a statement <code>d</code> where a variable is assigned (<em>defined</em>) with
                a later statement <code>u</code> where that value is read (<em>used</em>) without being overwritten along
                the way. Test A and Test B achieve 100% line and branch coverage separately, yet neither ever carries
                the <code>discount = 20</code> assignment into the <code>magic == 0xdeadbeef</code> discount block—missing
                the underflow bug when <code>qty * price &lt; 20</code>!
              </p>
            </>
          ),
        },
        {
          id: 'cfg-prime-path-and-data-flow-subsumption',
          title: 'CFG Prime-Path & Data-Flow (DU-Pair) Subsumption vs. Symbolic Execution',
          subtitle: 'Why 100% branch coverage misses stale variable definitions, and what symbolic paths guarantee',
          tag: 'Foundations · Section 5.1.1',
          fragments: 2,
          takeaway:
            'All-Uses subsumes All-Defs and Branch coverage by forcing every definition-to-use (DU) pair along a def-clear path; meanwhile, symbolic execution is sound (every solved path is real) but incomplete under loop/timeout bounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <SubsumptionLatticeSvg />
              </Fragment>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Data-Flow Definitions &amp; DU-Pairs
                    </div>
                    <Derivation
                      title="DU-Pair Coverage on check_voucher"
                      revealAllByDefault={false}
                      steps={[
                        {
                          label: 'Definitions & Uses',
                          tex: '\\text{def}(d_0): \\text{line 2}, \\quad \\text{def}(d_1): \\text{line 4}',
                          note: 'discount is defined at initialization (d0) and inside qty > 10 (d1).',
                        },
                        {
                          label: 'All-Defs vs. All-Uses',
                          tex: '\\text{DU} = \\{(d_0, u_1), (d_1, u_1), (d_0, u_2), (d_1, u_2)\\}',
                          note: 'All-Uses demands every def reaches every reachable c-use/p-use on a def-clear path. Branch coverage alone can cover b1-true with b2-false and miss (d1, u1)!',
                        },
                        {
                          label: 'Prime Paths',
                          tex: '\\text{Simple path } p \\text{ not a proper subpath of any other simple path}',
                          note: 'Touring all prime paths exercises 0, 1, and multi-branch sequences—strictly subsuming Edge-Pair and Edge coverage.',
                        },
                      ]}
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Soundness vs. Completeness in Symbolic Execution
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Static Data-Flow Infeasibility:</strong> Syntactic DU-pairs can include{' '}
                        <em>infeasible</em> paths (e.g., <code>x &gt; 10</code> followed by <code>x &lt; 0</code> with
                        no redefinition).
                      </li>
                      <li>
                        <strong>Symbolic Soundness:</strong> Because dynamic symbolic execution maintains an exact path
                        condition <MathFormula tex="\Pi" />, any SAT model returned by Z3/STP corresponds to a real,
                        executable witness input (zero false-positive path alarms under exact semantics).
                      </li>
                      <li>
                        <strong>Completeness Gap:</strong> Rice&apos;s Theorem guarantees no algorithm can decide all
                        reachable bug paths for arbitrary programs; timeouts, external syscalls, and pointer
                        concretization deliberately trade completeness for tractability.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read <code>SubsumptionLatticeSvg</code> from top to bottom: an arrow from criterion{' '}
                <MathFormula tex="C_1" /> down to <MathFormula tex="C_2" /> means <MathFormula tex="C_1" />{' '}
                <strong>subsumes</strong> <MathFormula tex="C_2" />—any test suite achieving 100% of{' '}
                <MathFormula tex="C_1" /> automatically satisfies <MathFormula tex="C_2" />. On the left,{' '}
                <strong>Prime-Path Coverage</strong> (every maximal loop-free path) subsumes Edge-Pair and Edge
                (Branch) coverage; on the right, <strong>All-DU-Paths</strong> and <strong>All-Uses</strong> force
                every feasible definition-to-use pair to connect.
              </p>
              <p>
                Unlike static data-flow analysis (which can flag impossible paths like <code>x &gt; 10</code> and{' '}
                <code>x &lt; 0</code>), dynamic symbolic execution solves exact path conditions <MathFormula tex="\Pi" />{' '}
                so every generated test input is genuinely executable (<strong>sound</strong>), while trading away{' '}
                <strong>completeness</strong> under timeouts and Rice&apos;s Theorem.
              </p>
            </>
          ),
          references: [
            {
              label: 'Introduction to Software Testing (2nd Edition)',
              authors: 'Paul Ammann & Jeff Offutt',
              venue: 'Cambridge University Press',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-cfg-dataflow-subsumption',
          title: 'Diagnostic Check: Data-Flow Coverage & Symbolic Soundness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            '100% branch coverage can miss definition-to-use interactions across sequential branches; All-Uses closes that blind spot while SMT-backed symbolic execution filters infeasible static paths.',
          visual: (
            <CheckQuestion
              scenario="A billing function defines discount = 0 at entry, overrides discount = 25 inside if (is_vip), and later applies discount inside if (coupon_valid) { total -= discount; }. Two unit tests achieve 100% line and 100% branch coverage: Test 1 uses (is_vip=true, coupon_valid=false) and Test 2 uses (is_vip=false, coupon_valid=true)."
              prompt="Which coverage criterion explicitly fails on this two-test suite, exposing that the VIP discount path into coupon application was never exercised?"
              options={[
                {
                  id: 'a',
                  label: 'All-Uses data-flow coverage (missed DU-pair from is_vip definition to coupon_valid use)',
                  detail:
                    'The def-clear path from discount = 25 to total -= discount is an unvisited DU-pair despite 100% branch coverage.',
                },
                {
                  id: 'b',
                  label: 'Statement (node) coverage, because total -= discount was never executed',
                  detail: 'Test 2 executed total -= discount, so statement coverage is already 100%.',
                },
                {
                  id: 'c',
                  label: 'Edge (branch) coverage on the coupon_valid conditional',
                  detail: 'Both true and false outcomes of both conditionals were executed.',
                },
                {
                  id: 'd',
                  label: 'All-Defs coverage, because discount = 25 had zero uses anywhere in the function',
                  detail:
                    'If discount = 25 reaches a trailing return or logging use in Test 1, All-Defs can pass while All-Uses still fails on the coupon_valid use.',
                },
              ]}
              correctId="a"
              explanation="Even with 100% statement and branch coverage, Test 1 and Test 2 never paired (is_vip=true) with (coupon_valid=true). All-Uses requires every definition of discount to reach every reachable use along a def-clear path, forcing the combined path to be tested."
            />
          ),
          notes: (
            <p>
              This exact gap—independent branches covered separately without testing data flow between them—is why
              Prime-Path and All-Uses criteria are strictly stronger than Edge (branch) coverage.
            </p>
          ),
        },
      ],
    },
    {
      id: 'classic-concolic-smt-and-sota',
      number: '5.1.2',
      title: 'Classic (KLEE) & Concolic (DART/CUTE/SymCC) Execution over SMT',
      depth: 'mechanism',
      summary:
        'Step through symbolic stores and path conditions (Pi), compare KLEE IR interpretation against DART/CUTE/SymCC concolic instrumentation, analyze path explosion and memory aliasing cliffs, and bridge to 2024–2026 hybrid fuzzing and Rust Kani/MIRI.',
      prerequisites: ['Section 5.1.1 (Path Constraints & CFG Subsumption)'],
      terms: [
        'Symbolic Execution (KLEE)',
        'Concolic Execution (DART / CUTE / SymCC)',
        'Path Explosion',
        'Memory Aliasing & Concretization',
        'Bounded Model Checking (Kani / MIRI)',
      ],
      slides: [
        {
          id: 'symbolic-store-and-path-condition-trace',
          title: 'Symbolic Execution Internals: Symbolic Store (σ) & Path Condition (Π)',
          subtitle: 'Tracing every assignment and branch fork into SMT-LIB2 bitvector formulas',
          tag: 'Internals · Section 5.1.2',
          fragments: 1,
          takeaway:
            'A symbolic execution state pairs a symbolic memory store σ (mapping variables to input expressions) with a quantifier-free path condition Π; forking at a branch conjoins c or ¬c and queries an SMT solver for satisfiability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Symbolic State Trace on check_voucher(magic_0, qty_0, price_0)"
                  columns={['Engine Field', 'State Value', 'Transition']}
                  steps={[
                    {
                      label: '1. Entry State',
                      summary: 'Initialize inputs as fresh 32-bit symbolic bitvectors; path condition Pi starts at true.',
                      status: 'normal',
                      state: {
                        'sigma[magic]': 'magic_0 (BV32)',
                        'sigma[qty]': 'qty_0 (BV32)',
                        'sigma[discount]': '0',
                        'Path Cond (Pi)': 'true',
                        'SMT Query': 'N/A (root state)',
                      },
                    },
                    {
                      label: '2. Fork b1 (qty > 10)',
                      summary: 'Branch b1 forks two states; follow the True branch by conjoining (bvsgt qty_0 10).',
                      status: 'normal',
                      state: {
                        'sigma[magic]': 'magic_0 (BV32)',
                        'sigma[qty]': 'qty_0 (BV32)',
                        'sigma[discount]': '20',
                        'Path Cond (Pi)': 'bvsgt(qty_0, 10)',
                        'SMT Query': 'SAT (e.g. qty_0 = 11)',
                      },
                    },
                    {
                      label: '3. Fork b2 (magic == 0xdeadbeef)',
                      summary: 'Conjoin magic-constant guard onto Pi; Z3 bitvector solver finds the exact magic word.',
                      status: 'ok',
                      state: {
                        'sigma[magic]': 'magic_0 (BV32)',
                        'sigma[qty]': 'qty_0 (BV32)',
                        'sigma[discount]': '20',
                        'Path Cond (Pi)': 'bvsgt(qty_0, 10) AND (magic_0 == 0xdeadbeef)',
                        'SMT Query': 'SAT -> magic_0=0xdeadbeef, qty_0=11',
                      },
                    },
                    {
                      label: '4. Bug b3 (total < 0)',
                      summary: 'Conjoin underflow predicate (qty_0 * price_0 - 20 < 0); solver synthesizes a negative-total exploit.',
                      status: 'fault',
                      state: {
                        'sigma[magic]': 'magic_0 (BV32)',
                        'sigma[qty]': 'qty_0 (BV32)',
                        'sigma[discount]': '20',
                        'Path Cond (Pi)': 'Pi_prev AND bvslt(qty_0*price_0 - 20, 0)',
                        'SMT Query': 'Witness: magic=0xdeadbeef, qty=11, price=1 (total=-9)',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="SMT-LIB2 Bitvector Semantics Match Two's-Complement Hardware">
                  Production engines such as <code>KLEE</code> (using <code>STP</code>/<code>Z3</code>) encode machine
                  integers in the Quantifier-Free Bitvector theory (<code>QF_BV</code>), not mathematical{' '}
                  <MathFormula tex="\mathbb{Z}" />—so 32-bit wraparound overflow (<code>0x7fffffff + 1 == 0x80000000</code>)
                  is modeled bit-accurately!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 rows of the symbolic <code>StateTrace</code> above from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Entry State:</strong> Concrete values are replaced by 32-bit symbolic bitvectors (
                  <code>magic_0</code>, <code>qty_0</code>), while the path condition <MathFormula tex="\Pi" /> starts
                  as <code>true</code>.
                </li>
                <li>
                  <strong>Fork b1 (<code>qty &gt; 10</code>):</strong> Following the True branch updates{' '}
                  <code>sigma[discount] = 20</code> and conjoins <code>bvsgt(qty_0, 10)</code> onto{' '}
                  <MathFormula tex="\Pi" />.
                </li>
                <li>
                  <strong>Fork b2 (<code>magic == 0xdeadbeef</code>):</strong> Instead of guessing randomly, Z3 solves the
                  bitvector equality directly and produces <code>magic_0 = 0xdeadbeef, qty_0 = 11</code>.
                </li>
                <li>
                  <strong>Bug b3 (<code>total &lt; 0</code>):</strong> Conjoining{' '}
                  <code>qty_0 * price_0 - 20 &lt; 0</code> yields an exact underflow exploit witness:{' '}
                  <code>magic=0xdeadbeef, qty=11, price=1</code> (<code>total = -9</code>).
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'KLEE: Unassisted and Automatic Generation of High-Coverage Tests for Complex Systems Programs',
              authors: 'Cristian Cadar, Daniel Dunbar & Dawson Engler',
              venue: 'USENIX OSDI',
              year: 2008,
            },
          ],
        },
        {
          id: 'klee-vs-concolic-dart-cute-symcc',
          title: 'Classic (KLEE) vs. Concolic Execution (DART, CUTE, SymCC)',
          subtitle: 'Comparing LLVM IR interpretation against native compiler-instrumented shadow traces',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 1,
          takeaway:
            'Classic symbolic engines (KLEE) interpret IR across all forked states, whereas concolic engines (DART, CUTE, SymCC) execute a real concrete run alongside shadow symbolic expressions and negate one branch predicate at a time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="How Concolic Execution Traces Concrete + Symbolic Expressions Side-by-Side"
                  filename="concolic_voucher.c"
                  language="c"
                  code={CONCOLIC_SAMPLE_C}
                  steps={[
                    {
                      title: '1. Concrete Run Starts with Seed (0x41414141, qty=12, price=5)',
                      lines: [1, 2],
                      explanation:
                        'Unlike KLEE (which interprets LLVM bitcode in a virtual machine), concolic engines (DART, CUTE, SymCC) execute compiled native code directly on a concrete input while maintaining a shadow symbolic store.',
                      tag: 'Concrete + Shadow',
                    },
                    {
                      title: '2. Record Taken Branch b1: qty > 10 (True)',
                      lines: [3, 4, 5],
                      explanation:
                        'Concrete qty=12 satisfies qty > 10, so discount becomes 20. The shadow engine appends c1 = bvsgt(qty_0, 10) to the path constraint list.',
                      tag: 'Log c1',
                    },
                    {
                      title: '3. Hit False Branch b2: magic == 0xdeadbeef',
                      lines: [6, 11],
                      explanation:
                        'Concrete magic=0x41414141 fails b2 and returns 60. The shadow trace logs !c2 = (magic_0 != 0xdeadbeef).',
                      tag: 'Log !c2',
                    },
                    {
                      title: '4. Negate Last Unexplored Branch -> New Seed!',
                      lines: [6, 7, 8],
                      explanation:
                        'To explore b2=true, the concolic driver asks Z3 to solve c1 AND (magic_0 == 0xdeadbeef). Next run executes lines 7-9 natively and discovers the total < 0 bug!',
                      tag: 'Flip & Re-run',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <SequenceDiagram
                  title="Concolic Generational Search Loop (DART / CUTE / SymCC)"
                  actors={[
                    { id: 'drv', label: 'Concolic Driver', sublabel: 'Seed Queue' },
                    { id: 'sut', label: 'Instrumented SUT', sublabel: 'Native + Shadow AST' },
                    { id: 'smt', label: 'SMT Solver', sublabel: 'Z3 / STP' },
                  ]}
                  steps={[
                    {
                      from: 'drv',
                      to: 'sut',
                      label: '1. Run concrete seed',
                      detail: 'Execute native binary with concrete bytes [0x41414141, 12, 5]',
                    },
                    {
                      from: 'sut',
                      to: 'drv',
                      label: '2. Return path constraints',
                      detail: 'Emit ordered branch vector [c1: true, c2: false]',
                      kind: 'return',
                    },
                    {
                      from: 'drv',
                      to: 'smt',
                      label: '3. Query negated prefix',
                      detail: 'Solve c1 AND NOT(c2_taken) -> magic_0 == 0xdeadbeef',
                    },
                    {
                      from: 'smt',
                      to: 'drv',
                      label: '4. Return witness model',
                      detail: 'SAT: [0xdeadbeef, 12, 5] -> queued for next native run',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the historical evolution of concolic execution:
              </p>
              <ul>
                <li>
                  <strong><code>DART</code> (PLDI 2005) &amp; <code>CUTE</code> (ESEC/FSE 2005):</strong> Pioneered
                  directed automated random testing—combining concrete execution with symbolic path collection and pointer
                  constraints for C programs.
                </li>
                <li>
                  <strong><code>KLEE</code> (OSDI 2008):</strong> Classic pure symbolic executor interpreting LLVM bitcode
                  with copy-on-write state cloning and POSIX filesystem modeling.
                </li>
                <li>
                  <strong><code>SymCC</code> (USENIX Security 2020):</strong> Instead of interpreting IR slowly,{' '}
                  <code>SymCC</code> inserts symbolic-expression building directly into the compiled binary as an LLVM
                  compiler pass—making concrete+shadow tracing orders of magnitude faster.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'DART: Directed Automated Random Testing',
              authors: 'Patrice Godefroid, Nils Klarlund & Koushik Sen',
              venue: 'ACM SIGPLAN PLDI',
              year: 2005,
            },
            {
              label: 'CUTE: A Concolic Unit Testing Engine for C',
              authors: 'Koushik Sen, Darko Marinov & Gul Agha',
              venue: 'ACM ESEC/FSE',
              year: 2005,
            },
          ],
        },
        {
          id: 'path-explosion-solver-cliffs-aliasing',
          title: 'Scaling Walls: Path Explosion (2^k), Solver Cliffs & Memory Aliasing',
          subtitle: 'Why naive symbolic execution OOMs or times out—and how production engines tame it',
          tag: 'Deep Trade-Offs · Section 5.1.2',
          fragments: 1,
          takeaway:
            'Every independent conditional doubles the path tree (2^k), cryptographic/hash branches trigger NP-complete SMT timeout cliffs, and symbolic indices (buf[sym_i]) blow up memory models unless concretized.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Relative Concrete Execution Throughput vs. Symbolic Overhead (Orders of Magnitude)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Native Binary / AFL++',
                      sublabel: 'Raw x86-64 + 64 KB edge bitmap',
                      value: 15000,
                      displayValue: '~15,000 exec/s',
                      tone: 'ok',
                    },
                    {
                      label: 'SymCC (Compiler-Instrumented)',
                      sublabel: 'Native execution + inline shadow AST calls',
                      value: 2800,
                      displayValue: '~2,800 exec/s',
                      tone: 'accent',
                    },
                    {
                      label: 'QSYM / SymQEMU (DBI/QEMU)',
                      sublabel: 'Dynamic binary translation (no source needed)',
                      value: 450,
                      displayValue: '~450 exec/s',
                      tone: 'teal',
                    },
                    {
                      label: 'KLEE (LLVM IR Interpreter)',
                      sublabel: 'Interpreted IR + per-state COW memory objects',
                      value: 35,
                      displayValue: '~35 paths/s',
                      tone: 'warn',
                    },
                  ]}
                  footnote="Illustrative relative orders of magnitude from Poeplau & Francillon (USENIX Sec 2020 / NDSS 2021): native compiler-instrumented concolic execution eliminates interpreter bottlenecks, though SMT queries still dominate slow branches."
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. 2^k Path Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A loop of 32 iterations with one branch per step creates <MathFormula tex="2^{32}" /> paths.
                      Engines fight this with <strong>Random-Path Search</strong> (biasing toward shallow tree nodes),{' '}
                      <strong>Coverage-Optimized Search</strong>, and <strong>State Merging</strong> (phi/ite nodes).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. SMT Solver Timeout Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Non-linear bitvector multiplication, floating-point arithmetic, and cryptographic hashes (
                      <code>SHA-256</code>, <code>CRC32</code>) stall CDCL solvers at hard timeout cliffs. Engines cache
                      counterexamples, simplify independent sub-queries (<em>constraint slicing</em>), and cap per-query
                      budgets (e.g., 500 ms).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Symbolic Memory Aliasing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a pointer or index <code>buf[sym_i]</code> is symbolic, full SMT array theory (
                      <code>select</code>/<code>store</code>) explodes across every subsequent memory read. Concolic
                      engines <strong>concretize</strong> <code>sym_i</code> to its runtime value—keeping paths fast and
                      sound, while sacrificing completeness over alternate aliases.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the logarithmic throughput bars in the <code>MetricChart</code> above: interpreting LLVM
                bitcode in <code>KLEE</code> runs around ~35 paths/s because every instruction is emulated in software,
                whereas <code>SymCC</code> compiles symbolic expression tracking directly into native x86-64 machine
                code (~2,800 exec/s)—approaching native fuzzing speeds until an SMT query fires.
              </p>
              <p>
                The three panels below the chart summarize the three classic scaling walls: (1) <MathFormula tex="2^k" />{' '}
                path explosion on loops, managed via random-path search and state merging; (2) SMT solver timeout cliffs
                on cryptographic hashes and non-linear math; and (3) symbolic memory indexing (<code>buf[sym_i]</code>),
                where concolic engines concretize the index to keep queries fast and sound.
              </p>
              <Callout kind="production" title="Constraint Independence Optimization (KLEE)">
                Suppose <MathFormula tex="\Pi = (a > 0) \land (b == 42) \land (c < 10)" /> and we want to flip{' '}
                <code>b == 42</code>. Because <code>a</code> and <code>c</code> share no variables with <code>b</code>,{' '}
                <strong>independent set slicing</strong> solves only <MathFormula tex="b \neq 42" /> instead of passing
                hundreds of unrelated path clauses to Z3/STP.
              </Callout>
            </>
          ),
        },
        {
          id: 'sota-hybrid-fuzzing-symcc-kani-miri',
          title: '2024–2026 SOTA: Hybrid Concolic Fuzzing & Rust Kani / MIRI Verification',
          subtitle: 'Unblocking AFL++ with SymCC/SymQEMU seeds and proving Rust safety via bounded CBMC + MIRI',
          tag: 'SOTA · Section 5.1.2',
          fragments: 2,
          takeaway:
            'Modern verification pairs fast coverage-guided fuzzers (AFL++) with asynchronous concolic seed generators (SymCC/SymQEMU), while Rust teams pair Kani bounded model checking with MIRI undefined-behavior interpretation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Hybrid Fuzzing (Driller / QSYM / SymCC + AFL++)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Run <code>AFL++</code> on 7 cores at &gt;10,000 exec/s to saturate easy paths. On 1 core, run{' '}
                      <code>SymCC</code> (source-level LLVM instrumentation) or <code>SymQEMU</code> (QEMU binary
                      translation) over newly discovered queue inputs whenever <code>AFL++</code> stalls—syncing solved
                      SMT witness files straight back into <code>AFL++</code>&apos;s shared corpus directory.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Rust Bounded Model Checking (Kani) + MIRI Bridge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong><code>Kani</code></strong> translates Rust MIR into C Bounded Model Checker (
                      <code>CBMC</code>) bitvector formulas to verify{' '}
                      <em>all</em> inputs up to loop unwind bound <code>#[kani::unwind(N)]</code> (proving absence of
                      panics, arithmetic overflow, and assertion violations). Pair it with{' '}
                      <strong><code>MIRI</code></strong> (running concrete/PBT tests under Stacked/Tree Borrows) to
                      catch pointer-aliasing and <code>unsafe</code> Undefined Behavior that CBMC abstracts away.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="research" title="Why Kani + MIRI Complement Fuzzing & Symbolic Execution">
                  <ul>
                    <li>
                      <strong><code>SymCC</code> / <code>SymQEMU</code></strong> excel on complex parsers and C/C++
                      network decoders where unblocking a few magic headers unlocks thousands of fuzzer mutations.
                    </li>
                    <li>
                      <strong><code>Kani</code> + <code>MIRI</code></strong> excel on critical Rust kernels, consensus
                      state machines, and <code>unsafe</code> data structures where bounded symbolic proof + strict
                      aliasing checks eliminate entire classes of memory bugs before production.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two panels above as complementary tools in a modern verification stack. On the left,{' '}
                <strong>Hybrid Fuzzing</strong> runs fast <code>AFL++</code> mutators on most CPU cores and lets a single{' '}
                <code>SymCC</code>/<code>SymQEMU</code> worker solve narrow magic-byte guards whenever fuzzing stalls,
                dropping solved inputs back into <code>AFL++</code>&apos;s shared queue. On the right, Rust teams pair{' '}
                <code>Kani</code> (bounded model checking via CBMC over all inputs up to an unwind bound) with{' '}
                <code>MIRI</code> (an interpreter checking Stacked/Tree Borrows pointer aliasing rules on concrete/PBT
                inputs). Chapter 7 extends this stack to multi-threaded data races with <code>TSan</code> and{' '}
                <code>Loom</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Symbolic Execution with SymCC: Don’t Interpret, Compile!',
              authors: 'Sebastian Poeplau & Aurélien Francillon',
              venue: 'USENIX Security Symposium',
              year: 2020,
            },
            {
              label: 'SymQEMU: Compilation-based Symbolic Execution for Binaries',
              authors: 'Sebastian Poeplau & Aurélien Francillon',
              venue: 'NDSS Symposium',
              year: 2021,
            },
            {
              label: 'QSYM: A Practical Concolic Execution Engine Tailored for Hybrid Fuzzing',
              authors: 'Insu Yun, Sangho Lee, Meng Xu, Yeongjin Jang & Taesoo Kim',
              venue: 'USENIX Security Symposium',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-concolic-hybrid-aliasing',
          title: 'Diagnostic Check: Hybrid Concolic Seeds & Concretization Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Concretizing symbolic pointers preserves path soundness and prevents SMT array-theory blowup, while hybrid fuzzers rely on AFL++ for high-speed exploration after SymCC solves narrow guards.',
          visual: (
            <CheckQuestion
              scenario="Your security team deploys AFL++ alongside SymCC on a binary network protocol decoder. During trace replay, SymCC encounters table[sym_offset] = 1 where sym_offset is symbolic. Rather than building an ite/array formula across all 4,096 table slots, SymCC concretizes sym_offset to its current runtime value (e.g., 12) and continues."
              prompt="What is the exact consequence of concretizing sym_offset instead of keeping a fully symbolic array model?"
              options={[
                {
                  id: 'a',
                  label: 'SymCC now produces false-positive bug crashes that cannot actually happen in real execution',
                  detail:
                    'Concretization restricts an input to a real concrete value, so solved paths remain genuinely reachable (sound).',
                },
                {
                  id: 'b',
                  label: 'AFL++ immediately stops mutating inputs because its edge bitmap becomes unreadable',
                  detail:
                    'AFL++ runs in its own native process using edge-hit bitmaps and simply imports SymCC witness seeds.',
                },
                {
                  id: 'c',
                  label: 'SMT queries stay fast and solved paths remain sound, at the cost of completeness over other table[j] aliases',
                  detail:
                    'Under-approximation avoids SMT array-theory timeout cliffs while keeping every generated witness valid, though bugs requiring a different offset are not explored via that constraint.',
                },
                {
                  id: 'd',
                  label: 'The solver automatically proves total absence of out-of-bounds writes across all 4,096 indices',
                  detail:
                    'Bounding/concretizing an index sacrifices exhaustive proof of all indices—only bounded model checkers without concretization attempt full proofs.',
                },
              ]}
              correctId="c"
              explanation="Concretization is an intentional under-approximation: by fixing sym_offset to a concrete value observed during the run, SymCC avoids an exponential SMT array-theory cliff and keeps solved inputs 100% sound (real), while accepting that alternative alias offsets won't be solved from that specific trace."
            />
          ),
          notes: (
            <p>
              In hybrid fuzzing, AFL++&apos;s random mutations often vary <code>sym_offset</code> into new concrete
              values anyway—giving SymCC fresh concrete traces to explore on subsequent sync cycles!
            </p>
          ),
        },
      ],
    },
  ],
};
