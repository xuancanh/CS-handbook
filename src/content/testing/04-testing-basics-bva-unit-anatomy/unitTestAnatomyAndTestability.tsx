import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { BvaEquivalenceUnitLab } from './labs/BvaEquivalenceUnitLab';

function AaaAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between clean single-behavior Arrange-Act-Assert unit tests and brittle multi-phase Arrange-Act-Assert-Act-Assert mega-tests"
    >
      {/* Left: Clean AAA */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        A. Clean Arrange–Act–Assert (AAA) / Given–When–Then
      </text>

      <rect x="30" y="46" width="354" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="42" y="62" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. ARRANGE (Given):
      </text>
      <text x="172" y="62" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        cart = make_cart(qty=50, vip=False)
      </text>
      <text x="42" y="76" fontSize="8.8" fill="var(--text-muted)">
        Explicit minimal fixture highlighting only relevant boundary inputs
      </text>

      <rect x="30" y="90" width="354" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="42" y="106" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. ACT (When):
      </text>
      <text x="150" y="106" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        quote = price_order(cart)
      </text>
      <text x="42" y="120" fontSize="8.8" fill="var(--text-muted)">
        Single public invocation — zero private method calls
      </text>

      <rect x="30" y="134" width="354" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="150" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. ASSERT (Then):
      </text>
      <text x="160" y="150" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        assert quote.discount_pct == 20
      </text>
      <text x="42" y="165" fontSize="8.8" fill="var(--text-muted)">
        One logical behavior verified; failure pinpoints exact rule in 2s
      </text>

      {/* Right: Anti-Pattern */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        B. Anti-Pattern: Mega-Test (Act–Assert–Act–Assert)
      </text>

      <rect x="436" y="46" width="354" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="64" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Arrange 40-line shared database + clock
      </text>

      <rect x="436" y="80" width="354" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="448" y="98" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. Act #1 (add item) -&gt; Assert #1 FAILS HERE!
      </text>

      <rect x="436" y="114" width="354" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="448" y="132" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3. Act #2 (checkout) -&gt; Assert #2 (NEVER RUNS!)
      </text>

      <rect x="436" y="148" width="354" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="165" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Symptom: Assert #1 aborts test, masking downstream bugs!
      </text>
    </svg>
  );
}

function FunctionalCoreShellSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Functional Core, Imperative Shell architecture isolating pure domain rules from injected clocks, random generators, and external storage"
    >
      <defs>
        <marker id="fc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Outer Imperative Shell */}
      <rect x="14" y="10" width="792" height="190" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Imperative Shell (Thin Input/Output (I/O) &amp; Dependency Injection (DI) Adapters)
      </text>

      {/* Left Adapters */}
      <rect x="28" y="48" width="192" height="40" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="124" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Request &amp; Storage Port
      </text>
      <text x="124" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Reads raw request / database row
      </text>

      <rect x="28" y="98" width="192" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="124" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Clock &amp; PRNG Port
      </text>
      <text x="124" y="130" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Passes explicit (now_ts, seed)
      </text>

      <rect x="28" y="148" width="192" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="124" y="171" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tested via slim integration suite
      </text>

      {/* Arrows into Functional Core */}
      <line x1="220" y1="68" x2="274" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#fc-arr)" />
      <line x1="220" y1="118" x2="274" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#fc-arr)" />

      {/* Center Functional Core */}
      <rect x="282" y="48" width="268" height="138" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="416" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Functional Core (Pure)
      </text>
      <text x="416" y="90" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        evaluate_policy(snapshot, now_ts)
      </text>
      <rect x="298" y="102" width="236" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="416" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        All BVA edges, EP tiers, &amp; Decision Tables
      </text>
      <text x="416" y="136" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Zero mocks · Zero I/O · Sub-ms unit tests!
      </text>
      <text x="416" y="168" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Returns deterministic Decision / Commands
      </text>

      {/* Arrow out to Side-Effect Sink */}
      <line x1="550" y1="118" x2="594" y2="118" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fc-arr-ok)" />

      {/* Right Side-Effect Sink */}
      <rect x="602" y="58" width="188" height="118" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="696" y="81" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Side-Effect Executor
      </text>
      <text x="696" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Commit database write
      </text>
      <text x="696" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Emit audit event
      </text>
      <text x="696" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Send network response
      </text>
      <text x="696" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Thin glue: zero branching rules
      </text>
    </svg>
  );
}

export const unitTestAnatomyAndTestabilityTopic: Topic = {
  id: 'unit-test-anatomy-and-testability',
  number: '1.2',
  title: 'Clean Unit Test Anatomy, Testability & Refactoring-Safe Suites',
  summary:
    'Structure unit tests using Arrange–Act–Assert (AAA) for crisp failure localization, assert public behavioral contracts instead of brittle private mocks, keep fixtures hermetic against shared-state pollution, isolate pure rules in a Functional Core, and verify boundary intuition in BvaEquivalenceUnitLab.',
  status: 'ready',
  sections: [
    {
      id: 'aaa-contracts-fixture-hygiene',
      number: '1.2.1',
      title: 'Arrange–Act–Assert (AAA), Behavioral Contracts & Fixture Hygiene',
      depth: 'mechanism',
      summary:
        'Apply Arrange–Act–Assert (AAA) / Given–When–Then (GWT) structure for single-behavior failure localization, distinguish public behavioral contracts from brittle implementation-coupled mocks using Khorikov’s Four Pillars, and defeat shared-state pollution with per-test builders.',
      prerequisites: ['Section 1.1.3 (Decision Tables & FSMs)'],
      terms: [
        'Arrange–Act–Assert (AAA)',
        'Resistance to Refactoring',
        'Shared-State Test Pollution',
        'Test Data Builder',
      ],
      slides: [
        {
          id: 'aaa-gwt-single-behavior',
          title: 'Arrange–Act–Assert (AAA) & Single-Behavior Failure Localization',
          subtitle: 'Separating setup, single stimulus, and behavioral oracle so red builds diagnose faults at a glance',
          tag: 'Mechanism · Test Anatomy',
          fragments: 2,
          takeaway:
            'Structure every unit test into one crisp Arrange–Act–Assert (AAA) block testing one logical behavior—not one gigantic multi-step workflow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AaaAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. One Behavior ≠ One Assert Statement</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Checking three fields of a single returned object (<code>assert quote.subtotal == 5000</code>,{' '}
                      <code>assert quote.discount == 1000</code>, <code>assert quote.total == 4000</code>) verifies{' '}
                      <strong>one</strong> cohesive behavior. What breaks localization is interleaving multiple{' '}
                      <code>Act</code> phases inside one test.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Given–When–Then (GWT) &amp; Specification Naming
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Named specifications like <code>test_discount_qty_50_applies_20_percent</code> act as live
                      documentation: when Continuous Integration (CI) fails, engineers see the violated rule and
                      boundary value immediately from the test name alone.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in <code>AaaAnatomySvg</code>. <strong>Arrange–Act–Assert (AAA)</strong>{' '}
                (Bill Wake) and <strong>Given–When–Then (GWT)</strong> (Dan North) organize every test into three clean
                zones: (1) <em>Arrange</em> builds only the minimal fixture inputs relevant to the boundary under test,
                (2) <em>Act</em> executes a single public function or method call (<code>price_order(cart)</code>), and
                (3) <em>Assert</em> checks the observable result.
              </p>
              <p>
                In Panel B, interleaving multiple Act/Assert blocks creates a diagnostic blind spot: when Assert #1
                aborts at line 2, Assert #2 never runs—hiding whether downstream checkout logic also broke. Checking
                multiple fields of one returned object (subtotal, discount, total) is still one cohesive behavior; what
                breaks localization is chaining unrelated actions inside one test.
              </p>
            </>
          ),
          terms: ['Arrange–Act–Assert (AAA)'],
          references: [
            {
              label: 'xUnit Test Patterns: Refactoring Test Code — Four-Phase Test',
              authors: 'Meszaros, G.',
              venue: 'Addison-Wesley',
              year: 2007,
            },
            {
              label: 'Unit Testing Principles, Practices, and Patterns — Ch. 3 Anatomy of a Unit Test',
              authors: 'Khorikov, V.',
              venue: 'Manning Publications',
              year: 2020,
            },
          ],
        },
        {
          id: 'public-contract-vs-brittle-coupling',
          title: 'Public Behavioral Contracts vs. Brittle Implementation Coupling',
          subtitle: 'Why asserting internal helper call counts causes false positives during valid refactoring',
          tag: 'Mechanism · Refactoring Safety',
          fragments: 0,
          takeaway:
            'Test observable return values, state transitions, and boundary side effects—never private helper methods or internal collaborator call sequences.',
          visual: (
            <CodeWalkthrough
              title="Implementation-Coupled Mock Test vs. Refactoring-Safe Contract Test"
              filename="checkout_test.py"
              language="python"
              code={`# ANTI-PATTERN: Coupled to private calls & mock call sequence
def test_checkout_brittle(mocker):
    repo = mocker.Mock()
    repo.find_by_id.return_value = Item(price=1000)
    tax = mocker.Mock()
    tax.compute.return_value = 100
    assert checkout_total("c1", repo, tax) == 1100
    repo.find_by_id.assert_called_once_with("c1")   # Breaks on batch query!
    tax.compute.assert_called_once_with(1000)        # Breaks if inlined!

# CONTRACT PATTERN: Hermetic Fake + observable public output
def test_checkout_applies_10pct_tax_on_standard_item():
    repo = InMemoryOrderRepo({"c1": Item(price=1000, tax_rate_bps=1000)})
    total = checkout_total("c1", repo)
    assert total == 1100`}
              steps={[
                {
                  title: '1. Brittle Test Binds to Internal Collaborator Wiring',
                  lines: [2, 3, 4, 5, 6, 8, 9],
                  tag: 'False-Positive Trap',
                  explanation:
                    'Asserting `repo.find_by_id.assert_called_once_with("c1")` and `tax.compute.assert_called_once_with(...)` turns an internal optimization (batching two queries or inlining tax math) into a failing CI build—even though checkout_total still returns 1100!',
                },
                {
                  title: '2. Behavioral Contract Test Asserts Observable Outcome',
                  lines: [12, 13, 14, 15],
                  tag: 'Refactoring-Safe',
                  explanation:
                    'Using a lightweight in-memory Fake repository and asserting only the public return value `1100` lets engineers freely reorganize internal helpers, caching, or SQL joins with zero test churn.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                As Google’s <em>Software Engineering at Google</em> (Ch. 12) emphasizes: a test should fail{' '}
                <strong>only</strong> when the System Under Test (SUT) breaks a user-facing or caller-facing
                contract—never merely because internal structure changed.
              </p>
              <Callout kind="invariant" title="Test Behavior, Not Private Methods">
                If you feel tempted to export a private helper or assert <code>verify(mock).calledOnce()</code> just to
                gain confidence, verify the observable output or persisted state at the public boundary instead.
              </Callout>
            </>
          ),
          terms: ['Resistance to Refactoring'],
          references: [
            {
              label: 'Software Engineering at Google — Ch. 12 Unit Testing',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
            {
              label: 'Unit Testing Principles, Practices, and Patterns — Ch. 4–5',
              authors: 'Khorikov, V.',
              venue: 'Manning Publications',
              year: 2020,
            },
          ],
        },
        {
          id: 'khorikov-pillars-and-fixture-hygiene',
          title: 'The Four Pillars of Unit Tests & Defeating Shared-State Pollution',
          subtitle: 'Balancing Protection, Refactoring Resistance, Speed & Maintainability with hermetic builders',
          tag: 'Mechanism · Fixture Hygiene',
          fragments: 3,
          takeaway:
            'Eliminate shared mutable state, replace opaque global fixtures with focused Test Data Builders, and verify order-independence with randomized test runners.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Khorikov’s Four Pillars
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Every test trades off <strong>(1) Protection against regressions</strong>,{' '}
                    <strong>(2) Resistance to refactoring</strong>, <strong>(3) Fast feedback</strong>, and{' '}
                    <strong>(4) Maintainability</strong>. You cannot maximize (1)+(2)+(3) by mocking private details—push
                    complexity into pure logic instead!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Shared-State Test Pollution
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Global singletons, module-level caches, static ID counters, or shared <code>/tmp/out.json</code>{' '}
                    files make Test B pass after Test A yet fail when run alone or in parallel. Every test must own fresh
                    ephemeral state.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Test Data Builders Over General Fixtures
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Avoid Meszaros’s <em>General Fixture</em> and <em>Mystery Guest</em> smells (huge external JSON
                    blobs hiding why an assertion expects <code>42</code>). Use explicit builders like{' '}
                    <code>make_order(qty=50)</code> that keep boundary intent local.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 cards left to right to connect Khorikov&apos;s Four Pillars directly to fixture
                hygiene:
              </p>
              <ul>
                <li>
                  <strong>Pillar Trade-Off:</strong> You want high protection against real bugs, high resistance to
                  refactoring, fast sub-millisecond feedback, and low maintenance. Mocking internal methods trades away
                  refactoring resistance; pushing logic into pure functions maximizes all four pillars at once.
                </li>
                <li>
                  <strong>Shared-State Pollution:</strong> If deleting one test causes another test in the same file to
                  flip from pass to fail, a global cache, singleton, or temp file is leaking state across tests.
                </li>
                <li>
                  <strong>Test Data Builders:</strong> Replace mysterious 200-line external JSON fixtures with local
                  builders (<code>make_order(qty=50)</code>) so a reader immediately sees which boundary input drives
                  the assertion.
                </li>
              </ul>
            </>
          ),
          terms: ['Shared-State Test Pollution', 'Test Data Builder'],
        },
        {
          id: 'check-aaa-contract-coupling',
          title: 'Diagnostic Check: AAA Anatomy & Refactoring Resistance',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Tests coupled to internal collaborator calls break on behavior-preserving refactors; hermetic builders and contract assertions resist refactoring.',
          visual: (
            <CheckQuestion
              scenario="During a performance refactor, an engineer replaces two sequential calls (`repo.get_user(id)` then `repo.get_prefs(id)`) with one `repo.get_user_with_prefs(id)` query. Public return values are byte-for-byte identical, yet 14 unit tests fail."
              prompt="Which flaw in the unit tests caused all 14 false-positive failures?"
              options={[
                {
                  id: 'a',
                  label: 'The tests used Equivalence Partitioning instead of Boundary Value Analysis',
                  detail: 'Partitioning selects input values, not internal method assertions.',
                },
                {
                  id: 'b',
                  label: 'Each test contained more than one assert statement on the returned object',
                  detail: 'Checking multiple public fields of one response does not break when internal calls change.',
                },
                {
                  id: 'c',
                  label: 'The tests had low Resistance to Refactoring because they asserted internal mock call expectations instead of public behavioral contracts',
                  detail: 'Verifying specific private/repository method call counts couples tests to implementation wiring.',
                },
                {
                  id: 'd',
                  label: 'The tests omitted the Arrange phase of Arrange–Act–Assert (AAA)',
                  detail: 'Skipping Arrange causes setup errors, not mock-verification failures on a valid refactor.',
                },
              ]}
              correctId="c"
              explanation="Because the public output did not change, failing tests indicate a False Positive caused by low Resistance to Refactoring: the tests mocked and verified specific internal repository call names (`get_user` / `get_prefs`) rather than testing the observable behavioral contract."
            />
          ),
          notes: (
            <p>
              When engineers complain &quot;unit tests slow down refactoring,&quot; 9 times out of 10 the culprit is
              over-mocking internal collaborators rather than testing observable inputs and outputs.
            </p>
          ),
        },
      ],
    },
    {
      id: 'functional-core-sota-lab',
      number: '1.2.2',
      title: 'Testability by Architecture, 2024–2026 SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Design Functional Core, Imperative Shell architectures injecting clocks/PRNGs/I/O at the boundary, survey 2024–2026 LLM + combinatorial SOTA tooling, run Staff-level CLI order-randomization diagnostics, and practice in BvaEquivalenceUnitLab.',
      prerequisites: ['Section 1.2.1 (AAA & Behavioral Contracts)'],
      terms: [
        'Functional Core, Imperative Shell',
        'Dependency Injection (DI)',
        'TestGen-LLM (2024)',
      ],
      slides: [
        {
          id: 'functional-core-imperative-shell',
          title: 'Testability by Architecture: Functional Core, Imperative Shell',
          subtitle: 'Injecting clocks, Pseudorandom Number Generators (PRNGs), and storage ports so core logic needs zero mocks',
          tag: 'SOTA · Testable Design',
          fragments: 2,
          takeaway:
            'Push branching, boundary thresholds, and state-machine transitions into a pure Functional Core receiving explicit timestamps/seeds, leaving I/O in a thin Imperative Shell.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FunctionalCoreShellSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Dependency Injection (DI) Without Frameworks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of calling <code>datetime.now()</code> or <code>uuid4()</code> deep inside business rules,
                      pass <code>now_ts: int</code> or <code>clock: () -&gt; int</code> and a{' '}
                      <strong>Pseudorandom Number Generator (PRNG)</strong> / <strong>Universally Unique Identifier (UUID)</strong>{' '}
                      factory as plain parameters—making midnight &amp; Daylight Saving Time (DST) boundaries trivially
                      testable!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Painful Tests Are an Architecture Signal
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If writing an <code>AAA</code> test requires 8 mocks and 60 lines of setup, the unit mixes I/O
                      with decision logic. Extract the pure decision function first—then hit it with exhaustive{' '}
                      <code>EP</code>/<code>BVA</code>/Decision-Table tests in &lt;1 ms!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>FunctionalCoreShellSvg</code> from left to right. Traditional code mixes I/O (reading the
                system clock, querying PostgreSQL, calling random UUIDs) inside business rules—forcing tests to mock 8
                collaborators. Instead, the <strong>Imperative Shell</strong> on the left reads raw requests, current
                time (<code>now_ts</code>), and seeded randomness, then hands plain immutable snapshots to the pure{' '}
                <strong>Functional Core</strong> in the center.
              </p>
              <p>
                Because the Functional Core performs zero I/O, every Equivalence Partition, Boundary Value Analysis (BVA)
                edge (such as <code>23:59:59</code> vs. <code>00:00:00</code>), and Decision Table rule can be verified
                in deterministic sub-millisecond unit tests with zero mocks, while the right-hand{' '}
                <strong>Side-Effect Executor</strong> commits the returned commands.
              </p>
            </>
          ),
          terms: ['Functional Core, Imperative Shell', 'Dependency Injection (DI)'],
          references: [
            {
              label: 'Boundaries (Functional Core, Imperative Shell)',
              authors: 'Bernhardt, G.',
              venue: 'SCNA / Destroy All Software',
              year: 2012,
            },
            {
              label: 'Software Engineering at Google — Ch. 11–12',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'sota-2026-and-staff-cli',
          title: '2024–2026 State of the Art & Staff/Principal Production Practice',
          subtitle: 'Live Command-Line Interface (CLI) order-randomization diagnostics, combinatorial solvers & Large Language Model (LLM) test-improvement gates',
          tag: 'SOTA · Production & Research',
          fragments: 2,
          takeaway:
            'Run order-randomizing CLI runners to kill shared-state flakes, size combinatorial suites with Covering Array (CA) tools, and gate Large Language Model (LLM) test synthesis with build + mutation filters.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Live CLI Diagnostics &amp; Combinatorial Tools</div>
                  <pre
                    style={{
                      margin: '0 0 0.5rem',
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.73rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`# Expose hidden test-order dependencies & shared state:
pytest -q --randomly-seed=42 --randomly-dont-reorganize
go test -race -shuffle=on -count=50 ./...
cargo nextest run --stress-count 50   # per-test process isolation

# Generate minimal t-wise Covering Arrays (Pairwise / 3-way):
pict model.txt /o:2                   # Microsoft PICT (2-way)
java -jar acts_3.2.jar cmd model.txt  # NIST ACTS (2-way..6-way)

# Detect UB on INT_MIN & boundary overflows in C/C++:
clang++ -O2 -fsanitize=undefined,address -fno-sanitize-recover=all`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Flag Check:</strong> <code>-fsanitize=undefined,address</code> compiles runtime traps that
                    abort immediately on signed overflow or out-of-bounds reads. <strong>Staff Health Metrics:</strong>{' '}
                    track <em>False-Positive Refactor Churn</em> alongside <em>Defect Escape Rate</em> to separate real
                    regression armor from brittle coverage theater.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 SOTA: Verified LLM Test Improvement
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Raw <strong>Large Language Model (LLM)</strong> test generators often hallucinate tautological
                    assertions or brittle mocks. In 2024, Meta’s <strong>TestGen-LLM</strong> (Alshahwan et al., FSE
                    2024) solved this using strict automated verification gates: generated tests are accepted into
                    production repos <em>only</em> if they (1) compile, (2) pass deterministically across repeated runs
                    (filtering flakes), (3) increase line/branch coverage, and (4) survive existing invariants—achieving
                    high acceptance rates in industrial Kotlin/Java repos. Pairing LLM synthesis with{' '}
                    <code>EP</code>/<code>BVA</code> prompts and mutation gates (Ch 2) is the modern engineering
                    standard.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every topic in this foundational chapter connects directly to the rest of the Software Testing
                track:
              </p>
              <ul>
                <li>
                  <strong>Pyramids &amp; Mutation (Chapter 2):</strong> Measures whether your <code>AAA</code> assertions
                  actually satisfy <strong>Propagation</strong> against boundary mutants.
                </li>
                <li>
                  <strong>Property-Based Testing &amp; Fuzzing (Chapter 4):</strong> Automates <code>EP</code>/
                  <code>BVA</code> edge discovery across randomized inputs and coverage-guided corpora.
                </li>
                <li>
                  <strong>Deterministic Simulation Testing (Chapter 6):</strong> Scales <strong>Functional Core</strong>{' '}
                  clock and <code>PRNG</code> injection across entire distributed clusters.
                </li>
              </ul>
              <Callout kind="production" title="Automate Order-Randomization in CI">
                Enable <code>pytest-randomly</code>, <code>go test -shuffle=on</code>, or{' '}
                <code>cargo nextest</code> in every Continuous Integration (CI) pipeline so shared-state leaks fail
                immediately at PR time rather than months later during parallel test sharding.
              </Callout>
            </>
          ),
          terms: ['TestGen-LLM (2024)'],
          references: [
            {
              label: 'Automated Unit Test Improvement using Large Language Models at Meta',
              authors:
                'Alshahwan, N., Chheda, J., Finogenova, A., Gokkaya, B., Harman, M., Harper, I., Marginean, A., Sengupta, S., & Wang, E.',
              venue: 'FSE 2024 Companion (ACM)',
              year: 2024,
            },
            {
              label: 'Software Fault Interactions and Implications for Software Testing',
              authors: 'Kuhn, D. R., Wallace, D. R., & Gallo, A. M., Jr.',
              venue: 'IEEE Transactions on Software Engineering, 30(6), pp. 418–421',
              year: 2004,
            },
          ],
        },
        {
          id: 'lab-bva-equivalence-unit',
          title: 'Interactive Lab: BVA Off-by-One, Decision Tables & Contract Suites',
          subtitle: 'Step-0 Predict–Observe–Explain (POE) simulation across 4 specification and refactoring scenarios',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Interior Equivalence Partitioning catches gross errors, BVA edges catch off-by-one boundaries, Decision Tables eliminate missing rule combinations, and Functional Core contracts survive valid refactors.',
          visual: <BvaEquivalenceUnitLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <code>BvaEquivalenceUnitLab</code> starting at <strong>Step 0</strong>:
              </p>
              <ol>
                <li>
                  <strong>Read the code &amp; commit to a prediction first:</strong> Before clicking Next, decide whether
                  the base tests catch the bug or leave it undetected.
                </li>
                <li>
                  <strong>Step through partition &amp; rule evaluation:</strong> Watch which equivalence intervals,
                  boundary values (<code>min-1, min, min+1</code>), or decision-table combinations get exercised.
                </li>
                <li>
                  <strong>Toggle the remediation switch:</strong> Compare how adding exact boundary probes, completing
                  missing decision-table rules, and rewriting mock-coupled assertions into public-contract{' '}
                  <code>AAA</code> checks closes each failure mode.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-functional-core-sota',
          title: 'Diagnostic Check: Functional Core, Testability & SOTA Gates',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Injecting time/PRNG parameters into a pure Functional Core eliminates heavy mocking and unlocks deterministic boundary and order-independent unit testing.',
          visual: (
            <CheckQuestion
              scenario="A subscription-renewal function reads `datetime.utcnow()`, fetches a user row from PostgreSQL, checks a 3-condition grace-period rule with a midnight rollover edge, and sends an email inside the same function. Unit tests currently require patching `datetime`, a mock database cursor, and a mail-client mock, and still flake near midnight."
              prompt="Which architectural refactor yields the highest gains in determinism, BVA edge coverage, and refactoring resistance?"
              options={[
                {
                  id: 'a',
                  label: 'Add `time.sleep(1)` around midnight tests and assert exact SQL query strings on the mock cursor',
                  detail: 'Sleeps worsen CI latency/flakiness, and asserting SQL strings destroys refactoring resistance.',
                },
                {
                  id: 'b',
                  label: 'Extract the grace-period & midnight boundary logic into a pure Functional Core taking `(user_snapshot, now_ts)` while keeping DB/email I/O in a thin Imperative Shell',
                  detail: 'Eliminates mocks and wall-clock flakiness so 23:59:59 / 00:00:00 BVA edges test deterministically in <1 ms.',
                },
                {
                  id: 'c',
                  label: 'Keep the monolithic function and increase test retries in CI to 5 attempts per PR',
                  detail: 'Retries mask real boundary bugs and waste compute without fixing coupling.',
                },
                {
                  id: 'd',
                  label: 'Delete unit tests entirely and test only via manual staging smoke runs',
                  detail: 'Abandons fast Verification and leaves off-by-one and decision-table gaps undetected.',
                },
              ]}
              correctId="b"
              explanation="Separating a pure Functional Core (taking explicit `user_snapshot` and `now_ts` inputs) from the Imperative Shell removes wall-clock nondeterminism and heavy mocking. You can then run deterministic BVA tests at 23:59:59 and 00:00:00 and complete Decision Table rules in sub-millisecond unit tests, reserving thin integration tests for the I/O shell."
            />
          ),
          notes: (
            <p>
              With these foundations in place—<strong>RIP</strong>, <strong>EP</strong>, <strong>BVA</strong>,{' '}
              <strong>Decision Tables</strong>, <strong>FSMs</strong>, <strong>AAA</strong> contracts, and{' '}
              <strong>Functional Core</strong> design—you are ready to apply Mutation Testing, Property-Based Fuzzing,
              and Deterministic Simulation Testing across the rest of the Software Testing curriculum.
            </p>
          ),
        },
      ],
    },
  ],
};
