import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { MutationCoverageLab } from './labs/MutationCoverageLab';

function CoverageSubsumptionSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Structural coverage subsumption lattice from Path coverage down through MC/DC, Branch, and Statement coverage, paired with an omitted-else Control Flow Graph trap"
    >
      <defs>
        <marker id="cov-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cov-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Subsumption Lattice */}
      <rect x="14" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Structural Coverage Subsumption Lattice
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Stronger criterion A subsumes B (100% A implies 100% B)
      </text>

      {/* Path */}
      <rect x="92" y="60" width="230" height="26" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="207" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Path Coverage (Unbounded Loops!)
      </text>
      <line x1="207" y1="86" x2="207" y2="96" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#cov-arr)" />

      {/* MC/DC */}
      <rect x="72" y="99" width="270" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="207" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        MC/DC (N + 1 vectors for N conditions)
      </text>
      <line x1="207" y1="127" x2="207" y2="137" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#cov-arr)" />

      {/* Branch / Decision */}
      <rect x="92" y="140" width="230" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="207" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Branch / Decision (Every CFG Edge)
      </text>
      <line x1="207" y1="166" x2="207" y2="176" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#cov-arr)" />

      {/* Statement / Line */}
      <rect x="112" y="179" width="190" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="207" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Line / Statement (Weakest)
      </text>

      {/* Right: CFG Trap */}
      <rect x="420" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--warn)">
        B. CFG Trap: 100% Line vs. 50% Branch
      </text>
      <text x="436" y="49" fontSize="9.8" fill="var(--text-muted)">
        An omitted else-edge executes every line while hiding a null bug
      </text>

      {/* CFG Nodes */}
      <rect x="524" y="64" width="178" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1: if user is not None:
      </text>

      {/* True edge */}
      <line x1="560" y1="96" x2="508" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#cov-arr)" />
      <text x="514" y="110" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        True
      </text>

      <rect x="438" y="126" width="142" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="509" y="145" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        L2: role = user.role
      </text>

      {/* False (implicit else) edge */}
      <path d="M 668 96 Q 716 132 668 168" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#cov-arr-warn)" />
      <text x="706" y="130" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        False (0 hits!)
      </text>
      <text x="706" y="143" fontSize="8.5" fill="var(--danger)">
        role undefined!
      </text>

      {/* Merge edge */}
      <line x1="509" y1="156" x2="564" y2="174" stroke="var(--ok)" strokeWidth="1.6" />

      <rect x="524" y="176" width="178" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L3: return check(role)
      </text>
    </svg>
  );
}

function MutantSchemataInternalsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Production mutation testing internals pipeline: Trivial Compiler Equivalence pruning, Mutant Schemata single-compile instrumentation, and coverage-guided test filtering"
    >
      <defs>
        <marker id="sch-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1: AST & TCE */}
      <rect x="14" y="16" width="230" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="39" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. AST Operators + TCE Filter
      </text>
      <text x="28" y="55" fontSize="9.5" fill="var(--text-muted)">
        Prune dead/equivalent mutants early
      </text>
      <rect x="28" y="68" width="202" height="44" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="36" y="86" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Orig &amp; Mutant IR -&gt; -O2
      </text>
      <text x="36" y="102" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        sha256(obj) == sha256(mut)?
      </text>
      <rect x="28" y="124" width="202" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="129" y="144" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Trivial Compiler Equivalence
      </text>
      <text x="129" y="160" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Identical machine code =&gt; 100%
      </text>
      <text x="129" y="175" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        equivalent without running 1 test!
      </text>

      <line x1="244" y1="109" x2="274" y2="109" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sch-arr)" />

      {/* Step 2: Mutant Schemata */}
      <rect x="278" y="16" width="264" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="292" y="39" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Mutant Schemata (1× Compile)
      </text>
      <text x="292" y="55" fontSize="9.5" fill="var(--text-muted)">
        Avoid N separate compiler/JVM/LLVM boots
      </text>
      <rect x="292" y="68" width="236" height="74" rx="6" fill="var(--bg-code)" stroke="var(--purple-border)" />
      <text x="302" y="86" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        switch (__ACTIVE_MUTANT__) &#123;
      </text>
      <text x="302" y="102" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        case 0: return x &gt;= 100; // Orig
      </text>
      <text x="302" y="117" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        case 1: return x &gt;  100; // M1
      </text>
      <text x="302" y="132" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        case 2: return x &gt;= 101; // M2
      </text>
      <rect x="292" y="152" width="236" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="173" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Env var / atomic flips M1..Mk in-memory!
      </text>

      <line x1="542" y1="109" x2="572" y2="109" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sch-arr)" />

      {/* Step 3: Coverage Matrix + Fail-Fast */}
      <rect x="576" y="16" width="230" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="590" y="39" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Coverage Filter &amp; Fail-Fast
      </text>
      <text x="590" y="55" fontSize="9.5" fill="var(--text-muted)">
        Run only tests touching mutated line
      </text>
      <rect x="590" y="68" width="202" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="600" y="87" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        CovMap[L42] = [t_fast, t_edge]
      </text>
      <text x="600" y="104" fontSize="9" fill="var(--text-muted)">
        Skip 98% unrelated tests; sort
      </text>
      <text x="600" y="116" fontSize="9" fill="var(--text-muted)">
        fastest killer tests first!
      </text>
      <rect x="590" y="132" width="202" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="691" y="152" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Stop on First Failing Assert
      </text>
      <text x="691" y="168" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1 failed test =&gt; KILLED immediately
      </text>
      <text x="691" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        (Timeouts count as KILLED too)
      </text>
    </svg>
  );
}

export const coverageAndMutationTestingTopic: Topic = {
  id: 'coverage-and-mutation-testing',
  number: '2.2',
  title: 'Structural Coverage Criteria & Mutation Testing',
  summary:
    'Analyze why Line coverage lies, derive minimal Modified Condition/Decision Coverage (MC/DC) independence sets, and study Mutation Testing—fault operators, equivalent mutants, bytecode schemata, and Google-scale diff scoping.',
  status: 'ready',
  sections: [
    {
      id: 'structural-coverage-line-branch-mcdc',
      number: '2.2.1',
      title: 'Structural Coverage: Line, Branch & MC/DC',
      depth: 'mechanism',
      summary:
        'Compare Statement/Line, Branch/Decision, and Modified Condition/Decision Coverage (MC/DC) on the Control Flow Graph (CFG), and derive N + 1 independence-pair test vectors.',
      prerequisites: ['Section 2.1.2 (Test Doubles Taxonomy & Contract Drift)'],
      terms: [
        'Control Flow Graph (CFG)',
        'Branch Coverage',
        'MC/DC',
        'Subsumption',
      ],
      slides: [
        {
          id: 'coverage-subsumption-hierarchy',
          title: 'Line vs. Branch vs. MC/DC: The Structural Subsumption Lattice',
          subtitle:
            'Mapping code lines to Control Flow Graph (CFG) edges and Modified Condition / Decision Coverage (MC/DC)',
          tag: 'Mechanism · Coverage Lattice',
          fragments: 2,
          takeaway:
            '100% Line coverage can miss omitted else-branches and short-circuited boolean bugs; MC/DC forces every atomic condition to independently flip the final decision.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CoverageSubsumptionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Line Coverage Under-Reports Risk</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a Control Flow Graph (CFG), single-branch guards (<code>if user: role = user.role</code>) and
                      ternary expressions (<code>a if cond else b</code>) execute 100% of source lines with only one
                      test—leaving the False CFG edge completely unexercised (50% Branch coverage).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Branch Coverage Misses Compound Bugs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even 100% Branch coverage only checks whether a compound condition like{' '}
                      <code>(A &amp;&amp; B) || C</code> evaluated to True once and False once. Passing{' '}
                      <code>(T, T, F)</code> and <code>(F, F, F)</code> gives 100% Branch coverage while never proving{' '}
                      <code>B</code> or <code>C</code> even affect the outcome!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A coverage criterion <MathFormula tex="C_1" /> <strong>subsumes</strong> <MathFormula tex="C_2" /> if
                every test suite satisfying <MathFormula tex="C_1" /> automatically satisfies <MathFormula tex="C_2" />:
              </p>
              <ul>
                <li>
                  <strong>Statement / Line Coverage:</strong> Every executable statement ran at least once. Cheapest
                  baseline, blind to implicit control-flow edges and short-circuiting.
                </li>
                <li>
                  <strong>Branch / Decision Coverage:</strong> Every outgoing edge from every branch node in the{' '}
                  <code>CFG</code> ran at least once (both True and False outcomes of every <code>if</code>,{' '}
                  <code>while</code>, <code>match</code>). Subsumes Line Coverage.
                </li>
                <li>
                  <strong>MC/DC (Modified Condition / Decision Coverage):</strong> Every atomic boolean condition inside
                  every decision must be shown to <em>independently</em> change the overall decision outcome while all
                  other conditions are held fixed. Subsumes both Condition Coverage and Branch Coverage.
                </li>
              </ul>
              <Callout kind="invariant" title="Condition Coverage Alone Does NOT Subsume Branch Coverage!">
                A subtle exam/interview classic: testing <code>(A=True, B=False)</code> and{' '}
                <code>(A=False, B=True)</code> on <code>A &amp;&amp; B</code> hits both True and False for{' '}
                <code>A</code> and both True and False for <code>B</code> (100% Condition coverage), yet the overall
                decision <code>A &amp;&amp; B</code> is <strong>False</strong> in both tests (50% Branch coverage)!
              </Callout>
            </>
          ),
          terms: ['Control Flow Graph (CFG)', 'Branch Coverage', 'MC/DC', 'Subsumption'],
          references: [
            {
              label: 'Introduction to Software Testing (2nd ed.) — Ch. 7 Graph Coverage & Ch. 8 Logic Coverage',
              authors: 'Ammann, P., & Offutt, J.',
              venue: 'Cambridge University Press',
              year: 2016,
            },
            {
              label: 'Applicability of Modified Condition/Decision Coverage to Software Testing',
              authors: 'Chilenski, J. J., & Miller, S. P.',
              venue: 'Software Engineering Journal, 9(5), pp. 193–200',
              year: 1994,
            },
          ],
        },
        {
          id: 'coverage-trap-worked-example',
          title: 'Worked Trace: Why 100% Line & Branch Coverage Misses Compound Boolean Bugs',
          subtitle: 'Hand-tracing how two tests cover every line and branch while hiding an inverted or-vs-and fault',
          tag: 'Mechanism · Worked Trace',
          fragments: 0,
          takeaway:
            'Because Branch coverage only checks whether an entire expression evaluates to True once and False once, flipping all conditions together leaves swapped operators (and vs or) completely invisible.',
          visual: (
            <CodeWalkthrough
              title="100% Branch & Condition Coverage Missing a Wrong Boolean Operator"
              filename="access_guard.py"
              language="python"
              code={`def can_approve(is_admin: bool, is_owner: bool, is_suspended: bool) -> bool:
    # BUG: wrote "and" instead of "or" between is_admin and is_owner!
    return (is_admin and is_owner) and (not is_suspended)

# Branch-covering suite (100% Line, 100% Branch, 100% Condition!):
assert can_approve(True,  True,  False) is True   # T1: all good
assert can_approve(False, False, True)  is False  # T2: all bad

# MC/DC independence pair for is_owner exposes the bug immediately:
assert can_approve(True,  False, False) is True   # FAILS (returns False)!`}
              steps={[
                {
                  title: '1. The Hidden Compound Fault',
                  lines: [2, 3],
                  tag: 'Fault',
                  explanation:
                    'The spec says an admin OR an owner (when not suspended) can approve. Writing `(is_admin and is_owner)` blocks admins who do not own the resource.',
                },
                {
                  title: '2. Why T1 + T2 Fool Line, Branch & Condition Metrics',
                  lines: [6, 7],
                  tag: '100% Branch Trap',
                  explanation:
                    'T1 returns True and T2 returns False (100% Line and 100% Branch!). Every individual flag also took both True and False (100% Condition!), yet all three flags flipped together so `and` vs `or` agreed on both tests!',
                },
                {
                  title: '3. Isolating One Condition Fixes the Blind Spot',
                  lines: [10],
                  tag: 'MC/DC Catch',
                  explanation:
                    'Holding is_owner=False and is_suspended=False while flipping is_admin to True tests whether is_admin alone can flip the decision—immediately failing on the buggy `and`!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace <code>T1</code> and <code>T2</code> on lines 6–7 carefully. If your CI dashboard reports{' '}
                <strong>100% Line Coverage</strong> and <strong>100% Branch Coverage</strong>, you might assume{' '}
                <code>can_approve</code> is thoroughly verified—yet an admin cannot approve any non-owned record! The
                next slide derives how <strong>MC/DC</strong> catches every such fault in just{' '}
                <MathFormula tex="N + 1" /> tests.
              </p>
            </>
          ),
        },
        {
          id: 'mcdc-independence-pairs',
          title: 'Deriving Minimal MC/DC Independence Pairs (N + 1 Bound)',
          subtitle:
            'How Modified Condition / Decision Coverage (MC/DC) in Radio Technical Commission for Aeronautics (RTCA) DO-178C avoids 2^N combinatorial explosion',
          tag: 'Mechanism · Logic Verification',
          fragments: 0,
          takeaway:
            'Instead of testing all 2^N truth-table rows, MC/DC constructs N + 1 test vectors forming one independence pair per condition—proving linear cost with near-exhaustive boolean sensitivity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Minimal MC/DC Vectors for D = (A && B) || C (N = 3 Conditions)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Exhaustive Truth Table Cost',
                    tex: '|\\text{All Combinations}| = 2^N = 2^3 = 8 \\text{ rows}',
                    note: 'For N = 20 flight-control predicates, 2^20 = 1,048,576 rows is infeasible. MC/DC targets O(N) instead.',
                  },
                  {
                    label: 'Independence Criterion for Condition A',
                    tex: 'D(1, 1, 0) = 1 \\neq D(0, 1, 0) = 0 \\quad (B=1,\\; C=0 \\text{ held fixed})',
                    note: 'Vectors v1=(1,1,0) and v2=(0,1,0) isolate A: only A flips, and D flips from True to False!',
                  },
                  {
                    label: 'Independence Criterion for Condition B',
                    tex: 'D(1, 1, 0) = 1 \\neq D(1, 0, 0) = 0 \\quad (A=1,\\; C=0 \\text{ held fixed})',
                    note: 'Reusing v1=(1,1,0) paired with new vector v3=(1,0,0) isolates B!',
                  },
                  {
                    label: 'Independence Criterion for Condition C & N + 1 Bound',
                    tex: 'D(0, 1, 1) = 1 \\neq D(0, 1, 0) = 0 \\implies |V_{\\text{min}}| = N + 1 = 4',
                    note: 'Pairing v2=(0,1,0) with v4=(0,1,1) isolates C (note: holding A=0 ensures (A && B)=0 does not mask C!).',
                  },
                ]}
              />

              <StateTrace
                title="Verifying the 4 Minimal MC/DC Vectors for D = (A && B) || C"
                columns={['Test Vector / Pair', 'Values (A, B, C) -> D', 'Independence Proven']}
                steps={[
                  {
                    label: 'v1: Baseline True',
                    summary: 'Sets (A=1, B=1, C=0) so the left conjunction is True and D = 1.',
                    status: 'ok',
                    state: {
                      '(A, B, C)': '(1, 1, 0)',
                      'Decision D': '1 (True)',
                      'Pairs Formed': 'Anchor for A and B',
                    },
                  },
                  {
                    label: 'v2: Flip A Only',
                    summary: 'Holds B=1, C=0 fixed and flips A: 1 -> 0. Decision D flips 1 -> 0, proving A independence.',
                    status: 'normal',
                    state: {
                      '(A, B, C)': '(0, 1, 0)',
                      'Decision D': '0 (False)',
                      'Pairs Formed': 'A proven by (v1, v2)',
                    },
                  },
                  {
                    label: 'v3: Flip B Only',
                    summary: 'Holds A=1, C=0 fixed and flips B: 1 -> 0. Decision D flips 1 -> 0, proving B independence.',
                    status: 'normal',
                    state: {
                      '(A, B, C)': '(1, 0, 0)',
                      'Decision D': '0 (False)',
                      'Pairs Formed': 'B proven by (v1, v3)',
                    },
                  },
                  {
                    label: 'v4: Flip C Only',
                    summary: 'Holds A=0, B=1 fixed (masking disabled!) and flips C: 0 -> 1. D flips 0 -> 1, proving C independence.',
                    status: 'ok',
                    state: {
                      '(A, B, C)': '(0, 1, 1)',
                      'Decision D': '1 (True)',
                      'Pairs Formed': 'All 3 proven in N + 1 = 4 vectors!',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Under the Federal Aviation Administration (FAA) and RTCA <strong>DO-178C</strong> Level A certification
                for flight-critical avionics, every decision in safety-critical code must achieve 100%{' '}
                <strong>Unique-Cause MC/DC</strong> (or Masking MC/DC for coupled expressions).
              </p>
              <p>
                Notice why short-circuit evaluation (<code>&amp;&amp;</code> / <code>||</code> in C/Rust/Python) matters
                when building independence pairs: in <code>(A &amp;&amp; B) || C</code>, if <code>A = 0</code>, then{' '}
                <code>B</code> is short-circuited and never evaluated, so you can only isolate <code>B</code> when{' '}
                <code>A = 1</code> and <code>C = 0</code>!
              </p>
              <Callout kind="research" title="Minimal Spanning Tree Intuition">
                Think of each condition as an axis on an <MathFormula tex="N" />-dimensional hypercube. A minimal MC/DC
                suite of size <MathFormula tex="N + 1" /> forms a connected tree of <MathFormula tex="N" /> edges—one
                edge along each coordinate direction connecting a <code>True</code> vertex to a <code>False</code> vertex.
              </Callout>
            </>
          ),
          terms: ['MC/DC'],
          references: [
            {
              label: 'A Practical Tutorial on Modified Condition/Decision Coverage',
              authors: 'Hayhurst, K. J., Veerhusen, D. S., Chilenski, J. J., & Rierson, L. K.',
              venue: 'NASA Langley Technical Memorandum TM-2001-210876',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-structural-coverage',
          title: 'Diagnostic Check: Line vs. Branch vs. MC/DC',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'MC/DC requires N + 1 vectors for N non-coupled atomic conditions so every condition independently toggles the decision, catching masked faults invisible to Line and Branch coverage.',
          visual: (
            <CheckQuestion
              scenario="Consider the access guard `allow = (is_admin or is_owner) and not is_suspended` (N = 3 atomic conditions). An existing suite runs only 2 tests: `(True, True, False) -> True` and `(False, False, True) -> False`."
              prompt="Which structural coverage metrics does this 2-test suite satisfy, and how many total vectors are minimally required for Unique-Cause Modified Condition / Decision Coverage (MC/DC)?"
              options={[
                {
                  id: 'a',
                  label: '100% Line & 100% Branch coverage satisfied; MC/DC fails and requires at least 4 vectors (N + 1)',
                  detail: 'No single condition was toggled independently while holding the other two fixed.',
                },
                {
                  id: 'b',
                  label: '100% MC/DC satisfied already because every condition took both True and False values',
                  detail: 'Taking both values without holding peers fixed is Condition coverage, not MC/DC.',
                },
                {
                  id: 'c',
                  label: '50% Branch coverage only; MC/DC requires all 2^3 = 8 truth-table combinations',
                  detail: 'MC/DC avoids 2^N blowup via N + 1 independence pairs.',
                },
                {
                  id: 'd',
                  label: '100% Line coverage only; Branch coverage fails because is_owner was never False when is_admin was True',
                  detail: 'Branch coverage checks overall decision outcomes (True and False), both of which occurred.',
                },
              ]}
              correctId="a"
              explanation="The two tests produce both allow=True and allow=False on a single expression, hitting 100% Line and 100% Branch coverage (and even 100% Condition coverage!). However, all three inputs flipped simultaneously between test 1 and test 2, so MC/DC fails—we cannot tell whether `or` was mistakenly written as `and` or whether `is_suspended` is ignored. Minimal Unique-Cause MC/DC requires N + 1 = 4 vectors."
            />
          ),
          notes: (
            <p>
              Try constructing the 4 vectors yourself: start with <code>(T, F, F) -&gt; T</code>, flip{' '}
              <code>is_admin</code> to <code>(F, F, F) -&gt; F</code> (proves <code>is_admin</code>), flip{' '}
              <code>is_owner</code> to <code>(F, T, F) -&gt; T</code> (proves <code>is_owner</code>), and flip{' '}
              <code>is_suspended</code> to <code>(F, T, T) -&gt; F</code> (proves <code>is_suspended</code>). Total =
              4 vectors!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mutation-testing-internals-and-lab',
      number: '2.2.2',
      title: 'Mutation Testing: Operators, Equivalent Mutants & Production Scaling',
      depth: 'internals',
      summary:
        'Test the test suite itself via AST fault injection (AOR, ROR, COR, SDL), trace bytecode schemata and Trivial Compiler Equivalence (TCE), run the MutationCoverageLab, and see how Google scopes mutation testing to PR diffs.',
      prerequisites: ['Section 2.2.1 (Line, Branch & MC/DC Coverage)'],
      terms: [
        'Mutation Testing',
        'Mutant Score',
        'Equivalent Mutant',
        'Mutant Schemata',
        'Trivial Compiler Equivalence (TCE)',
      ],
      slides: [
        {
          id: 'why-coverage-lies-mutation-hypothesis',
          title: 'Mutation Testing: Proving Assertion Strength Beyond Coverage',
          subtitle:
            'Injecting Abstract Syntax Tree (AST) faults via Arithmetic Operator Replacement (AOR), Relational (ROR), Conditional (COR), and Statement Deletion (SDL)',
          tag: 'Internals · Fault Injection',
          fragments: 0,
          takeaway:
            'Code coverage measures execution, not verification; Mutation Testing proves your assertions actually detect behavioral changes by measuring the percentage of injected AST mutants killed.',
          visual: (
            <CodeWalkthrough
              title="100% Line & Branch Coverage, Yet 0% Mutation Score (Weak Oracle)"
              filename="rate_limiter_test.py"
              language="python"
              code={`def allow_request(tokens: int, cost: int) -> bool:
    if tokens >= cost:          # M1 (ROR): >= -> >  | M2 (SDL): delete guard
        return True
    return False                # M3 (CR):  False -> True

def test_rate_limiter_weak():
    # Hits BOTH branches -> 100% Line & 100% Branch coverage!
    res_ok = allow_request(10, 5)
    res_low = allow_request(2, 5)
    assert isinstance(res_ok, bool) and isinstance(res_low, bool)

def test_rate_limiter_strong():
    assert allow_request(10, 5) is True
    assert allow_request(5, 5) is True    # Boundary kills M1 (>= vs >)!
    assert allow_request(2, 5) is False   # Kills M2 and M3!`}
              steps={[
                {
                  title: '1. Mutating the Abstract Syntax Tree (AST)',
                  lines: [1, 2, 3, 4],
                  tag: 'Mutant Operators',
                  explanation:
                    'A mutation engine clones the SUT AST and applies one syntactic change per mutant: Relational Operator Replacement (ROR: >= to >), Statement Deletion (SDL), or Constant Replacement (CR: False to True).',
                },
                {
                  title: '2. Coverage Theater (100% Branch, 0% Killed)',
                  lines: [6, 7, 8, 9, 10],
                  tag: 'Weak Oracle',
                  explanation:
                    'test_rate_limiter_weak executes both True and False branches (100% Line & Branch coverage!), yet only checks isinstance(..., bool). All 3 mutants M1, M2, and M3 pass silently—0% Mutation Score!',
                },
                {
                  title: '3. Boundary + Exact Value Assertions Kill All Mutants',
                  lines: [12, 13, 14, 15],
                  tag: 'Strong Oracle',
                  explanation:
                    'Asserting exact boolean outcomes plus the exact equality boundary allow_request(5, 5) is True kills M1, M2, and M3—raising Mutation Score from 0% to 100%.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Proposed by DeMillo, Lipton, and Sayward (1978), Mutation Testing rests on two empirical pillars:
              </p>
              <ul>
                <li>
                  <strong>The Competent Programmer Hypothesis:</strong> Real engineers write programs that are "close" to
                  correct—most production bugs are small local mistakes (off-by-one <code>&gt;</code> vs.{' '}
                  <code>&gt;=</code>, negated conditions, wrong arithmetic operator, missing return).
                </li>
                <li>
                  <strong>The Coupling Effect:</strong> Test suites strong enough to kill simple first-order mutants
                  (single AST edits) statistically detect almost all complex multi-fault bugs too.
                </li>
              </ul>
              <Callout kind="invariant" title="Mutation Score Formula">
                A mutant is <strong>Killed</strong> if at least one test fails (wrong output, uncaught exception, or
                timeout); it <strong>Survived</strong> if every test still passes. Excluding confirmed{' '}
                <strong>Equivalent Mutants</strong> (whose semantics match the original program on all inputs),{' '}
                <code>Mutation Score = Killed / (Total Mutants − Equivalent Mutants)</code>.
              </Callout>
            </>
          ),
          terms: ['Mutation Testing', 'Mutant Score', 'Equivalent Mutant'],
          references: [
            {
              label: 'Hints on Test Data Selection: Help for the Practicing Programmer',
              authors: 'DeMillo, R. A., Lipton, R. J., & Sayward, F. G.',
              venue: 'IEEE Computer, 11(4), pp. 34–41',
              year: 1978,
            },
            {
              label: 'An Analysis and Survey of the Development of Mutation Testing',
              authors: 'Jia, Y., & Harman, M.',
              venue: 'IEEE Transactions on Software Engineering, 37(5), pp. 649–678',
              year: 2011,
            },
          ],
        },
        {
          id: 'mutation-internals-and-scaling',
          title: 'Engine Internals: Mutant Schemata, Equivalent Mutants & Scale',
          subtitle:
            'How Java Virtual Machine (JVM), Low Level Virtual Machine (LLVM), Trivial Compiler Equivalence (TCE) Intermediate Representation (IR), and Google Pull Request (PR) pipelines slash N × M execution cost',
          tag: 'Internals · Production Engines',
          fragments: 3,
          takeaway:
            'Production mutation engines replace N × M recompiles with single-compile Mutant Schemata, prune equivalent mutants via Trivial Compiler Equivalence (TCE), and scope runs to changed PR lines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MutantSchemataInternalsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Mutant Schemata &amp; Bytecode</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Recompiling 2,000 C++/Rust crates (LLVM) is too slow. <strong>Mutant Schemata</strong> compile
                      all variants into one binary keyed by <code>__ACTIVE_MUTANT__</code>; JVM tools like{' '}
                      <code>PIT</code> rewrite bytecode in-memory and filter via a per-line coverage matrix.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Equivalent Mutants &amp; TCE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Detecting arbitrary semantic equivalence is undecidable (Rice’s Theorem). Yet{' '}
                      <strong>Trivial Compiler Equivalence (TCE)</strong> runs <code>-O2</code> optimization on each
                      mutant and discards any whose object code hash matches the original (~30% of equivalents free!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Google Diff-Based Mutation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Google’s production mutation service avoids whole-repo runs: it mutates <em>only</em> lines
                      touched in a Pull Request (PR), suppresses unproductive operators (noisy logging/constant tweaks),
                      and posts at most a few actionable surviving-mutant comments directly on code review.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Naively running <MathFormula tex="M = 500" /> mutants against a <MathFormula tex="T = 60\text{s}" />{' '}
                test suite takes <MathFormula tex="500 \times 60\text{s} \approx 8.3\text{ hours}" />. Modern engines
                collapse that down to seconds using four engineering tricks:
              </p>
              <ol>
                <li>
                  <strong>Coverage-Matrix Filtering:</strong> If mutant <MathFormula tex="m_i" /> sits on line 42, only
                  tests whose coverage trace touched line 42 can possibly kill <MathFormula tex="m_i" />. All other
                  tests are skipped cleanly.
                </li>
                <li>
                  <strong>Fail-Fast &amp; Fastest-Test-First Scheduling:</strong> Stop running tests for mutant{' '}
                  <MathFormula tex="m_i" /> on the very first assertion failure (order fast unit tests first).
                </li>
                <li>
                  <strong>Mutant Schemata / Hot Bytecode Reload:</strong> Compile once (or patch JVM bytecode via{' '}
                  <code>java.lang.instrument</code> in <code>PIT</code>), toggling mutants in-process.
                </li>
                <li>
                  <strong>Infinite-Loop Watchdog:</strong> Mutating a loop bound (<code>i &lt; n</code> to{' '}
                  <code>i != n + 1</code> or <code>i &gt;= 0</code>) can hang forever; engines enforce a tight timeout
                  (e.g., <MathFormula tex="10\times" /> baseline runtime) and classify timeouts as{' '}
                  <strong>KILLED</strong>.
                </li>
              </ol>
              <Callout kind="production" title="Tooling Ecosystem Across Languages">
                <strong>Java/JVM:</strong> <code>PIT (pitest)</code> (bytecode + coverage-matrix).{' '}
                <strong>JS/TS:</strong> <code>Stryker</code> (AST schemata + incremental cache).{' '}
                <strong>Rust:</strong> <code>cargo-mutants</code> (clean function-body mutations, avoiding uncompilable
                mutants). <strong>Python:</strong> <code>mutmut</code> / <code>cosmic-ray</code>.
              </Callout>
            </>
          ),
          terms: ['Mutant Schemata', 'Trivial Compiler Equivalence (TCE)', 'Equivalent Mutant'],
          references: [
            {
              label: 'Trivial Compiler Equivalence: A Large Scale Empirical Study of a Simple, Fast and Effective Equivalent Mutant Detection Technique',
              authors: 'Papadakis, M., Jia, Y., Harman, M., & Le Traon, Y.',
              venue: 'ICSE 2015 (IEEE/ACM), pp. 936–946',
              year: 2015,
            },
            {
              label: 'Practical Mutation Testing at Scale: A View from Google',
              authors: 'Petrović, G., Ivanković, M., Fraser, G., & Just, R.',
              venue: 'IEEE Transactions on Software Engineering, 48(10), pp. 3900–3912',
              year: 2021,
            },
          ],
        },
        {
          id: 'mutation-coverage-lab',
          title: 'Interactive Lab: Structural Coverage vs. Mutation Testing',
          subtitle:
            'Predict -> Observe -> Explain (POE) across boundary faults, weak assertion oracles, MC/DC boolean guards, and equivalent mutants',
          tag: 'Interactive Lab · POE Simulator',
          fragments: 0,
          takeaway:
            '100% Line and Branch coverage can still yield 0%–33% Mutation Scores when assertions are weak, boundaries go untested, or compound booleans mask conditions.',
          visual: <MutationCoverageLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at Step 0 (Predict first, then inspect coverage, inject mutants,
                and compare the Mutation Score):
              </p>
              <ol>
                <li>
                  <strong>Boundary (&gt;= vs &gt;):</strong> Observe why inputs <code>150</code> and <code>50</code>{' '}
                  achieve 100% Line and 100% Branch coverage yet fail to kill <code>M1</code> and <code>M2</code> until
                  exact boundary <code>100</code> is tested.
                </li>
                <li>
                  <strong>Weak Oracle (is not None):</strong> See how checking type/non-nullness instead of exact return
                  values drops Mutation Score to <code>0%</code> despite <code>100%</code> structural coverage.
                </li>
                <li>
                  <strong>Compound Guard (MC/DC):</strong> Compare a 2-test Branch-covered suite against adding MC/DC
                  independence vectors—each independent vector directly kills a previously surviving boolean mutant!
                </li>
                <li>
                  <strong>Equivalent Mutant:</strong> Verify why <code>x &gt; limit</code> mutated to{' '}
                  <code>x &gt;= limit</code> inside <code>clamp_max</code> can never be killed by any test input, and
                  how Equivalent Mutants are excluded from the effective denominator.
                </li>
              </ol>
            </>
          ),
          terms: ['Mutation Testing', 'Mutant Score', 'Equivalent Mutant', 'MC/DC'],
        },
        {
          id: 'check-mutation-testing',
          title: 'Diagnostic Check: Mutation Score, Equivalent Mutants & Oracle Strength',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Effective Mutation Score excludes confirmed equivalent mutants from the denominator, while surviving non-equivalent mutants pinpoint weak test assertions or missing boundary cases.',
          visual: (
            <CheckQuestion
              scenario="A mutation run injects 25 Abstract Syntax Tree (AST) mutants into a pricing module whose tests already hit 100% Line and 100% Branch coverage. Results: 18 mutants fail tests (Killed), 2 mutants trigger infinite loops caught by the 500 ms watchdog (Timeout), 2 mutants are proven Equivalent (e.g., dead code / clamp equality), and 3 mutants pass all tests silently."
              prompt="What is the effective Mutation Score of this suite, and what do the 3 surviving non-equivalent mutants reveal?"
              options={[
                {
                  id: 'a',
                  label: '72.0% (18/25); timeouts indicate broken test infrastructure that must be retried',
                  detail: 'Timeouts caused by mutated loop bounds indicate behavioral divergence (Killed).',
                },
                {
                  id: 'b',
                  label: '80.0% (20/25); 100% Branch coverage guarantees the 3 survivors are also equivalent',
                  detail: 'Branch coverage never verifies assertion strength or boundary inequalities.',
                },
                {
                  id: 'c',
                  label: '87.0% (20/23); timeouts count as Killed, equivalent mutants are excluded, and the 3 survivors expose weak assertions or untested boundaries',
                  detail: '(18 killed + 2 timeouts) / (25 total - 2 equivalent) = 20 / 23 ≈ 87.0%.',
                },
                {
                  id: 'd',
                  label: '100% because 100% Line and Branch coverage already subsumes Mutation Testing',
                  detail: 'Mutation Testing is strictly stronger than Line and Branch coverage for assertion quality.',
                },
              ]}
              correctId="c"
              explanation="Both normal assertion failures (18) and watchdog timeouts from infinite-loop mutations (2) prove the test suite detected a behavioral change (20 Killed). Confirmed equivalent mutants (2) cannot be killed by any input and are removed from the denominator (25 - 2 = 23), giving 20/23 ≈ 87.0%. The 3 remaining survivors highlight missing boundary checks or overly weak assertions."
            />
          ),
          notes: (
            <p>
              Look at how clean the arithmetic is: <code>Killed = 18 + 2 = 20</code>,{' '}
              <code>Killable Total = 25 − 2 = 23</code>, so <code>20 / 23 = 86.96% ≈ 87.0%</code>. In Chapter 4, we will
              pair strong assertion oracles with automated input generation: Property-Based Testing and Coverage-Guided
              Fuzzing.
            </p>
          ),
        },
      ],
    },
  ],
};
